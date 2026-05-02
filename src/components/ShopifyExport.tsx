import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Terminal } from 'lucide-react';
import { GlitchText } from './GlitchText';

const shopifyCSS = `/* ========================================================
   THE SANCTUM | TACTICAL ESPIONAGE THEME
   Shopify Custom CSS (base.css or theme.liquid)
   ======================================================== */

:root {
  /* Core Palette */
  --color-background: #020202;
  --color-foreground: #ffffff;
  --color-accent-gold: #c6b89e;
  --color-accent-tactical: #ff4a00;
  
  /* Typography */
  --font-heading-family: "Playfair Display", serif; /* Replace with your desired serif */
  --font-body-family: "Inter", sans-serif;
  --font-mono-family: "JetBrains Mono", monospace;
  
  /* Spacing & Borders */
  --border-thin: 1px solid rgba(198, 184, 158, 0.2);
  --border-tactical: 1px solid rgba(255, 74, 0, 0.4);
}

body {
  background-color: var(--color-background);
  color: var(--color-foreground);
  font-family: var(--font-body-family);
  overflow-x: hidden;
}

h1, h2, h3, h4, h5, h6, .h1, .h2, .h3 {
  font-family: var(--font-heading-family);
  text-transform: uppercase;
  letter-spacing: -0.05em;
  font-weight: 300;
}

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
    "name": "The Sanctum Customization",
    "settings": [
      {
        "type": "header",
        "content": "Tactical Colors"
      },
      {
        "type": "color",
        "id": "color_background",
        "label": "Background",
        "default": "#020202"
      },
      {
        "type": "color",
        "id": "color_text",
        "label": "Text",
        "default": "#ffffff"
      },
      {
        "type": "color",
        "id": "color_accent_gold",
        "label": "Accent Gold",
        "default": "#c6b89e"
      },
      {
        "type": "color",
        "id": "color_accent_tactical",
        "label": "Accent Tactical",
        "default": "#ff4a00"
      },
      {
        "type": "header",
        "content": "Tactical Typography"
      },
      {
        "type": "font_picker",
        "id": "font_heading",
        "label": "Heading Font",
        "default": "playfair_display_n4"
      },
      {
        "type": "font_picker",
        "id": "font_body",
        "label": "Body Font",
        "default": "inter_n3"
      }
    ]
  }`;

const shopifyDataJSON = `{
  "current": {
    "color_background": "#020202",
    "color_text": "#ffffff",
    "color_accent_gold": "#c6b89e",
    "color_accent_tactical": "#ff4a00",
    "font_heading": "playfair_display_n4",
    "font_body": "inter_n3"
  }
}`;

