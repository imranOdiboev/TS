import * as vscode from 'vscode';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const markdownItContainer = require('markdown-it-container');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const markdownItEmoji = require('markdown-it-emoji');

export function activate(context: vscode.ExtensionContext) {
  console.log('Markdown Enhancer is now active!');

  return {
    extendMarkdownIt(md: any) {
      // ─── Task 4: Emoji (:::fire::: → 🔥) ────────────────────────────────
      md.use(markdownItEmoji);

      // ─── Task 2: Alert blocks ─────────────────────────────────────────────
      // Syntax: :::alert\nText\n:::
      md.use(markdownItContainer, 'alert', {
        validate: () => true,
        render: (tokens: any, idx: number) => {
          if (tokens[idx].nesting === 1) {
            // Check for an optional type modifier, e.g. :::alert warning
            const info = tokens[idx].info.trim().replace(/^alert\s*/, '').trim();
            const typeClass = info ? ` alert--${md.utils.escapeHtml(info)}` : '';
            return `<div class="alert${typeClass}">`;
          }
          return '</div>\n';
        }
      });

      // ─── Task 2: Spoiler blocks ──────────────────────────────────────────
      // Syntax: ???spoiler "Title"\nContent\n???
      md.use(markdownItContainer, 'spoiler', {
        marker: '?',
        validate: () => true,
        render: (tokens: any, idx: number) => {
          if (tokens[idx].nesting === 1) {
            // Extract title from the opening token info
            const rawInfo = tokens[idx].info.trim().replace(/^spoiler\s*/, '').trim();
            // Strip surrounding quotes if present
            const title = rawInfo.replace(/^["'](.*)["']$/, '$1') || 'Details';
            return `<div class="spoiler"><details><summary>${md.utils.escapeHtml(title)}</summary>\n`;
          }
          return '</details></div>\n';
        }
      });

      return md;
    }
  };
}

export function deactivate() {}
