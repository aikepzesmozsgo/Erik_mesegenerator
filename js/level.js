/* ===================================================
   ERIKRUN - LEVEL DESIGN & LIVING ENVIRONMENT
   - Fully Accessible Parkour Paths (Zero unreachable heights!)
   - Gentle, natural stepping platform heights (max 60-70px per step)
   - Generous platform widths (180-240px) & smooth spacing
   - Moving Runic Platforms & Fair Rotating Obstacles
   - Living Environment: Birds, Sun, Moon & Day-Night Sky Cycle
   =================================================== */

class LevelManager {
  constructor() {
    this.width = 6200;
    this.height = 800;
    this.groundY = 660;

    this.platforms = [];
    this.movingPlatforms = [];
    this.rotatingObstacles = [];
    this.coins = [];
    this.enemies = [];
    this.checkpoints = [];
    this.decorations = [];
    this.weaponPickup = null;
    this.goal = null;

    this.bossArena = {
      startX: 4600,
      endX: 5400,
      gateX: 4580,
      exitGateX: 5420,
      gateClosed: false,
      exitUnlocked: false
    };

    // Living World Elements
    this.timeOfDay = 0.05;
    this.birds = [];
    this.initBirds();

    this.initWorld();
  }

  initBirds() {
    this.birds = [
      { x: 200, y: 120, vx: 2.2, size: 1.0, wingTime: 0 },
      { x: 240, y: 140, vx: 2.2, size: 0.85, wingTime: 0.5 },
      { x: 190, y: 150, vx: 2.2, size: 0.9, wingTime: 0.2 },
      { x: 900, y: 90, vx: -1.8, size: 1.1, wingTime: 0.8 },
      { x: 1600, y: 160, vx: 2.5, size: 1.2, wingTime: 1.2 },
      { x: 2400, y: 110, vx: -2.0, size: 0.9, wingTime: 0.4 },
      { x: 3400, y: 130, vx: 2.1, size: 1.0, wingTime: 1.0 }
    ];
  }

