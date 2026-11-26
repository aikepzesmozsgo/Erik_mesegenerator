/* ===================================================
   ERIKRUN - ERIK BOSS CONTROLLER & AI
   - Balanced & Fair Difficulty (Not overpowered! Player can win!)
   - Health: Könnyű: 6 HP, Normál: 8 HP, Nehéz: 10 HP
   - Generous Telegraphing & Dodge Windows (1.5s - 2.0s idle between attacks)
   - Slower, jumpable projectiles & shockwaves
   - Longer flinch/stun on hit
   - BOOST Mode at 50% HP + Full Hungarian Speech System
   =================================================== */

class ErikBoss {
  constructor(arenaStartX, arenaEndX, groundY) {
    this.arenaStartX = arenaStartX;
    this.arenaEndX = arenaEndX;
    this.groundY = groundY;

    this.width = 66;
    this.height = 78;
    this.x = arenaStartX + 520;
    this.y = groundY - this.height;
    this.vx = 0;
    this.vy = 0;

    this.difficulty = 'NORMAL';
    this.maxHp = 8;
    this.hp = 8;
    this.facingRight = false;
    this.state = 'idle';

    this.hurtTimer = 0;
    this.isDefeated = false;
    this.disappeared = false;
    this.defeatTimer = 0;

    // BOOST Mode
    this.isBoost = false;
    this.boostTriggered = false;

    // Speech System
    this.speech = {
      text: '',
      timer: 0,
      active: false
    };
    this.timeSincePlayerAttacked = 0;

    this.stateTimer = 0;
    this.projectiles = [];
    this.shockwaves = [];
    this.onGround = true;
    this.active = false;
  }

  setDifficulty(diff) {
    this.difficulty = diff;
    if (diff === 'EASY') {
      this.maxHp = 6;
    } else if (diff === 'HARD') {
      this.maxHp = 10;
    } else {
      this.maxHp = 8; // NORMAL
    }
    this.hp = this.maxHp;
  }

  reset() {
    this.x = this.arenaStartX + 520;
    this.y = this.groundY - this.height;
    this.vx = 0;
    this.vy = 0;
    this.hp = this.maxHp;
    this.state = 'idle';
    this.hurtTimer = 0;
    this.isDefeated = false;
    this.disappeared = false;
    this.defeatTimer = 0;
    this.isBoost = false;
    this.boostTriggered = false;
    this.stateTimer = 0;
    this.projectiles = [];
    this.shockwaves = [];
    this.speech = { text: '', timer: 0, active: false };
    this.timeSincePlayerAttacked = 0;
    this.active = false;
  }

  speak(text, duration = 3000) {
    this.speech.text = text;
    this.speech.timer = duration;
    this.speech.active = true;
    if (window.audio) {
      window.audio.playBossVoice();
    }
  }

  takeDamage(amount = 1) {
    if (this.isDefeated || this.hurtTimer > 0) return false;

    this.hp = Math.max(0, this.hp - amount);
    this.hurtTimer = 28; // Generous flinch frame window
    this.timeSincePlayerAttacked = 0;

    if (window.audio) {
      window.audio.playBossHit();
    }

    // Check BOOST Mode trigger (at or below 50% HP)
    if (!this.boostTriggered && this.hp <= Math.ceil(this.maxHp * 0.5) && this.hp > 0) {
      this.triggerBoost();
    } else if (this.hp <= 2 && !this.isDefeated) {
      this.speak('Ez még nem a végem!', 2800);
    }

    if (this.hp <= 0 && !this.isDefeated) {
      this.triggerDefeat();
    }

    return true;
  }

  triggerBoost() {
    this.boostTriggered = true;
    this.isBoost = true;
    this.state = 'boost_activate';
    this.stateTimer = 0;
    this.vx = 0;

    if (window.audio) {
      window.audio.playBossBoost();
      window.audio.startMusic('boss', true);
    }

    this.speak('MOST MEGMUTATOM AZ IGAZI ERŐMET!', 3500);

    if (window.game) {
      window.game.shakeScreen(25, 7);
      window.game.showToast('⚡ ERIK BOSS: BOOST MÓD AKTIVÁLVA! ⚡', '🔥');
    }
  }

  triggerDefeat() {
    this.isDefeated = true;
    this.state = 'defeat';
    this.vx = 0;
    this.vy = 0;
    this.defeatTimer = 3000; // Exactly 3 seconds (3000ms)

    this.speak('NEEE! EZ NEM LEHET!', 3000);

    if (window.audio) {
      window.audio.playBossDefeat();
    }
  }

