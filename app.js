// Anniversary website for Khushi
// Envelope opens → postcard rises → music plays

const startScreen = document.getElementById('startScreen');
const envelopeFlap = document.getElementById('envelopeFlap');
const heartSeal = document.getElementById('heartSeal');
const postcardContainer = document.getElementById('postcardContainer');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const heartsBg = document.getElementById('heartsBg');

let musicPlaying = false;
let musicIndicator = null;
let ytFrame = null;

// Create floating hearts
function createFloatingHearts() {
  const hearts = ['💜', '💗', '💕', '✨', '💜'];
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (12 + Math.random() * 18) + 'px';
    heart.style.animationDuration = (6 + Math.random() * 8) + 's';
    heartsBg.appendChild(heart);
    setTimeout(() => heart.remove(), 14000);
  }, 800);
}

// Create sparkle burst
function createSparkles(x, y, count) {
  count = count || 12;
  for (let i = 0; i < count; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    const angle = (Math.PI * 2 * i) / count;
    const distance = 40 + Math.random() * 80;
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
    sparkle.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
    sparkle.style.background = ['#d4a574', '#e8a0bf', '#9b59b6', '#f5f0e8'][Math.floor(Math.random() * 4)];
    sparkle.style.width = (3 + Math.random() * 5) + 'px';
    sparkle.style.height = sparkle.style.width;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1200);
  }
}

// Music
function createMusicIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'music-indicator';
  indicator.innerHTML = '<div class="music-bars"><div class="music-bar"></div><div class="music-bar"></div><div class="music-bar"></div><div class="music-bar"></div></div><span>All My Love — Coldplay</span>';
  indicator.addEventListener('click', toggleMusic);
  document.body.appendChild(indicator);
  musicIndicator = indicator;
  setTimeout(function() { indicator.classList.add('visible'); }, 100);
}

function toggleMusic() {
  if (musicPlaying) {
    if (ytFrame) { ytFrame.remove(); ytFrame = null; }
    musicPlaying = false;
    musicIndicator.querySelector('.music-bars').classList.add('paused');
  } else {
    playMusicEmbed();
    musicIndicator.querySelector('.music-bars').classList.remove('paused');
  }
}

function playMusicEmbed() {
  ytFrame = document.createElement('iframe');
  ytFrame.style.cssText = 'position:fixed;bottom:-300px;left:-300px;width:1px;height:1px;opacity:0;pointer-events:none;';
  ytFrame.allow = 'autoplay';
  ytFrame.src = 'https://www.youtube.com/embed/kPbgyat1K5Y?autoplay=1&loop=1&playlist=kPbgyat1K5Y&controls=0&showinfo=0&rel=0';
  document.body.appendChild(ytFrame);
  musicPlaying = true;
}

function playMusic() {
  playMusicEmbed();
  createMusicIndicator();
}

// Main sequence
function startSequence() {
  startScreen.classList.add('hidden');
  createFloatingHearts();
  
  // Play music after user click
  setTimeout(function() { playMusic(); }, 300);
  
  // Step 1: Break the seal
  setTimeout(function() {
    heartSeal.classList.add('hidden');
    var rect = heartSeal.getBoundingClientRect();
    createSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
  }, 600);
  
  // Step 2: Open the flap
  setTimeout(function() {
    envelopeFlap.classList.add('opened');
  }, 1200);
  
  // Step 3: Show postcard peeking up
  setTimeout(function() {
    postcardContainer.style.opacity = '1';
    postcardContainer.classList.add('rising');
  }, 2600);
  
  // Step 4: Move postcard out of envelope to body, then animate to center
  setTimeout(function() {
    // Get envelope rect for reference
    var envRect = envelopeWrapper.getBoundingClientRect();
    var pcRect = postcardContainer.getBoundingClientRect();
    
    // Remove from envelope and add to body
    postcardContainer.classList.remove('rising');
    postcardContainer.remove();
    document.body.appendChild(postcardContainer);
    
    // Position it where it was (fixed position)
    postcardContainer.style.position = 'fixed';
    postcardContainer.style.left = pcRect.left + 'px';
    postcardContainer.style.top = pcRect.top + 'px';
    postcardContainer.style.width = pcRect.width + 'px';
    postcardContainer.style.height = pcRect.height + 'px';
    postcardContainer.style.transform = 'none';
    postcardContainer.style.zIndex = '50';
    postcardContainer.style.opacity = '1';
    postcardContainer.style.aspectRatio = 'auto';
    
    // Fade the envelope
    envelopeWrapper.classList.add('faded');
    
    // Add glow
    var glow = document.createElement('div');
    glow.className = 'glow-ring';
    document.body.appendChild(glow);
    setTimeout(function() { glow.classList.add('visible'); }, 50);
    
    // Force a reflow before animating
    postcardContainer.offsetHeight;
    
    // Now animate to center
    setTimeout(function() {
      var targetW = Math.min(window.innerWidth * 0.88, 700);
      var targetH = targetW / (1380 / 880); // match postcard aspect ratio
      if (targetH > window.innerHeight * 0.85) {
        targetH = window.innerHeight * 0.85;
        targetW = targetH * (1380 / 880);
      }
      var targetL = (window.innerWidth - targetW) / 2;
      var targetT = (window.innerHeight - targetH) / 2;
      
      postcardContainer.style.transition = 'left 1.2s cubic-bezier(0.16, 1, 0.3, 1), top 1.2s cubic-bezier(0.16, 1, 0.3, 1), width 1.2s cubic-bezier(0.16, 1, 0.3, 1), height 1.2s cubic-bezier(0.16, 1, 0.3, 1), border-radius 1.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
      postcardContainer.style.left = targetL + 'px';
      postcardContainer.style.top = targetT + 'px';
      postcardContainer.style.width = targetW + 'px';
      postcardContainer.style.height = targetH + 'px';
      postcardContainer.style.borderRadius = '8px';
      postcardContainer.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5), 0 0 80px rgba(139,95,191,0.15)';
      
      // Sparkles
      setTimeout(function() {
        createSparkles(window.innerWidth / 2, window.innerHeight / 2, 20);
      }, 800);
    }, 200);
    
  }, 4600);
}

startScreen.addEventListener('click', startSequence);

// Preload
var preload = new Image();
preload.src = './assets/postcard_opt.jpg';
