export function Classes() {
  return `
<section class="section-light" id="classes">
  <div class="container">
    <div class="section-header">
      <div class="eyebrow"><span class="eyebrow-dot"></span>Academic Programmes</div>
      <h2>Boards and Classes We Teach</h2>
      <p class="section-lead">
        Filter by school board or programme track, and click any card to pre-fill the enquiry form at the top of the page.
      </p>
    </div>

    <div class="filter-bar">
      <div class="tab-group" role="tablist" aria-label="Filter boards and classes">
        <button type="button" class="tab-btn active" data-program-filter="all" role="tab" aria-selected="true">All Programmes</button>
        <button type="button" class="tab-btn" data-program-filter="boards" role="tab" aria-selected="false">School Boards</button>
        <button type="button" class="tab-btn" data-program-filter="classes" role="tab" aria-selected="false">Classes &amp; Special Tracks</button>
      </div>
      <span class="count-badge" id="programCount">Showing 9 programmes</span>
    </div>

    <div class="cards-grid-3" id="programGrid"></div>
  </div>
</section>
  `;
}
