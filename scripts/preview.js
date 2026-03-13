/**
 * Markdown Enhancer – Preview Script
 * Handles: spoiler animations, Mermaid.js diagram rendering
 */

(function () {
  'use strict';

  // ── Task 3: Spoiler interactive animation ──────────────────────────────
  function initSpoilers() {
    document.querySelectorAll('.spoiler details').forEach(function (details) {
      details.addEventListener('toggle', function () {
        if (details.open) {
          // Apply fadeIn animation to the content (everything after summary)
          Array.from(details.children).forEach(function (child) {
            if (child.tagName !== 'SUMMARY') {
              child.style.animation = 'none';
              // Force reflow to restart animation
              void child.offsetHeight;
              child.style.animation = 'fadeIn 0.5s ease forwards';
            }
          });
        }
      });
    });
  }

  // ── Task 4: Mermaid.js diagram rendering ───────────────────────────────
  function initMermaid() {
    // Find all mermaid code blocks (VS Code renders them as <code class="language-mermaid">)
    const mermaidBlocks = document.querySelectorAll('pre > code.language-mermaid');
    if (mermaidBlocks.length === 0) {
      return;
    }

    // Dynamically load Mermaid from CDN
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';
    script.onload = function () {
      // Initialize Mermaid with GitHub-compatible theme
      window.mermaid.initialize({
        startOnLoad: false,
        theme: 'default',
        themeVariables: {
          primaryColor: '#0969da',
          primaryTextColor: '#24292f',
          primaryBorderColor: '#d0d7de',
          lineColor: '#57606a',
          background: '#ffffff',
          mainBkg: '#f6f8fa'
        },
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif'
      });

      mermaidBlocks.forEach(function (codeEl) {
        const pre = codeEl.parentElement;
        const graphDef = codeEl.textContent || '';

        // Create a styled container div
        const container = document.createElement('div');
        container.className = 'mermaid-container';

        // Mermaid requires an element with the graph definition as text content
        const mermaidDiv = document.createElement('div');
        mermaidDiv.className = 'mermaid';
        mermaidDiv.textContent = graphDef;
        container.appendChild(mermaidDiv);

        // Replace the <pre> block with our container
        if (pre && pre.parentNode) {
          pre.parentNode.replaceChild(container, pre);
        }
      });

      // Render all mermaid divs
      window.mermaid.run({ querySelector: '.mermaid' });
    };

    document.head.appendChild(script);
  }

  // ── Init on DOM ready ──────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initSpoilers();
      initMermaid();
    });
  } else {
    // DOM already loaded (e.g., on hot-reload in VS Code preview)
    initSpoilers();
    initMermaid();
  }
}());
