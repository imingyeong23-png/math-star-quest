import socket
import json
import base64
import os
import urllib.request

class SimpleCDP:
    def __init__(self, ws_url):
        parts = ws_url.replace('ws://', '').split('/', 1)
        host, port = parts[0].split(':')
        self.path = '/' + parts[1]
        self.sock = socket.create_connection((host, int(port)))
        
        # Handshake
        key = base64.b64encode(os.urandom(16)).decode('utf-8')
        req = (
            f"GET {self.path} HTTP/1.1\r\n"
            f"Host: {host}:{port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode('utf-8'))
        resp = self.sock.recv(4096).decode('utf-8')
        assert "101" in resp, "WS Handshake failed: " + resp
        self.msg_id = 1

    def send_frame(self, text):
        payload = text.encode('utf-8')
        length = len(payload)
        mask_key = os.urandom(4)
        masked = bytearray(b ^ mask_key[i % 4] for i, b in enumerate(payload))
        
        frame = bytearray([0x81])
        if length <= 125:
            frame.append(0x80 | length)
        elif length <= 65535:
            frame.append(0x80 | 126)
            frame.extend(length.to_bytes(2, 'big'))
        else:
            frame.append(0x80 | 127)
            frame.extend(length.to_bytes(8, 'big'))
        frame.extend(mask_key)
        frame.extend(masked)
        self.sock.sendall(frame)

    def read_frame(self):
        hdr = self.sock.recv(2)
        if not hdr:
            return None
        length = hdr[1] & 0x7F
        if length == 126:
            length = int.from_bytes(self.sock.recv(2), 'big')
        elif length == 127:
            length = int.from_bytes(self.sock.recv(8), 'big')
        payload = bytearray()
        while len(payload) < length:
            chunk = self.sock.recv(length - len(payload))
            if not chunk:
                break
            payload.extend(chunk)
        return payload.decode('utf-8', errors='ignore')

    def call(self, method, params=None):
        if params is None:
            params = {}
        mid = self.msg_id
        self.msg_id += 1
        msg = json.dumps({"id": mid, "method": method, "params": params})
        self.send_frame(msg)
        while True:
            raw = self.read_frame()
            if not raw:
                return None
            try:
                data = json.loads(raw)
                if data.get("id") == mid:
                    return data.get("result")
            except Exception:
                pass

def get_page_tab(cdp_port, target_url_substring=""):
    tabs = json.loads(urllib.request.urlopen(f"http://127.0.0.1:{cdp_port}/json").read())
    pages = [t for t in tabs if t.get("type") == "page"]
    if target_url_substring:
        matched = [t for t in pages if target_url_substring in t.get("url", "")]
        if matched:
            return matched[0]
    return pages[0] if pages else None

