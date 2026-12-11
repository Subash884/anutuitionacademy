export function Hero() {
  return `
<section class="hero" id="home">
  <div class="hero-bg-glow" aria-hidden="true"></div>
  <div class="container">
    <div class="hero-grid">
      <div class="hero-content">
        <div class="hero-eyebrow">LEARN &bull; PRACTICE &bull; EXCEL</div>
        <h1>Tuition Centre in Nungambakkam, Chennai for School Students</h1>
        <p class="hero-description">
          Anu Tuition Academy helps school students strengthen their academic knowledge and improve their understanding of every subject. We provide structured, classroom-based coaching for CBSE, ICSE, IGCSE, and Tamil Nadu State Board students.
        </p>

        <div class="hero-actions">
          <a href="#classes" class="btn btn-blue">Explore Our Classes</a>
          <a href="#about" class="btn btn-secondary">Why Choose Us</a>
        </div>

        <div class="hero-highlights">
          <div class="highlight-stat">
            <strong>Classes I–XII</strong>
            <span>School &amp; Board Batches</span>
          </div>
          <div class="highlight-stat">
            <strong>5 Boards</strong>
            <span>CBSE, ICSE, IGCSE, State, NIOS</span>
          </div>
          <div class="highlight-stat">
            <strong>100% Classroom</strong>
            <span>In-Person in Nungambakkam</span>
          </div>
        </div>

        <div class="trust-strip" aria-label="School boards covered">
          <span class="board-pill">CBSE</span>
          <span class="board-pill">ICSE</span>
          <span class="board-pill">IGCSE</span>
          <span class="board-pill">Tamil Nadu State Board</span>
          <span class="board-pill">NIOS</span>
        </div>
      </div>

      <div class="hero-form-card" id="enquiry-box">
        <div class="hero-form-header">
          <span class="form-live-pill">Admissions Open</span>
          <h2>Enquire for Classroom Batches</h2>
          <p>Share your child's class and board—our Nungambakkam centre will reach out with batch timings.</p>
        </div>

        <form id="enquiryForm" novalidate>
          <div class="form-grid">
            <div class="form-field">
              <label for="parentName">Parent / Guardian Name *</label>
              <input type="text" id="parentName" name="parentName" placeholder="e.g., Priya Raman" required />
            </div>

            <div class="form-field">
              <label for="studentName">Student Name *</label>
              <input type="text" id="studentName" name="studentName" placeholder="e.g., Aarav Raman" required />
            </div>

            <div class="form-field">
              <label for="phone">Phone Number *</label>
              <input type="tel" id="phone" name="phone" placeholder="10-digit mobile number" required />
            </div>

            <div class="form-field">
              <label for="studentClass">Class *</label>
              <select id="studentClass" name="studentClass" required>
                <option value="">Select class</option>
                <option value="Classes I – V">Classes I – V</option>
                <option value="Class VI">Class VI</option>
                <option value="Class VII">Class VII</option>
                <option value="Class VIII">Class VIII</option>
                <option value="Class IX">Class IX</option>
                <option value="Class X">Class X (Board)</option>
                <option value="Class XI">Class XI</option>
                <option value="Class XII">Class XII (Board)</option>
              </select>
            </div>

            <div class="form-field">
              <label for="board">School Board *</label>
              <select id="board" name="board" required>
                <option value="">Select board</option>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="IGCSE">IGCSE</option>
                <option value="Tamil Nadu State Board">Tamil Nadu State Board</option>
                <option value="Matriculation">Matriculation</option>
                <option value="NIOS">NIOS</option>
              </select>
            </div>

            <div class="form-field">
              <label for="programme">Programme</label>
              <select id="programme" name="programme">
                <option value="Regular Classroom Tuition">Regular Classroom Tuition</option>
                <option value="Board Exam Crash Course">Board Exam Crash Course</option>
                <option value="NEET / JEE Foundation">NEET / JEE Foundation</option>
                <option value="Summer Camp">Summer Camp</option>
              </select>
            </div>

            <div class="form-field full">
              <label>Subjects of Interest</label>
              <div class="subject-selector" id="subjectSelector"></div>
            </div>

            <div class="form-field full">
              <label for="message">Message (Optional)</label>
              <textarea id="message" name="message" rows="2" placeholder="Preferred batch timing or specific subjects..."></textarea>
            </div>

            <div class="form-field full">
              <div class="form-error" id="formError" role="alert"></div>
              <button type="submit" class="btn btn-primary btn-full">Submit Classroom Enquiry</button>
            </div>
          </div>
        </form>

        <div class="form-feedback" id="formFeedback" role="status"></div>

        <div class="saved-enquiries" id="savedEnquiries">
          <h4>Recent Enquiries (This Session)</h4>
          <div id="enquiryLogList"></div>
        </div>
      </div>
    </div>
  </div>
</section>
  `;
}
