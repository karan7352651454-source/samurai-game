// physics.js - Player Physics, Movement, Jump

const player = {
  x: 150, y: 0, vy: 0, vx: 0,
  onGround: true, facing: 1,
  state: 'idle',
  hp: 100,
  animFrame: 0,
  animTimer: 0,
  atkTimer: 0,
  flash: 0
};

const GRAVITY = 0.9;
const JUMP_FORCE = -16;
const MOVE_SPEED = 4.5;

function updatePhysics(keys, c, cameraX) {
  if (player.state !== 'attack') {
    if (keys.left) { player.x -= MOVE_SPEED; player.facing = -1; player.state = 'run'; }
    else if (keys.right) { player.x += MOVE_SPEED; player.facing = 1; player.state = 'run'; }
    else { player.state = 'idle'; }
  }

  if (!player.onGround) {
    player.vy += GRAVITY;
    player.y -= player.vy;
    if (player.y <= 0) {
      player.y = 0; player.vy = 0; player.onGround = true; player.state = 'idle';
    } else {
      player.state = player.vy < 0 ? 'jump' : 'fall';
    }
  }

  if (player.atkTimer > 0) {
    player.atkTimer--;
    if (player.atkTimer === 0) player.state = 'idle';
  }
  if (player.flash > 0) player.flash--;
  player.x = Math.max(60, Math.min(3000 - 60, player.x));
}

function playerJump() {
  if (player.onGround && player.state !== 'attack') {
    player.vy = JUMP_FORCE; player.onGround = false; player.state = 'jump';
  }
}

function playerAttack() {
  if (player.atkTimer <= 0) { player.atkTimer = 25; player.state = 'attack'; }
}
