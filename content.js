const STORAGE_KEY = 'ytAudioOnlyEnabled';
const CSS_CLASS = 'yt-audio-only-active';

function applyState(enabled) {
  if (enabled) {
    document.documentElement.classList.add(CSS_CLASS);
  } else {
    document.documentElement.classList.remove(CSS_CLASS);
  }
}

// Load saved state and apply immediately
chrome.storage.local.get(STORAGE_KEY, (result) => {
  const enabled = result[STORAGE_KEY] !== false; // default ON
  applyState(enabled);
});

// Listen for toggle messages from popup
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === 'SET_AUDIO_ONLY') {
    applyState(msg.enabled);
  }
});