const shopifyCursorJS = `<!-- THE SANCTUM | CUSTOM CURSOR -->
<!-- Add this to theme.liquid before closing </body> tag -->
<div id="sanctum-cursor-core"></div>
<div id="sanctum-cursor-ring">
  <div class="line top-line"></div>
  <div class="line bottom-line"></div>
  <div class="line left-line"></div>
  <div class="line right-line"></div>
</div>
<div id="sanctum-cursor-coords">
   <span class="dot"></span>
   <span id="coord-text">[0 x 0]</span>
</div>

<style>
@media (pointer: fine) {
  body, a, button, [role="button"], input, select, textarea { cursor: none; }
}

#sanctum-cursor-core {
  position: fixed; top: 0; left: 0;
  width: 4px; height: 4px; background: #ff4a00;
  border-radius: 2px; pointer-events: none;
  mix-blend-mode: screen; box-shadow: 0 0 15px #ff4a00;
  transform: translate(-50%, -50%); z-index: 9999999;
  transition: opacity 0.3s, transform 0.05s linear;
}

#sanctum-cursor-ring {
  position: fixed; top: 0; left: 0;
  width: 50px; height: 50px;
  border: 1px solid rgba(198, 184, 158, 0.3); border-radius: 50%;
  pointer-events: none; mix-blend-mode: difference;
  transform: translate(-50%, -50%); z-index: 9999;
  transition: width 0.3s, height 0.3s, border-color 0.3s, background 0.3s, transform 0.15s ease-out;
}

#sanctum-cursor-ring.hovering {
  width: 60px; height: 60px;
  border-color: rgba(255, 74, 0, 0.8);
  background: rgba(255, 74, 0, 0.2);
  box-shadow: 0 0 20px rgba(255, 74, 0, 0.4);
}

#sanctum-cursor-ring.clicking { width: 30px; height: 30px; }

.line { position: absolute; background: rgba(198, 184, 158, 0.8); transition: background 0.3s; }
#sanctum-cursor-ring.hovering .line { background: #ff4a00; }

.top-line { width: 2px; height: 6px; top: -3px; left: 50%; transform: translateX(-50%); }
.bottom-line { width: 2px; height: 6px; bottom: -3px; left: 50%; transform: translateX(-50%); }
.left-line { width: 6px; height: 2px; left: -3px; top: 50%; transform: translateY(-50%); }
.right-line { width: 6px; height: 2px; right: -3px; top: 50%; transform: translateY(-50%); }

#sanctum-cursor-coords {
  position: fixed; top: 24px; left: 24px;
  color: rgba(255, 74, 0, 0.8); font-family: monospace; font-size: 9px;
  text-transform: uppercase; letter-spacing: 3px;
  pointer-events: none; z-index: 9999999;
  display: flex; align-items: center; gap: 8px; transition: opacity 0.3s;
}

#sanctum-cursor-coords .dot {
  width: 4px; height: 4px; background: #ff4a00;
  border-radius: 50%; box-shadow: 0 0 8px #ff4a00; animation: pulse 2s infinite;
}

@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
</style>

<script>
document.addEventListener('DOMContentLoaded', () => {
  if (matchMedia('(pointer: coarse)').matches) return; // Ignore mobile

  const core = document.getElementById('sanctum-cursor-core');
  const ring = document.getElementById('sanctum-cursor-ring');
  const coords = document.getElementById('sanctum-cursor-coords');
  const coordText = document.getElementById('coord-text');

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    core.style.transform = \`translate(calc(-50% + \${mouseX}px), calc(-50% + \${mouseY}px))\`;
    coordText.textContent = \`[\${Math.round(mouseX)} x \${Math.round(mouseY)}]\`;
  });

  const loop = () => {
    ringX += (mouseX - ringX) * 0.2; ringY += (mouseY - ringY) * 0.2;
    ring.style.transform = \`translate(calc(-50% + \${ringX}px), calc(-50% + \${ringY}px))\`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup', () => ring.classList.remove('clicking'));

  document.querySelectorAll('a, button, input, select, textarea, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.classList.add('hovering'); core.style.opacity = '0'; coords.style.opacity = '0'; });
    el.addEventListener('mouseleave', () => { ring.classList.remove('hovering'); core.style.opacity = '1'; coords.style.opacity = '1'; });
  });
});
</script>`;

const shopifyScrambleJS = `<!-- THE SANCTUM | SCRAMBLE TEXT EFFECT -->
<!-- Add this to theme.liquid before closing </body> tag -->
<script>
class SanctumScramble {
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
  document.querySelectorAll('.scramble-text').forEach(el => new SanctumScramble(el));
});
</script>

<!-- Usage Example: -->
<!-- <h2 class="scramble-text" data-scramble-duration="2000" data-scramble-hover="true">MISSION CRITICAL</h2> -->`;

