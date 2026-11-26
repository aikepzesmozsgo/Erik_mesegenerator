/* ===================================================
   ERIKRUN AUDIO ENGINE - Web Audio API Synthesizer
   - Chill Adventure Background Music
   - Epic Boss Battle Theme & Supercharged BOOST Theme
   - Full Volume Controls (Music, SFX, Mute toggles)
   - Boss Speech Synthesizer Voice Blips
   =================================================== */

class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;

    // Volume states (0.0 to 1.0)
    this.masterVolume = 0.8;
    this.musicVolume = 0.5;
    this.sfxVolume = 0.8;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.isMuted = false;

    this.currentTrack = null;
    this.musicPlaying = false;
    this.timerId = null;
    this.step = 0;
    this.tempoMultiplier = 1.0;
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(this.musicEnabled ? this.musicVolume : 0, this.ctx.currentTime);
    this.musicGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.setValueAtTime(this.sfxEnabled ? this.sfxVolume : 0, this.ctx.currentTime);
    this.sfxGain.connect(this.masterGain);
  }

  ensureContext() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMusicVolume(vol) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.musicEnabled && !this.isMuted ? this.musicVolume : 0, this.ctx.currentTime);
    }
  }

  setSfxVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.sfxEnabled && !this.isMuted ? this.sfxVolume : 0, this.ctx.currentTime);
    }
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    this.setMusicVolume(this.musicVolume);
    return this.musicEnabled;
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    this.setSfxVolume(this.sfxVolume);
    return this.sfxEnabled;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  // --- Sound Effects ---

  playJump() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.16);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  playBounce() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, t);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.22);

    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.25);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.25);
  }

  playCoin() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, t); // B5
    osc.frequency.setValueAtTime(1318.51, t + 0.08); // E6

    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.35);
  }

  playStomp() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(280, t);
    osc.frequency.exponentialRampToValueAtTime(60, t + 0.14);

    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.16);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.16);
  }

  playShoot() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Magic Star Blaster attack sound
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1100, t);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.18);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  playWeaponPickup() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, idx) => {
      const t = this.ctx.currentTime + idx * 0.07;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.35, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.22);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  playCheckpoint() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      const t = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.32, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.28);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  playBossHit() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.22);

    gain.gain.setValueAtTime(0.65, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.24);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.24);
  }

  playBossBoost() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Power roar & explosion
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.linearRampToValueAtTime(450, t + 0.35);
    osc.frequency.exponentialRampToValueAtTime(100, t + 0.7);

    gain.gain.setValueAtTime(0.7, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.75);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.75);
  }

  // Boss Speech blip/grunt audio effect
  playBossVoice() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const pitches = [110, 120, 105, 125, 95];
    for (let i = 0; i < 3; i++) {
      const t = this.ctx.currentTime + i * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      const freq = pitches[Math.floor(Math.random() * pitches.length)];
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.7, t + 0.05);

      gain.gain.setValueAtTime(0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.06);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.07);
    }
  }

  playHurt() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190, t);
    osc.frequency.linearRampToValueAtTime(75, t + 0.16);

    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.18);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    osc.stop(t + 0.18);
  }

  playBossDefeat() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const notes = [440, 392, 349.23, 293.66, 220, 146.83];
    notes.forEach((freq, idx) => {
      const t = this.ctx.currentTime + idx * 0.18;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.4, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.35);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  playDefeatJingle() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const notes = [329.63, 293.66, 261.63, 220.00];
    notes.forEach((freq, idx) => {
      const t = this.ctx.currentTime + idx * 0.22;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.4, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.4);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + 0.42);
    });
  }

  playVictoryJingle() {
    if (!this.sfxEnabled || this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const notes = [
      { f: 523.25, d: 0.14 },
      { f: 659.25, d: 0.14 },
      { f: 783.99, d: 0.14 },
      { f: 1046.5, d: 0.32 },
      { f: 880.00, d: 0.14 },
      { f: 1046.5, d: 0.50 }
    ];

    let timeOffset = 0;
    notes.forEach((n) => {
      const t = this.ctx.currentTime + timeOffset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, t);

      gain.gain.setValueAtTime(0.45, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + n.d);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(t);
      osc.stop(t + n.d + 0.05);

      timeOffset += n.d * 0.85;
    });
  }

  // --- Dynamic Procedural Music Tracks ---
  startMusic(trackName = 'world', isBoost = false) {
    if (this.currentTrack === trackName && this.musicPlaying && this.isBoostMode === isBoost) return;
    this.stopMusic();
    this.currentTrack = trackName;
    this.isBoostMode = isBoost;
    this.musicPlaying = true;
    this.ensureContext();

    this.step = 0;
    // World = Chill (108 BPM), Boss = Epic (138 BPM), Boss Boost = (156 BPM)
    let tempo = 108;
    if (trackName === 'boss') {
      tempo = isBoost ? 156 : 138;
    }

    const intervalMs = (60 / tempo) * 1000 / 2;

    // Chill Adventure Parkour Theme (relaxed, mellow chords & cheerful melody)
    const melodyWorld = [
      523.25, 0, 587.33, 659.25, 0, 783.99, 0, 880,
      783.99, 0, 659.25, 0, 523.25, 587.33, 659.25, 0,
      587.33, 0, 659.25, 0, 783.99, 0, 880, 0,
      1046.5, 987.77, 880, 783.99, 659.25, 0, 523.25, 0
    ];

    const bassWorld = [
      130.81, 0, 130.81, 0, 164.81, 0, 164.81, 0,
      174.61, 0, 174.61, 0, 130.81, 0, 196.00, 0,
      146.83, 0, 146.83, 0, 196.00, 0, 196.00, 0,
      130.81, 0, 164.81, 0, 196.00, 0, 130.81, 0
    ];

    // Epic Boss Fight Theme (fast, dramatic, heavy driving bass)
    const melodyBoss = [
      440, 440, 466.16, 440, 523.25, 440, 415.30, 440,
      587.33, 587.33, 554.37, 523.25, 493.88, 523.25, 440, 0,
      659.25, 0, 659.25, 622.25, 587.33, 554.37, 523.25, 493.88,
      440, 440, 523.25, 659.25, 783.99, 659.25, 523.25, 440
    ];

    const bassBoss = [
      110, 110, 110, 110, 130.81, 130.81, 110, 110,
      146.83, 146.83, 138.59, 138.59, 130.81, 130.81, 110, 110,
      164.81, 164.81, 155.56, 155.56, 146.83, 146.83, 138.59, 138.59,
      110, 110, 130.81, 130.81, 164.81, 164.81, 110, 110
    ];

    const melody = trackName === 'boss' ? melodyBoss : melodyWorld;
    const bass = trackName === 'boss' ? bassBoss : bassWorld;

    const playStep = () => {
      if (!this.musicPlaying || this.isMuted || !this.musicEnabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      const melFreq = melody[this.step % melody.length];
      const basFreq = bass[this.step % bass.length];

      // Melody
      if (melFreq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = trackName === 'boss' ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(melFreq, t);

        const vol = trackName === 'boss' ? 0.09 : 0.14;
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + (intervalMs / 1000) * 0.9);

        osc.connect(gain);
        gain.connect(this.musicGain);

        osc.start(t);
        osc.stop(t + (intervalMs / 1000) * 0.95);
      }

      // Driving Bass
      if (basFreq > 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = trackName === 'boss' ? 'sawtooth' : 'triangle';
        bOsc.frequency.setValueAtTime(basFreq, t);

        const bVol = trackName === 'boss' ? 0.22 : 0.18;
        bGain.gain.setValueAtTime(bVol, t);
        bGain.gain.exponentialRampToValueAtTime(0.001, t + (intervalMs / 1000) * 0.85);

        bOsc.connect(bGain);
        bGain.connect(this.musicGain);

        bOsc.start(t);
        bOsc.stop(t + (intervalMs / 1000) * 0.9);
      }

      // Extra Hi-Hat / Arp in Boost Mode
      if (trackName === 'boss' && this.isBoostMode && this.step % 2 === 0) {
        const hOsc = this.ctx.createOscillator();
        const hGain = this.ctx.createGain();
        hOsc.type = 'triangle';
        hOsc.frequency.setValueAtTime(1760 + (this.step % 4) * 220, t);
        hGain.gain.setValueAtTime(0.05, t);
        hGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        hOsc.connect(hGain);
        hGain.connect(this.musicGain);
        hOsc.start(t);
        hOsc.stop(t + 0.08);
      }

      this.step++;
    };

    this.timerId = setInterval(playStep, intervalMs);
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

window.audio = new AudioManager();
