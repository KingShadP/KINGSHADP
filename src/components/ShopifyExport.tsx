import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Terminal } from 'lucide-react';
import { GlitchText } from './GlitchText';

const shopifyCSS = `/* ========================================================
   THE VERSE | AVARICE LUXURY DESIGN SYSTEM
   Shopify Custom CSS (base.css or theme.liquid)
   ======================================================== */

:root {
  /* Core Palette */
  --color-ks-base: #fdfdfd;       /* Off-White / Platinum */
  --color-ks-text: #050505;       /* Deep Onyx */
  --color-ks-accent: #93000a;     /* Oxblood */
  --color-ks-platinum: #c9c6c5;   /* Platinum */
  --color-ks-gold: #dcc57b;       /* Muted Gold */
  
  /* Typography */
  --font-heading-family: "Newsreader", serif;
  --font-body-family: "Inter", sans-serif;
  --font-mono-family: "JetBrains Mono", monospace;
  
  /* Spacing & Borders */
  --border-hairline: 0.5px solid rgba(0, 0, 0, 0.1);
}

body {
  background-color: var(--color-ks-base);
  color: var(--color-ks-text);
  font-family: var(--font-body-family);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, .h1, .h2 {
  font-family: var(--font-heading-family);
  font-weight: 300;
  letter-spacing: -0.02em;
}

/* Luxury Global Elements */
.luxury-label {
  font-family: var(--font-body-family);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.5em;
  color: var(--color-ks-text);
  opacity: 0.6;
}

/* Product Card - Avarice Style */
.card-wrapper {
  position: relative;
  background: white;
  border: var(--border-hairline);
  transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1);
  overflow: hidden;
}

.card-wrapper img {
  filter: grayscale(100%);
  mix-blend-mode: multiply;
  transition: all 1.2s ease;
  opacity: 0.9;
}

.card-wrapper:hover img {
  filter: grayscale(0%);
  opacity: 1;
  transform: scale(1.03);
}

.card-wrapper:hover {
  box-shadow: 0 40px 80px rgba(0,0,0,0.05);
}

/* Ghost Buttons */
.button, .btn {
  background: transparent;
  color: var(--color-ks-text);
  border: 1px solid var(--color-ks-text);
  font-family: var(--font-body-family);
  text-transform: uppercase;
  letter-spacing: 6px;
  font-size: 11px;
  padding: 20px 40px;
  transition: all 0.5s ease;
  cursor: pointer;
  border-radius: 0;
}

.button:hover, .btn:hover {
  background: var(--color-ks-text);
  color: white;
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
}

/* Accent Borders */
.border-accent {
  border-color: var(--color-ks-accent);
}
`;

const shopifyLuxury3DLiquid = `{% schema %}
{
  "name": "Luxury 3D Focal Object",
  "settings": [
    {
      "type": "text",
      "id": "model_url",
      "label": "GLB Model URL",
      "info": "Upload .glb to Content > Files and paste URL here"
    },
    {
      "type": "text",
      "id": "hdr_url",
      "label": "HDR Environment URL",
      "info": "Upload .hdr to Content > Files and paste URL here"
    },
    {
      "type": "range",
      "id": "exposure",
      "min": 0,
      "max": 2,
      "step": 0.1,
      "label": "Exposure",
      "default": 1
    }
  ],
  "presets": [{ "name": "Luxury 3D Focal Object" }]
}
{% endschema %}

<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js"></script>

<div class="luxury-3d-focal-section">
  <model-viewer 
    src="{{ section.settings.model_url | default: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb' }}"
    environment-image="{{ section.settings.hdr_url }}"
    auto-rotate 
    camera-controls 
    shadow-intensity="1"
    exposure="{{ section.settings.exposure }}"
    interaction-prompt="none"
    style="width: 100%; height: 600px; outline: none; background: transparent;"
  >
  </model-viewer>
  
  <div class="luxury-3d-labels">
    <span class="label">SCANNING ARCHIVE... [OK]</span>
    <span class="label">FOCAL POINT: {{ product.title | default: "ARTIFACT_RESERVE" }}</span>
  </div>
</div>

<style>
.luxury-3d-focal-section {
  position: relative;
  overflow: hidden;
  background: #fdfdfd;
  border-top: 1px solid rgba(0,0,0,0.05);
  border-bottom: 1px solid rgba(0,0,0,0.05);
}
.luxury-3d-labels {
  position: absolute;
  bottom: 60px;
  left: 60px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  pointer-events: none;
}
.luxury-3d-labels .label {
  font-family: "Inter", sans-serif;
  font-size: 9px;
  letter-spacing: 5px;
  color: rgba(0,0,0,0.3);
  text-transform: uppercase;
  font-weight: bold;
}
</style>
`;

const shopify3DDeveloperGuide = `/* ========================================================
   SHOPIFY 3D INTEGRATION STRATEGY (.GLB & .HDR)
   ======================================================== */

1. ASSET HOSTING (Native Shopify)
   - Go to: Shopify Admin > Content > Files.
   - Upload your .glb (3D Model) and .hdr (Environment Map).
   - Copy the 'Link' URL for each and paste into Theme Editor settings.

2. PRODUCT-SPECIFIC 3D MODELS (Metafields)
   - Go to: Settings > Custom Data > Products.
   - Add a definition: '3D Model' (Namespace: custom, Key: model_3d).
   - Type: File (Select 'List of files' or single).
   - In Liquid Section: 
     src="{{ product.metafields.custom.model_3d.value.url }}"

3. LIGHTING & ENVIRONMENT (.HDR)
   - Use the environment-image attribute in <model-viewer>.
   - For a 'Black Marble' look: Use a studio HDR with high contrast.
   - Increase 'exposure' to 1.5 in high-end themes for more brilliance.

4. THREE.JS CUSTOM BUNDLE (Advanced)
   - For complex animations/lighting:
   - Create a snippet 'three-js-luxury.liquid'.
   - Initialize renderer with alpha: true for transparent backgrounds.
   - Use GLTFLoader and RGBELoader for high-quality .hdr lighting.
`;

/* Tactical Data Elements */
.tactical-label {
  font-family: var(--font-mono-family);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--color-accent-gold);
  opacity: 0.7;
}

/* Off-White Identity Tag */
.identity-tag {
  background-color: var(--color-accent-tactical);
  color: #000;
  font-family: var(--font-body-family);
  font-weight: bold;
  font-size: 0.8rem;
  padding: 4px 12px;
  text-transform: uppercase;
  letter-spacing: 4px;
  transform: rotate(12deg);
  display: inline-block;
  box-shadow: 0 10px 20px rgba(255, 74, 0, 0.3);
}