const shopifyLandingLiquid = `{% layout none %}
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ page.title }} | The Sanctum</title>
  <style>
    :root {
      --color-background: #020202;
      --color-foreground: #ffffff;
      --color-accent-gold: #c6b89e;
      --color-accent-tactical: #ff4a00;
      --border-thin: 1px solid rgba(198, 184, 158, 0.2);
    }
    body {
      margin: 0; background: #000; color: #fff;
      font-family: 'Inter', sans-serif; overflow-x: hidden;
    }
    
    /* Noise Overlay */
    .noise-overlay {
      position: fixed; inset: 0; z-index: 50; pointer-events: none;
      opacity: 0.03; mix-blend-mode: screen;
      background-image: url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E");
    }

    /* Video Background */
    .bg-video {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      object-fit: cover; z-index: 0; opacity: 0.4; mix-blend-mode: color-dodge;
      filter: sepia(100%) hue-rotate(330deg) saturate(200%) contrast(1.2) brightness(0.6);
      transform: scale(1.1); animation: heartbeat 10s infinite;
    }
    @keyframes heartbeat { 0%, 100% { transform: scale(1.1); filter: brightness(0.6); } 50% { transform: scale(1.15); filter: brightness(0.7); } }

    /* UI Layout */
    .sanctum-layout {
      position: relative; z-index: 10; min-height: 100vh;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 2rem;
    }

    .glass-panel {
      border: var(--border-thin);
      background: rgba(0,0,0,0.4);
      backdrop-filter: blur(16px);
      padding: 3rem;
      max-width: 800px;
      width: 100%;
      text-align: center;
      position: relative;
    }

    /* Crosshairs */
    .crosshair { position: absolute; width: 20px; height: 20px; border: 1px solid transparent; }
    .crosshair-tl { top: -1px; left: -1px; border-top-color: var(--color-accent-gold); border-left-color: var(--color-accent-gold); }
    .crosshair-tr { top: -1px; right: -1px; border-top-color: var(--color-accent-gold); border-right-color: var(--color-accent-gold); }
    .crosshair-bl { bottom: -1px; left: -1px; border-bottom-color: var(--color-accent-gold); border-left-color: var(--color-accent-gold); }
    .crosshair-br { bottom: -1px; right: -1px; border-bottom-color: var(--color-accent-gold); border-right-color: var(--color-accent-gold); }

    .identity-tag {
      background-color: var(--color-accent-tactical); color: #000;
      font-weight: bold; font-size: 0.8rem; padding: 4px 12px;
      text-transform: uppercase; letter-spacing: 4px;
      transform: rotate(12deg); display: inline-block;
      box-shadow: 0 10px 20px rgba(255, 74, 0, 0.3);
      position: absolute; top: -15px; right: 20px;
    }

    h1 { font-family: 'Playfair Display', serif; font-size: 4rem; text-transform: uppercase; margin: 0 0 1rem 0; letter-spacing: -0.05em; font-weight: 300; }
    p { font-family: 'JetBrains Mono', monospace; color: var(--color-accent-gold); text-transform: uppercase; letter-spacing: 0.1em; line-height: 1.6; font-size: 0.85rem; margin-bottom: 2rem; }
    
    .btn {
      display: inline-block;
      background: transparent; color: var(--color-accent-gold);
      border: 1px solid var(--color-accent-gold);
      font-family: 'JetBrains Mono', monospace; text-transform: uppercase;
      letter-spacing: 4px; font-size: 0.75rem; padding: 16px 32px;
      transition: all 0.4s ease; text-decoration: none; cursor: pointer;
    }
    .btn:hover { background: var(--color-accent-gold); color: #000; box-shadow: 0 0 30px rgba(198, 184, 158, 0.3); }

    /* Text Scramble Setup */
    .scramble-text { display: inline-block; }
  </style>
</head>
<body>
  <div class="noise-overlay"></div>
  
  <!-- High-Resolution Luxury Asset URL -->
  <video class="bg-video" autoplay loop muted playsinline preload="metadata" poster="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop">
    <source src="https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-luxury-car-driving-through-the-city-at-night-41832-large.mp4" type="video/mp4">
  </video>

  <div class="sanctum-layout">
    <div class="glass-panel">
      <div class="crosshair crosshair-tl"></div>
      <div class="crosshair crosshair-tr"></div>
      <div class="crosshair crosshair-bl"></div>
      <div class="crosshair crosshair-br"></div>
      
      <div class="identity-tag">IDENTITY</div>
      
      <h1 class="scramble-text" data-scramble-duration="2000">{{ page.title | default: "THE SANCTUM" }}</h1>
      <p class="scramble-text" data-scramble-duration="3000" data-scramble-delay="500">
        {{ page.content | strip_html | default: "TACTICAL ESPIONAGE OPERATIONS.<br>AWAITING CLEARANCE. PROCEED WITH CAUTION." }}
      </p>
      
      <a href="/collections/all" class="btn">ACCESS ARCHIVES</a>
    </div>
  </div>

  <!-- Include the Scramble JS script here -->
  <script>
    // Adaptive Loading: Only play video on fast connections
    document.addEventListener('DOMContentLoaded', () => {
      const video = document.querySelector('.bg-video');
      if (video && navigator.connection) {
        const conn = navigator.connection;
        if (conn.saveData || (conn.effectiveType && ['2g', '3g'].includes(conn.effectiveType))) {
          video.remove(); // Fallback to poster in CSS/Poster attribute
        }
      }
    });

    class SanctumScramble {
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
      document.querySelectorAll('.scramble-text').forEach(el => new SanctumScramble(el));
    });
  </script>
</body>
</html>
`;

