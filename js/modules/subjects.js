import { SUBJECTS } from '../data/siteData.js';
import { showToast } from './toast.js';

export function initSubjects(onAddSubject) {
  const subjectGrid = document.getElementById('subjectGrid');
  const subjectCount = document.getElementById('subjectCount');
  if (!subjectGrid || !subjectCount) return;

  let activeFilter = 'all';

  const render = () => {
    const filtered = activeFilter === 'all'
      ? SUBJECTS
      : SUBJECTS.filter((s) => s.category === activeFilter);

    subjectCount.textContent = `Showing ${filtered.length} subject ${filtered.length === 1 ? 'group' : 'groups'}`;
    subjectGrid.innerHTML = filtered
      .map(
        (sub) => `
        <article class="subject-card">
          <h3>${sub.name}</h3>
          <p class="subject-desc">${sub.desc}</p>
          <div class="subject-topics">
            ${sub.topics.map((t) => `<span class="topic-chip">${t}</span>`).join('')}
          </div>
          <div class="subject-footer">
            <button type="button" class="inline-action" data-enquire-subject="${sub.name}">Add to enquiry &uarr;</button>
          </div>
        </article>`
      )
      .join('');
  };

  document.querySelectorAll('[data-subject-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-subject-filter');
      document.querySelectorAll('[data-subject-filter]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      render();
    });
  });

  subjectGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-enquire-subject]');
    if (!btn) return;
    const rawName = btn.getAttribute('data-enquire-subject');
    const mapped =
      rawName === 'Hindi & Tamil'
        ? 'Hindi / Tamil'
        : rawName === 'Commerce & Business Studies'
          ? 'Commerce'
          : rawName;
    if (typeof onAddSubject === 'function') onAddSubject(mapped);
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('parentName')?.focus(), 400);
    showToast(`Added "${mapped}" to your enquiry form.`);
  });

  render();
}