/* Product Card - Anti-Template */
.card-wrapper {
  position: relative;
  border: var(--border-thin);
  background: black;
  transition: all 0.5s ease;
  cursor: crosshair;
}

.card-wrapper:hover {
  border-color: rgba(198, 184, 158, 0.5);
}

.card-wrapper img {
  filter: grayscale(100%) contrast(1.2);
  mix-blend-mode: screen;
  transition: all 1.5s ease;
  opacity: 0.6;
}

.card-wrapper:hover img {
  filter: grayscale(0%) contrast(1);
  opacity: 1;
  transform: scale(1.05); /* Slow zoom */
}

/* Crosshair Corners on Hover */
.card-wrapper::before,
.card-wrapper::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  border: 1px solid transparent;
  transition: all 0.3s;
  pointer-events: none;
  z-index: 2;
}

.card-wrapper:hover::before {
  top: 10px; left: 10px;
  border-top-color: var(--color-accent-gold);
  border-left-color: var(--color-accent-gold);
}

.card-wrapper:hover::after {
  bottom: 10px; right: 10px;
  border-bottom-color: var(--color-accent-tactical);
  border-right-color: var(--color-accent-tactical);
}

/* Buttons - Brutalist */
.button, .btn {
  background: transparent;
  color: var(--color-accent-gold);
  border: 1px solid var(--color-accent-gold);
  font-family: var(--font-mono-family);
  text-transform: uppercase;
  letter-spacing: 4px;
  font-size: 0.75rem;
  padding: 16px 32px;
  transition: all 0.4s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.button:hover, .btn:hover {
  background: var(--color-accent-gold);
  color: #000;
  box-shadow: 0 0 30px rgba(198, 184, 158, 0.3);
}

.button--primary {
  background: var(--color-accent-tactical);
  color: #000;
  border-color: var(--color-accent-tactical);
}

.button--primary:hover {
  background: #fff;
  border-color: #fff;
  box-shadow: 0 0 30px rgba(255, 74, 0, 0.6);
}

/* Glitch Animation for text */
@keyframes textGlitch {
  0% { transform: translate(0) }
  20% { transform: translate(-2px, 2px) }
  40% { transform: translate(-2px, -2px) }
  60% { transform: translate(2px, 2px) }
  80% { transform: translate(2px, -2px) }
  100% { transform: translate(0) }
}
.glitch-hover:hover {
  animation: textGlitch 0.2s linear infinite both;
  color: var(--color-accent-tactical);
}

/* --------------------------------------------------------
   PRODUCT CARDS | THE SANCTUM
   -------------------------------------------------------- */
.card-wrapper {
  background: var(--color-background);
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(198, 184, 158, 0.1);
  transition: all 0.5s ease;
}

.card-wrapper:hover {
  border-color: rgba(198, 184, 158, 0.4);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
}

.card__inner {
  position: relative;
  overflow: hidden;
  background: #050505;
}

.card__media img {
  filter: grayscale(100%) contrast(1.1);
  transition: filter 1s ease, transform 1.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.card-wrapper:hover .card__media img {
  filter: grayscale(0%);
  transform: scale(1.05);
}

.card__content {
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
}

.card-information__text {
  font-family: var(--font-mono-family, monospace);
  font-size: 0.85rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--color-accent-gold, #c6b89e);
  margin-bottom: 0.5rem;
}

.price {
  font-family: var(--font-mono-family, monospace);
  color: #ffffff;
  font-size: 1rem;
}

/* Tactical Crosshairs on Cards */
.card-wrapper::before,
.card-wrapper::after,
.card__inner::before,
.card__inner::after {
  content: '';
  position: absolute;
  width: 15px;
  height: 15px;
  border: 1px solid transparent;
  opacity: 0;
  transition: all 0.4s ease;
  z-index: 10;
  pointer-events: none;
}

.card-wrapper::before { top: 10px; left: 10px; border-top-color: var(--color-accent-gold); border-left-color: var(--color-accent-gold); }
.card-wrapper::after { top: 10px; right: 10px; border-top-color: var(--color-accent-gold); border-right-color: var(--color-accent-gold); }
.card__inner::before { bottom: 10px; left: 10px; border-bottom-color: var(--color-accent-gold); border-left-color: var(--color-accent-gold); }
.card__inner::after { bottom: 10px; right: 10px; border-bottom-color: var(--color-accent-gold); border-right-color: var(--color-accent-gold); }

.card-wrapper:hover::before,
.card-wrapper:hover::after,
.card-wrapper:hover .card__inner::before,
.card-wrapper:hover .card__inner::after {
  opacity: 1;
}

/* Data Overlay on Hover */
.tactical-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  transform: translateY(100%);
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  z-index: 5;
  border-top: 1px solid rgba(198, 184, 158, 0.2);
}

.card-wrapper:hover .tactical-overlay {
  transform: translateY(0);
}

.tactical-data-line {
  font-family: var(--font-mono-family, monospace);
  font-size: 0.65rem;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
}

.tactical-data-line span:last-child {
  color: var(--color-accent-tactical);
}
}`;

const shopifySchemaJSON = `  {
    "name": "The Verse Customization",
    "settings": [
      {
        "type": "header",
        "content": "Luxury Aesthetic"
      },
      {
        "type": "color",
        "id": "color_background",
        "label": "The Void (Base)",
        "default": "#050505"
      },
      {
        "type": "color",
        "id": "color_text",
        "label": "Platinum (Text)",
        "default": "#c9c6c5"
      },
      {
        "type": "color",
        "id": "color_accent_oxblood",
        "label": "Oxblood (Accent)",
        "default": "#93000a"
      },
      {
        "type": "color",
        "id": "color_highlight_gold",
        "label": "Muted Gold (Highlight)",
        "default": "#dcc57b"
      },
      {
        "type": "header",
        "content": "Avarice Typography"
      },
      {
        "type": "font_picker",
        "id": "font_heading",
        "label": "Heading Font (Serif)",
        "default": "newsreader_n3"
      },
      {
        "type": "font_picker",
        "id": "font_body",
        "label": "Body Font (Sans)",
        "default": "inter_n4"
      }
    ]
  }`;

const shopifyDataJSON = `{
  "current": {
    "type_body_font": "inter_n4",
    "type_heading_font": "newsreader_n3",
    "type_accent_font": "jetbrains_mono_n4",
    "type_size_paragraph": "16",
    "type_case_h1": "none",
    "type_case_h2": "none",
    "button_border_radius_primary": 0,
    "button_border_radius_secondary": 0,
    "color_schemes": {
      "scheme-1": {
        "settings": {
          "background": "#fdfdfd",
          "foreground_heading": "#050505",
          "foreground": "#050505",
          "primary": "#93000a",
          "primary_button_background": "#050505",
          "primary_button_text": "#fdfdfd",
          "secondary_button_background": "transparent",
          "secondary_button_text": "#050505",
          "secondary_button_border": "#050505"
        }
      },
      "scheme-2": {
        "settings": {
          "background": "#050505",
          "foreground_heading": "#fdfdfd",
          "foreground": "#c9c6c5",
          "primary": "#93000a",
          "primary_button_background": "#fdfdfd",
          "primary_button_text": "#050505",
          "secondary_button_background": "transparent",
          "secondary_button_text": "#fdfdfd",
          "secondary_button_border": "#fdfdfd"
        }
      }
    }
  }
}`;

const shopifyCursorJS = `<!-- THE VERSE | PRECISION TRACKING -->
<!-- Add this to theme.liquid before closing </body> tag -->
<div id="avarice-cursor-core"></div>
<div id="avarice-cursor-h-line"></div>
<div id="avarice-cursor-v-line"></div>

