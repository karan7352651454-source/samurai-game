// game.js - Main loop, spritesheet animation

const c = document.getElementById('c');
const ctx = c.getContext('2d');
function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);

const keys = {left:false, right:false};
function bind(id, down, up) {
  const el = document.getElementById(id);
  el.addEventListener('touchstart', e=>{e.preventDefault(); down();});
  el.addEventListener('touchend', e=>{e.preventDefault(); up();});
  el.addEventListener('mousedown', e=>{e.preventDefault(); down();});
  el.addEventListener('mouseup', e=>{e.preventDefault(); up();});
}
bind('leftBtn', ()=>keys.left=true, ()=>keys.left=false);
bind('rightBtn', ()=>keys.right=true, ()=>keys.right=false);
document.getElementById('jumpBtn').addEventListener('touchstart', e=>{e.preventDefault(); playerJump();});
document.getElementById('atkBtn').addEventListener('touchstart', e=>{e.preventDefault(); playerAttack();});

const sheet = new Image();
sheet.src = 'samurai_sheet.png';
let sheetLoaded = false;
sheet.onload = () => { sheetLoaded = true; };

let cameraX = 0;
const GROUND_OFFSET = 70;

// Sprite frame coords (approximate — adjust later if needed)
const FRAMES = {
  idle: {sx: 480, sy: 30, sw: 90, sh: 180},
  run:  {sx: 900, sy: 30, sw: 90, sh: 180},
  jump: {sx: 740, sy: 250, sw: 90, sh: 180},
  fall: {sx: 1000, sy: 250, sw: 90, sh: 180},
  attack: {sx: 500, sy: 470, sw: 150, sh: 160}
};

function drawPlayer() {
  const gy = c.height - GROUND_OFFSET;
  const screenX = player.x - cameraX;
  const screenY = gy - player.y;

  ctx.save();
  ctx.translate(screenX, screenY);

  if (!player.onGround) {
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(0, player.y, 30, 8, 0, 0, Math.PI*2); ctx.fill();
  }
  if (player.facing < 0) ctx.scale(-1, 1);

  if (sheetLoaded) {
    const f = FRAMES[player.state] || FRAMES.idle;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const destH = 200;
    const destW = (f.sw / f.sh) * destH;
    ctx.drawImage(sheet, f.sx, f.sy, f.sw, f.sh, -destW/2, -destH + 10, destW, destH);
  } else {
    ctx.fillStyle = '#0a0a0f';
    ctx.beginPath(); ctx.arc(0, -60, 15, 0, Math.PI*2); ctx.fill();
    ctx.fillRect(-15, -50, 30, 50);
  }
  ctx.restore();
}

function loop() {
  updatePhysics(keys, c, cameraX);
  const targetCam = player.x - c.width * 0.35;
  cameraX += (targetCam - cameraX) * 0.1;
  cameraX = Math.max(0, Math.min(3000 - c.width, cameraX));
  drawBackground(ctx, c, cameraX);
  drawPlayer();
  ctx.fillStyle = '#000'; ctx.fillRect(20, 20, 160, 16);
  ctx.fillStyle = '#00e5ff'; ctx.fillRect(22, 22, player.hp * 1.56, 12);
  requestAnimationFrame(loop);
}
loop();