const shopifyAmbientJS = `<!-- THE SANCTUM | AMBIENT MATRIX BACKGROUND -->
<!-- Add before closing </body> in theme.liquid -->
<canvas id="sanctum-ambient-canvas" style="position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;opacity:0.6;mix-blend-mode:screen;"></canvas>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('sanctum-ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const particles = [];
  const particleCount = 100;
  
  const tacticalColors = ['rgba(198, 184, 158, 0.4)', 'rgba(255, 74, 0, 0.3)', 'rgba(50, 50, 50, 0.5)'];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5 + 0.5,
      color: tacticalColors[Math.floor(Math.random() * tacticalColors.length)],
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5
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

        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = \`rgba(198, 184, 158, \${0.1 - dist/1000})\`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  };
  loop();
});
</script>`;

const shopifyMagneticJS = `<!-- THE SANCTUM | MAGNETIC BUTTONS -->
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
      
      el.style.transform = \`translate(\${x * 0.2}px, \${y * 0.2}px)\`;
      el.style.transition = 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0px, 0px)';
      el.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });
  });
});
</script>`;

const shopifyBootSequenceLiquid = `<!-- THE SANCTUM | BOOT SEQUENCE -->
<!-- Place inside <body> right at the top in theme.liquid -->
<div id="sanctum-boot-sequence" style="position:fixed;inset:0;background:#020202;z-index:99999999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ff4a00;font-family:monospace;overflow:hidden;transition:opacity 0.8s ease-out;">
  <div style="text-align:left;max-width:600px;width:90%;font-size:12px;line-height:1.5;opacity:0.8;word-wrap:break-word;">
    <div id="boot-log"></div>
    <div id="boot-cursor" style="display:inline-block;width:8px;height:14px;background:#ff4a00;animation:blink 1s infinite;vertical-align:middle;margin-top:-2px;"></div>
  </div>
</div>
<style>
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
</style>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const bootLines = [
    "INITIALIZING SANCTUM PROTOCOL v1.0.0...",
    "ESTABLISHING SECURE CONNECTION...",
    "VERIFYING TACTICAL IDENTITY...",
    "LOADING ACQUISITION GRID...",
    "INJECTING THEME ASSETS [SUCCESS]",
    "ACCESS GRANTED."
  ];
  
  const bootLog = document.getElementById('boot-log');
  const bootScreen = document.getElementById('sanctum-boot-sequence');
  let currentLine = 0;
  
  if(sessionStorage.getItem('sanctumBooted')) {
    bootScreen.style.display = 'none';
    return;
  }
  
  const typeLine = () => {
    if (currentLine >= bootLines.length) {
      setTimeout(() => {
        bootScreen.style.opacity = '0';
        setTimeout(() => bootScreen.style.display = 'none', 800);
        sessionStorage.setItem('sanctumBooted', 'true');
      }, 500);
      return;
    }
    
    const div = document.createElement('div');
    div.innerText = bootLines[currentLine];
    bootLog.appendChild(div);
    currentLine++;
    
    setTimeout(typeLine, Math.random() * 200 + 100);
  };
  
  setTimeout(typeLine, 300);
});
</script>`;

