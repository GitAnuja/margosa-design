/**
 * Router and Access Control for the Margosa Designs website
 * 
 * Rules:
 * - /site is the only allowed route for the main site content
 * - Direct access with wrong URL patterns redirects to /
 * - Loading page is the default index
 */

class SiteRouter {
  constructor() {
    this.allowedRoutes = new Set(['/site', '/site.html', '/']);
    this.restrictedRoute = '/site';
    this.loadingRoute = '/';
  }

  /**
   * Check if the current route is valid
   */
  isValidRoute(pathname) {
    return this.allowedRoutes.has(pathname);
  }

  /**
   * Verify access to restricted content
   * Returns true only if accessing via the exact route
   */
  canAccessSite() {
    const pathname = window.location.pathname;
    return pathname === this.restrictedRoute || pathname === this.restrictedRoute + '.html';
  }

  /**
   * Initialize router - check access and redirect if needed
   */
  init() {
    const pathname = window.location.pathname;

    // If trying to access site content without exact URL, redirect to loading
    if (pathname.includes('site') && !this.canAccessSite()) {
      window.location.href = '/';
      return;
    }

    // Protect the site route - if accessed directly, verify it's the exact URL
    if (this.canAccessSite()) {
      // Store a session marker to indicate user has accessed via correct URL
      sessionStorage.setItem('site_accessed', 'true');
    }

    // Check if page tries to load site content without proper access
    if (document.querySelector('#app') && !this.canAccessSite() && !sessionStorage.getItem('site_accessed')) {
      window.location.href = '/';
    }
  }

  /**
   * Secure navigation - only allows navigation to allowed routes
   */
  navigateTo(route) {
    if (!this.allowedRoutes.has(route)) {
      console.warn(`Navigation to ${route} is not allowed`);
      window.location.href = this.loadingRoute;
      return;
    }
    window.location.href = route;
  }
}

// Initialize the router when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const router = new SiteRouter();
    router.init();
  });
} else {
  const router = new SiteRouter();
  router.init();
}
