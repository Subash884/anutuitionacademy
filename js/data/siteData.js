export const PROGRAMS = [
  { title: 'CBSE Tuition', category: 'boards', tag: 'School Board', tagTone: 'blue', desc: 'NCERT-aligned classroom coaching emphasizing concept clarity, competency-based questions, and steady board exam readiness.', meta: 'Classes I – XII' },
  { title: 'ICSE Tuition', category: 'boards', tag: 'School Board', tagTone: 'blue', desc: 'Detailed chapter coverage for ICSE students with strong focus on structured answers, English expression, Maths, and Sciences.', meta: 'Classes I – X' },
  { title: 'IGCSE Tuition', category: 'boards', tag: 'School Board', tagTone: 'blue', desc: 'Application-driven classroom support aligned with Cambridge IGCSE syllabi and structured past-paper practice.', meta: 'Middle & Secondary' },
  { title: 'Tamil Nadu State Board & Matric', category: 'boards', tag: 'School Board', tagTone: 'blue', desc: 'Samacheer Kalvi and Matriculation syllabus coaching with thorough blueprint revision and high-scoring answer presentation.', meta: 'Classes I – XII' },
  { title: 'NIOS Academic Support', category: 'boards', tag: 'School Board', tagTone: 'blue', desc: 'Guided classroom preparation for NIOS learners focusing on clear fundamentals, assignment readiness, and exam confidence.', meta: 'Secondary & Sr. Secondary' },
  { title: 'Classes VI to XII Regular Tuition', category: 'classes', tag: 'Core Track', tagTone: 'gold', desc: 'Daily classroom batches building strong subject fundamentals from middle school through higher secondary board classes.', meta: 'All Major Subjects' },
  { title: 'NEET / JEE Foundation', category: 'classes', tag: 'Foundation', tagTone: 'gold', desc: 'Early analytical and problem-solving foundation in Maths and Science to prepare ambitious students for competitive tracks.', meta: 'Middle & High School' },
  { title: 'Board Exam Crash Courses', category: 'classes', tag: 'Exam Intensive', tagTone: 'gold', desc: 'Focused revision batches covering high-weightage chapters, model question papers, and time-management strategies.', meta: 'Classes X & XII' },
  { title: 'Academic Summer Camps', category: 'classes', tag: 'Seasonal', tagTone: 'gold', desc: 'Bridge programmes during school holidays to strengthen maths basics, phonics, reading fluency, and next-grade readiness.', meta: 'Skill Building' }
];

export const SUBJECTS = [
  { name: 'Mathematics', category: 'core', desc: 'Structured classroom maths coaching covering fundamentals, derivations, daily problem-solving, and board test practice.', topics: ['Arithmetic & Algebra', 'Geometry & Trigonometry', 'Calculus (XI–XII)', 'Step-Marking Practice'] },
  { name: 'Science', category: 'core', desc: 'Concept-first coaching across Physics, Chemistry, and Biology with diagrams, numericals, and clear theory notes.', topics: ['Physics', 'Chemistry', 'Biology', 'Numericals & Diagrams'] },
  { name: 'English & Phonics', category: 'languages', desc: 'Strengthening reading comprehension, grammar, composition writing, literature answers, phonics, and spoken clarity.', topics: ['Grammar & Writing', 'Literature', 'Phonics', 'Spoken English'] },
  { name: 'Social Science', category: 'core', desc: 'Easy-to-retain timelines, map work, and structured point-wise answers across History, Geography, and Civics.', topics: ['History', 'Geography', 'Civics', 'Map & Case Questions'] },
  { name: 'Computer Science', category: 'core', desc: 'Logical thinking, programming fundamentals, and theory preparation aligned with school computer science syllabi.', topics: ['Programming Logic', 'Database Basics', 'Theory & Outputs'] },
  { name: 'Hindi & Tamil', category: 'languages', desc: 'Guided language tuition focused on reading fluency, grammar accuracy, vocabulary, and confident written expression.', topics: ['Tamil', 'Hindi', 'Grammar', 'Essay & Comprehension'] },
  { name: 'Commerce & Business Studies', category: 'languages', desc: 'Dedicated Class 11 & 12 classroom coaching for commerce students covering concepts, case studies, and exam writing.', topics: ['Business Studies', 'Accountancy Support', 'Case Studies', 'Class XI & XII'] }
];

