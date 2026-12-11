import { mountAllComponents } from './modules/componentLoader.js';
import { initNavigation } from './modules/navigation.js';
import { initEnquiryForm } from './modules/enquiryForm.js';
import { initPrograms } from './modules/programs.js';
import { initSubjects } from './modules/subjects.js';
import { initSeniorBoards } from './modules/seniorBoards.js';
import { initChecklist } from './modules/checklist.js';
import { initFaq } from './modules/faq.js';

document.addEventListener('DOMContentLoaded', () => {
  mountAllComponents();
  initNavigation();
  const enquiryApi = initEnquiryForm();
  initPrograms();
  initSubjects((subjectName) => enquiryApi.addSubject(subjectName));
  initSeniorBoards();
  initChecklist();
  initFaq();
});