<style>
@media (pointer: fine) {
  body, a, button, [role="button"], input, select, textarea { cursor: none; }
}

#avarice-cursor-core {
  position: fixed; top: 0; left: 0;
  width: 2px; height: 2px; background: #93000a;
  pointer-events: none;
  z-index: 9999999;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
}

#avarice-cursor-h-line, #avarice-cursor-v-line {
  position: fixed;
  background: rgba(0, 0, 0, 0.1);
  pointer-events: none;
  z-index: 9999998;
  transition: background 0.3s;
}

#avarice-cursor-h-line { width: 100vw; height: 0.5px; left: 0; top: 0; transform: translateY(-50%); }
#avarice-cursor-v-line { height: 100vh; width: 0.5px; top: 0; left: 0; transform: translateX(-50%); }

.hovering #avarice-cursor-h-line, .hovering #avarice-cursor-v-line {
  background: rgba(147, 0, 10, 0.2);
}
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(pointer: coarse)').matches) return;

  const core = document.getElementById('avarice-cursor-core');
  const hLine = document.getElementById('avarice-cursor-h-line');
  const vLine = document.getElementById('avarice-cursor-v-line');

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    core.style.top = mouseY + 'px';
    core.style.left = mouseX + 'px';
    hLine.style.top = mouseY + 'px';
    vLine.style.left = mouseX + 'px';
  });

  document.querySelectorAll('a, button, input, select, textarea, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => { document.body.classList.add('hovering'); });
    el.addEventListener('mouseleave', () => { document.body.classList.remove('hovering'); });
  });
});
</script>`;

const shopifyScrambleJS = `<!-- THE VERSE | SCRAMBLE TEXT EFFECT -->
<!-- Add this to theme.liquid before closing </body> tag -->
<script>
class AvariceScramble {
  constructor(el) {
    this.el = el;
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*()_+{}|[]<>';
    this.originalText = el.innerText;
    this.duration = parseInt(el.dataset.scrambleDuration) || 1500;
    this.delay = parseInt(el.dataset.scrambleDelay) || 0;
    this.triggerOnHover = el.dataset.scrambleHover === 'true';
    this.isAnimating = false;
    this.triggerCount = 0;

    this.init();
  }

  init() {
    setTimeout(() => this.startAnimation(), this.delay);
    if (this.triggerOnHover) {
      this.el.addEventListener('mouseenter', () => {
        if (!this.isAnimating) this.startAnimation();
      });
    }
  }

  startAnimation() {
    let startTime;
    this.triggerCount++;
    const currentTrigger = this.triggerCount;
    this.isAnimating = true;

    const animate = (timestamp) => {
      if (this.triggerCount !== currentTrigger) return;
      if (!startTime) startTime = timestamp;
      
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / this.duration, 1);
      const revealIndex = Math.floor(progress * this.originalText.length);

      let result = '';
      for (let i = 0; i < this.originalText.length; i++) {
        if (i < revealIndex) {
          result += this.originalText[i];
        } else if (this.originalText[i] === ' ') {
          result += ' ';
        } else {
          result += this.chars[Math.floor(Math.random() * this.chars.length)];
        }
      }

      this.el.innerText = result;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this.el.innerText = this.originalText;
        this.isAnimating = false;
      }
    };

    requestAnimationFrame(animate);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.scramble-text').forEach(el => new AvariceScramble(el));
});
</script>
`;
<!-- Usage Example: -->
<!-- <h2 class="scramble-text" data-scramble-duration="2000" data-scramble-hover="true">MISSION CRITICAL</h2> -->`;

const shopifyLandingLiquid = `{% layout none %}
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ page.title }} | The Verse</title>
  <style>
    :root {
      --color-ks-base: #fdfdfd;
      --color-ks-text: #050505;
      --color-ks-accent: #93000a;
    }
    body {
      margin: 0; background: var(--color-ks-base); color: var(--color-ks-text);
      font-family: 'Inter', sans-serif; overflow-x: hidden;
    }
    
    .hero-layout {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px;
    }

    h1 {
      font-family: 'Newsreader', serif;
      font-size: 5rem;
      font-weight: 300;
      margin: 0 0 2rem 0;
      letter-spacing: -0.02em;
      text-align: center;
    }

    .btn {
      display: inline-block;
      background: transparent; color: var(--color-ks-text);
      border: 1px solid var(--color-ks-text);
      font-family: 'Inter', sans-serif; text-transform: uppercase;
      letter-spacing: 6px; font-size: 11px; padding: 24px 48px;
      transition: all 0.6s cubic-bezier(0.19, 1, 0.22, 1);
      text-decoration: none; cursor: pointer;
    }
    .btn:hover { background: var(--color-ks-text); color: #fff; transform: translateY(-4px); }

    .asset-display {
      width: 100%;
      max-width: 1200px;
      aspect-ratio: 16/9;
      background: #f8f8f8;
      margin-top: 80px;
      position: relative;
    }
  </style>
</head>
<body>
  <div class="hero-layout">
    <h1 class="animate-entrance">{{ page.title | default: "The Verse" }}</h1>
    <a href="/collections/all" class="btn">Enter The Collection</a>
    
    <div class="asset-display">
       <!-- 3D Object or Cinematic Image here -->
       <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.8; mix-blend-mode: multiply;">
    </div>
  </div>
</body>
</html>
`;