  initWorld() {
    // --- 1. SOLID PLATFORMS & ACCESSIBLE PARKOUR ---
    // Ground is at groundY = 660

    // Zone 1: Enchanted Meadow Ground
    this.platforms.push({ x: 0, y: this.groundY, width: 1400, height: 160, type: 'grass' });

    // Zone 1 Step-by-step platforms (Smooth, gentle stair heights: 560 -> 500 -> 440)
    this.platforms.push({ x: 240, y: 560, width: 180, height: 26, isOneWay: true, type: 'wood' });
    this.platforms.push({ x: 460, y: 500, width: 200, height: 26, isOneWay: true, type: 'wood' });
    this.platforms.push({ x: 700, y: 450, width: 200, height: 26, isOneWay: true, type: 'wood' });
    this.platforms.push({ x: 940, y: 510, width: 190, height: 26, isOneWay: true, type: 'wood' });

    // Pit 1 (x: 1400 to 1550) - Gentle Bouncy Trampoline Mushroom
    this.platforms.push({ x: 1550, y: this.groundY, width: 850, height: 160, type: 'grass' });
    this.platforms.push({ x: 1410, y: 570, width: 120, height: 26, isOneWay: true, type: 'mushroom-bounce' });

    // Zone 2: Floating Sky Islands & Clouds
    // Stepping easily from ground onto platforms at y: 550 and y: 490
    this.platforms.push({ x: 1680, y: 550, width: 180, height: 26, isOneWay: true, type: 'stone' });

    // MOVING PLATFORM 1 (Horizontal Sky Lift between 1900 and 2150 at gentle height y: 490)
    const movPlat1 = {
      x: 1910,
      y: 490,
      width: 150,
      height: 24,
      isMoving: true,
      minX: 1890,
      maxX: 2160,
      speed: 1.4,
      vx: 1.4,
      vy: 0,
      type: 'moving-neon'
    };
    this.platforms.push(movPlat1);
    this.movingPlatforms.push(movPlat1);

    // Intermediate stone step
    this.platforms.push({ x: 2200, y: 470, width: 180, height: 26, isOneWay: true, type: 'stone' });

    // ROTATING OBSTACLE 1 (Safe clearance, reduced radius at x: 2420, y: 420)
    this.rotatingObstacles.push({
      x: 2420,
      y: 420,
      radius: 20,
      angle: 0,
      rotSpeed: 0.03
    });

    this.platforms.push({ x: 2470, y: 490, width: 170, height: 26, isOneWay: true, type: 'stone' });

    // Pit 2 (x: 2400 to 2550)
    this.platforms.push({ x: 2550, y: this.groundY, width: 900, height: 160, type: 'stone-ground' });
    this.platforms.push({ x: 2740, y: 540, width: 180, height: 26, isOneWay: true, type: 'stone' });

    // MOVING PLATFORM 2 (Horizontal Platform between 2960 and 3180 at comfortable height y: 480)
    const movPlat2 = {
      x: 2970,
      y: 480,
      width: 150,
      height: 24,
      isMoving: true,
      minX: 2950,
      maxX: 3180,
      speed: 1.5,
      vx: 1.5,
      vy: 0,
      type: 'moving-neon'
    };
    this.platforms.push(movPlat2);
    this.movingPlatforms.push(movPlat2);

    this.platforms.push({ x: 3220, y: 460, width: 180, height: 26, isOneWay: true, type: 'stone' });

    // Zone 3: Twilight Citadel Parkour
    this.platforms.push({ x: 3450, y: this.groundY, width: 1100, height: 160, type: 'castle-ground' });
    this.platforms.push({ x: 3580, y: 540, width: 170, height: 26, isOneWay: true, type: 'castle-brick' });

    // ROTATING OBSTACLE 2 (Clear overhead danger at x: 3780, y: 420)
    this.rotatingObstacles.push({
      x: 3780,
      y: 420,
      radius: 20,
      angle: 0,
      rotSpeed: -0.03
    });

    // MOVING PLATFORM 3 (Vertical Lift between y: 460 and y: 540)
    const movPlat3 = {
      x: 3880,
      y: 520,
      width: 150,
      height: 24,
      isMoving: true,
      isVertical: true,
      minY: 460,
      maxY: 540,
      speed: 1.2,
      vx: 0,
      vy: -1.2,
      type: 'moving-neon'
    };
    this.platforms.push(movPlat3);
    this.movingPlatforms.push(movPlat3);

    this.platforms.push({ x: 4070, y: 490, width: 180, height: 26, isOneWay: true, type: 'castle-brick' });

    // Zone 4: ERIK BOSS Arena Floor & Colosseum
    this.platforms.push({ x: 4550, y: this.groundY, width: 1650, height: 160, type: 'colosseum-ground' });

    // Arena fighting ledges (at easy, jumpable heights: y: 530 and y: 450)
    this.platforms.push({ x: 4720, y: 530, width: 160, height: 24, isOneWay: true, type: 'castle-brick' });
    this.platforms.push({ x: 5130, y: 530, width: 160, height: 24, isOneWay: true, type: 'castle-brick' });
    this.platforms.push({ x: 4910, y: 450, width: 180, height: 24, isOneWay: true, type: 'castle-brick' });

    // Arena Gates
    this.arenaGate = {
      x: 4580,
      y: this.groundY - 300,
      width: 32,
      height: 300,
      isGate: true,
      solid: false
    };

    this.exitGate = {
      x: 5420,
      y: this.groundY - 300,
      width: 32,
      height: 300,
      isGate: true,
      solid: true
    };

    // --- 2. CHECKPOINTS ---
    this.checkpoints.push({
      id: 1,
      x: 1240,
      y: this.groundY - 70,
      width: 36,
      height: 70,
      activated: false,
      zoneName: '1. Zóna - Varázserdő'
    });

    this.checkpoints.push({
      id: 2,
      x: 2600,
      y: this.groundY - 70,
      width: 36,
      height: 70,
      activated: false,
      zoneName: '2. Zóna - Lebegő Szigetek'
    });

    this.checkpoints.push({
      id: 3,
      x: 4420,
      y: this.groundY - 70,
      width: 36,
      height: 70,
      activated: false,
      zoneName: '3. Zóna - Kastély Bejárat'
    });

    // --- 3. UPGRADED WEAPON PICKUP ---
    this.weaponPickup = {
      x: 4320,
      y: this.groundY - 50,
      width: 38,
      height: 38,
      pickedUp: false
    };

    // --- 4. VICTORY GOAL ARCH ---
    this.goal = {
      x: 5700,
      y: this.groundY - 140,
      width: 90,
      height: 140,
      unlocked: false
    };

    // --- 5. COINS ---
    const coinPositions = [
      { x: 280, y: 510 }, { x: 320, y: 510 }, { x: 360, y: 510 },
      { x: 500, y: 450 }, { x: 540, y: 450 }, { x: 580, y: 450 },
      { x: 740, y: 400 }, { x: 780, y: 400 }, { x: 820, y: 400 },
      { x: 980, y: 460 }, { x: 1020, y: 460 },
      { x: 1720, y: 500 }, { x: 1760, y: 500 },
      { x: 1980, y: 440 }, { x: 2040, y: 440 },
      { x: 2240, y: 420 }, { x: 2280, y: 420 },
      { x: 2780, y: 490 }, { x: 3020, y: 430 }, { x: 3260, y: 410 },
      { x: 3620, y: 490 }, { x: 3930, y: 410 }, { x: 4110, y: 440 },
      { x: 4280, y: 610 }, { x: 4320, y: 560 }, { x: 4360, y: 610 }
    ];

    this.coins = coinPositions.map((pos, idx) => ({
      id: idx,
      x: pos.x,
      y: pos.y,
      width: 22,
      height: 22,
      collected: false
    }));

    // --- 6. ENEMIES ---
    this.enemies = [
      { id: 1, type: 'mushroom', x: 420, y: this.groundY - 32, width: 34, height: 32, vx: 1.1, minX: 350, maxX: 650, squished: false, dead: false },
      { id: 2, type: 'mushroom', x: 800, y: this.groundY - 32, width: 34, height: 32, vx: -1.1, minX: 700, maxX: 1050, squished: false, dead: false },
      { id: 3, type: 'bat', x: 1850, y: 400, width: 32, height: 26, vx: 1.4, minX: 1750, maxX: 2150, baseY: 400, dead: false },
      { id: 4, type: 'mushroom', x: 2680, y: this.groundY - 32, width: 34, height: 32, vx: 1.2, minX: 2580, maxX: 2950, squished: false, dead: false },
      { id: 5, type: 'bat', x: 3050, y: 340, width: 32, height: 26, vx: -1.5, minX: 2900, maxX: 3300, baseY: 340, dead: false },
      { id: 6, type: 'mushroom', x: 3750, y: this.groundY - 32, width: 34, height: 32, vx: 1.3, minX: 3550, maxX: 4000, squished: false, dead: false }
    ];

    // --- 7. DECORATIONS ---
    this.decorations = [
      { type: 'tree', x: 100, y: this.groundY - 140, size: 140 },
      { type: 'tree', x: 600, y: this.groundY - 160, size: 160 },
      { type: 'tree', x: 1100, y: this.groundY - 150, size: 150 },
      { type: 'giant-mushroom', x: 920, y: this.groundY - 120, size: 120 },
      { type: 'crystal', x: 1980, y: 440, size: 30 },
      { type: 'crystal', x: 2210, y: 420, size: 30 },
      { type: 'banner', x: 3500, y: this.groundY - 120, size: 80 },
      { type: 'torch', x: 4250, y: this.groundY - 60, size: 40 },
      { type: 'torch', x: 4400, y: this.groundY - 60, size: 40 },
      { type: 'torch', x: 4620, y: this.groundY - 70, size: 45 },
      { type: 'torch', x: 4900, y: this.groundY - 70, size: 45 },
      { type: 'torch', x: 5350, y: this.groundY - 70, size: 45 }
    ];
  }

