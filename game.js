// game.js - Main loop with 5 separate images + smooth animation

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
document.getElementById('jumpBtn').addEventListener('mousedown', e=>{e.preventDefault(); playerJump();});
document.getElementById('atkBtn').addEventListener('touchstart', e=>{e.preventDefault(); playerAttack();});
document.getElementById('atkBtn').addEventListener('mousedown', e=>{e.preventDefault(); playerAttack();});

// Load 5 Images
const imgs = {};
['idle','run','jump','fall','attack'].forEach(name => {
  const img = new Image();
  img.src = name + '.png';
  imgs[name] = img;
});

let cameraX = 0;
const GROUND_OFFSET = 70;

// Smooth animation variables
let animTime = 0;

function drawPlayer() {
  const gy = c.height - GROUND_OFFSET;
  const screenX = player.x - cameraX;
  const screenY = gy - player.y;

  ctx.save();
  ctx.translate(screenX, screenY);

  // Ground shadow
  if(!player.onGround) {
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(0, player.y, 30, 8, 0, 0, Math.PI*2); ctx.fill();
  }

  if(player.facing < 0) ctx.scale(-1, 1);

  // Choose image based on state
  const img = imgs[player.state] || imgs.idle;
  
  if(img && img.complete) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    
    // Animation: idle breathing, run bob
    let bobY = 0;
    let tilt = 0;
    
    if(player.state === 'idle') {
      bobY = Math.sin(animTime * 2) * 2;
    } else if(player.state === 'run') {
      bobY = Math.abs(Math.sin(animTime * 10)) * -4;
      tilt = Math.sin(animTime * 10) * 0.03;
    } else if(player.state === 'attack') {
      tilt = (1 - player.atkTimer / 25) * 0.2;
    }
    
    ctx.rotate(tilt);
    
    const h = 200;
    const w = (img.width / img.height) * h;
    
    // Attack lunge
    let offsetX = 0;
    if(player.state === 'attack') {
      offsetX = Math.sin((25 - player.atkTimer) * 0.3) * 15;
    }
    
    ctx.drawImage(img, -w/2 + offsetX, -h + 8 + bobY, w, h);
  } else {
    // Fallback
    ctx.fillStyle = '#0a0a0f';
    ctx.beginPath(); ctx.arc(0, -60, 15, 0, Math.PI*2); ctx.fill();
    ctx.fillRect(-15, -50, 30, 50);
  }

  // Attack slash effect
  if(player.state === 'attack') {
    const prog = 1 - (player.atkTimer / 25);
    ctx.strokeStyle = `rgba(255,30,60,${1-prog})`;
    ctx.lineWidth = 10;
    ctx.shadowColor = '#ff1744';
    ctx.shadowBlur = 25;
    ctx.beginPath();
    ctx.arc(40, -90, 70, -1.5 + prog*2.5, 0.5 + prog*2.5);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  ctx.restore();
}

function loop() {
  animTime += 0.016;
  
  updatePhysics(keys, c, cameraX);
  
  const targetCam = player.x - c.width * 0.35;
  cameraX += (targetCam - cameraX) * 0.1;
  cameraX = Math.max(0, Math.min(3000 - c.width, cameraX));
  
  drawBackground(ctx, c, cameraX);
  drawPlayer();
  
  // HP bar
  ctx.fillStyle = '#000'; ctx.fillRect(20, 20, 160, 16);
  ctx.fillStyle = '#00e5ff'; ctx.fillRect(22, 22, player.hp * 1.56, 12);
  
  requestAnimationFrame(loop);
}

loop();
