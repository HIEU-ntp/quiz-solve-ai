document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get(['aiProvider', 'aiApiKey'], (result) => {
    if (result.aiProvider) {
      document.getElementById('provider').value = result.aiProvider;
    }
    if (result.aiApiKey) {
      document.getElementById('apiKey').value = result.aiApiKey;
    }
  });

  document.getElementById('saveBtn').addEventListener('click', () => {
    const provider = document.getElementById('provider').value;
    const apiKey = document.getElementById('apiKey').value;

    if (provider !== 'none' && !apiKey) {
      showStatus('Vui lòng nhập API key!', 'error');
      return;
    }

    chrome.storage.sync.set({
      aiProvider: provider,
      aiApiKey: apiKey
    }, () => {
      showStatus('✅ Đã lưu!', 'success');
      setTimeout(() => window.close(), 1000);
    });
  });

  function showStatus(msg, type) {
    const el = document.getElementById('status');
    el.textContent = msg;
    el.className = 'status ' + type;
  }
});