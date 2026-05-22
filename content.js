let existingPopup = null;

function showAnswerPopup(data) {
  if (existingPopup) {
    existingPopup.remove();
  }

  const isLoading = data.answer.includes('⏳');
  const popup = document.createElement('div');
  popup.id = 'ai-quiz-answer-popup';

  const loadingHTML = isLoading ? `
    <div class="ai-answer-section ai-loading">
      <div class="ai-spinner"></div>
      <span>Đang tìm câu trả lời...</span>
    </div>
  ` : `
    <div class="ai-answer-section">
      <strong>Trả lời:</strong>
      <p>${data.answer}</p>
    </div>
  `;

  popup.innerHTML = `
    <div class="ai-popup-header">
      <span class="ai-icon">🤖</span>
      <span>AI Answer</span>
      <button class="ai-close-btn">&times;</button>
    </div>
    <div class="ai-popup-content">
      <div class="ai-question-section">
        <strong>Câu hỏi:</strong>
        <p>${data.question}</p>
      </div>
      ${loadingHTML}
    </div>
    ${!isLoading ? '<div class="ai-popup-footer"><button class="ai-copy-btn">📋 Copy Answer</button></div>' : ''}
  `;

  document.body.appendChild(popup);
  existingPopup = popup;

  popup.querySelector('.ai-close-btn').addEventListener('click', () => popup.remove());

  if (!isLoading) {
    popup.querySelector('.ai-copy-btn').addEventListener('click', () => {
      navigator.clipboard.writeText(data.answer);
      const btn = popup.querySelector('.ai-copy-btn');
      btn.textContent = '✅ Copied!';
      setTimeout(() => btn.textContent = '📋 Copy Answer', 2000);
    });
  }

  popup.addEventListener('click', (e) => {
    if (e.target === popup) popup.remove();
  });
}

let autoCopyTimeout = null;

function showAutoCopiedNotification() {
  const existing = document.querySelector('.ai-auto-copied');
  if (existing) existing.remove();

  const notif = document.createElement('div');
  notif.className = 'ai-auto-copied';
  notif.textContent = '✓ Đã copy vào clipboard';
  document.body.appendChild(notif);

  setTimeout(() => notif.remove(), 3000);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "showAnswer") {
    showAnswerPopup(message);

    const isLoading = message.answer.includes('⏳');
    if (!isLoading) {
      if (autoCopyTimeout) clearTimeout(autoCopyTimeout);
      autoCopyTimeout = setTimeout(() => {
        navigator.clipboard.writeText(message.answer).then(() => {
          showAutoCopiedNotification();
        });
      }, 500);
    }

    sendResponse({ received: true });
  }
  return true;
});