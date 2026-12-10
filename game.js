                                                                        
                                                

                         
                                                                       
                                                          
                                                     
                                                           
                                                            
                                                                   
                                                        
                                                                   
                                                 
                                                                           

                                                                    
                                                                       
                                                                          
                                                                           

(() => {
  "use strict";

                                                                        
                                              
                                                                        
                                                                       
                                                                      
  const CONFIG = {
    world: {
      startSpeed: 180,                                                          
      maxSpeed: 640,                                                                                    
      groundCurve: 0.075,                                                          
      hillSpacing: 138,                                                              
      detailSpacing: 34,                                                                                     
      grassBandHeight: 56                                                                       
    },
    player: {
      moveSpeed: 330,                                                        
      followStrength: 14,                                                      
      movementRadius: 0.195,                                                                         
      widthRatio: 0.255,                                                                       
      hitboxScale: 0.73                                                                         
    },
    obstacles: {
      firstDelay: 1.45,                                                 
      spawnEvery: 1.85,                                                     
      minimumSpawnEvery: 0.72,                                                      
      minSize: 66,                                                                           
      maxSize: 104,                                                                  
      collisionScale: 0.94,                                                        
      extraSpacing: 62,                                                                         
                                                                                    
      spawnAheadMin: 28,                                                                       
      spawnAheadMaxRatio: 0.22                                                                           
    },
    coins: {
      firstDelay: 2.35,                                                                 
      spawnEvery: 3.9,                                                           
      minimumSpawnEvery: 2.75,                                                       
      radius: 11,                                                                    
      groupChance: 0,                                                               
      maxGroupSize: 1,                                               
      safeDistance: 38                                                                
    },
    difficulty: {
      maxPoints: 520,                                                                    
      pointsPerMeter: 3.2,                                                              
      coinValue: 1                                          
    },
    effects: {
      ambientParticles: 48,                                                                    
      collectParticles: 12,                                                        
      collisionParticles: 16                                             
    }
  };

                                                                                
  const COLORS = {
    skyTop: "#bce9e4",
    skyBottom: "#e8f5d8",
    cloud: "#f7fff0",
    farHill: "#b4dcb5",
    midHill: "#8fca91",
    grass: "#78b77c",
    grassLight: "#a5d58d",
    grassDark: "#589765",
    soil: "#b98a63",
    soilLight: "#d6ad7c",
    ink: "#587b5c",
    player: "#f5f0c9",
    playerShade: "#d9d5a7",
    playerAccent: "#91cba0",
    gold: "#f4c75f",
    goldDark: "#c28e35"
  };

                                                                           
     
                                                                         
                                                               
                                                                 
                                                                            
                                                                                
  const MODE_PROFILES = {
    easy:       { label: "FÁCIL",      severityStart: 0.00, severityRange: 0.48, speedStart: 155, speedMax: 292, spawnStart: 2.55, spawnMin: 1.42 },
    medium:     { label: "MEDIO",     severityStart: 0.40, severityRange: 0.43, speedStart: 205, speedMax: 355, spawnStart: 2.02, spawnMin: 1.06 },
    hard:       { label: "DIFÍCIL",   severityStart: 0.64, severityRange: 0.36, speedStart: 255, speedMax: 425, spawnStart: 1.55, spawnMin: 0.76 },
    extreme:    { label: "EXTRA DIFÍCIL", severityStart: 0.94, severityRange: 0.06, speedStart: 500, speedMax: 640, spawnStart: 0.54, spawnMin: 0.27 },
    progressive:{ label: "PROGRESIVO",severityStart: 0.00, severityRange: 1.00, speedStart: 165, speedMax: 430, spawnStart: 2.48, spawnMin: 0.72 }
  };

                                                                        
                                                
                                                                        
  const $ = (id) => document.getElementById(id);
  const canvas = $("game-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const stage = $("game-stage");

  const ui = {
    overlay: $("screen-overlay"),
    hud: $("game-hud"),
    start: $("start-screen"),
    difficultyScreen: $("difficulty-screen"),
    help: $("help-screen"),
    pause: $("pause-screen"),
    gameover: $("gameover-screen"),
    brandHome: $("brand-home"),
    tabHome: $("tab-home"),
    tabGame: $("tab-game"),
    tabCatalog: $("tab-catalog"),
    tabInfo: $("tab-info"),
    tabSettings: $("tab-settings"),
    shell: document.querySelector(".app-shell"),
    homeView: $("home-view"),
    gameView: $("game-view"),
    catalogView: $("catalog-view"),
    settingsView: $("settings-view"),
    homePlay: $("home-play"),
    homeCatalog: $("home-catalog"),
    homeInfo: $("home-info"),
    homeSettings: $("home-settings"),
    settingsBack: $("settings-back"),
    settingsReset: $("settings-reset"),
    settingWind: $("setting-wind"),
    settingParticles: $("setting-particles"),
    settingSensitivity: $("setting-sensitivity"),
    sensitivityValue: $("sensitivity-value"),
    play: $("play-button"),
    beginRun: $("begin-run-button"),
    modeBack: $("mode-back-button"),
    modeButtons: Array.from(document.querySelectorAll("[data-difficulty-mode]")),
    catalogButton: $("catalog-button"),
    helpButton: $("help-button"),
    helpBack: $("help-back-button"),
    pauseButton: $("pause-button"),
    resume: $("resume-button"),
    restart: $("restart-button"),
    pauseHome: $("pause-home-button"),
    gameoverHome: $("gameover-home-button"),
    score: $("score-value"),
    runCoins: $("run-coins-value"),
    distance: $("distance-value"),
    difficulty: $("difficulty-label"),
    best: $("best-value"),
    wallet: $("wallet-value"),
    menuBest: $("menu-best"),
    menuCoins: $("menu-coins"),
    pauseScore: $("pause-score"),
    pauseCoins: $("pause-coins"),
    finalScore: $("final-score"),
    finalCoins: $("final-coins"),
    finalDistance: $("final-distance"),
    finalBest: $("final-best")
  };

  let width = 1;
  let height = 1;
  let pixelRatio = 1;
  let screen = "menu";                                                          
  let appTab = "home";                                    
  let selectedMode = "progressive";                                              
  let elapsed = 0;
  let distance = 0;
  let score = 0;
  let worldOffset = 0;
  let currentSpeed = CONFIG.world.startSpeed;
  let bestScore = loadNumber("endlessFallPlanetBest", 0);
  let walletCoins = loadNumber("endlessFallPlanetCoins", 0);

                                                                                  
  const SETTINGS_DEFAULTS = { wind: true, particles: true, sensitivity: 100 };
  let appSettings = loadAppSettings();
  function loadAppSettings() {
    try {
      const raw = localStorage.getItem("endlessFallAppSettings");
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        wind: parsed.wind !== false,
        particles: parsed.particles !== false,
        sensitivity: Math.max(60, Math.min(150, Number(parsed.sensitivity) || 100))
      };
    } catch (error) { return { ...SETTINGS_DEFAULTS }; }
  }
  function saveAppSettings() {
    try { localStorage.setItem("endlessFallAppSettings", JSON.stringify(appSettings)); }
    catch (error) {                                                                             }
    updateSettingsControls();
  }
  function updateSettingsControls() {
    if (!ui.settingWind) return;
    ui.settingWind.checked = appSettings.wind;
    ui.settingParticles.checked = appSettings.particles;
    ui.settingSensitivity.value = String(appSettings.sensitivity);
    ui.sensitivityValue.textContent = `${appSettings.sensitivity}%`;
  }
  let runCoins = 0;
  let obstacleClock = CONFIG.obstacles.firstDelay;
  let coinClock = CONFIG.coins.firstDelay;
  let lastSpawnLane = -1; // Evita que todos los objetos aparezcan repetidamente a la misma altura.
  let lastCoinLane = -1; // Evita que las luces coleccionables aparezcan siempre en la misma franja.
  let recentObstacleKinds = []; // Guarda los últimos tipos para reducir repeticiones inmediatas.
  let ambientClock = 0;
  let lastFrameTime = 0;
  let obstacles = [];
  let coins = [];
  let particles = [];
  let pointerDrag = null;
  const keysDown = new Set();

  // La criatura se mantiene cerca de su ruta, pero puede moverse dentro
  // de un círculo pequeño hacia arriba, abajo, izquierda y derecha.
  const player = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    radius: 19,
    wingPhase: 0,
    bobPhase: 0,
    blinkClock: 0,
    blink: 0,
  };

  // -------------------------------------------------------------------
  // 3. FUNCIONES GENERALES Y ALMACENAMIENTO
  // -------------------------------------------------------------------
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const random = (min, max) => min + Math.random() * (max - min);
  const smooth = (current, target, strength, delta) => current + (target - current) * (1 - Math.exp(-strength * delta));
  const smoothStep = (value) => value * value * (3 - 2 * value);

  // Número pseudoaleatorio estable para que la decoración no cambie de lugar
  // en cada fotograma mientras el paisaje se desplaza.
  function seeded(index, salt = 0) {
    const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
    return value - Math.floor(value);
  }

  function loadNumber(key, fallback) {
    try {
      const parsed = Number(localStorage.getItem(key));
      return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveNumber(key, value) {
    try { localStorage.setItem(key, String(Math.max(0, Math.floor(value)))); }
    catch (error) { /* El juego puede continuar aunque el navegador bloquee localStorage. */ }
  }

  function formatDistance(value) { return `${Math.floor(value)} m`; }
  function formatTime(value) {
    const seconds = Math.max(0, Math.floor(value));
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
  }

  function runProgress() {
    return clamp(score / CONFIG.difficulty.maxPoints, 0, 1);
  }

  // Progreso de dificultad visible. En los modos estáticos el recorrido
  // sube menos; en Progresivo pasa por todas las etapas hasta el máximo.
  function difficultyProgress() {
    const profile = MODE_PROFILES[selectedMode] || MODE_PROFILES.progressive;
    return clamp(profile.severityStart + runProgress() * profile.severityRange, 0, 1);
  }

  function difficultyName(progress = difficultyProgress()) {
    if (progress < 0.16) return "MUY FÁCIL";
    if (progress < 0.36) return "FÁCIL";
    if (progress < 0.60) return "MEDIA";
    if (progress < 0.82) return "DIFÍCIL";
    return "EXTRA DIFÍCIL";
  }

  function updateModeSelection() {
    ui.modeButtons.forEach((button) => {
      const active = button.dataset.difficultyMode === selectedMode;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  // -------------------------------------------------------------------
  // 4. RUTA Y LÍMITES DE MOVIMIENTO
  // -------------------------------------------------------------------
  function routeCenter() {
    return { x: width * 0.30, y: height * 0.55 };
  }

  function routeRadius() {
    return Math.max(42, Math.min(height * CONFIG.player.movementRadius, width * CONFIG.player.widthRatio, 145));
  }

  // Recorta cualquier posición para que la criatura nunca salga de su zona.
  function clampToRoute(x, y) {
    const center = routeCenter();
    const dx = x - center.x;
    const dy = y - center.y;
    const length = Math.hypot(dx, dy);
    const allowed = routeRadius();
    if (length <= allowed || length === 0) return { x, y };
    const scale = allowed / length;
    return { x: center.x + dx * scale, y: center.y + dy * scale };
  }

  // -------------------------------------------------------------------
  // 5. AJUSTE RESPONSIVE DEL CANVAS
  // -------------------------------------------------------------------
  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const oldCenter = routeCenter();
    const oldX = player.x || oldCenter.x;
    const oldY = player.y || oldCenter.y;

    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    // Conserva el desplazamiento relativo del jugador al cambiar el tamaño.
    const center = routeCenter();
    const relativeX = oldCenter.x > 0 ? (oldX - oldCenter.x) / oldCenter.x : 0;
    const relativeY = oldCenter.y > 0 ? (oldY - oldCenter.y) / oldCenter.y : 0;
    const safe = clampToRoute(center.x + relativeX * center.x, center.y + relativeY * center.y);
    player.x = safe.x;
    player.y = safe.y;
    player.targetX = safe.x;
    player.targetY = safe.y;
    player.radius = clamp(Math.min(width, height) * 0.027, 16, 22);
  }

  // -------------------------------------------------------------------
  // 6. CONTROLES: TECLADO, MOUSE Y PANTALLA TÁCTIL
  // -------------------------------------------------------------------
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const movementKeys = ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"];
    if (movementKeys.includes(key) || key === " " || key === "escape") event.preventDefault();

    if (key === "escape") {
      if (screen === "playing") pauseGame();
      else if (screen === "paused") resumeGame();
      else if (screen === "difficulty" || screen === "help") showView("menu");
      return;
    }
    if (key === " " && screen === "playing") {
      pauseGame();
      return;
    }
    if (screen === "playing" && movementKeys.includes(key)) keysDown.add(key);
  });

  window.addEventListener("keyup", (event) => keysDown.delete(event.key.toLowerCase()));
  window.addEventListener("blur", () => keysDown.clear());

  // En táctil o mouse, arrastrar mueve la criatura respecto al punto inicial.
  canvas.addEventListener("pointerdown", (event) => {
    if (screen !== "playing") return;
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    pointerDrag = {
      pointerId: event.pointerId,
      startPointerX: event.clientX - rect.left,
      startPointerY: event.clientY - rect.top,
      startPlayerX: player.targetX,
      startPlayerY: player.targetY
    };
    try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* La captura es opcional. */ }
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!pointerDrag || pointerDrag.pointerId !== event.pointerId) return;
    const rect = canvas.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const next = clampToRoute(
      pointerDrag.startPlayerX + (pointerX - pointerDrag.startPointerX) * (appSettings.sensitivity / 100),
      pointerDrag.startPlayerY + (pointerY - pointerDrag.startPointerY) * (appSettings.sensitivity / 100)
    );
    player.targetX = next.x;
    player.targetY = next.y;
  });

  function stopPointerDrag() { pointerDrag = null; }
  canvas.addEventListener("pointerup", stopPointerDrag);
  canvas.addEventListener("pointercancel", stopPointerDrag);
  canvas.addEventListener("lostpointercapture", stopPointerDrag);

  // -------------------------------------------------------------------
  // 7. NAVEGACIÓN ENTRE MENÚ, CATÁLOGO, AYUDA Y PARTIDA
  // -------------------------------------------------------------------
  const allPanels = [ui.start, ui.difficultyScreen, ui.help, ui.pause, ui.gameover];

  function showView(next) {
    screen = next;
    const playing = next === "playing";
    const panelByView = {
      menu: ui.start,
      difficulty: ui.difficultyScreen,
      help: ui.help,
      paused: ui.pause,
      gameover: ui.gameover
    };
    const activePanel = panelByView[next] || null;

    ui.overlay.classList.toggle("is-hidden", playing);
    ui.hud.classList.toggle("is-hidden", !playing);
    allPanels.forEach((panel) => {
      const active = panel === activePanel;
      panel.classList.toggle("is-hidden", !active);
      panel.setAttribute("aria-hidden", String(!active));
    });

    if (!playing) {
      pointerDrag = null;
      keysDown.clear();
    }
    if (next === "difficulty") updateModeSelection();
    updatePersistentMenuStats();
  }

  // La pestaña Catálogo es una vista completa de la misma aplicación, no otra página.
  // Si se abandona una partida activa, se pausa antes de ocultar el canvas.
  function switchAppTab(nextTab) {
    const allowed = ["home", "game", "catalog", "settings"];
    const target = allowed.includes(nextTab) ? nextTab : "home";

    // Al dejar el juego, se pausa para conservar la partida en lugar de
    // permitir que avance mientras se consulta otra sección.
    if (appTab === "game" && target !== "game" && screen === "playing") pauseGame();
    appTab = target;

    const views = {
      home: ui.homeView,
      game: ui.gameView,
      catalog: ui.catalogView,
      settings: ui.settingsView
    };
    Object.entries(views).forEach(([name, view]) => {
      const active = name === target;
      view.classList.toggle("is-hidden", !active);
      view.setAttribute("aria-hidden", String(!active));
    });
    ui.shell.classList.toggle("is-home", target === "home");

    const tabs = [
      [ui.tabHome, "home"], [ui.tabGame, "game"], [ui.tabCatalog, "catalog"],
      [ui.tabSettings, "settings"]
    ];
    tabs.forEach(([button, name]) => {
      const active = name === target;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (target === "home" || target === "catalog" || target === "settings") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (target === "game") {
      // Desde la portada se entra directamente a la elección de dificultad.
      // Si ya hay una partida pausada o terminada, se conserva su pantalla.
      if (screen === "menu" || screen === "help") showView("difficulty");
      requestAnimationFrame(() => { resizeCanvas(); lastFrameTime = performance.now(); });
    }
    if (target === "settings") updateSettingsControls();
    updatePersistentMenuStats();
  }

  function openGameSection() {
    const wasAlreadyInGame = appTab === "game";
    switchAppTab("game");
    if (!wasAlreadyInGame && screen !== "paused" && screen !== "playing") showView("difficulty");
  }

  function updatePersistentMenuStats() {
    ui.best.textContent = String(bestScore);
    ui.wallet.textContent = String(walletCoins);
    ui.menuBest.textContent = String(bestScore);
    ui.menuCoins.textContent = String(walletCoins);
  }

  function updateHud() {
    score = Math.floor(distance / CONFIG.difficulty.pointsPerMeter);
    ui.score.textContent = String(score);
    ui.runCoins.textContent = String(runCoins);
    ui.distance.textContent = formatDistance(distance);
    ui.difficulty.textContent = difficultyName();
    ui.difficulty.dataset.level = difficultyName().toLowerCase().replaceAll(" ", "-");
    updatePersistentMenuStats();
  }

  function resetRun() {
    elapsed = 0;
    distance = 0;
    score = 0;
    runCoins = 0;
    worldOffset = 0;
    const profile = MODE_PROFILES[selectedMode] || MODE_PROFILES.progressive;
    currentSpeed = profile.speedStart;
    // En Extra difícil el primer peligro entra antes para que el reto empiece
    // desde el comienzo; los otros modos conservan su entrada más tranquila.
    obstacleClock = selectedMode === "extreme"
      ? Math.max(0.36, profile.spawnStart * 0.72)
      : Math.max(CONFIG.obstacles.firstDelay, profile.spawnStart * 0.82);
    coinClock = CONFIG.coins.firstDelay;
    lastSpawnLane = -1;
    lastCoinLane = -1;
    recentObstacleKinds = [];
    obstacles = [];
    coins = [];
    particles = [];

    const center = routeCenter();
    player.x = center.x;
    player.y = center.y;
    player.targetX = center.x;
    player.targetY = center.y;
    player.wingPhase = 0;
    player.bobPhase = 0;
    player.blinkClock = 0;
    player.blink = 0;
    updateHud();
  }

  function startGame() {
    resetRun();
    showView("playing");
    lastFrameTime = performance.now();
  }

  function selectDifficulty(mode) {
    if (!MODE_PROFILES[mode]) return;
    selectedMode = mode;
    updateModeSelection();
  }

  function pauseGame() {
    if (screen !== "playing") return;
    ui.pauseScore.textContent = String(score);
    ui.pauseCoins.textContent = String(runCoins);
    showView("paused");
  }

  function resumeGame() {
    if (screen !== "paused") return;
    lastFrameTime = performance.now();
    showView("playing");
  }

  function goHome() {
    resetRun();
    showView("menu");
    switchAppTab("home");
  }

  function endGame() {
    if (screen !== "playing") return;
    score = Math.floor(distance / CONFIG.difficulty.pointsPerMeter);
    if (score > bestScore) {
      bestScore = score;
      saveNumber("endlessFallPlanetBest", bestScore);
    }
    ui.finalScore.textContent = String(score);
    ui.finalCoins.textContent = String(runCoins);
    ui.finalDistance.textContent = formatDistance(distance);
    ui.finalBest.textContent = String(bestScore);
    spawnBurst(player.x, player.y, "#f2d58c", CONFIG.effects.collisionParticles);
    showView("gameover");
  }

  ui.brandHome.addEventListener("click", (event) => { event.preventDefault(); goHome(); });
  ui.tabHome.addEventListener("click", () => goHome());
  ui.tabGame.addEventListener("click", openGameSection);
  ui.tabCatalog.addEventListener("click", () => switchAppTab("catalog"));
  // INFO dirige al sitio oficial de Confitería Americana, no a una vista interna.
  const OFFICIAL_INFO_URL = "https://confiteriaamericana.com";
  const openOfficialInfo = () => { window.location.assign(OFFICIAL_INFO_URL); };
  ui.tabInfo.addEventListener("click", openOfficialInfo);
  ui.tabSettings.addEventListener("click", () => switchAppTab("settings"));

  // Accesos de la portada ilustrada: cada área es un botón independiente.
  ui.homePlay.addEventListener("click", openGameSection);
  ui.homeCatalog.addEventListener("click", () => switchAppTab("catalog"));
  ui.homeInfo.addEventListener("click", openOfficialInfo);
  ui.homeSettings.addEventListener("click", () => switchAppTab("settings"));
  ui.settingsBack.addEventListener("click", goHome);

  // Ajustes en vivo: no requieren recargar el juego.
  ui.settingWind.addEventListener("change", () => { appSettings.wind = ui.settingWind.checked; saveAppSettings(); });
  ui.settingParticles.addEventListener("change", () => { appSettings.particles = ui.settingParticles.checked; saveAppSettings(); });
  ui.settingSensitivity.addEventListener("input", () => {
    appSettings.sensitivity = clamp(Number(ui.settingSensitivity.value) || 100, 60, 150);
    saveAppSettings();
  });
  ui.settingsReset.addEventListener("click", () => { appSettings = { ...SETTINGS_DEFAULTS }; saveAppSettings(); });

  // El menú interno del juego se conserva como ruta secundaria y accesible.
  ui.play.addEventListener("click", () => showView("difficulty"));
  ui.modeButtons.forEach((button) => button.addEventListener("click", () => selectDifficulty(button.dataset.difficultyMode)));
  ui.beginRun.addEventListener("click", startGame);
  ui.modeBack.addEventListener("click", () => switchAppTab("home"));
  ui.catalogButton.addEventListener("click", () => switchAppTab("catalog"));
  ui.helpButton.addEventListener("click", () => showView("help"));
  ui.helpBack.addEventListener("click", () => showView("difficulty"));
  ui.pauseButton.addEventListener("click", pauseGame);
  ui.resume.addEventListener("click", resumeGame);
  ui.restart.addEventListener("click", startGame);
  ui.pauseHome.addEventListener("click", goHome);
  ui.gameoverHome.addEventListener("click", goHome);

  // Si el usuario cambia de pestaña, se pausa para que no pierda la partida
  // mientras no está viendo el juego.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && screen === "playing") pauseGame();
  });

  // -------------------------------------------------------------------
  // 8. DIBUJO BÁSICO Y FONDO DEL PLANETA
  // -------------------------------------------------------------------
  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function roundRect(x, y, widthValue, heightValue, radius, fill, stroke = null, lineWidth = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, widthValue, heightValue, radius);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  // Dibuja nubes redondeadas. Su movimiento se calcula con ambientClock,
  // por lo que siguen flotando también en el menú y se detienen al pausar.
  function drawCloud(x, y, scale, alpha = 0.8) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = COLORS.cloud;
    ctx.beginPath();
    ctx.ellipse(x, y + 5 * scale, 30 * scale, 12 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 16 * scale, y + 2 * scale, 17 * scale, 12 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 2 * scale, y - 5 * scale, 20 * scale, 17 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 20 * scale, y + 2 * scale, 16 * scale, 11 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    // Luz suave en la parte superior para que no parezcan manchas planas.
    ellipse(x - 2 * scale, y - 7 * scale, 11 * scale, 3.2 * scale, "#ffffff", 0.20);
    ctx.restore();
  }

  // Partículas atmosféricas deterministas: no se crean al azar cada frame,
  // así no parpadean ni se acumulan. Se desplazan despacio en una capa lejana.
  function drawAmbientDust() {
    if (!appSettings.particles) return;
    const count = CONFIG.effects.ambientParticles;
    const span = width + 80;
    const columns = 6;
    const rows = Math.ceil(count / columns);
    const cellWidth = span / columns;
    const cellHeight = height * 0.61 / rows;
    for (let i = 0; i < count; i += 1) {
      // Una distribución por celdas evita que se agrupen por casualidad en
      // una esquina; cada punto tiene un pequeño desplazamiento distinto.
      const column = i % columns;
      const row = Math.floor(i / columns);
      const drift = 3 + seeded(i, 124) * 5;
      const rawX = (column + 0.18 + seeded(i, 121) * 0.64) * cellWidth
        - ambientClock * drift - worldOffset * 0.010;
      const x = ((rawX % span) + span) % span - 40;
      const y = height * 0.025 + (row + 0.18 + seeded(i, 122) * 0.64) * cellHeight
        + Math.sin(ambientClock * 0.45 + i * 1.7) * 2.2;
      const radius = 0.58 + seeded(i, 123) * 0.92;
      const twinkle = 0.24 + seeded(i, 125) * 0.20
        + (Math.sin(ambientClock * (0.8 + seeded(i, 126)) + i * 2.1) + 1) * 0.055;
      ellipse(x, y, radius * 2.0, radius * 2.0, "#ffffff", twinkle * 0.26);
      ellipse(x, y, radius, radius, "#fffef4", twinkle);
    }
  }

  // Luci ambientales / luciérnagas suaves. Se distribuyen en franjas del horizonte,
  // con brillo variable, y se reciclan de forma determinista para no parpadear.
  function drawWorldLights() {
    if (!appSettings.particles) return;
    const count = 18;
    const spacing = Math.max(54, width / 8);
    const travel = worldOffset * 0.19 + ambientClock * 8;
    const first = Math.floor(travel / spacing) - 2;
    for (let n = 0; n < count; n += 1) {
      const index = first + n;
      const x = index * spacing - travel + seeded(index, 301) * spacing;
      if (x < -16 || x > width + 16) continue;
      const base = midHillYAt(x);
      const y = base - 15 - seeded(index, 302) * Math.min(56, height * 0.11)
        + Math.sin(ambientClock * 0.8 + index * 1.6) * 3.5;
      const pulse = 0.18 + (Math.sin(ambientClock * (1.1 + seeded(index, 303)) + index * 2.4) + 1) * 0.16;
      const r = 1 + seeded(index, 304) * 1.05;
      ellipse(x, y, r * 3.1, r * 3.1, "#fff3ba", pulse * 0.22);
      ellipse(x, y, r, r, "#fff9d9", pulse * 0.74);
    }
  }

  function drawSky() {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, COLORS.skyTop);
    sky.addColorStop(1, COLORS.skyBottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Sol tenue, con un halo que ayuda a mantener la atmósfera suave.
    ellipse(width * 0.79, height * 0.19, 52, 52, "#fff8ce", 0.13);
    ellipse(width * 0.79, height * 0.19, 35, 35, "#fff8ce", 0.60);

    // Polvo luminoso detrás de las colinas, no encima del terreno.
    drawAmbientDust();

    const windTime = appSettings.wind ? ambientClock : 0;
    const visualOffset = worldOffset + windTime * 12;
    // Las capas avanzan a velocidades distintas y suben/bajan apenas,
    // dando la sensación de nubes reales sin llenar demasiado el cielo.
    const cloudLayers = [
      { gap: 328, speed: 0.09, drift: 1.8, y: 0.18, size: 0.76, alpha: 0.62, shift: 0 },
      { gap: 455, speed: 0.15, drift: 2.5, y: 0.35, size: 0.43, alpha: 0.28, shift: 125 },
      // Una tercera capa muy ligera suma algunas nubes pequeñas sin saturar el cielo.
      { gap: 690, speed: 0.12, drift: 1.25, y: 0.48, size: 0.34, alpha: 0.20, shift: 250 }
    ];

    cloudLayers.forEach((layer, layerIndex) => {
      const travel = visualOffset * layer.speed + windTime * layer.drift;
      const first = Math.floor(travel / layer.gap) - 2;
      const count = Math.ceil(width / layer.gap) + 5;
      for (let n = 0; n < count; n += 1) {
        const index = first + n;
        // El índice es absoluto, por eso restamos todo el desplazamiento.
        // Usar solo el resto haría que las nubes se fueran acumulando a la derecha.
        const x = index * layer.gap - travel + layer.shift;
        const bob = Math.sin(windTime * 0.36 + index * 1.35 + layerIndex) * 4.2;
        const y = height * layer.y + Math.sin(index * 2.1 + layerIndex) * 12 + bob;
        drawCloud(x, y, layer.size, layer.alpha);
      }
    });
  }

  // Las mismas funciones de altura se usan para dibujar y apoyar la decoración.
  // Así las flores de las lomas no quedan suspendidas en el aire.
  function farHillYAt(x) {
    const phase = worldOffset * 0.00085;
    return height * 0.70 - 27 - Math.sin(x * 0.009 + phase) * 19 - Math.sin(x * 0.018 - phase * 0.7) * 8;
  }

  function midHillYAt(x) {
    const phase = worldOffset * 0.00085;
    return height * 0.70 + 8 - Math.sin(x * 0.006 + phase * 1.45 + 1.1) * 17 - Math.sin(x * 0.014) * 7;
  }

  // Colinas lejanas en dos capas, para conservar el horizonte curvo del planeta.
  function drawFarHills() {
    ctx.fillStyle = COLORS.farHill;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, farHillYAt(0));
    for (let x = 7; x <= width + 8; x += 7) ctx.lineTo(x, farHillYAt(x));
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = COLORS.midHill;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, midHillYAt(0));
    for (let x = 7; x <= width + 8; x += 7) ctx.lineTo(x, midHillYAt(x));
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  }

  // Siluetas lejanas con tres especies: roble, pino y acacia.
  // Son decorativas, pequeñas y siempre nacen desde la loma.
  function drawDistantTree(x, baseY, size, style, color) {
    ctx.save();
    ctx.globalAlpha = 0.62;
    roundRect(x - size * 0.09, baseY - size * 0.68, size * 0.18, size * 0.70, size * 0.04, "#a78b67");
    if (style === "pine") {
      ctx.fillStyle = color;
      for (let layer = 0; layer < 3; layer += 1) {
        const top = baseY - size * (1.42 - layer * 0.22);
        const bottom = baseY - size * (0.72 - layer * 0.10);
        const half = size * (0.28 + layer * 0.10);
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x - half, bottom);
        ctx.quadraticCurveTo(x, bottom + size * 0.08, x + half, bottom);
        ctx.closePath(); ctx.fill();
      }
    } else if (style === "acacia") {
      ellipse(x, baseY - size * 0.90, size * 0.48, size * 0.19, color);
      ellipse(x - size * 0.31, baseY - size * 0.91, size * 0.22, size * 0.15, color);
      ellipse(x + size * 0.31, baseY - size * 0.91, size * 0.22, size * 0.15, color);
    } else {
      ellipse(x, baseY - size * 0.98, size * 0.43, size * 0.47, color);
      ellipse(x - size * 0.27, baseY - size * 0.81, size * 0.25, size * 0.30, color);
      ellipse(x + size * 0.27, baseY - size * 0.82, size * 0.24, size * 0.29, color);
    }
    ctx.restore();
  }

  function drawDistantTrees() {
    const spacing = CONFIG.world.hillSpacing;
    const offset = worldOffset * 0.28;
    const firstIndex = Math.floor(offset / spacing) - 2;
    const count = Math.ceil(width / spacing) + 5;
    const leafColors = ["#77b77f", "#86c28a", "#6eaa79", "#91c58a"];

    for (let n = 0; n < count; n += 1) {
      const index = firstIndex + n;
      const x = index * spacing - offset;
      const y = midHillYAt(x) + 2;
      const size = 17 + seeded(index, 4) * 11;
      const styleRoll = seeded(index, 18);
      const style = styleRoll < 0.34 ? "pine" : styleRoll < 0.66 ? "acacia" : "oak";
      const leaf = leafColors[Math.floor(seeded(index, 8) * leafColors.length)];
      drawDistantTree(x, y, size, style, leaf);
    }
  }

  // Curva superior del suelo. Los detalles y obstáculos apoyados en tierra
  // consultan esta misma función para que nunca parezcan estar flotando.
  function groundTopAt(x) {
    const normalized = (x - width / 2) / Math.max(1, width / 2);
    const curve = Math.pow(Math.abs(normalized), 2) * height * CONFIG.world.groundCurve;
    const rolling = Math.sin((x + worldOffset * 0.12) * 0.006) * 5;
    return height * 0.745 + curve + rolling;
  }

  function drawPlanetSurface() {
    ctx.beginPath();
    ctx.moveTo(0, groundTopAt(0));
    for (let x = 0; x <= width + 5; x += 5) ctx.lineTo(x, groundTopAt(x));
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = COLORS.grass;
    ctx.fill();

    // Pequeña variación verde debajo de la línea de césped.
    const soilStart = CONFIG.world.grassBandHeight;
    ctx.beginPath();
    for (let x = 0; x <= width + 5; x += 5) {
      if (x === 0) ctx.moveTo(x, groundTopAt(x) + soilStart);
      else ctx.lineTo(x, groundTopAt(x) + soilStart);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = COLORS.soil;
    ctx.fill();

    // Franja iluminada del césped.
    ctx.beginPath();
    for (let x = 0; x <= width + 5; x += 5) ctx.lineTo(x, groundTopAt(x) + 4);
    for (let x = width; x >= 0; x -= 5) ctx.lineTo(x, groundTopAt(x) - 2);
    ctx.closePath();
    ctx.fillStyle = COLORS.grassLight;
    ctx.fill();

    ctx.beginPath();
    for (let x = 0; x <= width + 5; x += 5) {
      const y = groundTopAt(x) + CONFIG.world.grassBandHeight;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(111,79,57,.22)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Flor estilizada. Acepta 5 o 6 pétalos y diferentes centros para variar
  // margaritas, flores silvestres y pequeñas flores rosadas/lavanda.
  function drawFlower(x, y, scale, color, alpha = 1, petalCount = 5, centerColor = "#e6b35e") {
    ctx.save();
    ctx.globalAlpha = alpha;
    for (let petal = 0; petal < petalCount; petal += 1) {
      const angle = petal * Math.PI * 2 / petalCount;
      const reach = petalCount === 6 ? 4.0 : 4.2;
      ellipse(x + Math.cos(angle) * reach * scale, y + Math.sin(angle) * reach * scale,
        3.0 * scale, 3.25 * scale, color);
    }
    ellipse(x, y, 2.0 * scale, 2.0 * scale, centerColor);
    ctx.restore();
  }

  // Flor silvestre apoyada en el suelo, con tallo y dos hojitas.
  function drawWildflower(x, bloomY, scale, color, petals = 5, center = "#e6b35e", alpha = 1) {
    const sway = appSettings.wind ? Math.sin(ambientClock * 1.05 + x * .018) * 1.8 * scale : 0;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#5d9a68";
    ctx.lineWidth = Math.max(1, scale * 1.15);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, bloomY + 2 * scale);
    ctx.quadraticCurveTo(x + scale + sway * .35, bloomY + 6 * scale, x + sway, bloomY + 10 * scale);
    ctx.stroke();
    ellipse(x - 3.2 * scale + sway * .3, bloomY + 7 * scale, 3.4 * scale, 1.5 * scale, "#77b77a", 0.95);
    ellipse(x + 3.1 * scale + sway * .3, bloomY + 8 * scale, 3.1 * scale, 1.4 * scale, "#91c77e", 0.95);
    ctx.restore();
    drawFlower(x + sway, bloomY, scale, color, alpha, petals, center);
  }

  function drawGrassTuft(x, y, scale, color = "#559b67", alpha = 0.92) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.35, scale * 1.7);
    ctx.lineCap = "round";
    // Cada hoja se inclina unos pocos píxeles; el efecto se desactiva desde Ajustes.
    const sway = appSettings.wind ? Math.sin(ambientClock * 1.25 + x * 0.026) * 2.1 * scale : 0;
    ctx.beginPath();
    ctx.moveTo(x - 3 * scale, y + 3 * scale);
    ctx.quadraticCurveTo(x - 5 * scale + sway * .35, y - 4 * scale, x - 9 * scale + sway, y - 8 * scale);
    ctx.moveTo(x, y + 3 * scale);
    ctx.quadraticCurveTo(x + 1 * scale + sway * .4, y - 6 * scale, x + 2 * scale + sway * 1.15, y - 11 * scale);
    ctx.moveTo(x + 3 * scale, y + 3 * scale);
    ctx.quadraticCurveTo(x + 7 * scale + sway * .3, y - 3 * scale, x + 11 * scale + sway * .8, y - 6 * scale);
    ctx.stroke();
    ctx.restore();
  }

  // Decoración procedural anclada al recorrido. Cada fila usa su propia
  // velocidad de parallax y un índice de mundo, por eso siempre se regenera
  // delante de la cámara y no se queda sin flores cuando la partida avanza.
  function drawGroundDetails() {
    const flowerColors = ["#fff0b5", "#f7c7ca", "#e5d2f1", "#f6d99b", "#d8e9fb", "#f4b6a8"];
    const centers = ["#e6b35e", "#f0c75e", "#d99b58", "#f6e1a5"];

    // Fila principal: flores más grandes, pequeñas matas y decoraciones.
    const spacing = CONFIG.world.detailSpacing;
    const first = Math.floor(worldOffset / spacing) - 2;
    const count = Math.ceil(width / spacing) + 5;
    for (let n = 0; n < count; n += 1) {
      const index = first + n;
      const x = index * spacing - worldOffset + (seeded(index, 13) - 0.5) * 5;
      const baseY = groundTopAt(x) + 9 + seeded(index, 9) * 33;
      const roll = seeded(index, 12);
      const rhythm = ((index % 7) + 7) % 7;
      const scale = 0.72 + seeded(index, 23) * 0.50;
      // Patrón de especies equilibrado: flores repartidas por todo el mapa,
      // intercaladas con césped, tréboles y honguitos decorativos.
      if ([0, 1, 3, 5].includes(rhythm) || roll < 0.30) {
        const color = flowerColors[Math.floor(seeded(index, 15) * flowerColors.length)];
        const petals = seeded(index, 19) > 0.64 ? 6 : 5;
        const center = centers[Math.floor(seeded(index, 20) * centers.length)];
        drawWildflower(x, baseY, scale, color, petals, center, 0.96);
        if (seeded(index, 27) > 0.73) {
          drawWildflower(x + 10, baseY + 5, scale * 0.66, "#fff0c2", 5, "#e8b85f", 0.84);
        }
      } else if (rhythm === 2 || rhythm === 6 || roll < 0.78) {
        drawGrassTuft(x, baseY + 3, 0.72 + seeded(index, 30) * 0.45,
          seeded(index, 31) > 0.5 ? "#4f9562" : "#79b875", 0.92);
      } else if (rhythm === 4 || roll < 0.92) {
        // Trío de hojitas tipo trébol, siempre pegado a la pradera.
        ellipse(x - 4, baseY, 4.2, 3.1, "#78b879", 0.9);
        ellipse(x + 3, baseY - 2, 4.2, 3.1, "#8cc681", 0.9);
        ellipse(x + 1, baseY + 3, 4.0, 3.0, "#6eaa73", 0.9);
      } else {
        // Mini honguitos decorativos, distintos de los hongos-obstáculo.
        ellipse(x, baseY + 4, 5.4, 1.8, "rgba(70,108,70,.16)");
        roundRect(x - 1.7, baseY - 1, 3.4, 6, 1.6, "#f3e8d0");
        ctx.fillStyle = seeded(index, 32) > 0.5 ? "#e99a91" : "#dcae79";
        ctx.beginPath();
        ctx.ellipse(x, baseY - 1, 6.2, 3.3, 0, Math.PI, Math.PI * 2);
        ctx.fill();
      }
    }

    // Segunda fila: césped fino más tupido. Se actualiza en cada frame y
    // mantiene la cobertura incluso después de muchos minutos de recorrido.
    const fineSpacing = 18;
    const fineTravel = worldOffset * 1.08;
    const fineFirst = Math.floor(fineTravel / fineSpacing) - 2;
    const fineCount = Math.ceil(width / fineSpacing) + 5;
    for (let n = 0; n < fineCount; n += 1) {
      const index = fineFirst + n;
      const x = index * fineSpacing - fineTravel + (seeded(index, 80) - 0.5) * 3;
      const y = groundTopAt(x) + 6 + seeded(index, 82) * 16;
      const finePattern = ((index % 5) + 5) % 5;
      if (finePattern === 0 || finePattern === 3 || seeded(index, 84) > 0.79) {
        const color = seeded(index, 85) > 0.5 ? "#fff3cf" : "#f3d4df";
        drawFlower(x, y, 0.36 + seeded(index, 86) * 0.12, color, 0.82, 5, "#e6b35e");
      } else {
        drawGrassTuft(x, y + 2, 0.42 + seeded(index, 87) * 0.20, "#70ad70", 0.72);
      }
    }

    // Una tercera línea de hierbas detrás de la zona principal crea capas.
    const backSpacing = 29;
    const backTravel = worldOffset * 0.84;
    const backFirst = Math.floor(backTravel / backSpacing) - 2;
    const backCount = Math.ceil(width / backSpacing) + 5;
    for (let n = 0; n < backCount; n += 1) {
      const index = backFirst + n;
      if (seeded(index, 101) < 0.27) continue;
      const x = index * backSpacing - backTravel;
      const y = groundTopAt(x) + 8 + seeded(index, 102) * 14;
      drawGrassTuft(x, y, 0.58 + seeded(index, 104) * 0.18, "#a3d18b", 0.68);
    }
  }

  // Pequeñas matas de pasto y flores pegadas a la loma media. La altura se
  // calcula desde la propia curva, nunca con coordenadas aleatorias en el aire.
  function drawHillDetails() {
    const spacing = 78;
    const travel = worldOffset * 0.24;
    const first = Math.floor(travel / spacing) - 2;
    const count = Math.ceil(width / spacing) + 4;
    for (let n = 0; n < count; n += 1) {
      const index = first + n;
      const x = index * spacing - travel;
      const baseY = midHillYAt(x) + 1;
      if (seeded(index, 7) > 0.62) {
        ctx.save();
        ctx.strokeStyle = "rgba(82,151,95,.55)";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - 5, baseY); ctx.quadraticCurveTo(x - 7, baseY - 7, x - 10, baseY - 9);
        ctx.moveTo(x, baseY); ctx.quadraticCurveTo(x + 1, baseY - 8, x + 3, baseY - 11);
        ctx.moveTo(x + 5, baseY); ctx.quadraticCurveTo(x + 8, baseY - 6, x + 11, baseY - 7);
        ctx.stroke();
        ctx.restore();
      } else if (seeded(index, 12) > 0.28) {
        const hillFlower = seeded(index, 14) > 0.5 ? "#fff0c2" : "#f3d4df";
        drawFlower(x, baseY - 2, 0.42 + seeded(index, 16) * 0.12, hillFlower, 0.62,
          seeded(index, 17) > 0.6 ? 6 : 5);
      }
    }
  }

  function drawWorld() {
    drawSky();
    drawFarHills();
    drawHillDetails();
    drawWorldLights();
    drawDistantTrees();
    drawPlanetSurface();
    drawGroundDetails();
  }

  // -------------------------------------------------------------------
  // 9. OBSTÁCULOS: CREACIÓN, DIBUJO Y POSICIÓN
  // -------------------------------------------------------------------
  const GROUND_KINDS = new Set(["tree", "bush", "log", "mushroom", "fence", "hay"]);

  function pickObstacleKind() {
    // Lista ponderada: incluye peligros de bosque y objetos fantásticos/dulces.
    // La selección se normaliza con el total para que ningún tipo quede fuera
    // si en el futuro cambiás los pesos.
    const kinds = [
      // Elementos del planeta: siguen apareciendo, pero dejan más espacio
      // para la identidad dulce de ENDLESS FALL.
      ["tree", 0.10], ["bush", 0.11], ["log", 0.035],
      ["mushroom", 0.045], ["fence", 0.03], ["hay", 0.03],
      ["rock", 0.035], ["basket", 0.032], ["fruit", 0.035], ["crate", 0.025],
      ["wateringcan", 0.022], ["pumpkin", 0.022], ["lantern", 0.022],
      ["goblin", 0.035], ["insect", 0.035],
      // Familia de dulces: aproximadamente dos tercios de las apariciones.
      ["lollipop", 0.145], ["bonbon", 0.125], ["honeyjar", 0.025],
      ["gum", 0.145], ["gummy", 0.125], ["jellybean", 0.105],
      ["hardcandy", 0.115], ["marshmallow", 0.085], ["candycane", 0.075]
    ];
    const recent = new Set(recentObstacleKinds.slice(-2));
    const variedKinds = kinds.filter(([kind]) => !recent.has(kind));
    const pool = variedKinds.length ? variedKinds : kinds;
    const totalWeight = pool.reduce((sum, entry) => sum + entry[1], 0);
    let roll = Math.random() * totalWeight;
    for (const [kind, weight] of pool) {
      roll -= weight;
      if (roll <= 0) return kind;
    }
    return "rock";
  }

  // Huella visual aproximada de cada objeto. Se comparte con el generador,
  // las monedas y las colisiones para que los tamaños no se contradigan.
  function obstacleFootprint(kind, size, ground, screenX, objectY) {
    if (ground) {
      const groundY = groundTopAt(screenX);
      // Incluye las copas de roble, pino y acacia hasta las hojas externas.
      if (kind === "tree") return { x: screenX, y: groundY - size * 0.78, halfW: size * 0.68, halfH: size * 0.78 };
      if (kind === "bush") return { x: screenX, y: groundY - size * 0.415, halfW: size * 0.61, halfH: size * 0.43 };
      if (kind === "log") return { x: screenX, y: groundY - size * 0.17, halfW: size * 0.56, halfH: size * 0.22 };
      if (kind === "mushroom") return { x: screenX, y: groundY - size * 0.36, halfW: size * 0.49, halfH: size * 0.42 };
      if (kind === "fence") return { x: screenX, y: groundY - size * 0.48, halfW: size * 0.66, halfH: size * 0.52 };
      if (kind === "hay") return { x: screenX, y: groundY - size * 0.28, halfW: size * 0.54, halfH: size * 0.29 };
    }
    if (kind === "basket") return { x: screenX, y: objectY, halfW: size * 0.43, halfH: size * 0.53 };
    if (kind === "crate") return { x: screenX, y: objectY, halfW: size * 0.41, halfH: size * 0.41 };
    if (kind === "wateringcan") return { x: screenX, y: objectY, halfW: size * 0.58, halfH: size * 0.42 };
    if (kind === "lantern") return { x: screenX, y: objectY, halfW: size * 0.36, halfH: size * 0.53 };
    if (kind === "pumpkin") return { x: screenX, y: objectY, halfW: size * 0.49, halfH: size * 0.48 };
    if (kind === "fruit") return { x: screenX, y: objectY, halfW: size * 0.44, halfH: size * 0.55 };
    if (kind === "goblin") return { x: screenX, y: objectY - size * 0.14, halfW: size * 0.52, halfH: size * 0.65 };
    if (kind === "insect") return { x: screenX, y: objectY - size * 0.02, halfW: size * 0.42, halfH: size * 0.47 };
    if (kind === "lollipop") return { x: screenX, y: objectY, halfW: size * 0.43, halfH: size * 0.61 };
    if (kind === "bonbon") return { x: screenX, y: objectY, halfW: size * 0.61, halfH: size * 0.39 };
    if (kind === "honeyjar") return { x: screenX, y: objectY, halfW: size * 0.47, halfH: size * 0.48 };
    // Huellas compactas para la nueva familia de dulces. Cubren el dibujo
    // completo sin convertir los adornos y brillos en una colisión enorme.
    if (kind === "gum") return { x: screenX, y: objectY, halfW: size * 0.52, halfH: size * 0.42 };
    if (kind === "gummy") return { x: screenX, y: objectY, halfW: size * 0.44, halfH: size * 0.50 };
    if (kind === "jellybean") return { x: screenX, y: objectY, halfW: size * 0.53, halfH: size * 0.48 };
    if (kind === "hardcandy") return { x: screenX, y: objectY, halfW: size * 0.54, halfH: size * 0.40 };
    if (kind === "marshmallow") return { x: screenX, y: objectY, halfW: size * 0.47, halfH: size * 0.46 };
    if (kind === "candycane") return { x: screenX, y: objectY, halfW: size * 0.55, halfH: size * 0.65 };
    return { x: screenX, y: objectY, halfW: size * 0.49, halfH: size * 0.47 };
  }


  // Se impide crear objetos casi superpuestos. Para los árboles se considera
  // toda la copa, no únicamente el tronco, y así también coincide con su hitbox.
  function hasObstacleTooClose(worldX, y, size, kind) {
    const nextGround = GROUND_KINDS.has(kind);
    const nextScreenX = worldX - worldOffset;
    const nextFoot = obstacleFootprint(kind, size, nextGround, nextScreenX, y);

    const obstacleOverlap = obstacles.some((item) => {
      const itemX = item.worldX - worldOffset;
      const oldFoot = obstacleFootprint(item.kind, item.size, item.ground, itemX, item.y);
      const horizontalNear = Math.abs(oldFoot.x - nextFoot.x) < oldFoot.halfW + nextFoot.halfW + CONFIG.obstacles.extraSpacing;
      if (!horizontalNear) return false;

      // Dos objetos apoyados en el suelo deben mantener distancia horizontal
      // aunque en el punto actual la curva los dibuje a distintas alturas.
      // Más adelante recorren la misma franja de terreno y podrían juntarse.
      if (item.ground && nextGround) return true;

      // Un objeto de suelo y uno flotante se comparan contra todo el tramo de
      // terreno que recorrerán, no solo contra la altura de este fotograma.
      // Así no terminan cruzándose cuando la curvatura del planeta cambia.
      if (item.ground !== nextGround) {
        const groundItem = item.ground ? item : { kind, size, ground: true, y };
        const floatingFoot = item.ground ? nextFoot : oldFoot;
        const route = routeCenter();
        const left = Math.max(0, route.x - routeRadius() - 18);
        const right = width + Math.max(80, width * CONFIG.obstacles.spawnAheadMaxRatio);
        let groundTop = Infinity;
        let groundBottom = -Infinity;
        for (let sample = 0; sample <= 10; sample += 1) {
          const sampleX = left + (right - left) * (sample / 10);
          const groundFoot = obstacleFootprint(groundItem.kind, groundItem.size, true, sampleX, groundItem.y);
          groundTop = Math.min(groundTop, groundFoot.y - groundFoot.halfH);
          groundBottom = Math.max(groundBottom, groundFoot.y + groundFoot.halfH);
        }
        const floatTop = floatingFoot.y - floatingFoot.halfH - 10;
        const floatBottom = floatingFoot.y + floatingFoot.halfH + 10;
        return floatBottom >= groundTop - 10 && floatTop <= groundBottom + 10;
      }

      // Los objetos flotantes se balancean unos píxeles; dejamos un margen
      // extra para que sus animaciones tampoco provoquen solapamientos.
      const verticalNear = Math.abs(oldFoot.y - nextFoot.y) < oldFoot.halfH + nextFoot.halfH + 30;
      return verticalNear;
    });
    if (obstacleOverlap) return true;

    // Un obstáculo nuevo tampoco puede aparecer encima de una moneda activa.
    return coins.some((coin) => {
      const dx = Math.abs(coin.worldX - worldX);
      const horizontalNear = dx < nextFoot.halfW + coin.radius + CONFIG.coins.safeDistance;
      const verticalNear = Math.abs(coin.y - nextFoot.y) < nextFoot.halfH + coin.radius + CONFIG.coins.safeDistance;
      return horizontalNear && verticalNear;
    });
  }

  function createObstacle() {
    const center = routeCenter();
    const radius = routeRadius();
    // Seis alturas posibles dentro del radio de movimiento. Se añade una
    // pequeña variación y se evita repetir la misma altura dos veces seguidas.
    const verticalLanes = [-0.80, -0.53, -0.25, 0.12, 0.46, 0.77];

    // Se prueban distintas combinaciones de tipo, distancia y altura. Así los
    // objetos no forman una columna ni aparecen siempre en el mismo punto.
    for (let attempt = 0; attempt < 24; attempt += 1) {
      const kind = pickObstacleKind();
      const ground = GROUND_KINDS.has(kind);
      const baseSize = random(CONFIG.obstacles.minSize, CONFIG.obstacles.maxSize);
      // Los árboles se reducen para que no bloqueen toda la ruta; su copa
      // sigue siendo claramente un obstáculo y mantiene una hitbox completa.
      const sweetKinds = ["lollipop", "bonbon", "gum", "gummy", "jellybean", "hardcandy", "marshmallow", "candycane"];
      const size = kind === "tree" ? baseSize * 0.79
        : kind === "fence" ? baseSize * 1.08
        : kind === "insect" ? baseSize * 0.92
        : kind === "goblin" ? baseSize * 0.96
        : sweetKinds.includes(kind) ? baseSize * 1.045
        : baseSize;

      // La distancia horizontal también cambia entre apariciones. El margen
      // crece con el ancho de pantalla, pero queda acotado para que ningún
      // obstáculo tarde demasiado en entrar en escena.
      const spawnAhead = random(
        CONFIG.obstacles.spawnAheadMin,
        Math.max(CONFIG.obstacles.spawnAheadMin + 20, width * CONFIG.obstacles.spawnAheadMaxRatio)
      );
      const spawnScreenX = width + spawnAhead;
      const worldX = worldOffset + spawnScreenX;

      let laneIndex = Math.floor(random(0, verticalLanes.length));
      if (!ground && lastSpawnLane >= 0 && laneIndex === lastSpawnLane) {
        laneIndex = (laneIndex + 1 + Math.floor(random(0, verticalLanes.length - 1))) % verticalLanes.length;
      }
      const laneOffset = verticalLanes[laneIndex] * radius + random(-radius * 0.075, radius * 0.075);
      const minY = Math.max(height * 0.19, center.y - radius * 0.84);
      const maxY = Math.min(groundTopAt(center.x) - 18, center.y + radius * 0.84);
      const y = ground
        ? groundTopAt(spawnScreenX)
        : clamp(center.y + laneOffset, minY, maxY);

      if (hasObstacleTooClose(worldX, y, size, kind)) continue;

      obstacles.push({
        worldX,
        y,
        size,
        kind,
        ground,
        lane: laneIndex,
        fruitType: ["apple", "pear", "berry"][Math.floor(random(0, 3))],
        treeStyle: ["oak", "pine", "acacia"][Math.floor(random(0, 3))],
        bushStyle: ["round", "flowering", "berry", "clover"][Math.floor(random(0, 4))],
        seed: Math.random() * 1000
      });
      recentObstacleKinds.push(kind);
      if (recentObstacleKinds.length > 5) recentObstacleKinds.shift();
      if (!ground) lastSpawnLane = laneIndex;
      return true;
    }
    return false;
  }

  // Las rocas flotan sobre la pradera, con una pequeña sombra separada debajo.
  function drawRock(x, y, size, hovering = true) {
    ctx.save();
    ctx.translate(x, y);
    if (hovering) ellipse(0, size * 0.53, size * 0.42, size * 0.10, "rgba(74,104,74,.14)");
    ctx.fillStyle = "#8f9c83";
    ctx.strokeStyle = "#71856f";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-size * 0.48, size * 0.24);
    ctx.lineTo(-size * 0.42, -size * 0.12);
    ctx.lineTo(-size * 0.18, -size * 0.43);
    ctx.lineTo(size * 0.16, -size * 0.48);
    ctx.lineTo(size * 0.43, -size * 0.18);
    ctx.lineTo(size * 0.49, size * 0.22);
    ctx.quadraticCurveTo(size * 0.22, size * 0.43, -size * 0.18, size * 0.39);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ellipse(-size * 0.15, -size * 0.22, size * 0.11, size * 0.07, "#b5c1a0", 0.92);
    ellipse(size * 0.16, size * 0.02, size * 0.07, size * 0.045, "#788c75", 0.72);
    ctx.restore();
  }

  // Canasta flotante con asas, mimbre y algunas frutas visibles.
  function drawBasket(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ellipse(0, size * 0.52, size * 0.42, size * 0.09, "rgba(74,104,74,.13)");
    ctx.strokeStyle = "#9b7046";
    ctx.lineWidth = Math.max(2, size * 0.045);
    ctx.beginPath();
    ctx.arc(0, -size * 0.05, size * 0.30, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#c99458";
    ctx.strokeStyle = "#986a43";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-size * 0.39, -size * 0.06);
    ctx.lineTo(size * 0.39, -size * 0.06);
    ctx.lineTo(size * 0.31, size * 0.40);
    ctx.quadraticCurveTo(0, size * 0.52, -size * 0.31, size * 0.40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-size * 0.37, -size * 0.04);
    ctx.lineTo(size * 0.37, -size * 0.04);
    ctx.lineTo(size * 0.30, size * 0.38);
    ctx.lineTo(-size * 0.30, size * 0.38);
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = "rgba(255,229,178,.78)";
    ctx.lineWidth = 2;
    for (let line = -3; line <= 3; line += 1) {
      ctx.beginPath();
      ctx.moveTo(line * size * 0.105, 0);
      ctx.lineTo(line * size * 0.095, size * 0.43);
      ctx.stroke();
    }
    for (let line = 0; line < 4; line += 1) {
      ctx.beginPath();
      ctx.moveTo(-size * 0.36, size * (0.08 + line * 0.085));
      ctx.lineTo(size * 0.36, size * (0.08 + line * 0.085));
      ctx.stroke();
    }
    ctx.restore();
    // Frutas asomándose por encima del borde de la canasta.
    ellipse(-size * 0.18, -size * 0.16, size * 0.16, size * 0.18, "#e88b73");
    ellipse(size * 0.02, -size * 0.24, size * 0.16, size * 0.19, "#efc45f");
    ellipse(size * 0.20, -size * 0.14, size * 0.15, size * 0.17, "#88bb78");
    ctx.strokeStyle = "#648d60";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(size * 0.02, -size * 0.40); ctx.quadraticCurveTo(size * 0.10, -size * 0.50, size * 0.20, -size * 0.43);
    ctx.stroke();
    ctx.restore();
  }

  // Fruta individual flotante: manzana, pera o frutita roja.
  function drawFruit(x, y, size, kind) {
    ctx.save();
    ctx.translate(x, y);
    ellipse(0, size * 0.50, size * 0.34, size * 0.08, "rgba(74,104,74,.13)");
    if (kind === "pear") {
      ctx.fillStyle = "#a5c978";
      ctx.strokeStyle = "#799d5f";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.42);
      ctx.bezierCurveTo(-size * 0.05, -size * 0.20, -size * 0.42, -size * 0.03, -size * 0.36, size * 0.24);
      ctx.bezierCurveTo(-size * 0.31, size * 0.56, size * 0.31, size * 0.56, size * 0.36, size * 0.24);
      ctx.bezierCurveTo(size * 0.42, -size * 0.03, size * 0.05, -size * 0.20, 0, -size * 0.42);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (kind === "berry") {
      ctx.fillStyle = "#e98691";
      ctx.strokeStyle = "#bd6575";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.31);
      ctx.bezierCurveTo(size * 0.48, -size * 0.43, size * 0.48, size * 0.08, 0, size * 0.43);
      ctx.bezierCurveTo(-size * 0.48, size * 0.08, -size * 0.48, -size * 0.43, 0, -size * 0.31);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let dot = 0; dot < 5; dot += 1) ellipse((dot - 2) * size * 0.12, (dot % 2) * size * 0.16, 1.6, 1.6, "#ffeab6", 0.9);
    } else {
      ctx.fillStyle = "#e98e70";
      ctx.strokeStyle = "#bd7059";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.33);
      ctx.bezierCurveTo(-size * 0.08, -size * 0.50, -size * 0.43, -size * 0.33, -size * 0.39, size * 0.03);
      ctx.bezierCurveTo(-size * 0.37, size * 0.42, -size * 0.10, size * 0.48, 0, size * 0.43);
      ctx.bezierCurveTo(size * 0.10, size * 0.48, size * 0.37, size * 0.42, size * 0.39, size * 0.03);
      ctx.bezierCurveTo(size * 0.43, -size * 0.33, size * 0.08, -size * 0.50, 0, -size * 0.33);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Cabito y hojita.
    ctx.strokeStyle = "#806b4e"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -size * 0.34); ctx.lineTo(size * 0.02, -size * 0.51); ctx.stroke();
    ellipse(size * 0.13, -size * 0.46, size * 0.13, size * 0.055, "#78ad70");
    ellipse(-size * 0.12, -size * 0.08, size * 0.07, size * 0.12, "rgba(255,240,210,.45)");
    ctx.restore();
  }

  // Caja de madera suspendida, con travesaños y refuerzo frontal.
  function drawCrate(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ellipse(0, size * 0.52, size * 0.43, size * 0.09, "rgba(74,104,74,.13)");
    roundRect(-size * 0.38, -size * 0.36, size * 0.76, size * 0.72, 5, "#c99159", "#956b47", 2.3);
    ctx.strokeStyle = "#e0b57c";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-size * 0.28, -size * 0.27); ctx.lineTo(-size * 0.28, size * 0.27);
    ctx.moveTo(size * 0.28, -size * 0.27); ctx.lineTo(size * 0.28, size * 0.27);
    ctx.moveTo(-size * 0.30, -size * 0.05); ctx.lineTo(size * 0.30, -size * 0.05);
    ctx.stroke();
    ctx.strokeStyle = "#a8784d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-size * 0.34, -size * 0.31); ctx.lineTo(size * 0.34, size * 0.31);
    ctx.moveTo(size * 0.34, -size * 0.31); ctx.lineTo(-size * 0.34, size * 0.31);
    ctx.stroke();
    ctx.restore();
  }

  // Árboles apoyados en el suelo. Las tres siluetas comparten una caja
  // visual máxima (aprox. 1.56 x 1.36 veces el tamaño) para que la hitbox
  // coincida con todas las hojas, tanto en robles como pinos y acacias.
  function drawTree(x, groundY, size, seedValue, style = "oak") {
    ctx.save();
    ctx.translate(x, groundY);
    ellipse(0, 2, size * 0.53, size * 0.12, "rgba(63,106,69,.19)");

    // Tronco con raíces visibles.
    roundRect(-size * 0.09, -size * 0.77, size * 0.18, size * 0.79, 5, "#a77a55", "#896445", 1.7);
    ctx.strokeStyle = "#896445";
    ctx.lineWidth = Math.max(1.7, size * 0.028);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-size * 0.07, -size * 0.12); ctx.quadraticCurveTo(-size * 0.25, -size * 0.04, -size * 0.42, 0);
    ctx.moveTo(size * 0.07, -size * 0.12); ctx.quadraticCurveTo(size * 0.25, -size * 0.04, size * 0.42, 0);
    ctx.stroke();

    const palettes = {
      oak: ["#68a873", "#7dbb7d", "#8bc581", "#a0d18d"],
      pine: ["#4f956b", "#5ea574", "#72b77b", "#91c987"],
      acacia: ["#76ad68", "#89bd70", "#9acb7a", "#b0d58b"]
    };
    const palette = palettes[style] || palettes.oak;

    if (style === "pine") {
      // Capas triangulares redondeadas: pino claramente puntiagudo.
      const layers = [
        { top: -1.52, base: -0.72, half: 0.43, color: palette[0] },
        { top: -1.23, base: -0.49, half: 0.55, color: palette[1] },
        { top: -0.94, base: -0.25, half: 0.64, color: palette[2] }
      ];
      for (const layer of layers) {
        ctx.fillStyle = layer.color;
        ctx.strokeStyle = "rgba(63,125,82,.34)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, size * layer.top);
        ctx.quadraticCurveTo(-size * layer.half * 0.62, size * (layer.top + 0.24), -size * layer.half, size * layer.base);
        ctx.quadraticCurveTo(0, size * (layer.base + 0.09), size * layer.half, size * layer.base);
        ctx.quadraticCurveTo(size * layer.half * 0.62, size * (layer.top + 0.24), 0, size * layer.top);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ellipse(-size * 0.15, -size * 0.92, size * 0.08, size * 0.035, "#b6d991", 0.62);
      ellipse(size * 0.18, -size * 0.61, size * 0.07, size * 0.035, "#b6d991", 0.58);
    } else if (style === "acacia") {
      // Tronco más largo y copa extendida como sombrilla, sin salir del ancho.
      roundRect(-size * 0.055, -size * 0.91, size * 0.11, size * 0.94, 4, "#a77a55", "#896445", 1.4);
      ctx.strokeStyle = "#896445"; ctx.lineWidth = Math.max(1.4, size * 0.025);
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.80); ctx.lineTo(-size * 0.34, -size * 1.02);
      ctx.moveTo(0, -size * 0.80); ctx.lineTo(size * 0.34, -size * 1.02);
      ctx.stroke();
      ellipse(0, -size * 1.05, size * 0.53, size * 0.25, palette[1]);
      ellipse(-size * 0.34, -size * 1.00, size * 0.30, size * 0.21, palette[0]);
      ellipse(size * 0.34, -size * 1.00, size * 0.30, size * 0.21, palette[2]);
      ellipse(-size * 0.12, -size * 1.18, size * 0.27, size * 0.18, palette[3], 0.92);
      ellipse(size * 0.19, -size * 1.16, size * 0.22, size * 0.15, palette[1], 0.95);
    } else {
      // Roble redondeado, con grupos de hojas superpuestos.
      ellipse(-size * 0.28, -size * 0.91, size * 0.36, size * 0.39, palette[0]);
      ellipse(size * 0.25, -size * 0.93, size * 0.38, size * 0.40, palette[1]);
      ellipse(0, -size * 1.20, size * 0.43, size * 0.43, palette[2]);
      ellipse(-size * 0.06, -size * 1.31, size * 0.25, size * 0.23, palette[3], 0.92);
      ellipse(-size * 0.43, -size * 0.82, size * 0.20, size * 0.22, palette[1]);
      ellipse(size * 0.43, -size * 0.83, size * 0.20, size * 0.22, palette[0]);
      ellipse(-size * 0.22, -size * 1.05, size * 0.075, size * 0.05, "#c0df9a", 0.75);
      ellipse(size * 0.19, -size * 1.18, size * 0.07, size * 0.05, "#c0df9a", 0.72);
    }
    ctx.restore();
  }

  // Hongo grande apoyado en la hierba, con puntos claros en el sombrero.
  function drawMushroom(x, groundY, size) {
    ctx.save();
    ctx.translate(x, groundY);
    ellipse(0, 1, size * 0.46, size * 0.10, "rgba(63,106,69,.16)");
    roundRect(-size * 0.16, -size * 0.43, size * 0.32, size * 0.44, 8, "#f0dfb7", "#c5b28f", 1.6);
    ctx.fillStyle = "#df8580";
    ctx.strokeStyle = "#b96a67";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-size * 0.49, -size * 0.39);
    ctx.quadraticCurveTo(-size * 0.40, -size * 0.78, 0, -size * 0.76);
    ctx.quadraticCurveTo(size * 0.42, -size * 0.75, size * 0.49, -size * 0.39);
    ctx.quadraticCurveTo(0, -size * 0.25, -size * 0.49, -size * 0.39);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ellipse(-size * 0.20, -size * 0.53, size * 0.055, size * 0.045, "#fff2d2");
    ellipse(size * 0.12, -size * 0.62, size * 0.07, size * 0.05, "#fff2d2");
    ellipse(size * 0.30, -size * 0.43, size * 0.045, size * 0.035, "#fff2d2");
    ctx.restore();
  }

  // Valla de madera colocada sobre el suelo: postes y dos travesaños.
  function drawFence(x, groundY, size) {
    ctx.save();
    ctx.translate(x, groundY);
    ellipse(0, 1, size * 0.62, size * 0.10, "rgba(63,106,69,.16)");
    ctx.fillStyle = "#b47d50";
    ctx.strokeStyle = "#875d40";
    ctx.lineWidth = 2;
    for (const postX of [-0.48, 0.48]) {
      roundRect(size * (postX - 0.09), -size * 0.82, size * 0.18, size * 0.84, 4, "#a9784e", "#845b3f", 1.5);
      ctx.beginPath();
      ctx.moveTo(size * (postX - 0.09), -size * 0.82);
      ctx.lineTo(size * postX, -size * 0.96);
      ctx.lineTo(size * (postX + 0.09), -size * 0.82);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    roundRect(-size * 0.59, -size * 0.68, size * 1.18, size * 0.15, 5, "#c28c5a", "#8b6342", 1.5);
    roundRect(-size * 0.59, -size * 0.35, size * 1.18, size * 0.15, 5, "#c28c5a", "#8b6342", 1.5);
    ctx.restore();
  }

  // Fardo de heno pesado apoyado en el terreno.
  function drawHayBale(x, groundY, size) {
    ctx.save();
    ctx.translate(x, groundY);
    ellipse(0, 1, size * 0.56, size * 0.10, "rgba(63,106,69,.15)");
    roundRect(-size * 0.48, -size * 0.54, size * 0.96, size * 0.54, 10, "#d9b66b", "#ad8b4e", 2);
    ctx.save();
    ctx.beginPath(); ctx.roundRect(-size * 0.46, -size * 0.51, size * 0.92, size * 0.48, 8); ctx.clip();
    ctx.strokeStyle = "rgba(255,236,170,.8)"; ctx.lineWidth = 2;
    for (let k = -3; k <= 3; k += 1) {
      ctx.beginPath(); ctx.moveTo(k * size * 0.12, -size * 0.48); ctx.lineTo(k * size * 0.12 + size * 0.06, -size * 0.04); ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // Arbustos de suelo con cuatro siluetas: redondo, florecido, con bayas y trébol.
  // Todos apoyan su base en la curva del planeta y conservan el mismo límite de colisión.
  function drawBush(x, groundY, size, style = "round", seedValue = 0) {
    ctx.save();
    ctx.translate(x, groundY);
    ellipse(0, 1, size * 0.58, size * 0.12, "rgba(63,106,69,.16)");
    const palettes = {
      round: ["#6ba875", "#80bd80", "#69a66f"],
      flowering: ["#76ad78", "#8bc48a", "#70aa73"],
      berry: ["#5f9c70", "#79b77e", "#60996b"],
      clover: ["#75b27a", "#8bc68b", "#6aa673"]
    };
    const palette = palettes[style] || palettes.round;
    ellipse(-size * 0.28, -size * 0.25, size * 0.31, size * 0.32, palette[0]);
    ellipse(0, -size * 0.43, size * 0.36, size * 0.40, palette[1]);
    ellipse(size * 0.29, -size * 0.25, size * 0.30, size * 0.31, palette[2]);
    ellipse(-size * 0.05, -size * 0.62, size * 0.15, size * 0.09, "#a4d18d", 0.8);
    ellipse(size * 0.24, -size * 0.36, size * 0.09, size * 0.07, "#b6d994", 0.72);
    // Reflejos y hojitas pequeñas dan volumen sin salirse de la huella del arbusto.
    for (let i = 0; i < 4; i += 1) {
      const hx = (seeded(Math.floor(seedValue * 10) + i, 41) - 0.5) * size * 0.62;
      const hy = -size * (0.24 + seeded(Math.floor(seedValue * 10) + i, 42) * 0.28);
      ellipse(hx, hy, size * 0.035, size * 0.055, "#c6e39d", 0.58);
    }
    if (style === "flowering" || style === "clover") {
      const flowerColors = style === "clover" ? ["#fff3d0", "#f8d9e5"] : ["#fff0c8", "#f4c8d8", "#fff9e8"];
      for (let i = 0; i < 3; i += 1) {
        const fx = (i - 1) * size * 0.25 + (seeded(i, seedValue + 9) - 0.5) * size * 0.08;
        const fy = -size * (0.40 + seeded(i, seedValue + 12) * 0.13);
        drawFlower(fx, fy, 0.30, flowerColors[i % flowerColors.length], 0.92, 5, "#e3b45c");
      }
    }
    if (style === "berry") {
      for (let i = 0; i < 5; i += 1) {
        const bx = (seeded(i, seedValue + 21) - 0.5) * size * 0.62;
        const by = -size * (0.23 + seeded(i, seedValue + 22) * 0.25);
        ellipse(bx, by, size * 0.045, size * 0.052, i % 2 ? "#d87882" : "#c96476", 0.95);
        ellipse(bx - size * 0.012, by - size * 0.02, size * 0.015, size * 0.012, "#ffe0d6", 0.9);
      }
    }
    ctx.restore();
  }

  // Tronco caído sobre el suelo, con corteza y extremos visibles.
  function drawLog(x, groundY, size) {
    ctx.save();
    ctx.translate(x, groundY - size * 0.17);
    ellipse(0, size * 0.24, size * 0.55, size * 0.11, "rgba(63,106,69,.15)");
    roundRect(-size * 0.52, -size * 0.16, size * 1.04, size * 0.34, size * 0.16, "#9f704e", "#815c43", 2);
    ctx.fillStyle = "#d4a879";
    ctx.strokeStyle = "#865f43";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(-size * 0.49, 0, size * 0.11, size * 0.17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(size * 0.49, 0, size * 0.11, size * 0.17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(235,194,142,.75)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-size * 0.23, -size * 0.12); ctx.quadraticCurveTo(-size * 0.14, 0, -size * 0.22, size * 0.12); ctx.stroke();
    ctx.restore();
  }

  // Regadera flotante: nueva silueta para que no todos los peligros sean cajas.
  function drawWateringCan(x, y, size) {
    ctx.save(); ctx.translate(x, y);
    ellipse(0, size * 0.52, size * 0.48, size * 0.09, "rgba(74,104,74,.13)");
    ctx.strokeStyle = "#6e9a91"; ctx.lineWidth = Math.max(3, size * 0.055);
    ctx.beginPath(); ctx.arc(-size * 0.22, -size * 0.02, size * 0.27, Math.PI * 0.55, Math.PI * 1.52); ctx.stroke();
    roundRect(-size * 0.34, -size * 0.25, size * 0.66, size * 0.58, 10, "#8fc4b1", "#5f9587", 2.2);
    ctx.fillStyle = "#a8d5c0"; ctx.strokeStyle = "#5f9587"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(size * 0.25, -size * 0.14); ctx.lineTo(size * 0.53, -size * 0.34); ctx.lineTo(size * 0.57, -size * 0.21); ctx.lineTo(size * 0.28, size * 0.02); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(size * 0.56, -size * 0.29, size * 0.07, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ellipse(-size * 0.12, -size * 0.12, size * 0.10, size * 0.07, "#e0f3dc", 0.82);
    ctx.restore();
  }

  // Calabaza redondeada que flota con una pequeña sombra debajo.
  function drawPumpkin(x, y, size) {
    ctx.save(); ctx.translate(x, y);
    ellipse(0, size * 0.50, size * 0.45, size * 0.09, "rgba(74,104,74,.13)");
    ctx.fillStyle = "#e7a45e"; ctx.strokeStyle = "#bd7c42"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.43, size * 0.36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f1b76c";
    ctx.beginPath(); ctx.ellipse(-size * 0.18, 0, size * 0.18, size * 0.33, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(size * 0.18, 0, size * 0.18, size * 0.33, 0, 0, Math.PI * 2); ctx.fill();
    roundRect(-size * 0.045, -size * 0.47, size * 0.09, size * 0.16, 3, "#648b54", "#50754a", 1.2);
    ctx.restore();
  }

  // Farol pequeño de jardín, suspendido como objeto mágico.
  function drawLantern(x, y, size) {
    ctx.save(); ctx.translate(x, y);
    ellipse(0, size * 0.55, size * 0.35, size * 0.08, "rgba(74,104,74,.12)");
    ctx.strokeStyle = "#8a7653"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -size * 0.20, size * 0.19, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#8e9d7a"; ctx.strokeStyle = "#657b66"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-size * 0.28, -size * 0.22); ctx.lineTo(size * 0.28, -size * 0.22); ctx.lineTo(size * 0.22, size * 0.39); ctx.lineTo(-size * 0.22, size * 0.39); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(255,224,126,.92)";
    ctx.beginPath(); ctx.moveTo(-size * 0.15, -size * 0.12); ctx.lineTo(size * 0.15, -size * 0.12); ctx.lineTo(size * 0.12, size * 0.27); ctx.lineTo(-size * 0.12, size * 0.27); ctx.closePath(); ctx.fill();
    roundRect(-size * 0.30, -size * 0.29, size * 0.60, size * 0.09, 3, "#b7a078");
    roundRect(-size * 0.25, size * 0.34, size * 0.50, size * 0.09, 3, "#b7a078");
    ctx.restore();
  }

  // Duende del bosque: un pequeño guardián con gorro puntiagudo, orejas y capa.
  // Flota como obstáculo; el balanceo general se comparte con su hitbox.
  function drawGoblin(x, y, size, seedValue = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.25 + seedValue) * 0.035);
    ellipse(0, size * 0.55, size * 0.39, size * 0.085, "rgba(74,104,74,.13)");

    // Piernas y botitas.
    roundRect(-size * 0.22, size * 0.20, size * 0.17, size * 0.24, 6, "#557f61", "#42684e", 1.5);
    roundRect(size * 0.05, size * 0.20, size * 0.17, size * 0.24, 6, "#557f61", "#42684e", 1.5);
    ellipse(-size * 0.13, size * 0.43, size * 0.14, size * 0.07, "#755a48");
    ellipse(size * 0.14, size * 0.43, size * 0.14, size * 0.07, "#755a48");

    // Cuerpo/capita.
    ctx.fillStyle = "#7ca96d";
    ctx.strokeStyle = "#557f5c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-size * 0.31, size * 0.24);
    ctx.quadraticCurveTo(-size * 0.36, -size * 0.08, -size * 0.22, -size * 0.20);
    ctx.quadraticCurveTo(0, -size * 0.32, size * 0.23, -size * 0.19);
    ctx.quadraticCurveTo(size * 0.37, size * 0.03, size * 0.29, size * 0.25);
    ctx.quadraticCurveTo(0, size * 0.39, -size * 0.31, size * 0.24);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Orejas puntiagudas a ambos lados de la cabeza.
    ctx.fillStyle = "#86b978"; ctx.strokeStyle = "#557f5c"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-size * 0.20, -size * 0.24); ctx.lineTo(-size * 0.49, -size * 0.35);
    ctx.lineTo(-size * 0.34, -size * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.20, -size * 0.24); ctx.lineTo(size * 0.49, -size * 0.35);
    ctx.lineTo(size * 0.34, -size * 0.06); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Cara redondeada.
    ellipse(0, -size * 0.19, size * 0.28, size * 0.27, "#a8cb83", 1, "#658e63", 1.6);
    ellipse(-size * 0.10, -size * 0.20, size * 0.035, size * 0.055, "#344d3e");
    ellipse(size * 0.10, -size * 0.20, size * 0.035, size * 0.055, "#344d3e");
    ellipse(0, -size * 0.09, size * 0.055, size * 0.035, "#d28e78");
    ctx.strokeStyle = "#52734f"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, -size * 0.10, size * 0.085, 0.18, Math.PI - 0.18); ctx.stroke();

    // Gorro de duende con pompón; cambia de tono de forma determinista.
    const hats = ["#d87976", "#7d9fce", "#c49a57", "#987eb6"];
    const hat = hats[Math.abs(Math.floor(seedValue * 10)) % hats.length];
    ctx.fillStyle = hat; ctx.strokeStyle = "#80634f"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-size * 0.27, -size * 0.36);
    ctx.quadraticCurveTo(-size * 0.08, -size * 0.77, size * 0.28, -size * 0.68);
    ctx.quadraticCurveTo(size * 0.19, -size * 0.48, size * 0.25, -size * 0.36);
    ctx.quadraticCurveTo(0, -size * 0.43, -size * 0.27, -size * 0.36);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ellipse(size * 0.28, -size * 0.68, size * 0.065, size * 0.065, "#fff0cf", 1, "#c9a878", 1.2);
    roundRect(-size * 0.29, -size * 0.39, size * 0.58, size * 0.085, 4, "#e9d5a0", "#a98a60", 1.2);
    ellipse(-size * 0.11, -size * 0.01, size * 0.055, size * 0.045, "#d9e8b4", 0.65);
    ctx.restore();
  }

  // Insecto volador: cuerpo segmentado, antenas y alas que baten de verdad.
  function drawInsect(x, y, size, seedValue = 0) {
    ctx.save();
    ctx.translate(x, y);
    const flap = Math.sin(ambientClock * 19 + seedValue) * 0.55;
    const wingAlpha = 0.48 + (Math.sin(ambientClock * 19 + seedValue) + 1) * 0.12;
    ellipse(0, size * 0.48, size * 0.36, size * 0.07, "rgba(74,104,74,.12)");

    // Alas translúcidas, animadas en sentido contrario.
    ctx.save(); ctx.translate(-size * 0.10, -size * 0.12); ctx.rotate(-0.48 - flap);
    ellipse(0, -size * 0.20, size * 0.19, size * 0.34, "#f4fbef", wingAlpha, "#a8cbbb", 1.5);
    ctx.restore();
    ctx.save(); ctx.translate(size * 0.10, -size * 0.12); ctx.rotate(0.48 + flap);
    ellipse(0, -size * 0.20, size * 0.19, size * 0.34, "#f4fbef", wingAlpha, "#a8cbbb", 1.5);
    ctx.restore();

    // Abdomen con franjas y pequeño tórax.
    ellipse(0, size * 0.10, size * 0.19, size * 0.34, "#e6b95f", 1, "#a77d43", 1.8);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, size * 0.10, size * 0.19, size * 0.34, 0, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = "#765d49"; ctx.lineWidth = size * 0.065;
    for (let stripe = -1; stripe <= 1; stripe += 1) {
      ctx.beginPath(); ctx.moveTo(-size * 0.22, size * (stripe * 0.18)); ctx.lineTo(size * 0.22, size * (stripe * 0.18)); ctx.stroke();
    }
    ctx.restore();
    ellipse(0, -size * 0.20, size * 0.18, size * 0.17, "#6f9668", 1, "#4f7656", 1.7);
    ellipse(-size * 0.065, -size * 0.22, size * 0.027, size * 0.043, "#253f36");
    ellipse(size * 0.065, -size * 0.22, size * 0.027, size * 0.043, "#253f36");
    ctx.strokeStyle = "#5d7550"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-size * 0.06, -size * 0.32); ctx.quadraticCurveTo(-size * 0.18, -size * 0.48, -size * 0.22, -size * 0.44);
    ctx.moveTo(size * 0.06, -size * 0.32); ctx.quadraticCurveTo(size * 0.18, -size * 0.48, size * 0.22, -size * 0.44);
    ctx.stroke();
    // Patitas finas a ambos lados.
    for (const side of [-1, 1]) {
      for (let leg = 0; leg < 2; leg += 1) {
        const yy = size * (0.04 + leg * 0.17);
        ctx.beginPath(); ctx.moveTo(side * size * 0.12, yy);
        ctx.lineTo(side * size * 0.30, yy + size * 0.13);
        ctx.lineTo(side * size * 0.34, yy + size * 0.21); ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Paleta de caramelo brillante: capas de color, espiral definida,
  // borde azucarado y reflejos. La animación es leve para no distraer.
  function drawLollipop(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.22 + seedValue) * 0.055);
    ellipse(0, size * 0.55, size * 0.29, size * 0.065, "rgba(74,104,74,.13)");

    // Palito con contorno y una pequeña cinta decorativa.
    ctx.lineCap = "round";
    ctx.strokeStyle = "#b99b76"; ctx.lineWidth = size * 0.115;
    ctx.beginPath(); ctx.moveTo(size * 0.015, -size * 0.01); ctx.lineTo(size * 0.035, size * 0.55); ctx.stroke();
    ctx.strokeStyle = "#fff5dc"; ctx.lineWidth = size * 0.075;
    ctx.beginPath(); ctx.moveTo(size * 0.015, 0); ctx.lineTo(size * 0.035, size * 0.53); ctx.stroke();
    ctx.strokeStyle = "#f0b4c6"; ctx.lineWidth = size * 0.025;
    ctx.beginPath(); ctx.moveTo(size * 0.02, size * 0.32); ctx.lineTo(size * 0.03, size * 0.43); ctx.stroke();

    const candyColors = ["#ed82a4", "#9bcae5", "#f0c45e", "#a9cf91"];
    const candyColor = candyColors[Math.abs(Math.floor(seedValue * 13)) % candyColors.length];
    const cx = 0, cy = -size * 0.20;
    const grad = ctx.createRadialGradient(-size * 0.13, -size * 0.34, size * 0.025, 0, cy, size * 0.43);
    grad.addColorStop(0, "#fff9ea");
    grad.addColorStop(0.22, candyColor);
    grad.addColorStop(1, "#b96988");
    ctx.fillStyle = grad; ctx.strokeStyle = "#a96a7b"; ctx.lineWidth = Math.max(1.5, size * 0.027);
    ctx.beginPath(); ctx.arc(cx, cy, size * 0.405, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, size * 0.33, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,.82)"; ctx.lineWidth = size * 0.025; ctx.stroke();

    // Espiral bicolor siguiendo la superficie redonda.
    ctx.strokeStyle = "#fff4df"; ctx.lineWidth = size * 0.085; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-size * 0.20, -size * 0.38);
    ctx.bezierCurveTo(size * 0.26, -size * 0.46, size * 0.32, -size * 0.02, -size * 0.04, -size * 0.08);
    ctx.bezierCurveTo(-size * 0.30, -size * 0.14, -size * 0.18, -size * 0.33, size * 0.11, -size * 0.30);
    ctx.stroke();
    ctx.strokeStyle = candyColor; ctx.lineWidth = size * 0.043;
    ctx.beginPath();
    ctx.moveTo(-size * 0.20, -size * 0.38);
    ctx.bezierCurveTo(size * 0.26, -size * 0.46, size * 0.32, -size * 0.02, -size * 0.04, -size * 0.08);
    ctx.bezierCurveTo(-size * 0.30, -size * 0.14, -size * 0.18, -size * 0.33, size * 0.11, -size * 0.30);
    ctx.stroke();
    ellipse(-size * 0.16, -size * 0.36, size * 0.075, size * 0.045, "#ffffff", 0.82);
    ellipse(size * 0.20, -size * 0.08, size * 0.035, size * 0.025, "#ffffff", 0.65);
    ctx.restore();
  }

  // Bombón envuelto: centro de caramelo, papel metalizado, pliegues y
  // pequeños brillos. Cada unidad elige un color estable por su semilla.
  function drawBonbon(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.0 + seedValue) * 0.035);
    ellipse(0, size * 0.43, size * 0.43, size * 0.07, "rgba(74,104,74,.13)");
    const wrappers = ["#ee91aa", "#93c9b5", "#e9c267", "#a9b9e9", "#c8a1df", "#f19b72"];
    const color = wrappers[Math.abs(Math.floor(seedValue * 11)) % wrappers.length];
    const dark = "#98716d";

    // Envoltorio con extremos puntiagudos y pequeñas hendiduras.
    const wrapper = ctx.createLinearGradient(-size * .52, 0, size * .52, 0);
    wrapper.addColorStop(0, color); wrapper.addColorStop(.48, "#fff0d9"); wrapper.addColorStop(1, color);
    ctx.fillStyle = wrapper; ctx.strokeStyle = dark; ctx.lineWidth = Math.max(1.4, size * .024);
    ctx.beginPath();
    ctx.moveTo(-size * .24, -size * .23);
    ctx.lineTo(-size * .49, -size * .43); ctx.lineTo(-size * .43, -size * .12);
    ctx.lineTo(-size * .54, size * .17); ctx.lineTo(-size * .22, size * .12);
    ctx.quadraticCurveTo(0, size * .35, size * .22, size * .12);
    ctx.lineTo(size * .54, size * .17); ctx.lineTo(size * .43, -size * .12);
    ctx.lineTo(size * .49, -size * .43); ctx.lineTo(size * .24, -size * .23);
    ctx.quadraticCurveTo(0, -size * .37, -size * .24, -size * .23);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Pliegues del aluminio en ambos extremos.
    ctx.strokeStyle = "rgba(255,255,255,.78)"; ctx.lineWidth = Math.max(1, size * .018);
    ctx.beginPath();
    ctx.moveTo(-size * .44, -size * .28); ctx.lineTo(-size * .34, -size * .06); ctx.lineTo(-size * .48, size * .10);
    ctx.moveTo(size * .44, -size * .28); ctx.lineTo(size * .34, -size * .06); ctx.lineTo(size * .48, size * .10);
    ctx.stroke();

    const filling = ctx.createRadialGradient(-size * .11, -size * .15, size * .025, 0, 0, size * .34);
    filling.addColorStop(0, "#fff9e9"); filling.addColorStop(.52, "#f8d8c8"); filling.addColorStop(1, "#d99b91");
    ctx.fillStyle = filling; ctx.strokeStyle = "#b47d77"; ctx.lineWidth = Math.max(1.3, size * .022);
    ctx.beginPath(); ctx.ellipse(0, -size * .015, size * .30, size * .30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ellipse(-size * .105, -size * .13, size * .085, size * .065, "#ffffff", .78);
    ellipse(size * .13, size * .09, size * .035, size * .025, "#ffffff", .5);
    ctx.restore();
  }

  // Paquete de chicles: envoltorio acolchado con sello, pestaña y piezas
  // pequeñas visibles. La palabra GUM funciona como detalle gráfico propio.
  function drawGumPack(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.05 + seedValue) * .035);
    ellipse(0, size * .43, size * .43, size * .075, "rgba(74,104,74,.13)");
    const palettes = [
      ["#ec91ac", "#bd557d"], ["#9fc8e9", "#5f91c1"],
      ["#b7d995", "#6f9d66"], ["#d4a9e7", "#936caf"]
    ];
    const [main, dark] = palettes[Math.abs(Math.floor(seedValue * 17)) % palettes.length];
    // Costuras laterales y cuerpo acolchado.
    roundRect(-size * .48, -size * .30, size * .96, size * .62, size * .14, dark, "#805e70", Math.max(1.3, size * .025));
    roundRect(-size * .43, -size * .34, size * .86, size * .59, size * .13, main, "#fff0df", Math.max(1.2, size * .022));
    roundRect(-size * .36, -size * .29, size * .72, size * .10, size * .045, "rgba(255,255,255,.32)");
    // Etiqueta central y letras dibujadas con Canvas.
    roundRect(-size * .29, -size * .10, size * .58, size * .27, size * .07, "#fff8e7", "rgba(117,83,105,.45)", 1.2);
    ctx.fillStyle = dark; ctx.font = `bold ${Math.max(8, size * .145)}px Trebuchet MS, sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("GUM", 0, size * .015);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    for (let i = 0; i < 3; i += 1) ellipse(-size * .21 + i * size * .21, size * .26, size * .035, size * .035, "#ffffff", .88);
    // Pestaña superior brillante.
    ctx.strokeStyle = "rgba(255,255,255,.72)"; ctx.lineWidth = Math.max(1, size * .018);
    ctx.beginPath(); ctx.moveTo(-size * .34, -size * .36); ctx.quadraticCurveTo(0, -size * .43, size * .34, -size * .36); ctx.stroke();
    ctx.restore();
  }

  // Gomita con forma de osito: volumen translúcido, orejas y carita simple.
  function drawGummyBear(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.35 + seedValue) * .035);
    ellipse(0, size * .48, size * .31, size * .065, "rgba(74,104,74,.12)");
    const colors = ["#f08b9b", "#e6b34f", "#8bc9a2", "#9bb8e9", "#bd91d4"];
    const color = colors[Math.abs(Math.floor(seedValue * 19)) % colors.length];
    const grad = ctx.createRadialGradient(-size * .12, -size * .20, size * .02, 0, size * .05, size * .55);
    grad.addColorStop(0, "rgba(255,255,255,.95)"); grad.addColorStop(.22, color); grad.addColorStop(1, "#9b6280");
    ctx.fillStyle = grad; ctx.strokeStyle = "rgba(117,78,91,.82)"; ctx.lineWidth = Math.max(1.3, size * .025);
    // Orejas, brazos y pies forman una silueta única de osito.
    ctx.beginPath();
    ctx.arc(-size * .19, -size * .31, size * .105, 0, Math.PI * 2);
    ctx.arc(size * .19, -size * .31, size * .105, 0, Math.PI * 2);
    ctx.moveTo(-size * .27, -size * .28);
    ctx.bezierCurveTo(-size * .43, -size * .23, -size * .43, size * .02, -size * .32, size * .10);
    ctx.lineTo(-size * .29, size * .30); ctx.quadraticCurveTo(-size * .27, size * .48, -size * .10, size * .43);
    ctx.lineTo(-size * .04, size * .29); ctx.lineTo(size * .04, size * .29);
    ctx.lineTo(size * .10, size * .43); ctx.quadraticCurveTo(size * .27, size * .48, size * .29, size * .30);
    ctx.lineTo(size * .32, size * .10); ctx.bezierCurveTo(size * .43, size * .02, size * .43, -size * .23, size * .27, -size * .28);
    ctx.quadraticCurveTo(0, -size * .48, -size * .27, -size * .28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ellipse(-size * .19, -size * .31, size * .048, size * .048, "rgba(255,255,255,.72)");
    ellipse(size * .19, -size * .31, size * .048, size * .048, "rgba(255,255,255,.72)");
    ellipse(-size * .085, -size * .11, size * .025, size * .035, "#593f53");
    ellipse(size * .085, -size * .11, size * .025, size * .035, "#593f53");
    ellipse(0, -size * .015, size * .055, size * .04, "#f8d7d1");
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = size * .025;
    ctx.beginPath(); ctx.moveTo(-size * .20, size * .08); ctx.quadraticCurveTo(-size * .12, size * .16, -size * .07, size * .09); ctx.stroke();
    ctx.restore();
  }

  // Grageas: varias gomitas ovaladas, cada una con degradado y reflejo.
  function drawJellybeans(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.1 + seedValue) * .035);
    ellipse(0, size * .42, size * .45, size * .07, "rgba(74,104,74,.12)");
    const colors = ["#e986a0", "#f0c45c", "#87c7a2", "#8bb5e3", "#ba93d7", "#ed9a68"];
    const beans = [
      [-.23, -.12, -.18], [.05, -.23, .25], [.28, -.02, -.20], [-.12, .18, .30], [.17, .20, -.30]
    ];
    beans.forEach(([bx, by, angle], i) => {
      ctx.save(); ctx.translate(size * bx, size * by); ctx.rotate(angle + Math.sin(ambientClock * 1.5 + i + seedValue) * .025);
      const color = colors[(i + Math.abs(Math.floor(seedValue * 9))) % colors.length];
      const grad = ctx.createLinearGradient(-size * .10, -size * .16, size * .10, size * .18);
      grad.addColorStop(0, "#fff8e9"); grad.addColorStop(.28, color); grad.addColorStop(1, "#996078");
      ctx.fillStyle = grad; ctx.strokeStyle = "rgba(112,76,82,.65)"; ctx.lineWidth = Math.max(1, size * .014);
      ctx.beginPath(); ctx.ellipse(0, 0, size * .15, size * .225, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ellipse(-size * .045, -size * .105, size * .035, size * .055, "#ffffff", .72);
      ctx.restore();
    });
    ctx.restore();
  }

  // Caramelo duro envuelto: centro de vidrio azucarado y papel retorcido.
  function drawHardCandy(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.25 + seedValue) * .05);
    ellipse(0, size * .44, size * .42, size * .07, "rgba(74,104,74,.12)");
    const colors = ["#ed83a3", "#80c5cf", "#edc05a", "#a8c989", "#b69ade"];
    const color = colors[Math.abs(Math.floor(seedValue * 23)) % colors.length];
    ctx.fillStyle = color; ctx.strokeStyle = "rgba(128,83,94,.78)"; ctx.lineWidth = Math.max(1.2, size * .022);
    ctx.beginPath();
    ctx.moveTo(-size * .21, -size * .18); ctx.lineTo(-size * .51, -size * .38);
    ctx.lineTo(-size * .45, -size * .04); ctx.lineTo(-size * .52, size * .20);
    ctx.lineTo(-size * .18, size * .13); ctx.quadraticCurveTo(0, size * .36, size * .18, size * .13);
    ctx.lineTo(size * .52, size * .20); ctx.lineTo(size * .45, -size * .04); ctx.lineTo(size * .51, -size * .38);
    ctx.lineTo(size * .21, -size * .18); ctx.quadraticCurveTo(0, -size * .36, -size * .21, -size * .18);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    const glass = ctx.createRadialGradient(-size * .12, -size * .13, size * .02, 0, 0, size * .35);
    glass.addColorStop(0, "#ffffff"); glass.addColorStop(.25, color); glass.addColorStop(1, "rgba(107,77,121,.72)");
    ctx.fillStyle = glass; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = size * .025;
    ctx.beginPath(); ctx.ellipse(0, -size * .02, size * .29, size * .29, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ellipse(-size * .12, -size * .16, size * .075, size * .045, "#ffffff", .88);
    ctx.strokeStyle = "rgba(255,255,255,.62)"; ctx.lineWidth = size * .018;
    ctx.beginPath(); ctx.moveTo(-size * .43, -size * .22); ctx.lineTo(-size * .34, size * .02);
    ctx.moveTo(size * .43, -size * .22); ctx.lineTo(size * .34, size * .02); ctx.stroke();
    ctx.restore();
  }

  // Malvaviscos apilados: volumen acolchado, azúcar y pequeños brillos.
  function drawMarshmallow(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * .95 + seedValue) * .035);
    ellipse(0, size * .43, size * .40, size * .065, "rgba(74,104,74,.12)");
    const colors = ["#fff0e5", "#f8dce7", "#e9e8ff", "#e4f4e7"];
    const c = colors[Math.abs(Math.floor(seedValue * 29)) % colors.length];
    const pieces = [[-.14, .13, -.13], [.14, -.08, .12], [-.02, -.28, -.06]];
    pieces.forEach(([px, py, a], i) => {
      ctx.save(); ctx.translate(size * px, size * py); ctx.rotate(a);
      const grad = ctx.createLinearGradient(0, -size * .17, 0, size * .18);
      grad.addColorStop(0, "#ffffff"); grad.addColorStop(.62, i === 1 ? c : colors[(i + Math.floor(seedValue * 3)) % colors.length]); grad.addColorStop(1, "#d6b8c4");
      ctx.fillStyle = grad; ctx.strokeStyle = "rgba(173,139,151,.48)"; ctx.lineWidth = Math.max(1, size * .016);
      ctx.beginPath(); ctx.roundRect(-size * .24, -size * .16, size * .48, size * .34, size * .15); ctx.fill(); ctx.stroke();
      // Polvito de azúcar en la parte superior.
      for (let j = 0; j < 4; j += 1) ellipse(size * (-.14 + j * .09), -size * .105, size * .012, size * .012, "#ffffff", .8);
      ctx.restore();
    });
    ctx.restore();
  }

  // Bastón de caramelo: curva gruesa a rayas, con una superficie esmaltada.
  function drawCandyCane(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.0 + seedValue) * .045 - .12);
    ellipse(0, size * .48, size * .31, size * .06, "rgba(74,104,74,.12)");
    const path = () => {
      ctx.beginPath(); ctx.moveTo(-size * .12, size * .43);
      ctx.lineTo(-size * .12, -size * .16);
      ctx.bezierCurveTo(-size * .12, -size * .52, size * .44, -size * .53, size * .42, -size * .17);
    };
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = "#b8757e"; ctx.lineWidth = size * .24; path(); ctx.stroke();
    ctx.strokeStyle = "#fff8ea"; ctx.lineWidth = size * .19; path(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-size * .12, size * .43); ctx.lineTo(-size * .12, -size * .16); ctx.bezierCurveTo(-size * .12, -size * .52, size * .44, -size * .53, size * .42, -size * .17); ctx.clip();
    ctx.strokeStyle = "#e98ba0"; ctx.lineWidth = size * .075; ctx.setLineDash([size * .14, size * .14]);
    ctx.lineDashOffset = -ambientClock * size * .16;
    path(); ctx.stroke(); ctx.restore();
    ellipse(-size * .17, -size * .19, size * .045, size * .12, "#ffffff", .78);
    ctx.restore();
  }

  // Tarrito de miel mágico, otro obstáculo flotante de silueta compacta.
  function drawHoneyJar(x, y, size, seedValue = 0) {
    ctx.save(); ctx.translate(x, y);
    ctx.rotate(Math.sin(ambientClock * 1.2 + seedValue) * 0.035);
    ellipse(0, size * 0.51, size * 0.39, size * 0.075, "rgba(74,104,74,.12)");
    roundRect(-size * 0.33, -size * 0.27, size * 0.66, size * 0.70, size * 0.16, "#e9b85d", "#ad7d42", 2.2);
    roundRect(-size * 0.28, -size * 0.39, size * 0.56, size * 0.16, 5, "#9a7655", "#77583f", 1.8);
    roundRect(-size * 0.34, -size * 0.29, size * 0.68, size * 0.10, 4, "#c99458", "#9b7149", 1.5);
    ellipse(-size * 0.14, -size * 0.02, size * 0.075, size * 0.23, "#fff0bd", 0.62);
    // Etiqueta pequeña con una gota de miel.
    roundRect(-size * 0.20, size * 0.02, size * 0.40, size * 0.23, 5, "#fff0c9", "#d1a65f", 1.2);
    ellipse(0, size * 0.105, size * 0.07, size * 0.09, "#e4a63d");
    ctx.restore();
  }

  // Posición animada compartida por dibujo y colisión. Los objetos flotantes
  // suben/bajan suavemente y se mecen unos píxeles, sin salirse de su recorrido.
  function obstacleVisualPosition(obstacle) {
    const baseX = obstacle.worldX - worldOffset;
    if (obstacle.ground) return { x: baseX, y: obstacle.y };
    const phase = ambientClock * 1.85 + obstacle.seed;
    return {
      x: baseX + Math.sin(phase * 0.62) * 1.8,
      y: obstacle.y + Math.sin(phase) * 4.6
    };
  }

  function drawObstacle(obstacle) {
    const position = obstacleVisualPosition(obstacle);
    const x = position.x;
    if (x < -obstacle.size * 1.6 || x > width + obstacle.size * 1.6) return;

    if (obstacle.ground) {
      const groundY = groundTopAt(x) + 2;
      if (obstacle.kind === "tree") drawTree(x, groundY, obstacle.size, obstacle.seed, obstacle.treeStyle);
      else if (obstacle.kind === "bush") drawBush(x, groundY, obstacle.size, obstacle.bushStyle, obstacle.seed);
      else if (obstacle.kind === "log") drawLog(x, groundY, obstacle.size);
      else if (obstacle.kind === "mushroom") drawMushroom(x, groundY, obstacle.size);
      else if (obstacle.kind === "fence") drawFence(x, groundY, obstacle.size);
      else if (obstacle.kind === "hay") drawHayBale(x, groundY, obstacle.size);
      return;
    }

    // Los objetos flotan con amplitud pequeña; la sombra conserva su lectura.
    const y = position.y;
    if (obstacle.kind === "rock") drawRock(x, y, obstacle.size, true);
    else if (obstacle.kind === "basket") drawBasket(x, y, obstacle.size);
    else if (obstacle.kind === "fruit") drawFruit(x, y, obstacle.size, obstacle.fruitType);
    else if (obstacle.kind === "crate") drawCrate(x, y, obstacle.size);
    else if (obstacle.kind === "wateringcan") drawWateringCan(x, y, obstacle.size);
    else if (obstacle.kind === "pumpkin") drawPumpkin(x, y, obstacle.size);
    else if (obstacle.kind === "lantern") drawLantern(x, y, obstacle.size);
    else if (obstacle.kind === "goblin") drawGoblin(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "insect") drawInsect(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "lollipop") drawLollipop(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "bonbon") drawBonbon(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "honeyjar") drawHoneyJar(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "gum") drawGumPack(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "gummy") drawGummyBear(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "jellybean") drawJellybeans(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "hardcandy") drawHardCandy(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "marshmallow") drawMarshmallow(x, y, obstacle.size, obstacle.seed);
    else if (obstacle.kind === "candycane") drawCandyCane(x, y, obstacle.size, obstacle.seed);
  }

  function drawObstacles() {
    // Los obstáculos del suelo se dibujan primero y los flotantes después;
    // así la criatura y los objetos mantienen una lectura clara.
    for (const obstacle of obstacles) drawObstacle(obstacle);
  }

  // -------------------------------------------------------------------
  // 10. MONEDAS: APARICIÓN, SEGURIDAD Y ANIMACIÓN
  // -------------------------------------------------------------------
  function coinIsTooCloseToObstacle(worldX, y) {
    const coinScreenX = worldX - worldOffset;
    const coinRadius = CONFIG.coins.radius;
    return obstacles.some((obstacle) => {
      const position = obstacleVisualPosition(obstacle);
      const foot = obstacleFootprint(obstacle.kind, obstacle.size, obstacle.ground, position.x, position.y);
      const horizontalNear = Math.abs(foot.x - coinScreenX) < foot.halfW + coinRadius + CONFIG.coins.safeDistance;
      const verticalNear = Math.abs(foot.y - y) < foot.halfH + coinRadius + CONFIG.coins.safeDistance;
      return horizontalNear && verticalNear;
    });
  }

  // Solo se crea una moneda por aparición: nada de filas o racimos.
  // Si no hay una ubicación alcanzable y libre, no se fuerza la aparición.
  function createCoinGroup() {
    const center = routeCenter();
    const radius = routeRadius();
    // Una sola luz por aparición, pero con distancia y altura variables.
    // Así no forma columnas ni filas repetidas y sigue siendo alcanzable.
    const lightLanes = [-0.62, -0.30, 0.06, 0.34, 0.63];
    for (let attempt = 0; attempt < 22; attempt += 1) {
      let lane = Math.floor(random(0, lightLanes.length));
      if (lane === lastCoinLane) lane = (lane + 1 + Math.floor(random(0, lightLanes.length - 1))) % lightLanes.length;
      const y = center.y + lightLanes[lane] * radius + random(-radius * 0.045, radius * 0.045);
      const worldX = worldOffset + width + random(70, Math.max(120, width * 0.20));
      const tooCloseToAnotherCoin = coins.some((coin) =>
        Math.abs(coin.worldX - worldX) < 240 && Math.abs(coin.y - y) < radius * 0.62
      );
      if (tooCloseToAnotherCoin || coinIsTooCloseToObstacle(worldX, y)) continue;
      coins.push({
        worldX,
        y,
        radius: CONFIG.coins.radius,
        phase: random(0, Math.PI * 2),
        value: CONFIG.difficulty.coinValue
      });
      lastCoinLane = lane;
      return true;
    }
    return false;
  }

  function drawCoin(coin) {
    const x = coin.worldX - worldOffset;
    if (x < -30 || x > width + 30) return;
    const pulse = 1 + Math.sin(ambientClock * 5 + coin.phase) * 0.09;
    const spin = 0.72 + Math.abs(Math.sin(ambientClock * 3.3 + coin.phase)) * 0.28;
    const y = coin.y + Math.sin(ambientClock * 2.8 + coin.phase) * 2;
    const r = coin.radius * pulse;

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = COLORS.gold;
    ctx.beginPath(); ctx.arc(x, y, r * 1.75, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(spin, 1);
    const gradient = ctx.createRadialGradient(-r * 0.35, -r * 0.42, 1, 0, 0, r * 1.2);
    gradient.addColorStop(0, "#fff9ca");
    gradient.addColorStop(0.48, "#f8d579");
    gradient.addColorStop(1, "#d99b3e");
    ctx.fillStyle = gradient;
    ctx.strokeStyle = "#c28e35";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,232,.9)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.53); ctx.lineTo(r * 0.18, -r * 0.08); ctx.lineTo(0, r * 0.43);
    ctx.lineTo(-r * 0.18, -r * 0.08); ctx.closePath();
    ctx.stroke();
    ellipse(-r * 0.29, -r * 0.37, r * 0.16, r * 0.10, "#ffffff", 0.88);
    ctx.restore();

    // Destello de cuatro puntas sobre la moneda.
    const sparkleX = x + r * 0.95;
    const sparkleY = y - r * 0.88;
    const sparkleAlpha = 0.45 + (Math.sin(ambientClock * 7 + coin.phase) + 1) * 0.22;
    ctx.save();
    ctx.globalAlpha = sparkleAlpha;
    ctx.strokeStyle = "#fffce2";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sparkleX, sparkleY - 4); ctx.lineTo(sparkleX, sparkleY + 4);
    ctx.moveTo(sparkleX - 4, sparkleY); ctx.lineTo(sparkleX + 4, sparkleY);
    ctx.stroke();
    ctx.restore();
  }

  function drawCoins() { for (const coin of coins) drawCoin(coin); }

  function collectCoins() {
    const playerRadius = player.radius * 0.88;
    coins = coins.filter((coin) => {
      const x = coin.worldX - worldOffset;
      const y = coin.y + Math.sin(ambientClock * 2.8 + coin.phase) * 2;
      const collected = Math.hypot(player.x - x, player.y - y) < playerRadius + coin.radius + 3;
      if (!collected) return true;

      runCoins += coin.value;
      walletCoins += coin.value;
      saveNumber("endlessFallPlanetCoins", walletCoins);
      spawnBurst(x, y, "#f4ca68", CONFIG.effects.collectParticles);
      particles.push({ x, y: y - 8, vx: -10, vy: -30, life: 0.65, maxLife: 0.65, radius: 2, color: "#fff4c6", kind: "text" });
      updateHud();
      return false;
    });
  }

  // -------------------------------------------------------------------
  // 11. HITBOXES Y COLISIONES
  // -------------------------------------------------------------------
  // Cada clase tiene una caja distinta. No usamos un rectángulo gigante
  // para todo: el contorno se aproxima a la forma visible de cada dibujo.
  function obstacleHitbox(obstacle) {
    const position = obstacleVisualPosition(obstacle);
    const x = position.x;
    const size = obstacle.size;
    const y = position.y;
    const foot = obstacleFootprint(obstacle.kind, size, obstacle.ground, x, y);
    let box;

    if (obstacle.ground && obstacle.kind === "bush") {
      box = { type: "ellipse", x: foot.x, y: foot.y, rx: foot.halfW, ry: foot.halfH };
    } else if (obstacle.ground && obstacle.kind === "mushroom") {
      box = { type: "ellipse", x: foot.x, y: foot.y, rx: foot.halfW, ry: foot.halfH };
    } else if (!obstacle.ground && ["rock", "fruit", "pumpkin", "insect", "bonbon", "honeyjar", "gummy", "jellybean", "hardcandy", "marshmallow"].includes(obstacle.kind)) {
      // Gomitas, grageas y caramelos redondos usan hitboxes elípticas.
      box = { type: "ellipse", x: foot.x, y: foot.y, rx: foot.halfW, ry: foot.halfH };
    } else if (!obstacle.ground && ["goblin", "lollipop", "gum", "candycane"].includes(obstacle.kind)) {
      // Paquete y bastón conservan una caja que cubre el contorno completo.
      box = { type: "rect", x: foot.x, y: foot.y, halfW: foot.halfW, halfH: foot.halfH };
    } else {
      // Árboles: caja amplia que incluye copa, hojas laterales y tronco.
      box = { type: "rect", x: foot.x, y: foot.y, halfW: foot.halfW, halfH: foot.halfH };
    }

    // Ajuste general de hitboxes. El árbol conserva toda la copa aunque se
    // reduzca un poco el borde para evitar choques visualmente injustos.
    // Para árboles no reducimos la caja: incluye las hojas exteriores. Como
    // el tamaño del árbol ya se redujo, la colisión completa sigue siendo justa.
    const scale = obstacle.kind === "tree" ? 1 : CONFIG.obstacles.collisionScale;
    if (box.type === "rect") {
      box.halfW *= scale;
      box.halfH *= scale;
    } else {
      box.rx *= scale;
      box.ry *= scale;
    }
    return box;
  }

  // Colisión entre el círculo de la criatura y una caja rectangular.
  function circleVsRect(circleX, circleY, radius, box) {
    const closestX = clamp(circleX, box.x - box.halfW, box.x + box.halfW);
    const closestY = clamp(circleY, box.y - box.halfH, box.y + box.halfH);
    return Math.hypot(circleX - closestX, circleY - closestY) < radius;
  }

  // Aproximación elíptica: amplía la elipse por el radio del personaje.
  function circleVsEllipse(circleX, circleY, radius, ellipseBox) {
    const rx = ellipseBox.rx + radius;
    const ry = ellipseBox.ry + radius;
    const dx = (circleX - ellipseBox.x) / rx;
    const dy = (circleY - ellipseBox.y) / ry;
    return dx * dx + dy * dy < 1;
  }

  function checkCollisions() {
    const playerRadius = player.radius * CONFIG.player.hitboxScale;
    for (const obstacle of obstacles) {
      const box = obstacleHitbox(obstacle);
      const collided = box.type === "rect"
        ? circleVsRect(player.x, player.y, playerRadius, box)
        : circleVsEllipse(player.x, player.y, playerRadius, box);
      if (collided) {
        endGame();
        return;
      }
    }
  }

  // -------------------------------------------------------------------
  // 12. CRIATURA PROVISIONAL Y ANIMACIÓN DE VUELO
  // -------------------------------------------------------------------
  function drawCreature() {
    const bob = Math.sin(player.bobPhase) * 2.6;
    const flap = Math.sin(player.wingPhase) * 0.42;
    const x = player.x;
    const y = player.y + bob;
    const r = player.radius;

    // Indicador muy tenue del radio permitido. No tapa el paisaje, pero
    // permite entender que la criatura tiene una zona de movimiento limitada.
    if (screen === "playing") {
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,245,.17)";
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 7]);
      ctx.beginPath(); ctx.arc(routeCenter().x, routeCenter().y, routeRadius(), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    ellipse(x + 2, y + r * 1.18, r * 1.02, r * 0.25, "rgba(66,111,79,.15)");

    ctx.save();
    ctx.translate(x, y);

    // Alitas pequeñas que suben y bajan con el movimiento.
    ctx.save();
    ctx.rotate(-0.35 - flap * 0.35);
    ellipse(-r * 0.68, r * 0.02, r * 0.42, r * 0.22, "#a7d9c0");
    ctx.restore();
    ctx.save();
    ctx.rotate(0.35 + flap * 0.35);
    ellipse(r * 0.68, r * 0.02, r * 0.42, r * 0.22, "#a7d9c0");
    ctx.restore();

    // Cuerpo principal con pequeño sombreado inferior.
    ctx.fillStyle = COLORS.playerShade;
    ctx.beginPath(); ctx.ellipse(0, r * 0.09, r * 0.93, r * 0.79, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COLORS.player;
    ctx.strokeStyle = "#b5b88f";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.92, r * 0.79, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Orejitas redondeadas.
    ctx.fillStyle = COLORS.player;
    ctx.beginPath();
    ctx.ellipse(-r * 0.45, -r * 0.55, r * 0.22, r * 0.35, -0.45, 0, Math.PI * 2);
    ctx.ellipse(r * 0.35, -r * 0.57, r * 0.22, r * 0.34, 0.4, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Mejillas, ojos y brillos.
    ellipse(-r * 0.39, r * 0.19, r * 0.16, r * 0.09, "#e9b7a8", 0.7);
    ellipse(r * 0.39, r * 0.19, r * 0.16, r * 0.09, "#e9b7a8", 0.7);
    const eyeHeight = player.blink > 0 ? r * 0.018 : r * 0.105;
    ellipse(-r * 0.25, -r * 0.04, r * 0.075, eyeHeight, "#536f59");
    ellipse(r * 0.25, -r * 0.04, r * 0.075, eyeHeight, "#536f59");
    if (player.blink <= 0) {
      ellipse(-r * 0.27, -r * 0.075, r * 0.025, r * 0.035, "#ffffff");
      ellipse(r * 0.23, -r * 0.075, r * 0.025, r * 0.035, "#ffffff");
    }

    ctx.strokeStyle = "#8c9271";
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, r * 0.19, r * 0.13, 0.15, Math.PI - 0.15); ctx.stroke();
    ellipse(0, -r * 0.43, r * 0.12, r * 0.07, "#ffffff", 0.8);
    ctx.restore();
  }

  // -------------------------------------------------------------------
  // 13. PARTÍCULAS Y PEQUEÑOS EFECTOS
  // -------------------------------------------------------------------
  function spawnBurst(x, y, color, count) {
    for (let index = 0; index < count; index += 1) {
      const angle = random(0, Math.PI * 2);
      const speed = random(35, 105);
      const life = random(0.32, 0.68);
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life,
        maxLife: life,
        radius: random(1.5, 3.3),
        color,
        kind: "spark"
      });
    }
  }

  function updateParticles(delta) {
    if (Math.random() < delta * CONFIG.effects.ambientParticles) {
      particles.push({
        x: width + 8,
        y: random(height * 0.16, height * 0.68),
        vx: -currentSpeed * random(0.35, 0.65),
        vy: random(-5, 6),
        life: 2.0,
        maxLife: 2.0,
        radius: random(1.1, 2.5),
        color: "#fffde1",
        kind: "ambient"
      });
    }

    for (const particle of particles) {
      particle.x += (particle.vx || 0) * delta;
      particle.y += (particle.vy || 0) * delta;
      if (particle.kind === "spark") particle.vy += 32 * delta;
      particle.life -= delta;
    }
    particles = particles.filter((particle) => particle.life > 0 && particle.x > -30 && particle.x < width + 40);
  }

  function drawParticles() {
    for (const particle of particles) {
      const alpha = clamp(particle.life / particle.maxLife, 0, 1);
      if (particle.kind === "text") {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#fff7d7";
        ctx.font = "900 12px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("+1", particle.x, particle.y);
        ctx.restore();
      } else {
        ellipse(particle.x, particle.y, particle.radius, particle.radius, particle.color, alpha);
      }
    }
  }

  // -------------------------------------------------------------------
  // 14. ACTUALIZACIÓN DE JUGADOR, MUNDO Y DIFICULTAD
  // -------------------------------------------------------------------
  function updatePlayer(delta) {
    let dx = 0;
    let dy = 0;
    if (keysDown.has("arrowleft") || keysDown.has("a")) dx -= 1;
    if (keysDown.has("arrowright") || keysDown.has("d")) dx += 1;
    if (keysDown.has("arrowup") || keysDown.has("w")) dy -= 1;
    if (keysDown.has("arrowdown") || keysDown.has("s")) dy += 1;

    // Normalizar diagonales evita que el movimiento diagonal sea más rápido.
    const length = Math.hypot(dx, dy);
    if (length > 0) {
      dx /= length;
      dy /= length;
      const adjustedMoveSpeed = CONFIG.player.moveSpeed * (appSettings.sensitivity / 100);
      player.targetX += dx * adjustedMoveSpeed * delta;
      player.targetY += dy * adjustedMoveSpeed * delta;
      const limited = clampToRoute(player.targetX, player.targetY);
      player.targetX = limited.x;
      player.targetY = limited.y;
    }

    const limitedTarget = clampToRoute(player.targetX, player.targetY);
    player.targetX = limitedTarget.x;
    player.targetY = limitedTarget.y;
    player.x = smooth(player.x, player.targetX, CONFIG.player.followStrength, delta);
    player.y = smooth(player.y, player.targetY, CONFIG.player.followStrength, delta);
    player.wingPhase += delta * 13;
    player.bobPhase += delta * 4.2;
    player.blinkClock += delta;
    if (player.blinkClock > 3.3) {
      player.blink = 0.14;
      player.blinkClock = 0;
    }
    player.blink = Math.max(0, player.blink - delta);
  }

  function updateWorld(delta) {
    elapsed += delta;
    distance += currentSpeed * delta * 0.035;
    score = Math.floor(distance / CONFIG.difficulty.pointsPerMeter);

    // La dificultad crece con la puntuación; Extra difícil también acelera por tiempo.
    const profile = MODE_PROFILES[selectedMode] || MODE_PROFILES.progressive;
    // Extra difícil acelera también por tiempo para alcanzar el máximo en
    // una partida razonable, no solamente tras cientos de puntos.
    const progress = selectedMode === "extreme"
      ? Math.max(smoothStep(runProgress()), clamp(elapsed / 38, 0, 1))
      : smoothStep(runProgress());
    currentSpeed = Math.min(CONFIG.world.maxSpeed, profile.speedStart + (profile.speedMax - profile.speedStart) * progress);
    worldOffset += currentSpeed * delta;

    // Generador de obstáculos: aparece un objeto cada vez, con espacio
    // suficiente respecto al anterior. Si no encuentra posición válida,
    // espera un poco y vuelve a intentarlo.
    obstacleClock -= delta;
    if (obstacleClock <= 0) {
      const created = createObstacle();
      const interval = profile.spawnStart - (profile.spawnStart - profile.spawnMin) * progress;
      obstacleClock = created ? interval * random(0.92, 1.10) : 0.38;
    }

    // Generador de monedas independiente. La función valida cada posición
    // con los obstáculos activos antes de añadir monedas a la escena.
    coinClock -= delta;
    if (coinClock <= 0) {
      createCoinGroup();
      const coinInterval = CONFIG.coins.spawnEvery - (CONFIG.coins.spawnEvery - CONFIG.coins.minimumSpawnEvery) * progress;
      coinClock = coinInterval * random(0.90, 1.12);
    }

    obstacles = obstacles.filter((item) => item.worldX - worldOffset > -item.size * 1.5 - 40);
    coins = coins.filter((coin) => coin.worldX - worldOffset > -40);
    updateParticles(delta);
    collectCoins();
    updateHud();
    checkCollisions();
  }

  // -------------------------------------------------------------------
  // 15. RENDERIZADO Y BUCLE PRINCIPAL
  // -------------------------------------------------------------------
  function render() {
    drawWorld();
    drawParticles();
    drawObstacles();
    drawCoins();
    drawCreature();

    // Etiqueta pequeña integrada en el escenario, sin tapar el paisaje.
    ctx.save();
    ctx.fillStyle = "rgba(255,255,245,.64)";
    ctx.font = "900 9px system-ui, sans-serif";
    ctx.letterSpacing = "1.35px";
    ctx.fillText("MUNDO 01  ·  PRADERA", 18, 26);
    ctx.restore();
  }

  // Un único requestAnimationFrame mantiene el juego. La pausa detiene las
  // actualizaciones sin crear un segundo bucle ni duplicar eventos.
  function frame(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const delta = Math.min((timestamp - lastFrameTime) / 1000, 0.04);
    lastFrameTime = timestamp;
    // Las animaciones ambientales se congelan durante la pausa para que
    // el mundo completo se sienta realmente detenido.
    if (screen !== "paused") ambientClock += delta;

    if (screen === "playing") {
      updatePlayer(delta);
      updateWorld(delta);
    } else if (screen === "menu" || screen === "help") {
      // En el menú solo se mueve el ambiente, no el recorrido ni la puntuación.
      particles = particles.filter((particle) => particle.life > 0);
    }

    render();
    requestAnimationFrame(frame);
  }

  // -------------------------------------------------------------------
  // 16. INICIALIZACIÓN
  // -------------------------------------------------------------------
  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(stage);
  } else {
    window.addEventListener("resize", resizeCanvas);
  }

  resizeCanvas();
  updatePersistentMenuStats();
  updateHud();
  updateSettingsControls();
  showView("menu");
  switchAppTab("home");
  requestAnimationFrame(frame);
})();
