$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes("public\hero.png"))
@"
<svg width="1000" height="240" viewBox="0 0 1000 240" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1000" y2="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0B0F19"/>
      <stop offset="60%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#1F0D08"/>
    </linearGradient>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
    </pattern>
    <clipPath id="pic">
      <rect x="780" y="25" width="185" height="190" rx="14"/>
    </clipPath>
  </defs>
  <rect x="2" y="2" width="996" height="236" rx="16" fill="url(#bg)" stroke="#1F2937" stroke-width="2"/>
  <rect x="2" y="2" width="996" height="236" rx="16" fill="url(#grid)"/>
  <circle cx="430" cy="35" r="1.5" fill="#FF3B00"/>
  <circle cx="540" cy="25" r="1.3" fill="#38BDF8"/>
  <circle cx="690" cy="40" r="1.6" fill="#A855F7"/>
  <text x="36" y="48" fill="#38BDF8" font-family="monospace" font-size="14" font-weight="bold">@priyanshu19032007</text>
  <text x="36" y="92" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800">Priyanshu Barapatre</text>
  <text x="36" y="122" fill="#9CA3AF" font-family="system-ui, -apple-system, sans-serif" font-size="15">AI &amp; Full-Stack Builder • B.Tech CSE (AI &amp; ML)</text>
  <g transform="translate(36, 152)">
    <rect x="0" y="0" width="76" height="26" rx="13" fill="#111827" stroke="#374151"/><circle cx="14" cy="13" r="4" fill="#3B82F6"/><text x="24" y="17" fill="#E5E7EB" font-family="monospace" font-size="11" font-weight="bold">Python</text>
    <rect x="86" y="0" width="54" height="26" rx="13" fill="#111827" stroke="#374151"/><circle cx="100" cy="13" r="4" fill="#FF3B00"/><text x="110" y="17" fill="#E5E7EB" font-family="monospace" font-size="11" font-weight="bold">C</text>
    <rect x="150" y="0" width="84" height="26" rx="13" fill="#111827" stroke="#374151"/><circle cx="164" cy="13" r="4" fill="#10B981"/><text x="174" y="17" fill="#E5E7EB" font-family="monospace" font-size="11" font-weight="bold">Next.js</text>
    <rect x="244" y="0" width="84" height="26" rx="13" fill="#111827" stroke="#374151"/><circle cx="258" cy="13" r="4" fill="#A855F7"/><text x="268" y="17" fill="#E5E7EB" font-family="monospace" font-size="11" font-weight="bold">OpenCV</text>
  </g>
  <line x1="475" y1="32" x2="475" y2="208" stroke="#1F2937" stroke-width="1.5"/>
  <g transform="translate(500, 56)" font-family="monospace" font-size="13">
    <text x="0" y="0" fill="#9CA3AF">⚡ <tspan fill="#FFFFFF" font-weight="bold">10+</tspan> Shipped Systems</text>
    <text x="0" y="34" fill="#9CA3AF">🏆 <tspan fill="#FFFFFF" font-weight="bold">3rd Place</tspan> GDG Code Rush</text>
    <text x="0" y="68" fill="#9CA3AF">🚀 <tspan fill="#FFFFFF" font-weight="bold">SIH 2026</tspan> ANPR Team Lead</text>
    <text x="0" y="102" fill="#9CA3AF">🌐 <tspan fill="#FF3B00" font-weight="bold">priyanshu-19.pages.dev</tspan></text>
  </g>
  <rect x="780" y="25" width="185" height="190" rx="14" fill="#0A0A0A" stroke="#FF3B00" stroke-width="2"/>
  <rect x="780" y="25" width="185" height="190" rx="14" fill="url(#grid)"/>
  <image href="data:image/png;base64,$b64" x="780" y="25" width="185" height="190" preserveAspectRatio="xMidYMin slice" clip-path="url(#pic)"/>
</svg>
"@ | Out-File -Encoding utf8 public\header.svg