  update(dt) {
    this.timeOfDay = (this.timeOfDay + dt * 0.00002) % 1.0;

    for (const b of this.birds) {
      b.x += b.vx;
      b.wingTime += 0.14;
      if (b.vx > 0 && b.x > this.width + 200) {
        b.x = -150;
      } else if (b.vx < 0 && b.x < -200) {
        b.x = this.width + 150;
      }
    }

    for (const mp of this.movingPlatforms) {
      if (mp.isVertical) {
        mp.y += mp.vy;
        if (mp.y < mp.minY) {
          mp.y = mp.minY;
          mp.vy = Math.abs(mp.speed);
        } else if (mp.y > mp.maxY) {
          mp.y = mp.maxY;
          mp.vy = -Math.abs(mp.speed);
        }
      } else {
        mp.x += mp.vx;
        if (mp.x < mp.minX) {
          mp.x = mp.minX;
          mp.vx = Math.abs(mp.speed);
        } else if (mp.x > mp.maxX) {
          mp.x = mp.maxX;
          mp.vx = -Math.abs(mp.speed);
        }
      }
    }

    for (const obs of this.rotatingObstacles) {
      obs.angle += obs.rotSpeed;
    }

    this.updateEnemies();
  }

  updateEnemies() {
    const time = performance.now() * 0.003;
    for (const en of this.enemies) {
      if (en.dead) continue;

      if (en.squished) {
        en.squishTimer = (en.squishTimer || 0) + 1;
        if (en.squishTimer > 25) {
          en.dead = true;
        }
        continue;
      }

      if (en.type === 'mushroom') {
        en.x += en.vx;
        if (en.x < en.minX) {
          en.x = en.minX;
          en.vx = Math.abs(en.vx);
        } else if (en.x > en.maxX) {
          en.x = en.maxX;
          en.vx = -Math.abs(en.vx);
        }
      } else if (en.type === 'bat') {
        en.x += en.vx;
        en.y = en.baseY + Math.sin(time * 3 + en.id) * 30;
        if (en.x < en.minX) {
          en.x = en.minX;
          en.vx = Math.abs(en.vx);
        } else if (en.x > en.maxX) {
          en.x = en.maxX;
          en.vx = -Math.abs(en.vx);
        }
      }
    }
  }

