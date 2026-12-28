// background.js - Blood Moon Anime Background

function drawBackground(ctx, c, cameraX) {
  const GROUND_OFFSET = 70;
  const gy = c.height - GROUND_OFFSET;
  const WORLD_WIDTH = 3000;

  // 1. Sky
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, '#0a0407');
  grad.addColorStop(0.5, '#24080c');
  grad.addColorStop(1, '#080507');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // 2. Red Clouds
  ctx.fillStyle = 'rgba(180,20,30,0.18)';
  for (let i = 0; i < 6; i++) {
    const cx = (c.width*0.15 + i*c.width*0.7 - cameraX*0.12) % (c.width*3);
    ctx.beginPath();
    ctx.ellipse(cx, c.height*0.28, 190, 45, 0, 0, Math.PI*2);
    ctx.fill();
  }

  // 3. Blood Moon
  const mx = c.width*0.65 - cameraX*0.04;
  const my = c.height*0.35;
  const mr = Math.min(c.width, c.height)*0.22;
  ctx.fillStyle = '#e6192e';
  ctx.shadowColor = '#ff1744';
  ctx.shadowBlur = 70;
  ctx.beginPath();
  ctx.arc(mx, my, mr, 0, Math.PI*2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // 4. Far Mountains
  ctx.fillStyle = '#12070a';
  const mOffset = -(cameraX * 0.25) % (c.width * 1.5);
  for (let r = 0; r < 2; r++) {
    const ox = mOffset + r * c.width * 1.5;
    ctx.beginPath();
    ctx.moveTo(ox, c.height);
    ctx.lineTo(ox + c.width*0.18, c.height*0.45);
    ctx.lineTo(ox + c.width*0.35, c.height*0.75);
    ctx.lineTo(ox + c.width*0.55, c.height*0.5);
    ctx.lineTo(ox + c.width*0.8, c.height*0.75);
    ctx.lineTo(ox + c.width*1.1, c.height*0.55);
    ctx.lineTo(ox + c.width*1.5, c.height);
    ctx.closePath();
    ctx.fill();
  }

  // 5. Ground
  ctx.fillStyle = '#050204';
  ctx.fillRect(0, gy, c.width, GROUND_OFFSET);
  ctx.strokeStyle = '#4a1218';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, gy);
  ctx.lineTo(c.width, gy);
  ctx.stroke();

  // 6. Lava Cracks
  ctx.strokeStyle = 'rgba(255,23,68,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < WORLD_WIDTH; i += 120) {
    const sx = i - cameraX;
    if (sx > -100 && sx < c.width + 100) {
      ctx.beginPath();
      ctx.moveTo(sx, gy + 10);
      ctx.lineTo(sx + 50, gy + 30);
      ctx.stroke();
    }
  }
}
