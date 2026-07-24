module.exports = {
  stylesheet: [
    'https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/5.1.0/github-markdown.min.css',
    'https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.css',
  ],

  script: [
    { url: 'https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js' },
    {
      content: `
        (function() {
          function convertMermaidBlocks() {
            document.querySelectorAll('pre code.language-mermaid').forEach(function(el, i) {
              var pre = el.parentElement;
              var div = document.createElement('div');
              div.className = 'mermaid';
              div.id = 'mermaid-' + i;
              div.textContent = el.textContent;
              pre.parentNode.replaceChild(div, pre);
            });
          }

          function renderMermaid() {
            if (typeof mermaid !== 'undefined') {
              mermaid.initialize({ startOnLoad: false });
              convertMermaidBlocks();
              mermaid.run({ nodes: document.querySelectorAll('.mermaid') });
            }
          }

          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', renderMermaid);
          } else {
            renderMermaid();
          }
        })();
      `,
    },
  ],

  body_class: 'markdown-body',

  pdf_options: {
    format: 'A4',
    margin: '25mm 20mm',
    printBackground: true,
  },

  css: `
    .markdown-body { font-size: 11px; }
    .markdown-body pre > code { white-space: pre-wrap; }
    .page-break { page-break-after: always; }
    .markdown-body h1 { border-bottom: 1px solid #e1e4e8; padding-bottom: 0.3em; }
    .markdown-body h2 { border-bottom: 1px solid #e1e4e8; padding-bottom: 0.2em; }
  `,
};