const shopifyAcquisitionGridLiquid = `{% schema %}
{
  "name": "Acquisition Grid",
  "settings": [
    {
      "type": "collection",
      "id": "collection",
      "label": "Tactic Collection"
    }
  ],
  "presets": [
    {
      "name": "Acquisition Grid"
    }
  ]
}
{% endschema %}

<div class="sanctum-acquisition-grid">
  {% for product in collections[section.settings.collection].products limit: 8 %}
    <a href="{{ product.url }}" class="sanctum-card group">
      <div class="card-inner">
        <div class="card-image-wrap">
          <img src="{{ product.featured_image | img_url: '800x' }}" alt="{{ product.title }}" loading="lazy" decoding="async" class="card-img" />
        </div>
        <div class="card-data">
          <h3 class="product-title scramble-text" data-scramble-hover="true">{{ product.title }}</h3>
          <p class="product-price">{{ product.price | money }}</p>
        </div>
        <div class="crosshair-corners">
          <span class="crosshair tl"></span><span class="crosshair tr"></span>
          <span class="crosshair bl"></span><span class="crosshair br"></span>
        </div>
      </div>
    </a>
  {% endfor %}
</div>

<style>
.sanctum-acquisition-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1px;
  background: var(--border-thin);
  border: var(--border-thin);
  margin: 2rem auto;
  max-width: 1400px;
}
.sanctum-card {
  background: var(--color-background);
  color: var(--color-foreground);
  text-decoration: none;
  position: relative;
  overflow: hidden;
  display: block;
}
.card-inner {
  padding: 2rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}
.card-image-wrap {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/5;
  margin-bottom: 2rem;
  background: #050505;
}
.card-img {
  width: 100%; height: 100%; object-fit: cover;
  filter: grayscale(100%); transition: transform 1s ease, filter 1s ease;
}
.sanctum-card:hover .card-img {
  filter: grayscale(0%); transform: scale(1.05);
}
.product-title {
  font-family: var(--font-mono-family, monospace);
  font-size: 0.8rem; letter-spacing: 0.2rem;
  text-transform: uppercase; margin: 0 0 0.5rem 0;
  color: var(--color-accent-gold, #c6b89e);
}
.product-price {
  font-family: var(--font-mono-family, monospace);
  font-size: 1rem; color: #fff; margin: 0;
}
.crosshair-corners span {
  position: absolute; width: 10px; height: 10px;
  border: 1px solid transparent; opacity: 0; transition: all 0.3s;
}
.sanctum-card:hover .crosshair-corners span { opacity: 1; }
.tl { top: 10px; left: 10px; border-top-color: var(--color-accent-tactical); border-left-color: var(--color-accent-tactical); }
.tr { top: 10px; right: 10px; border-top-color: var(--color-accent-tactical); border-right-color: var(--color-accent-tactical); }
.bl { bottom: 10px; left: 10px; border-bottom-color: var(--color-accent-tactical); border-left-color: var(--color-accent-tactical); }
.br { bottom: 10px; right: 10px; border-bottom-color: var(--color-accent-tactical); border-right-color: var(--color-accent-tactical); }
</style>
`;

