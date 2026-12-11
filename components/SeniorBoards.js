export function SeniorBoards() {
  return `
<section id="board-classes">
  <div class="container">
    <div class="board-panel">
      <div class="board-panel-top">
        <div>
          <div class="eyebrow eyebrow-gold">
            <span class="eyebrow-dot"></span>Board Exam Readiness
          </div>
          <h2>Tuition for Class 10, 11 and 12 Students</h2>
          <p class="section-lead">
            Disciplined classroom coaching for milestone board years—blending thorough chapter coverage with regular revision and full mock tests.
          </p>
        </div>
        <div class="dark-tabs" role="tablist" aria-label="Switch senior class level">
          <button type="button" class="dark-tab-btn active" data-senior-tab="class10" role="tab" aria-selected="true">Class 10 Board Focus</button>
          <button type="button" class="dark-tab-btn" data-senior-tab="class1112" role="tab" aria-selected="false">Class 11 &amp; 12 Focus</button>
        </div>
      </div>

      <div class="senior-grid" id="seniorGrid"></div>

      <div class="senior-highlight">
        <p id="seniorNote"></p>
        <a href="#home" class="btn btn-primary" data-focus-enquiry>Book a Board Batch Enquiry &uarr;</a>
      </div>
    </div>
  </div>
</section>
  `;
}
