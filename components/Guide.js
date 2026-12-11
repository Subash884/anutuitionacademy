export function Guide() {
  return `
<section class="section-light" id="guide">
  <div class="container">
    <div class="section-header">
      <div class="eyebrow"><span class="eyebrow-dot"></span>Parent Guide</div>
      <h2>How to Choose the Right Tuition Centre in Nungambakkam</h2>
      <p class="section-lead">
        Tick the priorities that matter most for your child to see how our classroom approach aligns with your goals.
      </p>
    </div>

    <div class="checklist-status">
      <div>
        <strong class="checklist-title" id="checklistText">0 of 6 parent priorities selected</strong>
        <div class="checklist-sub">Click any card below to check off your priorities.</div>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" id="checklistBar"></div>
      </div>
    </div>

    <div class="checklist-grid" id="checklistGrid"></div>
  </div>
</section>
  `;
}
