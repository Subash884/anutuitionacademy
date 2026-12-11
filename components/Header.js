export function Header() {
  return `
<header class="site-header" id="siteHeader">
  <div class="container">
    <nav class="navbar" aria-label="Main navigation">
      <a href="#home" class="brand" aria-label="Anu Tuition Academy Home">
        <img class="brand-logo-img" src="assets/images/anu-logo.webp" alt="Anu Tuition Academy Logo" />
      </a>

      <button
        class="menu-toggle"
        id="menuToggle"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded="false"
        aria-controls="navLinks"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <ul class="nav-links" id="navLinks">
        <li><a href="#home" class="nav-link active-link">Home</a></li>
        <li><a href="#about" class="nav-link">About Us</a></li>
        <li><a href="#classes" class="nav-link">Classes &amp; Boards</a></li>
        <li><a href="#subjects" class="nav-link">Subjects</a></li>
        <li><a href="#faq" class="nav-link">FAQs</a></li>
        <li><a href="#home" class="nav-cta" data-focus-enquiry>Enquire Now</a></li>
      </ul>
    </nav>
  </div>
</header>
  `;
}
