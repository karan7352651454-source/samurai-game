// game.js - Idle 5 frame animation test
const c = document.getElementById('c');
const ctx = c.getContext('2d');
function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);

// Load 5 idle frames
const idleFrames = [];
for(let i = 1; i <= 5; i++) {
  const img = new Image();
  img.src = `idle${i}.png`;
  idleFrames.push(img);
}

let currentFrame = 0;
let frameTimer = 0;

function loop() {
  ctx.clearRect(0, 0, c.width, c.height);
  
  // Dark background
  ctx.fillStyle = '#0a0407';
  ctx.fillRect(0, 0, c.width, c.height);
  
  // Animation - every 8 frames change
  frameTimer++;
  if(frameTimer > 8) {
    currentFrame = (currentFrame + 1) % idleFrames.length;
    frameTimer = 0;
  }
  
  const img = idleFrames[currentFrame];
  if(img && img.complete) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const h = 200;
    const w = (img.width / img.height) * h;
    ctx.drawImage(img, c.width/2 - w/2, c.height/2 - h/2, w, h);
  }
  
  requestAnimationFrame(loop);
}
loop();
