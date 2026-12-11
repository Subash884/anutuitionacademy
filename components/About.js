export function About() {
  return `
<section id="about">
  <div class="container">
    <div class="about-showcase">
      <div class="about-media-col">
        <div class="about-photo-frame">
          <img
            src="assets/images/hero-classroom.jpg"
            alt="Teacher guiding school students in a bright classroom at Anu Tuition Academy in Nungambakkam, Chennai"
            loading="lazy"
          />
          <div class="about-floating-badge">
            <span class="floating-dot" aria-hidden="true"></span>
            <div>
              <strong>Learn Better, Every Day</strong>
              <span>Focused In-Person Classroom in Nungambakkam</span>
            </div>
          </div>
        </div>
      </div>

      <div class="about-content-col">
        <div class="eyebrow"><span class="eyebrow-dot"></span>Why Anu Tuition Academy</div>
        <h2>Why Parents Choose Our Tuition in Nungambakkam</h2>
        <p class="section-lead">
          We focus exclusively on structured, in-person classroom coaching—never home or online tuition—so students stay engaged, clear doubts immediately, and build consistent study habits.
        </p>

        <div class="bento-features">
          <article class="bento-tile">
            <div class="icon-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
              </svg>
            </div>
            <h3>Syllabus-Based Coaching</h3>
            <p>Lessons follow each student's school board curriculum step by step to directly reinforce school exams.</p>
          </article>

          <article class="bento-tile">
            <div class="icon-box gold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <h3>Individual Attention</h3>
            <p>Small classroom focus lets teachers spot conceptual gaps early and guide every learner personally.</p>
          </article>

          <article class="bento-tile">
            <div class="icon-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 11 12 14 22 4"></polyline>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
            </div>
            <h3>Regular Tests &amp; Revision</h3>
            <p>Periodic chapter tests and revision cycles build writing speed, accuracy, and exam confidence.</p>
          </article>

          <article class="bento-tile">
            <div class="icon-box gold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
            </div>
            <h3>Distraction-Free Classroom</h3>
            <p>In-person study routines at our Nungambakkam centre keep students disciplined and accountable.</p>
          </article>
        </div>
      </div>
    </div>
  </div>
</section>
  `;
}