const shopifyAmbientJS = `<!-- THE VERSE | AMBIENT ATMOSPHERE -->
<!-- Add before closing </body> in theme.liquid -->
<canvas id="avarice-ambient-canvas" style="position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;opacity:0.4;mix-blend-mode:screen;"></canvas>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('avarice-ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const particles = [];
  const particleCount = 80;
  
  const luxuryPalette = ['rgba(201, 198, 197, 0.2)', 'rgba(147, 0, 10, 0.15)', 'rgba(5, 5, 5, 0.3)'];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.2 + 0.3,
      color: luxuryPalette[Math.floor(Math.random() * luxuryPalette.length)],
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3
    });
  }

  const loop = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = \`rgba(201, 198, 197, \${0.05 - dist/2400})\`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  };
  loop();
});
</script>`;

const shopifyMagneticJS = `<!-- THE VERSE | CINEMATIC INTERACTION -->
<!-- Add to theme.liquid before closing </body> -->
<script>
document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(pointer: coarse)').matches) return;
  
  const magneticEls = document.querySelectorAll('.magnetic, .btn, .button, a');

  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      el.style.transform = \`translate(\${x * 0.15}px, \${y * 0.15}px)\`;
      el.style.transition = 'transform 0.2s cubic-bezier(0.19, 1, 0.22, 1)';
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0px, 0px)';
      el.style.transition = 'transform 0.8s cubic-bezier(0.19, 1, 0.22, 1)';
    });
  });
});
</script>`;

const shopifyBootSequenceLiquid = `<!-- THE VERSE | INITIALIZATION -->
<!-- Place inside <body> right at the top in theme.liquid -->
<div id="avarice-boot-sequence" style="position:fixed;inset:0;background:#fdfdfd;z-index:99999999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#050505;font-family:serif;overflow:hidden;transition:opacity 0.8s ease-out;">
  <div style="text-align:center;max-width:600px;width:90%;font-size:14px;line-height:2;opacity:0.8;font-style:italic;">
    <div id="boot-log"></div>
    <div id="boot-cursor" style="display:inline-block;width:1px;height:24px;background:#93000a;animation:blink 1s infinite;vertical-align:middle;margin-top:-4px;"></div>
  </div>
</div>
<style>
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
</style>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const bootLines = [
    "AUTHENTICATING LINEAGE...",
    "ACCESSING THE VERSE ARCHIVES...",
    "PLATINUM CLEARANCE VERIFIED.",
    "WELCOME, EXALTED ONE."
  ];
  
  const bootLog = document.getElementById('boot-log');
  const bootScreen = document.getElementById('avarice-boot-sequence');
  let currentLine = 0;
  
  if(sessionStorage.getItem('avariceBooted')) {
    bootScreen.style.display = 'none';
    return;
  }
  
  const typeLine = () => {
    if (currentLine >= bootLines.length) {
      setTimeout(() => {
        bootScreen.style.opacity = '0';
        setTimeout(() => bootScreen.style.display = 'none', 800);
        sessionStorage.setItem('avariceBooted', 'true');
      }, 1000);
      return;
    }
    
    const div = document.createElement('div');
    div.innerText = bootLines[currentLine];
    bootLog.appendChild(div);
    currentLine++;
    
    setTimeout(typeLine, 600);
  };
  
  setTimeout(typeLine, 800);
});
</script>`;

const shopifyAcquisitionGridLiquid = `{% schema %}
{
  "name": "Luxury Acquisition Grid",
  "settings": [
    {
      "type": "collection",
      "id": "collection",
      "label": "Luxury Collection"
    }
  ],
  "presets": [
    {
      "name": "Luxury Acquisition Grid"
    }
  ]
}
{% endschema %}

<div class="avarice-acquisition-grid">
  {% for product in collections[section.settings.collection].products limit: 8 %}
    <a href="{{ product.url }}" class="avarice-card group">
      <div class="card-inner">
        <div class="card-image-wrap">
          <img src="{{ product.featured_image | img_url: '800x' }}" alt="{{ product.title }}" loading="lazy" decoding="async" class="card-img" />
        </div>
        <div class="card-data">
          <h3 class="product-title">{{ product.title }}</h3>
          <p class="product-price">{{ product.price | money }}</p>
        </div>
      </div>
    </a>
  {% endfor %}
</div>

<style>
.avarice-acquisition-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1px;
  background: rgba(0,0,0,0.05);
  border: 0.5px solid rgba(0,0,0,0.1);
  margin: 4rem auto;
  max-width: 1600px;
}
.avarice-card {
  background: #fff;
  color: #050505;
  text-decoration: none;
  position: relative;
  overflow: hidden;
  display: block;
  transition: all 0.8s ease;
}
.card-inner {
  padding: 3rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.card-image-wrap {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1/1.2;
  margin-bottom: 2.5rem;
  background: #fdfdfd;
}
.card-img {
  width: 100%; height: 100%; object-fit: cover;
  filter: grayscale(100%); mix-blend-mode: multiply;
  transition: transform 1.2s cubic-bezier(0.19, 1, 0.22, 1), filter 1.2s ease, opacity 1.2s ease;
  opacity: 0.8;
}
.avarice-card:hover .card-img {
  filter: grayscale(0%); transform: scale(1.04); opacity: 1;
}
.avarice-card:hover {
  box-shadow: 0 40px 80px rgba(0,0,0,0.05);
  z-index: 2;
}
.product-title {
  font-family: "Newsreader", serif;
  font-size: 1.2rem;
  font-weight: 300;
  margin: 0 0 0.5rem 0;
  color: #050505;
}
.product-price {
  font-family: "Inter", sans-serif;
  font-size: 0.7rem; color: rgba(0,0,0,0.4); margin: 0;
  text-transform: uppercase; letter-spacing: 2px;
}
</style>
`;

