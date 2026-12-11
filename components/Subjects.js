export function Subjects() {
  return `
<section id="subjects">
  <div class="container">
    <div class="section-header">
      <div class="eyebrow"><span class="eyebrow-dot"></span>Subject Expertise</div>
      <h2>Subjects Covered</h2>
      <p class="section-lead">
        Comprehensive classroom instruction across core academics, languages, and senior secondary streams—all under one roof.
      </p>
    </div>

    <div class="filter-bar">
      <div class="tab-group" role="tablist" aria-label="Filter subjects">
        <button type="button" class="tab-btn active" data-subject-filter="all" role="tab" aria-selected="true">All Subjects</button>
        <button type="button" class="tab-btn" data-subject-filter="core" role="tab" aria-selected="false">Core Academics</button>
        <button type="button" class="tab-btn" data-subject-filter="languages" role="tab" aria-selected="false">Languages &amp; Commerce</button>
      </div>
      <span class="count-badge" id="subjectCount">Showing 7 subject groups</span>
    </div>

    <div class="subjects-grid" id="subjectGrid"></div>
  </div>
</section>
  `;
}
