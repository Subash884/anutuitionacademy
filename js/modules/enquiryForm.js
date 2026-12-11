import { ENQUIRY_SUBJECTS } from '../data/siteData.js';
import { FORM_CONFIG } from '../config/formConfig.js';
import { showToast } from './toast.js';

export function initEnquiryForm() {
  const subjectSelector = document.getElementById('subjectSelector');
  const enquiryForm = document.getElementById('enquiryForm');
  const formError = document.getElementById('formError');
  const formFeedback = document.getElementById('formFeedback');
  const savedEnquiries = document.getElementById('savedEnquiries');
  const enquiryLogList = document.getElementById('enquiryLogList');

  if (!subjectSelector || !enquiryForm) {
    return { addSubject: () => {} };
  }

  const selectedSubjects = new Set(['Mathematics']);
  let enquiries = [];

  try {
    const stored = localStorage.getItem('anu_tuition_enquiries');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) enquiries = parsed;
    }
  } catch {
    // Ignore storage errors
  }

  const renderSubjectChips = () => {
    subjectSelector.innerHTML = ENQUIRY_SUBJECTS.map((sub) => {
      const selected = selectedSubjects.has(sub);
      return `<button type="button" class="subject-pill-btn ${selected ? 'selected' : ''}" data-toggle-subject="${sub}" aria-pressed="${String(selected)}">${sub}</button>`;
    }).join('');
  };

  const renderEnquiryLog = () => {
    if (!enquiries.length) {
      savedEnquiries.classList.remove('visible');
      return;
    }
    savedEnquiries.classList.add('visible');
    enquiryLogList.innerHTML = enquiries
      .map(
        (item) =>
          `<div class="enquiry-log-item"><strong>${item.studentName}</strong> (${item.studentClass}, ${item.board}) &mdash; ${item.programme}${item.subjects.length ? ` &bull; ${item.subjects.join(', ')}` : ''}</div>`
      )
      .join('');
  };

  subjectSelector.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-toggle-subject]');
    if (!btn) return;
    const sub = btn.getAttribute('data-toggle-subject');
    if (selectedSubjects.has(sub)) selectedSubjects.delete(sub);
    else selectedSubjects.add(sub);
    renderSubjectChips();
  });

  enquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.textContent = '';
    formFeedback.classList.remove('visible');

    const parentName = document.getElementById('parentName').value.trim();
    const studentName = document.getElementById('studentName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const studentClass = document.getElementById('studentClass').value;
    const board = document.getElementById('board').value;
    const programme = document.getElementById('programme').value;
    const message = document.getElementById('message').value.trim();
    const digits = phone.replace(/\D/g, '');

    if (!parentName || !studentName) {
      formError.textContent = 'Please enter both parent and student names.';
      return;
    }
    if (digits.length < 10) {
      formError.textContent = 'Please enter a valid 10-digit phone number.';
      return;
    }
    if (!studentClass || !board) {
      formError.textContent = 'Please select both class and school board.';
      return;
    }

    const record = {
      parentName,
      studentName,
      phone,
      studentClass,
      board,
      programme,
      subjects: Array.from(selectedSubjects),
      message
    };

    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Enquiry...';

    let sentToInbox = false;
    try {
      if (FORM_CONFIG.web3formsAccessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: FORM_CONFIG.web3formsAccessKey,
            subject: `New Tuition Enquiry: ${studentName} (${studentClass}, ${board})`,
            from_name: 'Anu Tuition Academy Website',
            parent_name: parentName,
            student_name: studentName,
            phone,
            student_class: studentClass,
            board,
            programme,
            subjects: record.subjects.join(', ') || 'Not specified',
            message: message || 'None'
          })
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed');
        sentToInbox = true;
      } else if (FORM_CONFIG.formspreeEndpoint) {
        const res = await fetch(FORM_CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...record,
            subjects: record.subjects.join(', ') || 'Not specified'
          })
        });
        if (!res.ok) throw new Error('Formspree submission failed');
        sentToInbox = true;
      }
    } catch {
      formError.textContent = 'Could not send email right now. Please try again or contact us directly.';
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
      return;
    }

    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;

    enquiries.unshift(record);
    if (enquiries.length > 5) enquiries.pop();
    try {
      localStorage.setItem('anu_tuition_enquiries', JSON.stringify(enquiries));
    } catch {
      // Ignore storage errors
    }

    formFeedback.textContent = sentToInbox
      ? `Thank you, ${parentName}! Your enquiry for ${studentName} has been emailed to Anu Tuition Academy.`
      : `Thank you, ${parentName}! Your classroom enquiry for ${studentName} (${studentClass}, ${board}) has been recorded.`;
    formFeedback.classList.add('visible');
    enquiryForm.reset();
    renderEnquiryLog();
    showToast(`Enquiry submitted for ${studentName}.`);
  });

  renderSubjectChips();
  renderEnquiryLog();

  return {
    addSubject: (subjectName) => {
      selectedSubjects.add(subjectName);
      renderSubjectChips();
    }
  };
}