const shopifyInstructions = `INTEGRATION PROTOCOL [SHOPIFY]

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

[3] SETTINGS_DATA (Simple Placement)
- Locate: Config > settings_data.json
- Action: Find the "current" object and replace the color and font values with the ones provided. DO NOT delete the whole file.

[4] INTERACTIVE SCRIPTS (CURSOR, SCRAMBLE, AMBIENT, MAGNETIC)
- Locate: Layout > theme.liquid
- Action: Scroll to the absolute bottom. Paste all 4 JS payloads immediately before the closing </body> tag.

[5] BOOT SEQUENCE (PRELOADER)
- Locate: Layout > theme.liquid
- Action: Find the opening <body> tag. Paste the Boot Sequence Liquid immediately after it.

[6] ACQUISITION GRID SECTION
- Navigate: Sections > Add a new section > select 'Liquid'
- Name it: "acquisition-grid"
- Action: Paste the entire Acquisition Grid payload. Go to your Theme Editor and add "Acquisition Grid" to any page!

[7] FULL LANDING PAGE
- Navigate: Templates > Add a new template > select 'page' > select 'Liquid'
- Name it 'the-sanctum' (creates page.the-sanctum.liquid).
- Action: YES, delete EVERY line of the default code generated by Shopify. The file should be completely empty. THEN, paste the entire "Landing Page (Liquid)" payload.`;

export function ShopifyExport({ onClose }: { onClose: () => void }) {
  const [copiedCSS, setCopiedCSS] = useState(false);
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [copiedData, setCopiedData] = useState(false);
  const [copiedCursor, setCopiedCursor] = useState(false);
  const [copiedScramble, setCopiedScramble] = useState(false);
  const [copiedAmbient, setCopiedAmbient] = useState(false);
  const [copiedMagnetic, setCopiedMagnetic] = useState(false);
  const [copiedBootSequence, setCopiedBootSequence] = useState(false);
  const [copiedAcquisitionGrid, setCopiedAcquisitionGrid] = useState(false);
  const [copiedLanding, setCopiedLanding] = useState(false);
  const [copiedInstructions, setCopiedInstructions] = useState(false);

  const copyToClipboard = (text: string, type: 'css' | 'schema' | 'data' | 'cursor' | 'scramble' | 'ambient' | 'magnetic' | 'boot sequence' | 'acquisition grid' | 'landing' | 'instructions') => {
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
        className="bg-[#020202] border border-[#c6b89e]/20 w-full max-w-[1200px] h-[90vh] flex flex-col relative shadow-[0_0_100px_rgba(0,0,0,1)] ring-1 ring-[#ff4a00]/20"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff4a00] to-transparent opacity-50" />
        
        <div className="p-6 md:p-10 border-b border-[#c6b89e]/10 flex justify-between items-center bg-black/40">
          <div className="flex items-center gap-4">
            <Terminal className="w-5 h-5 text-[#ff4a00]" />
            <h2 className="font-serif text-2xl tracking-widest uppercase text-white">
               <GlitchText text="Shopify Export Payload" />
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-[#c6b89e]/50 hover:text-[#ff4a00] hover:bg-[#ff4a00]/10 hover:shadow-[0_0_15px_rgba(255,74,0,0.3)] border border-transparent hover:border-[#ff4a00]/30 transition-all duration-300 hover:scale-110 active:scale-95 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#c6b89e]/10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px]">
            {/* Instructions Module */}
            <div className="bg-[#050505] flex flex-col h-[400px] overflow-hidden relative group md:col-span-2 lg:col-span-3 border-b border-[#c6b89e]/10">
              <div className="p-4 border-b border-[#c6b89e]/10 flex justify-between items-center bg-[#ff4a00]/5">
                <span className="font-mono text-[10px] tracking-[4px] text-white uppercase font-bold">Integration Protocol</span>
                <button 
                  onClick={() => copyToClipboard(shopifyInstructions, 'instructions')}
                  className="flex items-center gap-2 font-mono text-[9px] tracking-[2px] text-white/50 hover:text-black hover:bg-white border border-transparent hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-pointer px-3 py-1.5 rounded-sm active:scale-95"
                >
                  {copiedInstructions ? <Check className="w-3 h-3 text-green-400 mix-blend-difference" /> : <Copy className="w-3 h-3" />}
                  {copiedInstructions ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6 bg-black">
                <pre className="font-mono text-[11px] text-white/90 leading-loose">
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
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}