  drawBackground(ctx, cameraX, canvasWidth, canvasHeight) {
    Sprites.drawLivingSky(ctx, canvasWidth, canvasHeight, this.timeOfDay);
    Sprites.drawBirds(ctx, this.birds);

    const farShift = -cameraX * 0.1;
    ctx.fillStyle = this.timeOfDay > 0.4 && this.timeOfDay < 0.8 ? '#0f172a' : '#1e293b';
    ctx.beginPath();
    ctx.moveTo(0, canvasHeight);
    for (let x = -200; x < canvasWidth + 400; x += 180) {
      const peakX = x + farShift % 180;
      ctx.lineTo(peakX, canvasHeight - 240);
      ctx.lineTo(peakX + 90, canvasHeight - 160);
    }
    ctx.lineTo(canvasWidth, canvasHeight);
    ctx.closePath();
    ctx.fill();

    const midShift = -cameraX * 0.25;
    ctx.fillStyle = this.timeOfDay > 0.4 && this.timeOfDay < 0.8 ? '#064e3b' : '#15803d';
    ctx.beginPath();
    ctx.moveTo(0, canvasHeight);
    for (let x = -300; x < canvasWidth + 400; x += 260) {
      const hillX = x + midShift % 260;
      ctx.quadraticCurveTo(hillX + 130, canvasHeight - 200, hillX + 260, canvasHeight - 90);
    }
    ctx.lineTo(canvasWidth, canvasHeight);
    ctx.closePath();
    ctx.fill();
  }

  drawForeground(ctx) {
    for (const p of this.platforms) {
      if (p.isMoving) {
        Sprites.drawMovingPlatform(ctx, p);
        continue;
      }

      ctx.save();
      if (p.type === 'grass') {
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(p.x, p.y, p.width, 16);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(p.x, p.y + 16, p.width, p.height - 16);

        ctx.fillStyle = '#22c55e';
        for (let bx = p.x; bx < p.x + p.width; bx += 14) {
          ctx.beginPath();
          ctx.moveTo(bx, p.y);
          ctx.lineTo(bx + 7, p.y - 6);
          ctx.lineTo(bx + 14, p.y);
          ctx.fill();
        }
      } else if (p.type === 'wood') {
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.width, p.height, 6);
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (p.type === 'stone' || p.type === 'stone-ground') {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.width, p.height, 6);
        ctx.fill();
        ctx.fillStyle = '#10b981';
        ctx.fillRect(p.x, p.y, p.width, 6);
      } else if (p.type === 'castle-brick' || p.type === 'castle-ground' || p.type === 'colosseum-ground') {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(p.x, p.y, p.width, p.height);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(p.x, p.y, p.width, 6);

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        for (let bx = p.x; bx < p.x + p.width; bx += 40) {
          ctx.strokeRect(bx, p.y + 6, 40, 20);
        }
      } else if (p.type === 'mushroom-bounce') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.roundRect(p.x, p.y, p.width, p.height, 12);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x + p.width / 2, p.y + p.height / 2, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (const obs of this.rotatingObstacles) {
      Sprites.drawRotatingObstacle(ctx, obs);
    }

    if (this.arenaGate && this.arenaGate.solid) {
      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(this.arenaGate.x, this.arenaGate.y, this.arenaGate.width, this.arenaGate.height);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.strokeRect(this.arenaGate.x, this.arenaGate.y, this.arenaGate.width, this.arenaGate.height);
      ctx.restore();
    }

    if (this.exitGate && this.exitGate.solid) {
      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(this.exitGate.x, this.exitGate.y, this.exitGate.width, this.exitGate.height);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.strokeRect(this.exitGate.x, this.exitGate.y, this.exitGate.width, this.exitGate.height);
      ctx.restore();
    }

    for (const d of this.decorations) {
      ctx.save();
      if (d.type === 'tree') {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(d.x + 20, d.y + 50, 24, d.size - 50);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.arc(d.x + 32, d.y + 45, 45, 0, Math.PI * 2);
        ctx.arc(d.x + 10, d.y + 35, 35, 0, Math.PI * 2);
        ctx.arc(d.x + 54, d.y + 35, 35, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.type === 'torch') {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(d.x, d.y, 10, d.size);
        ctx.fillStyle = '#ef4444';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(d.x + 5, d.y - 4, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

window.LevelManager = LevelManager;
