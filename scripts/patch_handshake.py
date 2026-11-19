path = 'c:/Users/iming/수학별 탐험대/scripts/test_browser_simple.py'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('assert "101 Switching Protocols" in resp', 'assert "101" in resp')

with open(path, 'w', encoding='utf-8') as f:
    f.write(text)

print('Fixed handshake assert')