export const SENIOR_DATA = {
  class10: {
    note: 'Class 10 students receive structured coverage across Mathematics, Science, English, and Social Science with regular unit tests and full-portion board model exams.',
    pillars: [
      { title: 'Concept Understanding', text: 'Clear explanation of every chapter so students do not rely on rote memorisation.' },
      { title: 'Chapter-Wise Learning', text: 'Systematic pacing aligned with school term calendars and quarterly tests.' },
      { title: 'Regular Revision', text: 'Scheduled recap sessions to keep earlier chapters fresh throughout the year.' },
      { title: 'Practice Questions', text: 'Guided work on textbook exercises, HOTS problems, and previous board questions.' },
      { title: 'Board Exam Preparation', text: 'Timed mock tests with feedback on presentation, accuracy, and time management.' }
    ]
  },
  class1112: {
    note: 'Class 11 and 12 batches focus on deep subject mastery across Mathematics, Physics, Chemistry, Biology, Computer Science, and Commerce / Business Studies.',
    pillars: [
      { title: 'Deep Concept Mastery', text: 'Thorough grounding in Class 11 fundamentals that directly support Class 12 boards.' },
      { title: 'Chapter-Wise Breakdown', text: 'Complex derivations, numericals, and case studies taught in manageable steps.' },
      { title: 'Cumulative Revision', text: 'Frequent revision cycles so multi-chapter connections stay clear before finals.' },
      { title: 'Targeted Problem Sets', text: 'Dedicated practice on board-style long answers, numericals, and application items.' },
      { title: 'Full-Length Mock Exams', text: 'Exam-condition practice papers and crash revision ahead of final board schedules.' }
    ]
  }
};

export const CHECKLIST_ITEMS = [
  { id: 'curriculum', title: 'Board-Aligned Curriculum', desc: 'Verify the centre teaches your child’s exact school board (CBSE, ICSE, IGCSE, State Board, or NIOS).' },
  { id: 'classes', title: 'Class Availability', desc: 'Look for dedicated batches matching your child’s grade level from primary through Class 12.' },
  { id: 'subjects', title: 'Subjects Offered', desc: 'Ensure core subjects like Maths, Science, English, and senior secondary streams are covered under one roof.' },
  { id: 'approach', title: 'Teaching Approach', desc: 'Prioritise concept clarity and personal classroom guidance over rushed syllabus completion.' },
  { id: 'exams', title: 'Exam Preparation', desc: 'Check for regular chapter tests, structured revision plans, and feedback on written answers.' },
  { id: 'additional', title: 'Additional Coaching', desc: 'Consider whether NEET/JEE foundation, board crash courses, or summer camps are available when needed.' }
];

export const FAQS = [
  { q: 'Which classes are covered at Anu Tuition Academy?', a: 'We provide classroom school tuition from foundational grades through Class VI to XII, along with NEET/JEE foundation batches, board exam crash courses, and academic summer camps.' },
  { q: 'Do you provide CBSE tuition in Nungambakkam?', a: 'Yes. We provide syllabus-aligned CBSE classroom tuition in Nungambakkam, as well as coaching for ICSE, IGCSE, Matriculation, Tamil Nadu State Board, and NIOS students.' },
  { q: 'Which subjects are available for tuition?', a: 'We cover Mathematics, Science (Physics, Chemistry, Biology), English (including Phonics and Spoken English), Social Science (History, Geography, Civics), Computer Science, Hindi and Tamil, and Commerce / Business Studies for Class 11 and 12.' },
  { q: 'Do you provide tuition for Class 10, 11 and 12?', a: 'Yes. Our Class 10, 11, and 12 programmes emphasise concept understanding, chapter-wise learning, regular revision, practice questions, and full board exam preparation.' },
  { q: 'Do you offer home tuition or online classes?', a: 'No. Anu Tuition Academy focuses exclusively on in-person classroom tuition in Nungambakkam, Chennai so students benefit from a structured study environment and direct teacher supervision.' },
  { q: 'How can parents choose the right tuition for their child?', a: 'Parents should look for board alignment, grade-specific batches, clear concept-based teaching, regular chapter tests, and subject coverage that matches their child’s school syllabus.' }
];

export const ENQUIRY_SUBJECTS = ['Mathematics', 'Science', 'English & Phonics', 'Social Science', 'Computer Science', 'Hindi / Tamil', 'Commerce'];