const shopifyDossierLiquid = `{% schema %}
{
  "name": "The Avarice Dossier",
  "settings": [
    { "type": "text", "id": "agent_id", "label": "Clearance Level", "default": "PLATINUM_ARCHIVE" },
    { "type": "image_picker", "id": "agent_image", "label": "Artifact/Agent Image" }
  ],
  "presets": [{ "name": "The Avarice Dossier" }]
}
{% endschema %}

<div class="avarice-dossier-page">
  <div class="dossier-grid">
    <div class="dossier-sidebar">
      <div class="id-photo">
        <img src="{{ section.settings.agent_image | img_url: '800x' | default: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=800&auto=format&fit=crop' }}" alt="Artifact Photo">
      </div>
      <div class="status-panel">
        <div class="status-item">
          <span class="label">LINEAGE:</span>
          <span class="value active">AUTHENTICATED</span>
        </div>
        <div class="status-item">
          <span class="label">RESTRICTION:</span>
          <span class="value">EXEMPTED</span>
        </div>
      </div>
    </div>
    
    <div class="dossier-main">
      <div class="header-block">
        <h2 class="animate-reveal">ARCHIVE // {{ section.settings.agent_id }}</h2>
        <p class="subtitle">CURIOSITY & ACQUISITION PROTOCOL</p>
      </div>
      
      <div class="data-section">
        <h3>ACQUISITION DATA</h3>
        <div class="data-grid">
          <div class="data-item"><span class="tag">ESTABLISHED</span><span class="val">MMXVIII</span></div>
          <div class="data-item"><span class="tag">SECTOR</span><span class="val">THE VERSE // VOID</span></div>
          <div class="data-item"><span class="tag">CLEARANCE</span><span class="val">OMNIPRESENT</span></div>
        </div>
      </div>

      <div class="text-block">
        <p>The Verse remains a singular destination for those who have transcended the mundane. Access to these archives is granted only through lineage or invitation. Every artifact within these walls is a testament to the pursuit of the absolute.</p>
      </div>
    </div>
  </div>
</div>

<style>
.avarice-dossier-page {
  background: #fdfdfd; color: #050505; padding: 120px 80px;
  font-family: "Inter", sans-serif;
  max-width: 1400px; margin: 0 auto;
}
.dossier-grid { display: grid; grid-template-columns: 400px 1fr; gap: 120px; }
.id-photo { 
  position: relative; border: 0.5px solid rgba(0,0,0,0.1); 
  aspect-ratio: 1; overflow: hidden; background: #f8f8f8;
}
.id-photo img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); mix-blend-mode: multiply; opacity: 0.8; transition: opacity 0.8s ease; }
.id-photo:hover img { opacity: 1; }
.status-panel { margin-top: 4rem; border-top: 0.5px solid rgba(0,0,0,0.1); padding-top: 2rem; }
.status-item { display: flex; justify-content: space-between; margin-bottom: 1rem; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; font-weight: 500; }
.status-item .value.active { color: #93000a; }
.header-block h2 { font-family: "Newsreader", serif; font-size: 4rem; font-weight: 300; color: #050505; margin: 0; letter-spacing: -0.02em; }
.header-block .subtitle { color: rgba(0,0,0,0.4); font-size: 11px; letter-spacing: 6px; margin-top: 1rem; text-transform: uppercase; }
.data-section { margin-top: 5rem; }
.data-section h3 { font-family: "Inter", sans-serif; font-size: 10px; letter-spacing: 4px; text-transform: uppercase; opacity: 0.3; margin-bottom: 2rem; }
.data-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4rem; }
.data-item { display: flex; flex-direction: column; border-left: 1px solid #93000a; padding-left: 2rem; transition: padding-left 0.4s ease; }
.data-item:hover { padding-left: 2.5rem; }
.data-item .tag { font-size: 9px; color: rgba(0,0,0,0.4); margin-bottom: 0.5rem; letter-spacing: 2px; }
.data-item .val { font-size: 12px; font-weight: 500; }
.text-block { margin-top: 5rem; line-height: 2.2; color: rgba(0,0,0,0.6); font-family: "Newsreader", serif; font-size: 1.2rem; font-style: italic; border-top: 0.5px solid rgba(0,0,0,0.05); padding-top: 3rem; }
@media (max-width: 1024px) {
  .avarice-dossier-page { padding: 80px 40px; }
  .dossier-grid { grid-template-columns: 1fr; gap: 60px; }
  .id-photo { max-width: 400px; margin: 0 auto; }
}
</style>
`;

const shopifyUplinkLiquid = `{% schema %}
{
  "name": "The Verse Uplink",
  "settings": [
    { "type": "text", "id": "system_name", "label": "System Identity", "default": "AVARICE_CONCIERGE" }
  ],
  "presets": [{ "name": "The Verse Uplink" }]
}
{% endschema %}

<div id="avarice-uplink" class="uplink-widget minimized">
  <div class="uplink-header" id="uplink-trigger">
    <div class="status-indicator"></div>
    <span class="header-text">SECURE UPLINK // {{ section.settings.system_name }}</span>
  </div>
  <div class="uplink-content">
    <div class="message-area" id="uplink-messages">
      <div class="msg system">CONNECTION_STABILIZED. ARCHIVE_FETCH_PENDING.</div>
    </div>
    <div class="input-area">
      <input type="text" placeholder="TYPE_CLEARANCE_KEY..." id="uplink-input">
    </div>
  </div>
</div>

<style>
.uplink-widget {
  position: fixed; bottom: 40px; right: 40px; 
  width: 340px; background: #fff; 
  border: 0.5px solid rgba(0,0,0,0.1); z-index: 10000;
  font-family: "Inter", sans-serif; transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1);
  box-shadow: 0 40px 100px rgba(0,0,0,0.05);
}
.uplink-widget.minimized { height: 50px; overflow: hidden; cursor: pointer; }
.uplink-widget.minimized:hover { transform: translateY(-5px); box-shadow: 0 40px 100px rgba(0,0,0,0.1); }
.uplink-header {
  padding: 0 2rem; height: 50px; display: flex; align-items: center; gap: 15px;
  background: #fdfdfd; cursor: pointer;
}
.header-text { font-size: 11px; letter-spacing: 5px; color: #050505; text-transform: uppercase; font-weight: 500; }
.status-indicator { width: 1px; height: 16px; background: #93000a; animation: blink 1.5s infinite; }
.uplink-content { height: 350px; display: flex; flex-direction: column; background: #fff; }
.message-area { flex: 1; padding: 2rem; overflow-y: auto; font-size: 12px; line-height: 1.8; color: rgba(0,0,0,0.5); font-style: italic; font-family: "Newsreader", serif; }
.msg.system { color: #050505; border-left: 1px solid #93000a; padding-left: 12px; margin-bottom: 2rem; font-family: "Inter", sans-serif; font-style: normal; font-size: 11px; letter-spacing: 1px; }
.input-area { border-top: 0.5px solid rgba(0,0,0,0.05); padding: 1.5rem; }
.input-area input {
  width: 100%; background: transparent; border: none; color: #050505;
  font-family: inherit; font-size: 11px; outline: none; letter-spacing: 4px; text-transform: uppercase;
}
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('uplink-trigger');
  const widget = document.getElementById('avarice-uplink');
  const input = document.getElementById('uplink-input');
  const messages = document.getElementById('uplink-messages');

  if(!trigger || !widget) return;

  trigger.addEventListener('click', () => widget.classList.toggle('minimized'));

  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && input.value) {
      const msg = document.createElement('div');
      msg.style.marginBottom = '2rem';
      msg.style.fontSize = '11px';
      msg.style.letterSpacing = '2px';
      msg.innerHTML = \`<span style="color:rgba(0,0,0,0.3)">> \${input.value}</span>\`;
      messages.appendChild(msg);
      
      const response = document.createElement('div');
      response.className = 'msg system';
      response.innerText = 'CREDENTIALS_REJECTED. LINEAGE_NOT_VERIFIED.';
      setTimeout(() => {
        messages.appendChild(response);
        messages.scrollTop = messages.scrollHeight;
      }, 600);
      
      input.value = '';
    }
  });
});
</script>
`;

