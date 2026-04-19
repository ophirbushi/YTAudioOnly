const STORAGE_KEY = 'ytAudioOnlyEnabled';
const toggle = document.getElementById('toggle');
const status = document.getElementById('status');

function setStatus(enabled) {
  status.textContent = enabled ? 'Video hidden — audio playing' : 'Video visible';
}

// Load current state
chrome.storage.local.get(STORAGE_KEY, (result) => {
  const enabled = result[STORAGE_KEY] !== false; // default ON
  toggle.checked = enabled;
  setStatus(enabled);
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.local.set({ [STORAGE_KEY]: enabled });
  setStatus(enabled);

  // Notify all YouTube tabs
  chrome.tabs.query({ url: '*://*.youtube.com/*' }, (tabs) => {
    for (const tab of tabs) {
      chrome.tabs.sendMessage(tab.id, { type: 'SET_AUDIO_ONLY', enabled }).catch(() => {});
    }
  });
});