@"
<svg width="1000" height="175" viewBox="0 0 1000 175" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="2" width="996" height="171" rx="16" fill="#0B0F19" stroke="#1F2937" stroke-width="2"/>
  <text x="32" y="36" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700">Language Stack</text>
  <text x="968" y="36" fill="#6B7280" font-family="monospace" font-size="12" text-anchor="end">// stack_stats</text>
  <rect x="32" y="54" width="936" height="10" rx="5" fill="#1F2937"/>
  <rect x="32" y="54" width="390" height="10" rx="5" fill="#3B82F6"/>
  <rect x="422" y="54" width="240" height="10" rx="5" fill="#FF3B00"/>
  <rect x="662" y="54" width="190" height="10" rx="5" fill="#10B981"/>
  <rect x="852" y="54" width="116" height="10" rx="5" fill="#A855F7"/>
  <g transform="translate(32, 92)" font-family="monospace" font-size="13">
    <circle cx="6" cy="-4" r="5" fill="#3B82F6"/><text x="20" y="0" fill="#E5E7EB" font-weight="bold">Python</text><text x="160" y="0" fill="#9CA3AF">42%</text>
    <circle cx="266" cy="-4" r="5" fill="#FF3B00"/><text x="280" y="0" fill="#E5E7EB" font-weight="bold">C / Systems</text><text x="430" y="0" fill="#9CA3AF">26%</text>
    <circle cx="536" cy="-4" r="5" fill="#10B981"/><text x="550" y="0" fill="#E5E7EB" font-weight="bold">TypeScript / Next.js</text><text x="750" y="0" fill="#9CA3AF">20%</text>
    <circle cx="836" cy="-4" r="5" fill="#A855F7"/><text x="850" y="0" fill="#E5E7EB" font-weight="bold">AI / CV</text><text x="935" y="0" fill="#9CA3AF">12%</text>
  </g>
  <text x="32" y="142" fill="#6B7280" font-family="monospace" font-size="12">● KITS Ramtek &apos;29  •  YOLOv8 • FastAPI • OpenCV • Three.js • Raw C Sockets</text>
</svg>
"@ | Out-File -Encoding utf8 public\stack.svg

@"
<div align="center">

<a href="https://priyanshu-19.pages.dev/">
  <img src="./public/header.svg" width="100%" alt="Priyanshu Barapatre" />
</a>

<br />

<a href="https://priyanshu-19.pages.dev/">
  <img src="./public/stack.svg" width="100%" alt="Language Stack" />
</a>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>● <a href="https://priyanshu-19.pages.dev/">AIRNEST</a></strong><br />
      <sub>3D interactive air-quality &amp; weather engine in 22 Indian languages + TTS</sub><br /><br />
      <code>Next.js</code> <code>Three.js</code> <code>TypeScript</code>
    </td>
    <td width="50%" valign="top">
      <strong>● <a href="https://github.com/priyanshu19032007/Multi-State-ANPR-Surveillance-RTO-Trajectory-Engine-prototype">RTO TRAJECTORY ENGINE</a></strong><br />
      <sub>Multi-state ANPR vehicle tracking &amp; plate OCR pipeline (SIH &apos;26)</sub><br /><br />
      <code>YOLOv8</code> <code>ByteTrack</code> <code>FastAPI</code>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>● <a href="https://priyanshu-19.pages.dev/">RAKSHAK AI</a></strong><br />
      <sub>Smart city anomaly detection &amp; alert dispatch (3rd Place — GDG Code Rush)</sub><br /><br />
      <code>Python</code> <code>OpenCV</code> <code>Gemini API</code>
    </td>
    <td width="50%" valign="top">
      <strong>● <a href="https://priyanshu-19.pages.dev/">GRAPH SOCIAL ENGINE</a></strong><br />
      <sub>Multi-client HTTP server built from scratch on raw C sockets with BFS/DFS</sub><br /><br />
      <code>C</code> <code>Raw Sockets</code> <code>Graph Algorithms</code>
    </td>
  </tr>
</table>

<br />

<a href="https://priyanshu-19.pages.dev/">
  <img src="https://img.shields.io/badge/↗_LAUNCH_LIVE_PORTFOLIO-priyanshu--19.pages.dev-FF3B00?style=for-the-badge&logo=cloudflarepages&logoColor=white" alt="Live Portfolio" />
</a>

</div>
"@ | Out-File -Encoding utf8 README.md

git add public\header.svg public\stack.svg README.md
git commit -m "Add self-contained bento README with embedded portrait"
git push
