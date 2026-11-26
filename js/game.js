/* ===================================================
   ERIKRUN - MAIN GAME CONTROLLER
   - Powered Up Hero: 5-6 Hearts, Double Jump Ability!
   - Snappy Fast-Firing Star Blaster (0.75s cooldown instead of 2s!)
   - Generous Invulnerability Timer & Smooth Controls
   - Multi-Touch On-Screen Mobile Controls
   =================================================== */

class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.confettiCanvas = document.getElementById('confetti-canvas');
    this.confettiCtx = this.confettiCanvas.getContext('2d');
    this.previewCanvas = document.getElementById('previewCanvas');
    this.previewCtx = this.previewCanvas.getContext('2d');

    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // States: 'START', 'PLAYING', 'GAMEOVER', 'VICTORY'
    this.gameState = 'START';
    this.playerName = 'Erik';
    this.difficulty = 'NORMAL';

    // Player Entity (Powered Up!)
    this.player = {
      x: 100,
      y: 500,
      width: 38,
      height: 56,
      vx: 0,
      vy: 0,
      facingRight: true,
      onGround: false,
      canDoubleJump: true,
      state: 'idle',
      maxHp: 5,
      hp: 5,
      hasWeapon: false,
      shootCooldown: 0,
      maxCooldown: 750, // Snappy fast fire!
      shootAnimTimer: 0,
      invulnerableTimer: 0
    };

    // Camera & Screen Shake
    this.cameraX = 0;
    this.cameraY = 0;
    this.shakeDuration = 0;
    this.shakeMagnitude = 0;

    // Inputs
    this.keys = {};
    this.touchKeys = { left: false, right: false, jump: false, shoot: false };
    this.jumpPressed = false;

    // Subsystems
    this.level = new LevelManager();
    this.boss = new ErikBoss(this.level.bossArena.startX, this.level.bossArena.endX, this.level.groundY);
    this.particles = new ParticleSystem();
    this.confettiParticles = [];
    this.playerProjectiles = [];

    // Score & Progress
    this.coinsCollected = 0;
    this.latestCheckpoint = { x: 100, y: 550, zoneName: '1. Zóna - Kezdet' };

    this.lastTime = performance.now();

    this.initEvents();
    this.initTouchControls();
    this.resize();
    this.initUI();
    this.renderStartScreenPreview();

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    this.confettiCanvas.width = this.width;
    this.confettiCanvas.height = this.height;
  }

  shakeScreen(durationFrames, magnitude) {
    this.shakeDuration = durationFrames;
    this.shakeMagnitude = magnitude;
  }

  initEvents() {
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys[e.code] = true;

      if ((e.code === 'KeyF' || e.code === 'KeyJ' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && this.gameState === 'PLAYING') {
        this.attemptShoot();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys[e.code] = false;

      // Variable jump height cutoff on release
      if ((e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') && this.player.vy < -4) {
        this.player.vy *= 0.5;
      }
    });

    window.addEventListener('mousedown', (e) => {
      if (e.button === 0 && this.gameState === 'PLAYING') {
        if (!e.target.closest('#hud') && !e.target.closest('#modal-audio') && !e.target.closest('#touch-controls')) {
          this.attemptShoot();
        }
      }
    });
  }

  initTouchControls() {
    const btnLeft = document.getElementById('touch-left');
    const btnRight = document.getElementById('touch-right');
    const btnJump = document.getElementById('touch-jump');
    const btnShoot = document.getElementById('touch-shoot');

    const bindTouch = (elem, keyName, isAction = false) => {
      if (!elem) return;
      const startHandler = (e) => {
        e.preventDefault();
        this.touchKeys[keyName] = true;
        elem.classList.add('active');
        if (isAction && keyName === 'shoot' && this.gameState === 'PLAYING') {
          this.attemptShoot();
        }
      };
      const endHandler = (e) => {
        e.preventDefault();
        this.touchKeys[keyName] = false;
        elem.classList.remove('active');
        if (keyName === 'jump' && this.player.vy < -4) {
          this.player.vy *= 0.5;
        }
      };

      elem.addEventListener('touchstart', startHandler, { passive: false });
      elem.addEventListener('touchend', endHandler, { passive: false });
      elem.addEventListener('touchcancel', endHandler, { passive: false });

      elem.addEventListener('mousedown', startHandler);
      elem.addEventListener('mouseup', endHandler);
      elem.addEventListener('mouseleave', endHandler);
    };

    bindTouch(btnLeft, 'left');
    bindTouch(btnRight, 'right');
    bindTouch(btnJump, 'jump', true);
    bindTouch(btnShoot, 'shoot', true);
  }

  initUI() {
    const diffButtons = document.querySelectorAll('.diff-btn');
    diffButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        diffButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.difficulty = btn.getAttribute('data-diff');
      });
    });

    const startBtn = document.getElementById('btn-start-game');
    const nameInput = document.getElementById('player-name-input');

    const handleStart = () => {
      const inputVal = nameInput.value.trim();
      this.playerName = inputVal || 'Erik';
      this.startGame();
    };

    startBtn.addEventListener('click', handleStart);
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleStart();
    });

    const audioModal = document.getElementById('modal-audio');
    document.getElementById('btn-audio-settings').addEventListener('click', () => {
      audioModal.classList.remove('hidden');
    });
    document.getElementById('btn-close-settings').addEventListener('click', () => {
      audioModal.classList.add('hidden');
    });

    const sliderMusic = document.getElementById('slider-music');
    const labelMusicVol = document.getElementById('label-music-vol');
    sliderMusic.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      labelMusicVol.textContent = `${val}%`;
      window.audio.setMusicVolume(val / 100);
    });

    const sliderSfx = document.getElementById('slider-sfx');
    const labelSfxVol = document.getElementById('label-sfx-vol');
    sliderSfx.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      labelSfxVol.textContent = `${val}%`;
      window.audio.setSfxVolume(val / 100);
    });

    const btnToggleMusic = document.getElementById('btn-toggle-music');
    btnToggleMusic.addEventListener('click', () => {
      const active = window.audio.toggleMusic();
      btnToggleMusic.textContent = active ? 'BE' : 'KI';
      btnToggleMusic.className = `toggle-btn ${active ? 'active' : ''}`;
    });

    const btnToggleSfx = document.getElementById('btn-toggle-sfx');
    btnToggleSfx.addEventListener('click', () => {
      const active = window.audio.toggleSfx();
      btnToggleSfx.textContent = active ? 'BE' : 'KI';
      btnToggleSfx.className = `toggle-btn ${active ? 'active' : ''}`;
    });

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      const isMuted = window.audio.toggleMute();
      document.getElementById('btn-sound-toggle').textContent = isMuted ? '🔇' : '🔊';
    });

    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    document.getElementById('btn-retry').addEventListener('click', () => {
      this.respawnAtCheckpoint();
    });

    document.getElementById('btn-play-again').addEventListener('click', () => {
      this.restartGame();
    });
  }

  applyDifficulty() {
    this.boss.setDifficulty(this.difficulty);

    // Generous player health & rapid weapon cooldown
    if (this.difficulty === 'EASY') {
      this.player.maxHp = 6;
      this.player.maxCooldown = 550;
    } else if (this.difficulty === 'HARD') {
      this.player.maxHp = 4;
      this.player.maxCooldown = 900;
    } else {
      this.player.maxHp = 5; // NORMAL: 5 hearts!
      this.player.maxCooldown = 750; // Under 1s!
    }
    this.player.hp = this.player.maxHp;

    const segmentsContainer = document.getElementById('boss-hp-segments');
    segmentsContainer.innerHTML = '';
    for (let i = 0; i < this.boss.maxHp; i++) {
      const seg = document.createElement('div');
      seg.className = 'boss-segment-divider';
      segmentsContainer.appendChild(seg);
    }
  }

  renderStartScreenPreview() {
    const ctx = this.previewCtx;
    ctx.clearRect(0, 0, 120, 150);
    Sprites.drawPlayer(ctx, 35, 45, 46, 70, 'idle', true, true, this.playerName);

    if (this.gameState === 'START') {
      requestAnimationFrame(() => this.renderStartScreenPreview());
    }
  }

  showToast(text, icon = '✨') {
    const toast = document.getElementById('toast-message');
    document.getElementById('toast-icon').textContent = icon;
    document.getElementById('toast-text').textContent = text;
    toast.classList.remove('hidden');

    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2800);
  }

  startGame() {
    this.gameState = 'PLAYING';
    this.applyDifficulty();

    document.getElementById('screen-start').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');
    document.getElementById('hud-player-name').textContent = this.playerName;
    this.updateHeartsUI();

    window.audio.ensureContext();
    window.audio.startMusic('world');

    const diffLabels = { EASY: 'KÖNNYŰ', NORMAL: 'NORMÁL', HARD: 'NEHÉZ' };
    this.showToast(`ErikRun elindult! Szint: ${diffLabels[this.difficulty]}`, '🚀');
  }

  attemptShoot() {
    if (!this.player.hasWeapon) return;

    if (this.player.shootCooldown <= 0) {
      this.player.shootCooldown = this.player.maxCooldown;
      this.player.shootAnimTimer = 12;

      window.audio.playShoot();

      const dir = this.player.facingRight ? 1 : -1;
      const spawnX = this.player.x + (this.player.facingRight ? this.player.width + 12 : -12);
      const spawnY = this.player.y + 24;

      // Faster, bigger projectiles with larger hitbox
      this.playerProjectiles.push({
        x: spawnX,
        y: spawnY,
        vx: dir * 12.0,
        radius: 13,
        isBoss: false,
        life: 140
      });

      this.particles.createSparkle(spawnX, spawnY, '#06b6d4', 10);
    }
  }

  triggerDeath() {
    if (this.gameState !== 'PLAYING') return;
    this.gameState = 'GAMEOVER';
    window.audio.stopMusic();
    window.audio.playDefeatJingle();

    document.getElementById('screen-gameover').classList.remove('hidden');
  }

  respawnAtCheckpoint() {
    document.getElementById('screen-gameover').classList.add('hidden');
    this.gameState = 'PLAYING';

    this.player.x = this.latestCheckpoint.x;
    this.player.y = this.latestCheckpoint.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.hp = this.player.maxHp;
    this.player.invulnerableTimer = 85;

    this.updateHeartsUI();

    if (this.boss.active && !this.boss.isDefeated) {
      this.boss.reset();
      this.level.arenaGate.solid = false;
      document.getElementById('boss-hud').classList.add('hidden');
      window.audio.startMusic('world');
    } else {
      window.audio.startMusic('world');
    }

    this.showToast(`Újraéledtél itt: ${this.latestCheckpoint.zoneName}`, '🚩');
  }

  triggerVictory() {
    if (this.gameState !== 'PLAYING') return;
    this.gameState = 'VICTORY';
    window.audio.stopMusic();
    window.audio.playVictoryJingle();

    const diffLabels = { EASY: 'KÖNNYŰ', NORMAL: 'NORMÁL', HARD: 'NEHÉZ' };
    document.getElementById('screen-victory').classList.remove('hidden');
    document.getElementById('victory-player-name').textContent = this.playerName;
    document.getElementById('victory-coins').textContent = this.coinsCollected;
    document.getElementById('victory-diff').textContent = diffLabels[this.difficulty];

    this.initConfetti();
  }

  initConfetti() {
    this.confettiParticles = [];
    const colors = ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#8b5cf6', '#06b6d4', '#facc15'];
    for (let i = 0; i < 200; i++) {
      this.confettiParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * -this.height,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 5 + 3,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.1
      });
    }
  }

  updateConfetti() {
    if (this.gameState !== 'VICTORY') return;
    this.confettiCtx.clearRect(0, 0, this.width, this.height);

    for (const c of this.confettiParticles) {
      c.x += c.vx;
      c.y += c.vy;
      c.rotation += c.rotSpeed;

      if (c.y > this.height) {
        c.y = -20;
        c.x = Math.random() * this.width;
      }

      this.confettiCtx.save();
      this.confettiCtx.translate(c.x, c.y);
      this.confettiCtx.rotate(c.rotation);
      this.confettiCtx.fillStyle = c.color;
      this.confettiCtx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
      this.confettiCtx.restore();
    }
  }

  restartGame() {
    document.getElementById('screen-victory').classList.add('hidden');
    document.getElementById('screen-start').classList.remove('hidden');
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('boss-hud').classList.add('hidden');

    this.gameState = 'START';
    this.coinsCollected = 0;
    this.player.hasWeapon = false;
    this.player.shootCooldown = 0;
    this.latestCheckpoint = { x: 100, y: 550, zoneName: '1. Zóna - Kezdet' };

    this.level = new LevelManager();
    this.boss = new ErikBoss(this.level.bossArena.startX, this.level.bossArena.endX, this.level.groundY);
    this.playerProjectiles = [];

    document.getElementById('hud-weapon-container').classList.add('hidden');
    document.getElementById('touch-shoot').classList.add('hidden');
    document.getElementById('hud-coins').textContent = '0';

    this.renderStartScreenPreview();
  }

  updateHeartsUI() {
    const heartsContainer = document.getElementById('hud-health-bar');
    heartsContainer.innerHTML = '';
    for (let i = 0; i < this.player.maxHp; i++) {
      const heart = document.createElement('span');
      heart.className = `heart ${i < this.player.hp ? 'full' : 'empty'}`;
      heart.textContent = '❤️';
      heartsContainer.appendChild(heart);
    }
  }

  updateHUD(dt) {
    if (this.player.hasWeapon) {
      document.getElementById('hud-weapon-container').classList.remove('hidden');
      document.getElementById('touch-shoot').classList.remove('hidden');

      const cooldownFill = document.getElementById('cooldown-fill');
      const timerText = document.getElementById('weapon-timer-text');

      if (this.player.shootCooldown > 0) {
        this.player.shootCooldown = Math.max(0, this.player.shootCooldown - dt);
        const pct = ((this.player.maxCooldown - this.player.shootCooldown) / this.player.maxCooldown) * 100;
        cooldownFill.style.width = `${pct}%`;
        cooldownFill.className = 'cooldown-fill charging';

        const remainingSec = (this.player.shootCooldown / 1000).toFixed(1);
        timerText.textContent = `${remainingSec}s`;
        timerText.className = 'weapon-status-text charging';
      } else {
        cooldownFill.style.width = '100%';
        cooldownFill.className = 'cooldown-fill ready';
        timerText.textContent = 'KÉSZ';
        timerText.className = 'weapon-status-text ready';
      }
    }

    if (this.boss.active && !this.boss.disappeared) {
      const bossHud = document.getElementById('boss-hud');
      bossHud.classList.remove('hidden');

      const bossFrame = document.getElementById('boss-frame');
      const boostBadge = document.getElementById('boss-boost-badge');

      if (this.boss.isBoost) {
        bossFrame.classList.add('boost-active');
        boostBadge.classList.remove('hidden');
      } else {
        bossFrame.classList.remove('boost-active');
        boostBadge.classList.add('hidden');
      }

      const hpFill = document.getElementById('boss-hp-fill');
      const hpNumbers = document.getElementById('boss-hp-numbers');

      const hpPercent = (this.boss.hp / this.boss.maxHp) * 100;
      hpFill.style.width = `${hpPercent}%`;
      hpNumbers.textContent = `${this.boss.hp} / ${this.boss.maxHp} HP`;
    } else {
      document.getElementById('boss-hud').classList.add('hidden');
    }
  }

  gameLoop(currentTime) {
    const dt = Math.min(33, currentTime - this.lastTime);
    this.lastTime = currentTime;

    if (this.gameState === 'PLAYING') {
      this.update(dt);
    }

    this.render();

    if (this.gameState === 'VICTORY') {
      this.updateConfetti();
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  update(dt) {
    const p = this.player;

    if (p.invulnerableTimer > 0) p.invulnerableTimer--;
    if (p.shootAnimTimer > 0) p.shootAnimTimer--;

    this.level.update(dt);

    // 1. Movement controls
    let moveDir = 0;
    if (this.keys['KeyA'] || this.keys['ArrowLeft'] || this.touchKeys.left) moveDir -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight'] || this.touchKeys.right) moveDir += 1;

    if (moveDir !== 0) {
      p.vx += moveDir * Physics.ACCELERATION;
      p.facingRight = moveDir > 0;
      p.vx = Math.max(-Physics.MAX_RUN_SPEED, Math.min(Physics.MAX_RUN_SPEED, p.vx));
    } else {
      p.vx *= p.onGround ? Physics.FRICTION : Physics.AIR_FRICTION;
      if (Math.abs(p.vx) < 0.1) p.vx = 0;
    }

    // 2. Jump controls with DOUBLE JUMP!
    const jumpRequested = this.keys['Space'] || this.keys['KeyW'] || this.keys['ArrowUp'] || this.touchKeys.jump;

    if (jumpRequested && !this.jumpPressed) {
      if (p.onGround) {
        // First jump from ground
        p.vy = Physics.JUMP_FORCE;
        p.onGround = false;
        p.canDoubleJump = true;
        window.audio.playJump();
        this.particles.createDust(p.x + p.width / 2, p.y + p.height);
      } else if (p.canDoubleJump) {
        // Powerful Double Jump in mid-air!
        p.vy = Physics.DOUBLE_JUMP_FORCE;
        p.canDoubleJump = false;
        window.audio.playJump();
        this.particles.createDoubleJumpSparks(p.x + p.width / 2, p.y + p.height - 10);
      }
    }
    this.jumpPressed = jumpRequested;

    // Apply gravity
    p.vy += Physics.GRAVITY;
    p.vy = Math.min(Physics.TERMINAL_VELOCITY, p.vy);

    p.x += p.vx;
    p.y += p.vy;

    // Animation state
    if (!p.onGround) {
      p.state = p.vy < 0 ? 'jump' : 'fall';
    } else if (Math.abs(p.vx) > 0.4) {
      p.state = 'run';
      if (Math.random() < 0.15) {
        this.particles.createDust(p.x + p.width / 2, p.y + p.height);
      }
    } else {
      p.state = 'idle';
    }

    // 3. Platform & Moving Platform Collisions
    Physics.resolvePlatforms(p, this.level.platforms);

    // Reset double jump on ground
    if (p.onGround) {
      p.canDoubleJump = true;
    }

    // Check Bouncy Mushroom Pads
    for (const plat of this.level.platforms) {
      if (plat.type === 'mushroom-bounce' && p.onGround) {
        if (p.x + p.width > plat.x && p.x < plat.x + plat.width && Math.abs(p.y + p.height - plat.y) < 8) {
          p.vy = -17.5; // High catapult bounce!
          p.onGround = false;
          p.canDoubleJump = true;
          window.audio.playBounce();
          this.particles.createSparkle(p.x + p.width / 2, plat.y, '#f59e0b', 14);
        }
      }
    }

    // Check Rotating Obstacles collision
    for (const obs of this.level.rotatingObstacles) {
      if (p.invulnerableTimer <= 0 && Physics.checkCircleAABB(obs, p)) {
        this.hurtPlayer(obs.x);
        this.particles.createSparkle(obs.x, obs.y, '#ef4444', 12);
      }
    }

    // Arena gates collision
    if (this.level.arenaGate.solid && Physics.checkAABB(p, this.level.arenaGate)) {
      p.x = this.level.arenaGate.x + this.level.arenaGate.width;
      p.vx = 0;
    }
    if (this.level.exitGate.solid && Physics.checkAABB(p, this.level.exitGate)) {
      p.x = this.level.exitGate.x - p.width;
      p.vx = 0;
    }

    // Pit death
    if (p.y > this.height + 150) {
      this.triggerDeath();
      return;
    }

    if (p.x < 0) {
      p.x = 0;
      p.vx = 0;
    }

    // 4. Checkpoints
    for (const cp of this.level.checkpoints) {
      if (!cp.activated && Physics.checkAABB(p, cp)) {
        cp.activated = true;
        this.latestCheckpoint = {
          x: cp.x - 20,
          y: cp.y,
          zoneName: cp.zoneName
        };
        window.audio.playCheckpoint();
        this.particles.createSparkle(cp.x + cp.width / 2, cp.y + 10, '#10b981', 15);
        this.showToast(`Ellenőrzőpont elérve: ${cp.zoneName}!`, '🚩');
        document.getElementById('hud-checkpoint-text').textContent = cp.zoneName;
      }
    }

    // 5. Weapon Pickup
    if (!p.hasWeapon && !this.level.weaponPickup.pickedUp && Physics.checkAABB(p, this.level.weaponPickup)) {
      this.level.weaponPickup.pickedUp = true;
      p.hasWeapon = true;
      window.audio.playWeaponPickup();
      this.particles.createSparkle(this.level.weaponPickup.x, this.level.weaponPickup.y, '#06b6d4', 25);
      this.showToast('✨ Varázspálca felvéve! Kattints vagy nyomd a ⚡ / F gombot a lövéshez! ✨', '🪄');
    }

    // 6. Coins
    for (const c of this.level.coins) {
      if (!c.collected && Physics.checkAABB(p, c)) {
        c.collected = true;
        this.coinsCollected++;
        window.audio.playCoin();
        this.particles.createSparkle(c.x + c.width / 2, c.y + c.height / 2, '#f59e0b', 8);
        document.getElementById('hud-coins').textContent = this.coinsCollected;
      }
    }

    // 7. Enemies
    for (const en of this.level.enemies) {
      if (en.dead || en.squished) continue;

      if (Physics.checkAABB(p, en)) {
        if (p.vy > 0 && p.y + p.height - p.vy <= en.y + 14) {
          en.squished = true;
          p.vy = -9.0;
          p.canDoubleJump = true;
          window.audio.playStomp();
          this.particles.createSparkle(en.x + en.width / 2, en.y, '#f59e0b', 8);
        } else if (p.invulnerableTimer <= 0) {
          this.hurtPlayer(en.x);
        }
      }
    }

    // 8. Player Projectiles vs Boss
    for (let i = this.playerProjectiles.length - 1; i >= 0; i--) {
      const proj = this.playerProjectiles[i];
      proj.x += proj.vx;
      proj.life--;

      if (this.boss.active && !this.boss.isDefeated) {
        if (
          proj.x + proj.radius > this.boss.x &&
          proj.x - proj.radius < this.boss.x + this.boss.width &&
          proj.y + proj.radius > this.boss.y &&
          proj.y - proj.radius < this.boss.y + this.boss.height
        ) {
          this.boss.takeDamage(1);
          this.particles.createSparkle(proj.x, proj.y, '#ef4444', 14);
          this.playerProjectiles.splice(i, 1);
          continue;
        }
      }

      if (proj.life <= 0) {
        this.playerProjectiles.splice(i, 1);
      }
    }

    // 9. Boss Arena
    if (p.x >= this.level.bossArena.startX && !this.boss.active) {
      this.boss.active = true;
      this.level.arenaGate.solid = true;
      window.audio.startMusic('boss');
      this.boss.speak('Na, készen állsz a vereségre?', 3500);
      this.showToast('⚠️ VIGYÁZAT! ERIK BOSS MEGJELENT! ⚠️', '⚡');
    }

    if (this.boss.active) {
      this.boss.update(dt, p, this.particles);

      // Boss physical collision
      if (!this.boss.isDefeated && p.invulnerableTimer <= 0 && Physics.checkAABB(p, this.boss)) {
        this.hurtPlayer(this.boss.x, 1);
        if (p.hp <= 1) {
          this.boss.speak('NINCS MENEKVÉS!', 2800);
        } else {
          this.boss.speak('Ez fájt, igaz?', 2600);
        }
      }

      // Boss Fireball collisions
      for (let i = this.boss.projectiles.length - 1; i >= 0; i--) {
        const bp = this.boss.projectiles[i];
        if (
          p.invulnerableTimer <= 0 &&
          bp.x + bp.radius > p.x &&
          bp.x - bp.radius < p.x + p.width &&
          bp.y + bp.radius > p.y &&
          bp.y - bp.radius < p.y + p.height
        ) {
          this.hurtPlayer(bp.x, 1);
          this.particles.createSparkle(bp.x, bp.y, '#ef4444', 10);
          this.boss.projectiles.splice(i, 1);
        }
      }

      // Boss Ground Shockwave collisions
      for (let i = this.boss.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.boss.shockwaves[i];
        if (p.invulnerableTimer <= 0 && Physics.checkAABB(p, sw)) {
          this.hurtPlayer(sw.x, 1);
          this.particles.createSparkle(sw.x, sw.y, '#ef4444', 10);
        }
      }

      // Goal unlock
      if (this.boss.disappeared && this.level.exitGate.solid) {
        this.level.exitGate.solid = false;
        this.level.goal.unlocked = true;
        this.showToast('🏆 ERIK BOSS LEGYŐZVE! A kijárat nyitva áll!', '🌟');
      }
    }

    // 10. Goal reach
    if (this.level.goal.unlocked && Physics.checkAABB(p, this.level.goal)) {
      this.triggerVictory();
      return;
    }

    this.particles.update();
    this.updateHUD(dt);

    // Camera Lerp
    const targetCamX = p.x - this.width * 0.35;
    this.cameraX += (targetCamX - this.cameraX) * 0.1;
    this.cameraX = Math.max(0, Math.min(this.level.width - this.width, this.cameraX));
  }

  hurtPlayer(hazardX, damage = 1) {
    const p = this.player;
    p.hp = Math.max(0, p.hp - damage);
    p.invulnerableTimer = 85; // Generous invulnerability window (1.4s)
    p.vy = -6.5;
    p.vx = (p.x < hazardX ? -1 : 1) * 5.0;

    window.audio.playHurt();
    this.shakeScreen(15, 6);
    this.updateHeartsUI();

    if (p.hp <= 0) {
      this.triggerDeath();
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    let shakeX = 0, shakeY = 0;
    if (this.shakeDuration > 0) {
      this.shakeDuration--;
      shakeX = (Math.random() - 0.5) * this.shakeMagnitude;
      shakeY = (Math.random() - 0.5) * this.shakeMagnitude;
    }

    this.ctx.save();
    this.ctx.translate(shakeX, shakeY);

    this.level.drawBackground(this.ctx, this.cameraX, this.width, this.height);

    this.ctx.save();
    this.ctx.translate(-Math.floor(this.cameraX), 0);

    this.level.drawForeground(this.ctx);

    for (const cp of this.level.checkpoints) {
      Sprites.drawCheckpoint(this.ctx, cp);
    }

    if (!this.level.weaponPickup.pickedUp) {
      Sprites.drawWeaponPickup(this.ctx, this.level.weaponPickup);
    }

    for (const c of this.level.coins) {
      if (!c.collected) {
        Sprites.drawCoin(this.ctx, c);
      }
    }

    for (const en of this.level.enemies) {
      if (en.dead) continue;
      if (en.type === 'mushroom') {
        Sprites.drawMushroomEnemy(this.ctx, en);
      } else if (en.type === 'bat') {
        Sprites.drawBatEnemy(this.ctx, en);
      }
    }

    this.boss.draw(this.ctx);

    Sprites.drawGoal(this.ctx, this.level.goal);

    for (const proj of this.playerProjectiles) {
      Sprites.drawProjectile(this.ctx, proj);
    }

    if (this.gameState === 'PLAYING') {
      const isFlicker = this.player.invulnerableTimer > 0 && Math.floor(this.player.invulnerableTimer / 4) % 2 === 0;
      if (!isFlicker) {
        Sprites.drawPlayer(
          this.ctx,
          this.player.x,
          this.player.y,
          this.player.width,
          this.player.height,
          this.player.state,
          this.player.facingRight,
          this.player.hasWeapon,
          this.playerName,
          this.player.shootAnimTimer
        );
      }
    }

    this.particles.draw(this.ctx);

    this.ctx.restore();
    this.ctx.restore();
  }
}

window.addEventListener('load', () => {
  window.game = new Game();
});
