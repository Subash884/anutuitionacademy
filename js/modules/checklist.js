import { CHECKLIST_ITEMS } from '../data/siteData.js';

export function initChecklist() {
  const checklistGrid = document.getElementById('checklistGrid');
  const checklistText = document.getElementById('checklistText');
  const checklistBar = document.getElementById('checklistBar');
  if (!checklistGrid || !checklistText || !checklistBar) return;

  const checkedPriorities = new Set();

  const render = () => {
    const count = checkedPriorities.size;
    const total = CHECKLIST_ITEMS.length;
    checklistText.textContent = `${count} of ${total} parent priorities selected`;
    checklistBar.style.width = `${Math.round((count / total) * 100)}%`;

    checklistGrid.innerHTML = CHECKLIST_ITEMS.map((item) => {
      const isChecked = checkedPriorities.has(item.id);
      return `
        <button type="button" class="check-card ${isChecked ? 'checked' : ''}" data-check-id="${item.id}" aria-pressed="${String(isChecked)}">
          <span class="check-box" aria-hidden="true">
            ${isChecked ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
          </span>
          <span>
            <strong>${item.title}</strong>
            <span>${item.desc}</span>
          </span>
        </button>`;
    }).join('');
  };

  checklistGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-check-id]');
    if (!card) return;
    const id = card.getAttribute('data-check-id');
    if (checkedPriorities.has(id)) checkedPriorities.delete(id);
    else checkedPriorities.add(id);
    render();
  });

  render();
}