const shopifyGlobeLiquid = `{% schema %}
{
  "name": "Luxury Globe Architecture",
  "settings": [
    { "type": "color", "id": "globe_color", "label": "Architecture Color", "default": "#050505" }
  ],
  "presets": [{ "name": "Luxury Globe Architecture" }]
}
{% endschema %}

<div class="avarice-globe-section">
  <canvas id="avarice-globe-canvas"></canvas>
  <div class="globe-overlay">
    <div class="data-tag">GLOBAL_ARCHIVE_MAPPING: ACTIVE</div>
    <div class="coord-readout">LOCATION: THE_VERSE_CORE</div>
  </div>
</div>

<style>
.avarice-globe-section {
  position: relative; height: 85vh; min-height: 600px;
  background: #fdfdfd; overflow: hidden;
  border-top: 0.5px solid rgba(0,0,0,0.05);
  border-bottom: 0.5px solid rgba(0,0,0,0.05);
}
#avarice-globe-canvas { width: 100%; height: 100%; cursor: crosshair; filter: opacity(0.8); }
.globe-overlay {
  position: absolute; top: 80px; left: 80px;
  font-family: "Inter", sans-serif; color: #050505;
}
.data-tag { font-size: 10px; letter-spacing: 6px; margin-bottom: 12px; border-left: 1px solid #93000a; padding-left: 20px; text-transform: uppercase; font-weight: bold; }
.coord-readout { font-size: 9px; opacity: 0.3; letter-spacing: 4px; text-transform: uppercase; }
</style>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.avarice-globe-section');
  const canvas = document.getElementById('avarice-globe-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);

  const geometry = new THREE.IcosahedronGeometry(2.2, 5);
  const material = new THREE.MeshBasicMaterial({ 
    color: '{{ section.settings.globe_color }}', 
    wireframe: true, 
    transparent: true, 
    opacity: 0.08 
  });
  const globe = new THREE.Mesh(geometry, material);
  scene.add(globe);

  // Add subtle dots
  const ptsGeom = new THREE.BufferGeometry();
  const ptsArr = [];
  for(let i=0; i<300; i++) {
    const r = 2.25;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos((Math.random() * 2) - 1);
    ptsArr.push(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
  }
  ptsGeom.setAttribute('position', new THREE.Float32BufferAttribute(ptsArr, 3));
  const ptsMat = new THREE.PointsMaterial({ color: '#93000a', size: 0.015, transparent: true, opacity: 0.5 });
  const points = new THREE.Points(ptsGeom, ptsMat);
  scene.add(points);

  camera.position.z = 6;

  const animate = () => {
    requestAnimationFrame(animate);
    globe.rotation.y += 0.0015;
    globe.rotation.x += 0.0005;
    points.rotation.y += 0.0015;
    points.rotation.x += 0.0005;
    renderer.render(scene, camera);
  };
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
});
</script>
`;

const shopifyInstructions = `INTEGRATION PROTOCOL [THE VERSE]

WARNING: ALWAYS DUPLICATE YOUR THEME BEFORE OVERRIDING CORE FILES.

[1] BASE_CSS
- Navigate: Online Store > Themes > [...] > Edit Code
- Locate: Assets > base.css (or theme.css)
- Action: Paste the base.css payload at the very bottom of the file.

[2] SETTINGS_SCHEMA (Simple Placement)
- Locate: Config > settings_schema.json
- Action: Scroll to the VERY TOP of the file. You will see an opening bracket \`[\`.
- Paste our Schema payload right after that first \`[\` bracket.
- IMPORTANT: Make sure to add a comma \`,\` immediately after the closing brace \`}\` of our payload, before the next section begins.

[3] 3D FOCAL OBJECT (.glb / .hdr)
- Navigate: Sections > Add a new section > select 'Liquid'
- Name it: "luxury-3d-focal"
- Action: Paste the 3D Focal Object payload.
- In Theme Editor: Upload your .glb asset and .hdr environment to Shopify files, then paste the URLs into the section settings.

[4] INTERACTIVE SCRIPTS (CURSOR, SCRAMBLE, AMBIENT, MAGNETIC)
- Locate: Layout > theme.liquid
- Action: Scroll to the absolute bottom. Paste all JS payloads immediately before the closing </body> tag.

[5] INITIALIZATION (PRELOADER)
- Locate: Layout > theme.liquid
- Action: Find the opening <body> tag. Paste the Verse Initialization Liquid immediately after it.

[6] LUXURY ACQUISITION GRID
- Navigate: Sections > Add a new section > select 'Liquid'
- Name it: "luxury-acquisition-grid"
- Action: Add "Luxury Acquisition Grid" to any page!

[7] FULL LANDING PAGE
- Navigate: Templates > Add a new template > select 'page' > select 'Liquid'
- Name it 'the-verse' (creates page.the-verse.liquid).
- Action: Delete default code and paste the "Landing Page (Liquid)" payload.`;

