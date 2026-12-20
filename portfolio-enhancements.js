/* Small progressive enhancements for the 2026 portfolio presentation. */
(() => {
  "use strict";

  const count = (selector) => document.querySelectorAll(selector).length;

  function syncPortfolioMetrics() {
    const metrics = {
      projects: count("#projects-grid .project-card"),
      credentials: count("#certs-grid .cert-card"),
      technologies: count("#skills .grid-item")
    };

    document.querySelectorAll("[data-metric]").forEach((node) => {
      const key = node.getAttribute("data-metric");
      if (!Object.prototype.hasOwnProperty.call(metrics, key)) return;
      node.textContent = String(metrics[key]).padStart(2, "0");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncPortfolioMetrics, { once: true });
  } else {
    syncPortfolioMetrics();
  }
})();
