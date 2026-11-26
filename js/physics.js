/* ===================================================
   ERIKRUN - PHYSICS & COLLISION ENGINE
   - Super Mario-style responsive platformer feel
   - Enhanced Jump Power & Gentle Gravity (No unreachable heights!)
   - Moving platform standing & carry physics
   - Rotating obstacle circular hitboxes
   - High-bounce pad physics
   =================================================== */

class Physics {
  // Enhanced jump & floaty responsive physics
  static GRAVITY = 0.48;            // Gentle gravity for better air control
  static TERMINAL_VELOCITY = 13.5;
  static ACCELERATION = 0.75;       // Snappy acceleration
  static FRICTION = 0.84;           // Responsive stopping
  static AIR_FRICTION = 0.94;       // Generous air mobility
  static MAX_RUN_SPEED = 7.0;       // Faster, agile player
  static JUMP_FORCE = -14.2;        // High, satisfying leap (clears platforms easily!)
  static DOUBLE_JUMP_FORCE = -12.5; // Double jump air boost

  static checkAABB(a, b) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  static checkCircleAABB(circle, rect) {
    const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));
    const distanceX = circle.x - closestX;
    const distanceY = circle.y - closestY;
    return (distanceX * distanceX + distanceY * distanceY) < (circle.radius * circle.radius);
  }

  // Resolve player collision against solid platforms and one-way ledges + moving platforms
  static resolvePlatforms(entity, platforms) {
    entity.onGround = false;

    for (const plat of platforms) {
      if (plat.isOneWay || plat.isMoving) {
        // One-way or moving platform: land on top when falling or level
        const prevBottom = entity.y + entity.height - entity.vy;
        if (
          entity.vy >= 0 &&
          prevBottom <= plat.y + 16 &&
          entity.y + entity.height >= plat.y &&
          entity.x + entity.width > plat.x + 4 &&
          entity.x < plat.x + plat.width - 4
        ) {
          entity.y = plat.y - entity.height;
          entity.vy = 0;
          entity.onGround = true;

          // Carry player with moving platform
          if (plat.isMoving) {
            entity.x += plat.vx || 0;
            entity.y += plat.vy || 0;
          }
        }
      } else {
        // Solid blocks
        if (this.checkAABB(entity, plat)) {
          const overlapLeft = (entity.x + entity.width) - plat.x;
          const overlapRight = (plat.x + plat.width) - entity.x;
          const overlapTop = (entity.y + entity.height) - plat.y;
          const overlapBottom = (plat.y + plat.height) - entity.y;

          const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

          if (minOverlap === overlapTop && entity.vy >= 0) {
            entity.y = plat.y - entity.height;
            entity.vy = 0;
            entity.onGround = true;
          } else if (minOverlap === overlapBottom && entity.vy < 0) {
            entity.y = plat.y + plat.height;
            entity.vy = 0;
          } else if (minOverlap === overlapLeft && entity.vx > 0) {
            entity.x = plat.x - entity.width;
            entity.vx = 0;
          } else if (minOverlap === overlapRight && entity.vx < 0) {
            entity.x = plat.x + plat.width;
            entity.vx = 0;
          }
        }
      }
    }
  }
}

// Particle System for Fairytale & Parkour Effects
class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  add(x, y, vx, vy, color, size, life, shape = 'circle') {
    this.particles.push({
      x, y, vx, vy, color, size, life, maxLife: life, shape
    });
  }

  createDust(x, y) {
    for (let i = 0; i < 4; i++) {
      const angle = Math.random() * Math.PI;
      const speed = Math.random() * 2 + 1;
      this.add(
        x + (Math.random() - 0.5) * 12,
        y,
        Math.cos(angle) * speed,
        -Math.sin(angle) * speed * 0.5,
        'rgba(240, 240, 240, 0.7)',
        Math.random() * 4 + 3,
        18,
        'circle'
      );
    }
  }

  createDoubleJumpSparks(x, y) {
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1.5;
      this.add(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed + 1,
        '#06b6d4',
        Math.random() * 5 + 3,
        22,
        'star'
      );
    }
  }

  createSparkle(x, y, color = '#f59e0b', count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3 + 1;
      this.add(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        color,
        Math.random() * 5 + 3,
        25,
        'star'
      );
    }
  }

  createShockwave(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = 4 + Math.random() * 2;
      this.add(
        x, y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed * 0.3,
        '#ef4444',
        Math.random() * 6 + 4,
        24,
        'circle'
      );
    }
  }

  update() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.life--;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw(ctx) {
    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;

      if (p.shape === 'star') {
        ctx.font = `${p.size * 2}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦', p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (p.life / p.maxLife), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

window.Physics = Physics;
window.ParticleSystem = ParticleSystem;