export function ShopifyExport({ onClose }: { onClose: () => void }) {
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedData, setCopiedData] = useState(false);
  const [copied3D, setCopied3D] = useState(false);
  const [copied3DGuide, setCopied3DGuide] = useState(false);
  const [copiedCursor, setCopiedCursor] = useState(false);
  const [copiedScramble, setCopiedScramble] = useState(false);
  const [copiedAmbient, setCopiedAmbient] = useState(false);
  const [copiedMagnetic, setCopiedMagnetic] = useState(false);
  const [copiedBootSequence, setCopiedBootSequence] = useState(false);
  const [copiedAcquisitionGrid, setCopiedAcquisitionGrid] = useState(false);
  const [copiedLanding, setCopiedLanding] = useState(false);
  const [copiedDossier, setCopiedDossier] = useState(false);
  const [copiedUplink, setCopiedUplink] = useState(false);
  const [copiedGlobe, setCopiedGlobe] = useState(false);
  const [copiedInstructions, setCopiedInstructions] = useState(false);

  const copyToClipboard = (text: string, type: 'css' | 'schema' | 'data' | '3d' | '3d-guide' | 'cursor' | 'scramble' | 'ambient' | 'magnetic' | 'boot sequence' | 'acquisition grid' | 'landing' | 'dossier' | 'uplink' | 'globe' | 'instructions') => {
    navigator.clipboard.writeText(text);
    if (type === 'css') {
      setCopiedCSS(true);
      setTimeout(() => setCopiedCSS(false), 2000);
    } else if (type === 'schema') {
      setCopiedSchema(true);
      setTimeout(() => setCopiedSchema(false), 2000);
    } else if (type === 'data') {
      setCopiedData(true);
      setTimeout(() => setCopiedData(false), 2000);
    } else if (type === '3d') {
      setCopied3D(true);
      setTimeout(() => setCopied3D(false), 2000);
    } else if (type === '3d-guide') {
      setCopied3DGuide(true);
      setTimeout(() => setCopied3DGuide(false), 2000);
    } else if (type === 'cursor') {
      setCopiedCursor(true);
      setTimeout(() => setCopiedCursor(false), 2000);
    } else if (type === 'scramble') {
      setCopiedScramble(true);
      setTimeout(() => setCopiedScramble(false), 2000);
    } else if (type === 'ambient') {
      setCopiedAmbient(true);
      setTimeout(() => setCopiedAmbient(false), 2000);
    } else if (type === 'magnetic') {
      setCopiedMagnetic(true);
      setTimeout(() => setCopiedMagnetic(false), 2000);
    } else if (type === 'boot sequence') {
      setCopiedBootSequence(true);
      setTimeout(() => setCopiedBootSequence(false), 2000);
    } else if (type === 'acquisition grid') {
      setCopiedAcquisitionGrid(true);
      setTimeout(() => setCopiedAcquisitionGrid(false), 2000);
    } else if (type === 'landing') {
      setCopiedLanding(true);
      setTimeout(() => setCopiedLanding(false), 2000);
    } else if (type === 'dossier') {
      setCopiedDossier(true);
      setTimeout(() => setCopiedDossier(false), 2000);
    } else if (type === 'uplink') {
      setCopiedUplink(true);
      setTimeout(() => setCopiedUplink(false), 2000);
    } else if (type === 'globe') {
      setCopiedGlobe(true);
      setTimeout(() => setCopiedGlobe(false), 2000);
    } else {
      setCopiedInstructions(true);
      setTimeout(() => setCopiedInstructions(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
      animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
      exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12 bg-black/80"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 20 }}
        className="bg-white border border-black/10 w-full max-w-[1200px] h-[90vh] flex flex-col relative shadow-[0_40px_120px_rgba(0,0,0,0.1)]"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-black to-transparent opacity-10" />
        
        <div className="p-6 md:p-10 border-b border-black/5 flex justify-between items-center bg-[#fdfdfd]">
          <div className="flex items-center gap-4">
            <Terminal className="w-5 h-5 text-black/40" />
            <h2 className="font-serif text-2xl tracking-widest uppercase text-black">
               Shopify Export Payload
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-black/20 hover:text-black hover:bg-black/5 transition-all duration-300 hover:scale-110 active:scale-95 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#f8f8f8]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-black/5 p-[1px]">
            {/* Instructions Module */}
            <div className="bg-white flex flex-col h-[400px] overflow-hidden relative group md:col-span-2 lg:col-span-3 border-b border-black/5">
              <div className="p-4 border-b border-black/5 flex justify-between items-center bg-black/5">
                <span className="font-mono text-[10px] tracking-[4px] text-black/80 uppercase font-bold">Integration Protocol</span>
                <button 
                  onClick={() => copyToClipboard(shopifyInstructions, 'instructions')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-black/50 hover:text-white hover:bg-black border border-transparent hover:border-black transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedInstructions ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                  {copiedInstructions ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-white">
                <pre className="font-mono text-[11px] text-black/70 leading-loose">
                  <code>{shopifyInstructions}</code>
                </pre>
              </div>
            </div>

            {/* CSS Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#c6b89e] uppercase">base.css</span>
                <button 
                  onClick={() => copyToClipboard(shopifyCSS, 'css')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#c6b89e]/50 hover:text-black hover:bg-[#c6b89e] border border-transparent hover:border-[#c6b89e] hover:shadow-[0_0_15px_rgba(198,184,158,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedCSS ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedCSS ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#c6b89e]/80 leading-relaxed">
                  <code>{shopifyCSS}</code>
                </pre>
              </div>
            </div>

                {/* 3D Integration Module */}
                <div className="bg-white flex flex-col h-[400px] overflow-hidden relative group border border-black/10">
                  <div className="p-4 border-b border-black/10 flex justify-between items-center bg-white">
                    <span className="font-mono text-[10px] tracking-[4px] text-black uppercase">3D Focal Object (Liquid)</span>
                    <button 
                      onClick={() => copyToClipboard(shopifyLuxury3DLiquid, '3d')}
                      className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-black/50 hover:text-white hover:bg-black border border-transparent hover:border-black transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                    >
                      {copied3D ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                      {copied3D ? 'COPIED' : 'COPY'}
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                    <pre className="font-mono text-[11px] text-black leading-relaxed">
                      <code>{shopifyLuxury3DLiquid}</code>
                    </pre>
                  </div>
                </div>

                {/* 3D Developer Guide */}
                <div className="bg-white flex flex-col h-[400px] overflow-hidden relative group border border-black/10">
                  <div className="p-4 border-b border-black/10 flex justify-between items-center bg-white">
                    <span className="font-mono text-[10px] tracking-[4px] text-red-600 uppercase font-bold">3D Setup Guide (Manual)</span>
                    <button 
                      onClick={() => copyToClipboard(shopify3DDeveloperGuide, '3d guide')}
                      className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-red-600/50 hover:text-white hover:bg-red-600 border border-transparent hover:border-red-600 transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                    >
                      {copied3DGuide ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3" />}
                      {copied3DGuide ? 'COPIED' : 'COPY'}
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                    <pre className="font-mono text-[11px] text-black leading-relaxed">
                      <code>{shopify3DDeveloperGuide}</code>
                    </pre>
                  </div>
                </div>

                {/* Schema JSON Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#ff4a00] uppercase">settings_schema.json</span>
                <button 
                  onClick={() => copyToClipboard(shopifySchemaJSON, 'schema')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#ff4a00]/50 hover:text-black hover:bg-[#ff4a00] border border-transparent hover:border-[#ff4a00] hover:shadow-[0_0_15px_rgba(255,74,0,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedSchema ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedSchema ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#ff4a00]/80 leading-relaxed">
                  <code>{shopifySchemaJSON}</code>
                </pre>
              </div>
            </div>

            {/* Data JSON Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-white/70 uppercase">settings_data.json</span>
                <button 
                  onClick={() => copyToClipboard(shopifyDataJSON, 'data')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-white/50 hover:text-black hover:bg-white border border-transparent hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedData ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedData ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-white/60 leading-relaxed">
                  <code>{shopifyDataJSON}</code>
                </pre>
              </div>
            </div>

            {/* Custom Cursor JS Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-green-400 uppercase">Cursor JS</span>
                <button 
                  onClick={() => copyToClipboard(shopifyCursorJS, 'cursor')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-green-400/50 hover:text-black hover:bg-green-400 border border-transparent hover:border-green-400 hover:shadow-[0_0_15px_rgba(74,222,128,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedCursor ? <Check className="w-3 h-3 text-white mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedCursor ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-green-400/80 leading-relaxed">
                  <code>{shopifyCursorJS}</code>
                </pre>
              </div>
            </div>

            {/* Scramble Text Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#ff4a00] uppercase">Scramble Effect JS</span>
                <button 
                  onClick={() => copyToClipboard(shopifyScrambleJS, 'scramble')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#ff4a00]/50 hover:text-black hover:bg-[#ff4a00] border border-transparent hover:border-[#ff4a00] hover:shadow-[0_0_15px_rgba(255,74,0,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedScramble ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedScramble ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#ff4a00]/80 leading-relaxed">
                  <code>{shopifyScrambleJS}</code>
                </pre>
              </div>
            </div>

            {/* Ambient Matrix Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#c6b89e] uppercase">Ambient Canvas JS</span>
                <button 
                  onClick={() => copyToClipboard(shopifyAmbientJS, 'ambient')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#c6b89e]/50 hover:text-black hover:bg-[#c6b89e] border border-transparent hover:border-[#c6b89e] hover:shadow-[0_0_15px_rgba(198,184,158,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedAmbient ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedAmbient ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#c6b89e]/80 leading-relaxed">
                  <code>{shopifyAmbientJS}</code>
                </pre>
              </div>
            </div>

            {/* Magnetic Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-white/80 uppercase">Magnetic Buttons JS</span>
                <button 
                  onClick={() => copyToClipboard(shopifyMagneticJS, 'magnetic')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-white/50 hover:text-black hover:bg-white border border-transparent hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedMagnetic ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedMagnetic ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-white/60 leading-relaxed">
                  <code>{shopifyMagneticJS}</code>
                </pre>
              </div>
            </div>

            {/* Boot Sequence Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#ff4a00] uppercase">Boot Sequence (Liquid)</span>
                <button 
                  onClick={() => copyToClipboard(shopifyBootSequenceLiquid, 'boot sequence')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#ff4a00]/50 hover:text-black hover:bg-[#ff4a00] border border-transparent hover:border-[#ff4a00] hover:shadow-[0_0_15px_rgba(255,74,0,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedBootSequence ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedBootSequence ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#ff4a00]/80 leading-relaxed">
                  <code>{shopifyBootSequenceLiquid}</code>
                </pre>
              </div>
            </div>

            {/* Acquisition Grid Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#c6b89e] uppercase">Acquisition Grid (Liquid)</span>
                <button 
                  onClick={() => copyToClipboard(shopifyAcquisitionGridLiquid, 'acquisition grid')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#c6b89e]/50 hover:text-black hover:bg-[#c6b89e] border border-transparent hover:border-[#c6b89e] hover:shadow-[0_0_15px_rgba(198,184,158,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedAcquisitionGrid ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedAcquisitionGrid ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#c6b89e]/80 leading-relaxed">
                  <code>{shopifyAcquisitionGridLiquid}</code>
                </pre>
              </div>
            </div>

            {/* Landing Page Liquid Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#c6b89e] uppercase">Landing Page (Liquid)</span>
                <button 
                  onClick={() => copyToClipboard(shopifyLandingLiquid, 'landing')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#c6b89e]/50 hover:text-black hover:bg-[#c6b89e] border border-transparent hover:border-[#c6b89e] hover:shadow-[0_0_15px_rgba(198,184,158,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedLanding ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedLanding ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#c6b89e]/80 leading-relaxed">
                  <code>{shopifyLandingLiquid}</code>
                </pre>
              </div>
            </div>

            {/* Dossier Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#c6b89e] uppercase">Dossier Template (Liquid)</span>
                <button 
                  onClick={() => copyToClipboard(shopifyDossierLiquid, 'dossier')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#c6b89e]/50 hover:text-black hover:bg-[#c6b89e] border border-transparent hover:border-[#c6b89e] hover:shadow-[0_0_15px_rgba(198,184,158,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedDossier ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedDossier ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#c6b89e]/80 leading-relaxed">
                  <code>{shopifyDossierLiquid}</code>
                </pre>
              </div>
            </div>

            {/* Uplink Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-[#ff4a00] uppercase">Uplink Concierge (Liquid)</span>
                <button 
                  onClick={() => copyToClipboard(shopifyUplinkLiquid, 'uplink')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-[#ff4a00]/50 hover:text-black hover:bg-[#ff4a00] border border-transparent hover:border-[#ff4a00] hover:shadow-[0_0_15px_rgba(255,74,0,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedUplink ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedUplink ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-[#ff4a00]/80 leading-relaxed">
                  <code>{shopifyUplinkLiquid}</code>
                </pre>
              </div>
            </div>

            {/* Globe Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#0a0a0a]">
                <span className="font-mono text-[10px] tracking-[4px] text-green-400 uppercase">Tactical Globe (Liquid)</span>
                <button 
                  onClick={() => copyToClipboard(shopifyGlobeLiquid, 'globe')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-green-400/50 hover:text-black hover:bg-green-400 border border-transparent hover:border-green-400 hover:shadow-[0_0_15px_rgba(74,222,128,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedGlobe ? <Check className="w-3 h-3 text-white mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedGlobe ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <pre className="font-mono text-[11px] text-green-400/80 leading-relaxed">
                  <code>{shopifyGlobeLiquid}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}
