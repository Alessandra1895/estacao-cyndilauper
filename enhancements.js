let stationPaused = false;

function updateMediaMetadata(track) {
  if (!track || !('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
  const artwork = track.cover
    ? [{ src: track.cover, ...(track.cover.includes('600x600') ? { sizes: '600x600' } : {}) }]
    : [{ src: '/app-icon-512.png', sizes: '512x512', type: 'image/png' }];
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title, artist: track.artist || 'Cyndi Lauper', album: track.album, artwork,
    });
  } catch (_) {}
}

function pauseStation() {
  if (!playerReady || !player) return;
  stationPaused = true;
  player.pauseVideo();
  showToast('Reprodução pausada');
}

function resumeStation() {
  if (!playerReady || !player) return;
  stationPaused = false;
  syncToLive(false);
  showToast('Sintonizado ao vivo');
}

function initMediaSession() {
  if (!('mediaSession' in navigator)) return;
  for (const [action, handler] of [['play', resumeStation], ['pause', pauseStation]]) {
    try { navigator.mediaSession.setActionHandler(action, handler); } catch (_) {}
  }
}

// Adjust the embedded player's volume without changing the listener's saved volume.
function updateTrackEnvelope() {
  if (!playerReady || !player || !currentTrack || isMuted || stationPaused) return;
  try {
    const elapsed = player.getCurrentTime();
    const actualDuration = player.getDuration();
    const duration = actualDuration > 0 ? Math.min(currentTrack.duration, actualDuration) : currentTrack.duration;
    const gain = Math.max(0, Math.min(1, elapsed / 2, (duration - elapsed) / 2));
    const volume = Math.round(targetVolume * gain);
    if (player.getVolume() !== volume) player.setVolume(volume);
  } catch (_) {}
}

function initExtraControls() {
  document.getElementById('playback-btn').addEventListener('click', () => {
    stationPaused ? resumeStation() : pauseStation();
  });
  const fullscreen = document.getElementById('fullscreen-btn');
  const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  fullscreen.addEventListener('click', async () => {
    try {
      if (fullscreenElement()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) await exit.call(document);
      } else {
        const root = document.documentElement;
        const enter = root.requestFullscreen || root.webkitRequestFullscreen;
        if (!enter) throw new Error('Indisponível');
        await enter.call(root);
      }
    } catch (_) { showToast('Tela cheia indisponível neste navegador'); }
  });
  const updateFullscreen = () => {
    const active = Boolean(fullscreenElement());
    fullscreen.setAttribute('aria-pressed', String(active));
    fullscreen.title = active ? 'Sair da tela cheia' : 'Tela cheia';
    fullscreen.setAttribute('aria-label', fullscreen.title);
  };
  document.addEventListener('fullscreenchange', updateFullscreen);
  document.addEventListener('webkitfullscreenchange', updateFullscreen);
  document.getElementById('share-btn').addEventListener('click', async () => {
    const text = `Estou ouvindo ${currentTrack?.title || 'a rádio'} ao vivo na Rádio Cyndi Lauper 24H!\nhttps://estacao-cyndilauper.vercel.app/`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Momento copiado para compartilhar');
    } catch (_) {
      const field = document.createElement('textarea');
      field.value = text;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (copied) showToast('Momento copiado para compartilhar');
      else window.prompt('Copie o momento para compartilhar', text);
    }
  });
}

function initReactions() {
  if (!globalThis.crypto?.randomUUID) return;
  const id = crypto.randomUUID();
  const buttons = [...document.querySelectorAll('[data-reaction]')];
  const stream = document.getElementById('reaction-stream');
  let previous = { heart: 0, music: 0 };
  let initialized = false;
  let polling = false;
  let nextSend = 0;
  function floatReaction(type) {
    const item = document.createElement('span');
    item.textContent = type === 'heart' ? '❤️' : '🎵';
    item.style.left = `${15 + Math.random() * 70}%`;
    stream.appendChild(item);
    item.addEventListener('animationend', () => item.remove(), { once: true });
    setTimeout(() => item.remove(), 5000);
  }
  async function poll() {
    if (document.visibilityState !== 'visible' || stationPaused || polling) return;
    polling = true;
    try {
      const response = await fetch('/api/reactions', { cache: 'no-store' });
      if (!response.ok) return;
      const { counts } = await response.json();
      if (!counts) return;
      let shown = 0;
      if (initialized) {
        for (const type of ['heart', 'music']) {
          for (let n = 0; n < counts[type] - previous[type] && shown < 5; n++) {
            floatReaction(type);
            shown++;
          }
        }
      }
      previous = counts;
      initialized = true;
    } catch (_) {} finally { polling = false; }
  }
  buttons.forEach(button => button.addEventListener('click', async () => {
    if (Date.now() < nextSend) { showToast('Aguarde um instante para reagir novamente'); return; }
    nextSend = Date.now() + 8000;
    buttons.forEach(b => { b.disabled = true; });
    setTimeout(() => buttons.forEach(b => { b.disabled = false; }), 8000);
    try {
      const response = await fetch('/api/reactions', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, type: button.dataset.reaction }),
      });
      if (!response.ok) throw new Error('Indisponível');
      await poll();
    } catch (_) { showToast('Não foi possível enviar a reação'); }
  }));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { initialized = false; poll(); }
  });
  poll();
  setInterval(poll, 12000);
}

document.addEventListener('DOMContentLoaded', () => {
  initMediaSession();
  initExtraControls();
  initReactions();
  setInterval(updateTrackEnvelope, 100);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
});
