export const shellMarkup = `
  <div class="site-open-sheen" aria-hidden="true"></div>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="topbar">
    <div class="nav-inner">
      <nav class="nav-links" id="primary-nav" aria-label="Main navigation">
        <a href="#home" data-nav="home">Home</a>
        <a href="#models" data-nav="models">Models</a>
        <a href="#pricing" data-nav="pricing">Pricing</a>
        <a href="#docs" data-nav="docs">Docs</a>
        <a href="#contact" data-nav="contact">Contact</a>
      </nav>
    </div>
  </header>
  <div class="corner-tools" role="group" aria-label="Account and display controls">
    <a class="nav-login" href="#login">Log in</a>
    <button class="theme-switch" id="theme-toggle" data-theme-target="light" type="button" aria-label="Switch to light theme" title="Switch to light theme">
      <span class="theme-switch-icon theme-sun" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg></span>
      <span class="theme-switch-icon theme-moon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.7 15.2A8.5 8.5 0 0 1 8.8 3.3 8.5 8.5 0 1 0 20.7 15.2Z"/><path d="m17.5 3 .6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z"/></svg></span>
      <span class="theme-switch-label" id="theme-switch-label">Light</span>
    </button>
    <a class="icon-button" href="#cart" aria-label="Open cart">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
      <span class="cart-count" id="cart-count" hidden>0</span>
    </a>
    <a class="corner-logo" href="#home" aria-label="Subaxis home"><img class="brand-logo" src="${import.meta.env.BASE_URL}assets/subaxis-logo.svg" alt=""></a>
  </div>
  <main id="main" tabindex="-1"></main>
  <footer class="site-footer" id="footer"></footer>
  <div class="toast-region" id="toasts" aria-live="polite" aria-atomic="false"></div>
`;
