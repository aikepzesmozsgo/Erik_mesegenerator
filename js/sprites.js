/* ===================================================
   ERIKRUN - SPRITES & PROCEDURAL RENDERING ENGINE
   - Perfected Character Colors (Brown hair, Black T-shirt, Gray pants, White sneakers)
   - Erik Boss (Brown hair, Royal Blue T-shirt, Black pants, Brown shoes + BOOST MODE Aura!)
   - Dynamic Speech Bubble System for Erik Boss
   - Living World: Animated Birds, Sun, Moon, Stars, Day-Night Transitions
   - Upgraded Crystal Blaster Weapon, Moving Platforms & Rotating Parkour Obstacles
   =================================================== */

const Sprites = {
  // --- PLAYER CHARACTER ---
  // Brown hair, Black T-shirt, Gray pants, White sneakers
  drawPlayer(ctx, x, y, width, height, state, facingRight, hasWeapon, name, shootAnimTimer = 0) {
    ctx.save();
    ctx.translate(x + width / 2, y + height);

    if (!facingRight) {
      ctx.scale(-1, 1);
    }

    const time = performance.now() * 0.007;
    let legOffset = 0;
    let armAngle = 0;
    let bodyBob = 0;

    if (state === 'run') {
      legOffset = Math.sin(time * 2.8) * 16;
      armAngle = Math.cos(time * 2.8) * 0.6;
      bodyBob = Math.abs(Math.sin(time * 2.8)) * 4.5;
    } else if (state === 'jump') {
      legOffset = -8;
      armAngle = -0.9;
      bodyBob = -4;
    } else if (state === 'fall') {
      legOffset = 5;
      armAngle = -0.5;
      bodyBob = 2;
    } else {
      // Idle
      bodyBob = Math.sin(time * 1.6) * 2;
      armAngle = Math.sin(time * 1.3) * 0.12;
    }

    const scale = height / 58;
    ctx.scale(scale, scale);
    const cy = -bodyBob;

    // Soft Shadow
    ctx.beginPath();
    ctx.ellipse(0, 2, 17, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fill();

    // --- LEGS & WHITE SNEAKERS ---
    // Gray pants: #475569 / #64748b with clean seams
    // White sneakers: #ffffff / #f8fafc with red racing stripe #ef4444

    // Left Leg (Back)
    ctx.save();
    ctx.translate(-7, -22 + cy);
    ctx.rotate((-legOffset * Math.PI) / 180);
    // Pants
    ctx.fillStyle = '#475569';
    ctx.fillRect(-4, 0, 8, 16);
    // Sneaker
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-5, 14, 11, 7, [2, 4, 3, 2]);
    ctx.fill();
    ctx.fillStyle = '#ef4444'; // Red stripe
    ctx.fillRect(-5, 17, 10, 2);
    ctx.fillStyle = '#1e293b'; // Sole
    ctx.fillRect(-5, 20, 11, 2);
    ctx.restore();

    // Right Leg (Front)
    ctx.save();
    ctx.translate(6, -22 + cy);
    ctx.rotate((legOffset * Math.PI) / 180);
    // Pants
    ctx.fillStyle = '#64748b';
    ctx.fillRect(-4, 0, 8, 16);
    // Sneaker
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(-4, 14, 12, 7, [2, 5, 3, 2]);
    ctx.fill();
    ctx.fillStyle = '#ef4444'; // Red stripe
    ctx.fillRect(-4, 17, 11, 2);
    ctx.fillStyle = '#1e293b'; // Sole
    ctx.fillRect(-4, 20, 12, 2);
    ctx.restore();

    // --- TORSO / BLACK T-SHIRT ---
    ctx.save();
    ctx.translate(0, -38 + cy);

    // Deep Black T-shirt
    ctx.fillStyle = '#151821';
    ctx.beginPath();
    ctx.roundRect(-10, 0, 20, 18, [4, 4, 3, 3]);
    ctx.fill();

    // Gold ERIKRUN Star Emblem
    ctx.fillStyle = '#f59e0b';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', 0, 12);

    // T-shirt Collar & Shading
    ctx.fillStyle = '#232738';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI);
    ctx.fill();
    ctx.restore();

    // --- BACK ARM ---
    ctx.save();
    ctx.translate(-10, -36 + cy);
    ctx.rotate(-armAngle);
    ctx.fillStyle = '#151821';
    ctx.fillRect(-3, 0, 6, 7);
    ctx.fillStyle = '#fbc531'; // Skin
    ctx.fillRect(-2, 7, 5, 8);
    ctx.beginPath();
    ctx.arc(0, 16, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- HEAD & BROWN HAIR ---
    ctx.save();
    ctx.translate(0, -45 + cy);

    // Neck
    ctx.fillStyle = '#e1b12c';
    ctx.fillRect(-3, 6, 6, 4);

    // Face Skin
    ctx.fillStyle = '#fbc531';
    ctx.beginPath();
    ctx.roundRect(-9, -8, 18, 16, 6);
    ctx.fill();

    // Cheeks
    ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.beginPath();
    ctx.arc(4, 2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(3, -1, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(3.6, -1.8, 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(2, 2, 3, 0.1 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();

    // Rich Brown Hair (#5c3826 with warm highlights #804e30)
    ctx.fillStyle = '#5c3826';
    ctx.beginPath();
    ctx.arc(0, -6, 11, Math.PI, 0, false);
    ctx.lineTo(11, -3);
    ctx.lineTo(8, -1);
    ctx.lineTo(5, -4);
    ctx.lineTo(2, 0);
    ctx.lineTo(-2, -3);
    ctx.lineTo(-7, 1);
    ctx.lineTo(-10, -4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#804e30';
    ctx.beginPath();
    ctx.arc(-2, -8, 7, Math.PI * 0.9, Math.PI * 1.8, false);
    ctx.fill();
    ctx.restore();

    // --- FRONT ARM & WEAPON ---
    ctx.save();
    ctx.translate(8, -36 + cy);

    if (shootAnimTimer > 0) {
      ctx.rotate(-0.35);
    } else {
      ctx.rotate(armAngle);
    }

    ctx.fillStyle = '#232738';
    ctx.fillRect(-3, 0, 6, 8);
    ctx.fillStyle = '#fbc531';
    ctx.fillRect(-2, 8, 5, 8);
    ctx.beginPath();
    ctx.arc(0, 16, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Upgraded Magic Star Blaster
    if (hasWeapon) {
      ctx.save();
      ctx.translate(1, 16);
      ctx.rotate(shootAnimTimer > 0 ? 0.3 : 0.8);

      // Staff (Golden Filigree)
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-1.5, -18, 3, 22);

      // Gold Ferrules
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-2.5, -14, 5, 3);
      ctx.fillRect(-2.5, 2, 5, 2);

      // Pulsing Crystal Star Head
      const crystalPulse = Math.sin(time * 3) * 1.5;
      ctx.fillStyle = '#06b6d4';
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(0, -20, 5.5 + crystalPulse * 0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, -20, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Muzzle charge flash
      if (shootAnimTimer > 0) {
        ctx.fillStyle = '#facc15';
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(0, -28, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();

    ctx.restore();

    // Name badge above hero
    ctx.save();
    ctx.font = 'bold 12px "Fredoka", sans-serif';
    ctx.textAlign = 'center';
    const labelX = x + width / 2;
    const labelY = y - 14;

    const nameText = name || 'Hős';
    const textWidth = ctx.measureText(nameText).width;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.beginPath();
    ctx.roundRect(labelX - textWidth / 2 - 8, labelY - 14, textWidth + 16, 18, 8);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 4;
    ctx.fillText(nameText, labelX, labelY);
    ctx.restore();
  },

  // --- ERIK BOSS (Brown hair, Royal Blue T-shirt, Black pants, Brown shoes) ---
  // + BOOST MODE Fiery Aura & Speech Bubble System
  drawBoss(ctx, boss) {
    const { x, y, width, height, facingRight, state, hp, isDefeated, isBoost, speech } = boss;

    ctx.save();
    ctx.translate(x + width / 2, y + height);

    if (!facingRight) {
      ctx.scale(-1, 1);
    }

    const time = performance.now() * 0.007;
    const scale = height / 70;
    ctx.scale(scale, scale);

    // Defeated State: Red tint, fallen flat on ground
    if (isDefeated) {
      ctx.rotate(Math.PI / 2);
      ctx.translate(-20, -10);

      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 18;

      ctx.beginPath();
      ctx.roundRect(-22, -18, 44, 20, 8);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(26, -10, 14, 0, Math.PI * 2);
      ctx.fill();

      // Dizzy X eyes
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(22, -14); ctx.lineTo(26, -10);
      ctx.moveTo(26, -14); ctx.lineTo(22, -10);
      ctx.moveTo(29, -14); ctx.lineTo(33, -10);
      ctx.moveTo(33, -14); ctx.lineTo(29, -10);
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        const starAngle = time * 2 + (i * Math.PI * 2) / 3;
        const sx = 26 + Math.cos(starAngle) * 20;
        const sy = -28 + Math.sin(starAngle) * 8;
        ctx.fillStyle = '#f59e0b';
        ctx.font = '12px sans-serif';
        ctx.fillText('⭐', sx, sy);
      }

      ctx.restore();
      return;
    }

    // BOOST MODE AURA (Fiery red/orange energy flames & lightning)
    if (isBoost) {
      ctx.save();
      const auraPulse = Math.sin(time * 6) * 4;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.ellipse(0, -35, 34 + auraPulse, 45 + auraPulse, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crackling energy sparks
      ctx.fillStyle = '#f59e0b';
      for (let s = 0; s < 4; s++) {
        const ang = time * 4 + s * 1.5;
        const spX = Math.cos(ang) * 28;
        const spY = -35 + Math.sin(ang) * 35;
        ctx.beginPath();
        ctx.arc(spX, spY, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    let legOffset = 0;
    let armAngle = 0;
    let bodyBob = 0;

    if (state === 'charge') {
      legOffset = Math.sin(time * 3.5) * 22;
      armAngle = Math.cos(time * 3.5) * 0.9;
      bodyBob = Math.abs(Math.sin(time * 3.5)) * 5;
    } else if (state === 'jump' || state === 'slam') {
      legOffset = -10;
      armAngle = -1.2;
      bodyBob = -6;
    } else {
      bodyBob = Math.sin(time * 1.8) * 3;
      armAngle = Math.sin(time * 1.5) * 0.22;
    }

    const cy = -bodyBob;
    const isHurt = boss.hurtTimer > 0;

    // Shadow
    ctx.beginPath();
    ctx.ellipse(0, 3, 25, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.fill();

    // --- LEGS & BROWN SHOES ---
    // Black combat pants: #0f172a / #1e293b
    // Rich Leather Brown shoes: #78350f / #92400e

    // Left Leg
    ctx.save();
    ctx.translate(-9, -26 + cy);
    ctx.rotate((-legOffset * Math.PI) / 180);
    ctx.fillStyle = isHurt ? '#fca5a5' : '#0f172a';
    ctx.fillRect(-5, 0, 10, 20);
    // Brown shoe
    ctx.fillStyle = isHurt ? '#fca5a5' : '#78350f';
    ctx.beginPath();
    ctx.roundRect(-6, 17, 14, 9, [3, 5, 3, 2]);
    ctx.fill();
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-6, 24, 14, 3);
    ctx.restore();

    // Right Leg
    ctx.save();
    ctx.translate(9, -26 + cy);
    ctx.rotate((legOffset * Math.PI) / 180);
    ctx.fillStyle = isHurt ? '#fca5a5' : '#1e293b';
    ctx.fillRect(-5, 0, 10, 20);
    // Brown shoe
    ctx.fillStyle = isHurt ? '#fca5a5' : '#92400e';
    ctx.beginPath();
    ctx.roundRect(-5, 17, 15, 9, [3, 6, 3, 2]);
    ctx.fill();
    ctx.fillStyle = '#451a03';
    ctx.fillRect(-5, 24, 15, 3);
    ctx.restore();

    // --- TORSO / ROYAL BLUE T-SHIRT ---
    // Royal Blue: #1d4ed8 / #2563eb / #3b82f6
    ctx.save();
    ctx.translate(0, -48 + cy);
    ctx.fillStyle = isHurt ? '#ffffff' : (isBoost ? '#dc2626' : '#2563eb');
    ctx.beginPath();
    ctx.roundRect(-15, 0, 30, 24, [6, 6, 4, 4]);
    ctx.fill();

    // Shirt highlights
    ctx.fillStyle = isHurt ? '#fca5a5' : (isBoost ? '#f87171' : '#3b82f6');
    ctx.beginPath();
    ctx.arc(0, 4, 8, 0, Math.PI);
    ctx.fill();

    // Combat Belt
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-15, 21, 30, 4);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-4, 20, 8, 6);
    ctx.restore();

    // --- BACK ARM ---
    ctx.save();
    ctx.translate(-14, -45 + cy);
    ctx.rotate(-armAngle);
    ctx.fillStyle = isHurt ? '#ffffff' : (isBoost ? '#dc2626' : '#1d4ed8');
    ctx.fillRect(-4, 0, 8, 10);
    ctx.fillStyle = isHurt ? '#fca5a5' : '#f5cd79';
    ctx.fillRect(-3, 10, 6, 10);
    ctx.beginPath();
    ctx.arc(0, 22, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- HEAD & BROWN HAIR ---
    ctx.save();
    ctx.translate(0, -58 + cy);

    ctx.fillStyle = isHurt ? '#fca5a5' : '#f5cd79';
    ctx.beginPath();
    ctx.roundRect(-12, -10, 24, 20, 8);
    ctx.fill();

    // Boss Eyes (Determined Brow)
    ctx.fillStyle = isBoost ? '#ef4444' : '#0f172a';
    ctx.beginPath();
    ctx.arc(5, -2, 2.8, 0, Math.PI * 2);
    ctx.fill();

    // Brow
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(1, -7); ctx.lineTo(10, -4);
    ctx.stroke();

    // Smirk
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(5, 3, 4, 0, Math.PI * 0.7);
    ctx.stroke();

    // Brown Hair (#452a19 / #5c3822)
    ctx.fillStyle = isHurt ? '#ffffff' : '#452a19';
    ctx.beginPath();
    ctx.arc(0, -8, 14, Math.PI, 0, false);
    ctx.lineTo(14, -2);
    ctx.lineTo(10, 0);
    ctx.lineTo(5, -4);
    ctx.lineTo(0, 1);
    ctx.lineTo(-6, -3);
    ctx.lineTo(-12, 1);
    ctx.lineTo(-14, -4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isHurt ? '#fca5a5' : '#5c3822';
    ctx.beginPath();
    ctx.arc(-2, -11, 10, Math.PI * 0.9, Math.PI * 1.8, false);
    ctx.fill();
    ctx.restore();

    // --- FRONT ARM & FIST ---
    ctx.save();
    ctx.translate(13, -45 + cy);
    ctx.rotate(armAngle);
    ctx.fillStyle = isHurt ? '#ffffff' : (isBoost ? '#dc2626' : '#2563eb');
    ctx.fillRect(-4, 0, 8, 10);
    ctx.fillStyle = isHurt ? '#fca5a5' : '#f5cd79';
    ctx.fillRect(-3, 10, 6, 10);
    ctx.beginPath();
    ctx.arc(0, 22, 6, 0, Math.PI * 2);
    ctx.fill();

    if (state === 'charge' || state === 'attack' || isBoost) {
      ctx.fillStyle = isBoost ? 'rgba(239, 68, 68, 0.8)' : 'rgba(59, 130, 246, 0.7)';
      ctx.shadowColor = isBoost ? '#ef4444' : '#3b82f6';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(0, 22, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.restore();

    // --- DYNAMIC SPEECH BUBBLE SYSTEM FOR ERIK BOSS ---
    if (!isDefeated && speech && speech.text && speech.timer > 0) {
      ctx.save();
      ctx.font = 'bold 14px "Fredoka", sans-serif';
      const text = speech.text;
      const textMetrics = ctx.measureText(text);
      const bubbleW = textMetrics.width + 24;
      const bubbleH = 34;
      const bubbleX = x + width / 2 - bubbleW / 2;
      const bubbleY = y - 75;

      // Bubble shadow & background
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(bubbleX, bubbleY, bubbleW, bubbleH, 12);
      ctx.fill();

      // Tail pointer to Boss
      ctx.beginPath();
      ctx.moveTo(x + width / 2 - 8, bubbleY + bubbleH);
      ctx.lineTo(x + width / 2, bubbleY + bubbleH + 10);
      ctx.lineTo(x + width / 2 + 8, bubbleY + bubbleH);
      ctx.closePath();
      ctx.fill();

      // Border
      ctx.strokeStyle = isBoost ? '#ef4444' : '#1e293b';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Speech Text
      ctx.fillStyle = isBoost ? '#b91c1c' : '#0f172a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 0;
      ctx.fillText(text, x + width / 2, bubbleY + bubbleH / 2);

      ctx.restore();
    }
  },

  // --- LIVING WORLD: BIRDS, SUN, MOON & DAY-NIGHT SKY ---
  drawLivingSky(ctx, width, height, timeOfDay) {
    // timeOfDay: 0.0 to 1.0 (0=Noon, 0.25=Sunset, 0.5=Midnight, 0.75=Dawn)
    let skyTop, skyMid, skyBottom;
    let sunAlpha = 1, moonAlpha = 0;
    let starAlpha = 0;

    if (timeOfDay < 0.2) {
      // Full Day
      skyTop = '#0284c7'; skyMid = '#38bdf8'; skyBottom = '#bae6fd';
      sunAlpha = 1; moonAlpha = 0; starAlpha = 0;
    } else if (timeOfDay < 0.4) {
      // Sunset
      const t = (timeOfDay - 0.2) / 0.2;
      skyTop = '#1e1b4b'; skyMid = '#9d174d'; skyBottom = '#f97316';
      sunAlpha = 1 - t; moonAlpha = t; starAlpha = t * 0.7;
    } else if (timeOfDay < 0.7) {
      // Night
      skyTop = '#030712'; skyMid = '#0f172a'; skyBottom = '#1e1b4b';
      sunAlpha = 0; moonAlpha = 1; starAlpha = 1;
    } else {
      // Dawn
      const t = (timeOfDay - 0.7) / 0.3;
      skyTop = '#0c4a6e'; skyMid = '#7c3aed'; skyBottom = '#f43f5e';
      sunAlpha = t; moonAlpha = 1 - t; starAlpha = (1 - t) * 0.5;
    }

    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, skyTop);
    grad.addColorStop(0.55, skyMid);
    grad.addColorStop(1, skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Stars at night
    if (starAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = starAlpha;
      ctx.fillStyle = '#ffffff';
      const time = performance.now() * 0.003;
      for (let i = 0; i < 45; i++) {
        const sx = ((i * 137.5) % width);
        const sy = ((i * 93.7) % (height * 0.55));
        const twinkle = Math.sin(time + i) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2 * twinkle + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Sun
    if (sunAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = sunAlpha;
      const sunX = width * 0.75;
      const sunY = height * 0.22;

      // Sun Corona Glow
      const corona = ctx.createRadialGradient(sunX, sunY, 15, sunX, sunY, 90);
      corona.addColorStop(0, 'rgba(253, 224, 71, 0.8)');
      corona.addColorStop(0.5, 'rgba(251, 146, 60, 0.25)');
      corona.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 90, 0, Math.PI * 2);
      ctx.fill();

      // Sun Disc
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Moon
    if (moonAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = moonAlpha;
      const moonX = width * 0.25;
      const moonY = height * 0.2;

      // Moon Halo
      const halo = ctx.createRadialGradient(moonX, moonY, 15, moonX, moonY, 70);
      halo.addColorStop(0, 'rgba(224, 231, 255, 0.7)');
      halo.addColorStop(1, 'rgba(224, 231, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 70, 0, Math.PI * 2);
      ctx.fill();

      // Crescent Moon
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
      ctx.fill();
      // Inner shadow for crescent shape
      ctx.fillStyle = skyTop;
      ctx.beginPath();
      ctx.arc(moonX + 10, moonY - 4, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  },

  // Draw Flying Birds
  drawBirds(ctx, birds) {
    ctx.save();
    for (const b of birds) {
      ctx.save();
      ctx.translate(b.x, b.y);
      if (b.vx < 0) ctx.scale(-1, 1);

      const wing = Math.sin(b.wingTime) * 8;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = b.size > 1 ? 2.2 : 1.5;
      ctx.lineCap = 'round';

      ctx.beginPath();
      // Left wing
      ctx.moveTo(-10 * b.size, wing * b.size);
      ctx.quadraticCurveTo(-5 * b.size, -6 * b.size, 0, 0);
      // Right wing
      ctx.quadraticCurveTo(5 * b.size, -6 * b.size, 10 * b.size, wing * b.size);
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  },

  // --- PARKOUR MECHANICS: MOVING PLATFORMS & ROTATING OBSTACLES ---
  drawMovingPlatform(ctx, plat) {
    const { x, y, width, height } = plat;
    ctx.save();
    // Metal / Runic Frame
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, 8);
    ctx.fill();

    // Glowing Neon Edge
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Runic Power Core
    const time = performance.now() * 0.005;
    const pulse = Math.sin(time * 3) * 0.3 + 0.7;
    ctx.fillStyle = `rgba(56, 189, 248, ${pulse})`;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.roundRect(x + 12, y + 6, width - 24, height - 12, 4);
    ctx.fill();

    ctx.restore();
  },

  drawRotatingObstacle(ctx, obs) {
    const { x, y, radius, angle } = obs;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Center Hub
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 4 Spiked Saw Blades / Energy Cutters
    ctx.fillStyle = '#dc2626';
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 14;

    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(0, radius);
      ctx.lineTo(6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  },

  // Draw Mushrooms, Bats, Checkpoints, Goal, Coins (Preserved & Enhanced)
  drawMushroomEnemy(ctx, enemy) {
    const { x, y, width, height, squished } = enemy;
    const time = performance.now() * 0.008;

    ctx.save();
    ctx.translate(x + width / 2, y + height);
    if (squished) ctx.scale(1.4, 0.25);

    const scale = height / 32;
    ctx.scale(scale, scale);

    // Stem
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.roundRect(-8, -14, 16, 14, [0, 0, 4, 4]);
    ctx.fill();

    // Walking feet
    const footOffset = Math.sin(time * 3) * 3;
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.ellipse(-6 + footOffset, 0, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(6 - footOffset, 0, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cap
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(0, -14, 15, Math.PI, 0, false);
    ctx.fill();

    // Dots
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-7, -20, 3, 0, Math.PI * 2);
    ctx.arc(6, -18, 2.5, 0, Math.PI * 2);
    ctx.arc(0, -24, 2, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-4, -8, 2, 0, Math.PI * 2);
    ctx.arc(4, -8, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  drawBatEnemy(ctx, enemy) {
    const { x, y, width, height } = enemy;
    const time = performance.now() * 0.01;
    const wingFlap = Math.sin(time * 2);

    ctx.save();
    ctx.translate(x + width / 2, y + height / 2);

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(-4, -2, 2.5, 0, Math.PI * 2);
    ctx.arc(4, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.quadraticCurveTo(-18, -14 * wingFlap, -22, 6 * wingFlap);
    ctx.quadraticCurveTo(-14, 0, -6, 4);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.quadraticCurveTo(18, -14 * wingFlap, 22, 6 * wingFlap);
    ctx.quadraticCurveTo(14, 0, 6, 4);
    ctx.fill();

    ctx.restore();
  },

  drawCheckpoint(ctx, cp) {
    const { x, y, width, height, activated } = cp;
    const time = performance.now() * 0.005;

    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.roundRect(4, height - 10, width - 8, 10, 3);
    ctx.fill();

    ctx.fillStyle = '#d97706';
    ctx.fillRect(width / 2 - 3, 6, 6, height - 16);

    ctx.fillStyle = activated ? '#f59e0b' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(width / 2, 6, 6, 0, Math.PI * 2);
    ctx.fill();

    const wave = Math.sin(time * 3) * 4;
    ctx.fillStyle = activated ? '#10b981' : '#64748b';
    if (activated) {
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 14;
    }

    ctx.beginPath();
    ctx.moveTo(width / 2 + 3, 10);
    ctx.quadraticCurveTo(width / 2 + 20, 10 + wave, width / 2 + 32, 18);
    ctx.quadraticCurveTo(width / 2 + 18, 28 - wave, width / 2 + 3, 26);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(activated ? '★' : '·', width / 2 + 11, 20 + wave * 0.5);

    ctx.restore();
  },

  drawWeaponPickup(ctx, wp) {
    const { x, y, width, height } = wp;
    const time = performance.now() * 0.005;
    const hoverY = Math.sin(time * 2.5) * 6;

    ctx.save();
    ctx.translate(x + width / 2, y + height / 2 + hoverY);

    ctx.fillStyle = 'rgba(6, 182, 212, 0.3)';
    ctx.shadowColor = '#06b6d4';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(Math.PI / 4 + Math.sin(time * 2) * 0.1);

    ctx.fillStyle = '#d97706';
    ctx.fillRect(-2, -18, 4, 34);

    ctx.fillStyle = '#06b6d4';
    ctx.beginPath();
    ctx.arc(0, -20, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -20, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  },

  drawCoin(ctx, coin) {
    const { x, y, width, height } = coin;
    const time = performance.now() * 0.006;
    const stretch = Math.abs(Math.cos(time * 2));

    ctx.save();
    ctx.translate(x + width / 2, y + height / 2);
    ctx.scale(stretch, 1);

    ctx.fillStyle = '#f59e0b';
    ctx.shadowColor = 'rgba(245, 158, 11, 0.6)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(0, 0, width / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.arc(0, 0, width / 2 - 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, 0);

    ctx.restore();
  },

  drawProjectile(ctx, proj) {
    const { x, y, radius, isBoss, isBoost } = proj;

    ctx.save();
    ctx.translate(x, y);

    if (isBoss) {
      ctx.fillStyle = isBoost ? '#b91c1c' : '#ef4444';
      ctx.shadowColor = isBoost ? '#dc2626' : '#ef4444';
      ctx.shadowBlur = isBoost ? 22 : 16;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#06b6d4';
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  },

  drawGoal(ctx, goal) {
    const { x, y, width, height, unlocked } = goal;
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, 16, height);
    ctx.fillRect(width - 16, 0, 16, height);

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 0, width, 18);
    ctx.beginPath();
    ctx.arc(width / 2, 18, width / 2 - 16, Math.PI, 0, false);
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#d97706';
    ctx.stroke();

    if (unlocked) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 25;
      ctx.fillRect(16, 18, width - 32, height - 18);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px "Fredoka", sans-serif';
      ctx.fillText('✨ GOAL ✨', width / 2 - 38, height / 2);
    } else {
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 4;
      for (let bx = 26; bx < width - 20; bx += 14) {
        ctx.beginPath();
        ctx.moveTo(bx, 18);
        ctx.lineTo(bx, height);
        ctx.stroke();
      }
      ctx.fillStyle = '#ef4444';
      ctx.font = '20px sans-serif';
      ctx.fillText('🔒', width / 2 - 10, height / 2);
    }

    ctx.restore();
  }
};

window.Sprites = Sprites;