  update(dt, player, particleSystem) {
    if (this.disappeared) return;

    if (this.speech.timer > 0) {
      this.speech.timer -= dt;
      if (this.speech.timer <= 0) {
        this.speech.active = false;
        this.speech.text = '';
      }
    }

    // Defeat Sequence
    if (this.isDefeated) {
      this.projectiles = [];
      this.shockwaves = [];
      this.vx = 0;
      this.vy = 0;

      this.defeatTimer -= dt;
      if (this.defeatTimer <= 0) {
        this.disappeared = true;
        if (particleSystem) {
          particleSystem.createSparkle(this.x + this.width / 2, this.y + this.height / 2, '#ef4444', 30);
          particleSystem.createShockwave(this.x + this.width / 2, this.y + this.height / 2, 20);
        }
      }
      return;
    }

    if (!this.active) return;

    if (this.hurtTimer > 0) this.hurtTimer--;

    this.timeSincePlayerAttacked += dt;
    if (this.timeSincePlayerAttacked > 7000 && !this.speech.active && Math.random() < 0.02) {
      this.speak('Ennyire félsz tőlem?', 2600);
      this.timeSincePlayerAttacked = 0;
    }

    // Update Projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0 || p.x < this.arenaStartX || p.x > this.arenaEndX) {
        this.projectiles.splice(i, 1);
      }
    }

    // Update Shockwaves (travel along floor)
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.x += sw.vx;
      sw.life--;
      if (particleSystem && Math.random() < 0.35) {
        particleSystem.add(sw.x, this.groundY - 10, 0, -2, '#ef4444', 5, 14);
      }
      if (sw.life <= 0 || sw.x < this.arenaStartX || sw.x > this.arenaEndX) {
        this.shockwaves.splice(i, 1);
      }
    }

    this.facingRight = player.x > this.x;

    if (this.state === 'boost_activate') {
      this.stateTimer += dt;
      if (particleSystem) {
        particleSystem.createSparkle(this.x + this.width / 2, this.y + this.height / 2, '#ef4444', 4);
      }
      if (this.stateTimer > 1200) {
        this.state = 'idle';
        this.stateTimer = 0;
      }
      return;
    }

    // Gravity & Movement
    this.vy += Physics.GRAVITY;
    this.y += this.vy;
    this.x += this.vx;

    if (this.y + this.height >= this.groundY) {
      const justLanded = !this.onGround && this.vy > 7;
      this.y = this.groundY - this.height;
      this.vy = 0;
      this.onGround = true;

      if (justLanded) {
        this.spawnShockwaves();
        if (particleSystem) {
          particleSystem.createShockwave(this.x + this.width / 2, this.groundY, 12);
        }
        if (window.game) {
          window.game.shakeScreen(12, 4);
        }
      }
    }

    if (this.x < this.arenaStartX + 40) {
      this.x = this.arenaStartX + 40;
      this.vx = 0;
    } else if (this.x + this.width > this.arenaEndX - 40) {
      this.x = this.arenaEndX - 40 - this.width;
      this.vx = 0;
    }

    this.stateTimer += dt;

    // Generous idle breathing windows so player can shoot and dodge easily!
    const idleTime = this.isBoost ? 1300 : 1900;

    if (this.state === 'idle') {
      this.vx = 0;
      if (this.stateTimer > idleTime) {
        this.chooseNextAction(player);
      }
    } else if (this.state === 'charge') {
      const dir = this.facingRight ? 1 : -1;
      this.vx = dir * (this.isBoost ? 4.2 : 3.4); // Fair, jumpable charge speed!
      if (particleSystem && Math.random() < 0.3) {
        particleSystem.createDust(this.x + this.width / 2, this.y + this.height);
      }
      if (this.stateTimer > 1100) {
        this.state = 'idle';
        this.stateTimer = 0;
      }
    } else if (this.state === 'jump') {
      if (this.onGround && this.stateTimer > 350) {
        this.state = 'idle';
        this.stateTimer = 0;
      }
    } else if (this.state === 'attack') {
      this.vx = 0;
      if (this.stateTimer > 700) {
        this.state = 'idle';
        this.stateTimer = 0;
      }
    }
  }

  chooseNextAction(player) {
    this.stateTimer = 0;
    const dist = Math.abs(player.x - this.x);
    const rand = Math.random();

    if (dist > 300 || rand < 0.45) {
      this.state = 'attack';
      this.shootFireball(player);
    } else if (rand < 0.75) {
      this.state = 'charge';
    } else {
      this.state = 'jump';
      this.vy = -12.5;
      this.vx = (player.x > this.x ? 1 : -1) * 2.8;
      this.onGround = false;
    }
  }

  shootFireball(player) {
    const dir = this.facingRight ? 1 : -1;
    const spawnX = this.x + (this.facingRight ? this.width : 0);
    const spawnY = this.y + 30;

    // Slower, jumpable fireball
    this.projectiles.push({
      x: spawnX,
      y: spawnY,
      vx: dir * (this.isBoost ? 4.8 : 3.8),
      vy: 0,
      radius: 11,
      isBoss: true,
      isBoost: this.isBoost,
      life: 140
    });

    if (this.isBoost) {
      this.projectiles.push({
        x: spawnX,
        y: spawnY - 10,
        vx: dir * 4.2,
        vy: -1.4,
        radius: 10,
        isBoss: true,
        isBoost: true,
        life: 140
      });
    }
  }

  spawnShockwaves() {
    this.shockwaves.push({
      x: this.x + this.width / 2,
      y: this.groundY - 16,
      vx: -3.8, // Slower, easy to jump over
      width: 20,
      height: 20,
      life: 70
    });
    this.shockwaves.push({
      x: this.x + this.width / 2,
      y: this.groundY - 16,
      vx: 3.8,
      width: 20,
      height: 20,
      life: 70
    });
  }

  draw(ctx) {
    if (this.disappeared) return;

    Sprites.drawBoss(ctx, this);

    for (const p of this.projectiles) {
      Sprites.drawProjectile(ctx, p);
    }

    for (const sw of this.shockwaves) {
      ctx.save();
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y + sw.height / 2, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

window.ErikBoss = ErikBoss;
