import re

path = 'c:/Users/iming/수학별 탐험대/src/components/MapScreen.tsx'
with open(path, 'r', encoding='utf-8') as f:
    code = f.read()

# 1. import
code = code.replace(
    "import React, { useState } from 'react';",
    "import React, { useState, useEffect } from 'react';"
)

# 2. Coordinates
old_coords = """const NODE_COORDINATES = [
  { left: 16, top: 18, curvePos: 'M 160 130' },
  { left: 48, top: 14, curvePos: 'Q 320 80 480 110' },
  { left: 80, top: 26, curvePos: 'Q 640 140 800 190' },
  { left: 74, top: 68, curvePos: 'Q 860 400 740 500' },
  { left: 45, top: 76, curvePos: 'Q 600 580 450 550' },
  { left: 16, top: 64, curvePos: 'Q 300 520 160 460' },
];"""

new_coords = """// 6개 모험 지역 거점 좌표
// PC/태블릿 와이드 맵 (순환 루프형 판타지 월드맵 레이아웃)
const DESKTOP_COORDINATES = [
  { left: 16, top: 18, curvePos: 'M 160 130' },
  { left: 48, top: 14, curvePos: 'Q 320 80 480 110' },
  { left: 80, top: 26, curvePos: 'Q 640 140 800 190' },
  { left: 74, top: 68, curvePos: 'Q 860 400 740 500' },
  { left: 45, top: 76, curvePos: 'Q 600 580 450 550' },
  { left: 16, top: 64, curvePos: 'Q 300 520 160 460' },
];

// 모바일 전용 세로형 탐험 지도 (부드러운 S자 곡선 여정, 겹침 및 잘림 100% 방지)
const MOBILE_COORDINATES = [
  { left: 28, top: 7 },
  { left: 72, top: 23 },
  { left: 28, top: 41 },
  { left: 72, top: 57 },
  { left: 28, top: 73 },
  { left: 72, top: 89 },
];"""

if old_coords not in code:
    print('Error: old_coords not found!')
    exit(1)
code = code.replace(old_coords, new_coords)

# 3. Inside component
old_comp = "const [viewMode, setViewMode] = useState<'map' | 'list'>('map');"
new_comp = """const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [isMobile, setIsMobile] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 768 : false));

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nodeCoords = isMobile ? MOBILE_COORDINATES : DESKTOP_COORDINATES;"""

if old_comp not in code:
    print('Error: old_comp not found!')
    exit(1)
code = code.replace(old_comp, new_comp)

# 4. Canvas class and scroll hint
old_canvas = '<div className="fantasy-map-canvas">'
new_canvas = '''<div className={`fantasy-map-canvas ${isMobile ? 'fantasy-map-mobile' : ''}`}>
            {isMobile && (
              <div className="mobile-map-scroll-hint">
                <span>✨ 위아래로 스크롤하여 6개 지역을 순서대로 모험해보세요! ✨</span>
              </div>
            )}'''
if old_canvas not in code:
    print('Error: old_canvas not found!')
    exit(1)
code = code.replace(old_canvas, new_canvas)

# 5. SVG
svg_pattern = re.compile(r'<svg\s+className="map-adventure-paths"[\s\S]*?<\/svg>')
new_svg = '''{isMobile ? (
              <svg
                className="map-adventure-paths"
                viewBox="0 0 400 1080"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="starlight-glow-m" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.9" />
                    <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.85" />
                    <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#F472B6" stopOpacity="0.9" />
                  </linearGradient>
                  <filter id="glow-m" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                <path
                  d="M 112 76 C 240 110, 288 180, 288 248 C 288 340, 112 360, 112 443 C 112 530, 288 535, 288 616 C 288 705, 112 705, 112 788 C 112 870, 288 880, 288 961"
                  fill="none"
                  stroke="url(#starlight-glow-m)"
                  strokeWidth="5"
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  filter="url(#glow-m)"
                  className="animated-star-trail"
                />

                {[
                  { cx: 200, cy: 155 },
                  { cx: 200, cy: 345 },
                  { cx: 200, cy: 525 },
                  { cx: 200, cy: 705 },
                  { cx: 200, cy: 875 }
                ].map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.cx}
                    cy={pt.cy}
                    r="4"
                    fill="#FFF"
                    filter="url(#glow-m)"
                    className="trail-sparkle"
                  />
                ))}
              </svg>
            ) : (
              <svg
                className="map-adventure-paths"
                viewBox="0 0 1000 650"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="starlight-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.9" />
                    <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.8" />
                    <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#F472B6" stopOpacity="0.9" />
                  </linearGradient>

                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                <path
                  d="M 170 140 C 320 80, 360 90, 480 115 C 600 140, 720 130, 800 190 C 890 260, 880 410, 750 470 C 650 520, 560 540, 460 515 C 340 480, 260 480, 170 435"
                  fill="none"
                  stroke="url(#starlight-glow)"
                  strokeWidth="6"
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  filter="url(#glow)"
                  className="animated-star-trail"
                />

                {[
                  { cx: 320, cy: 95 },
                  { cx: 640, cy: 140 },
                  { cx: 840, cy: 320 },
                  { cx: 610, cy: 520 },
                  { cx: 300, cy: 470 }
                ].map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.cx}
                    cy={pt.cy}
                    r="5"
                    fill="#FFF"
                    filter="url(#glow)"
                    className="trail-sparkle"
                  />
                ))}
              </svg>
            )}'''
if not svg_pattern.search(code):
    print('Error: svg_pattern not found!')
    exit(1)
code = svg_pattern.sub(new_svg, code, count=1)

# 6. Central Altar
code = code.replace(
    '<div className="central-star-altar-landmark">',
    '<div className="central-star-altar-landmark" style={isMobile ? { left: "50%", top: "32%" } : { left: "47%", top: "44%" }}>'
)

# 7. Coords in loop
code = code.replace(
    'const coords = NODE_COORDINATES[index] || { left: 50, top: 50 };',
    'const coords = nodeCoords[index] || { left: 50, top: 50 };'
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(code)

print('SUCCESS: MapScreen.tsx patched!')

