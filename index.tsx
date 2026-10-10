
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';

/**
 * TopSuites Application Bootstrap
 * This script initializes the React 19 root and mounts the primary interface.
 */

console.log("%c[TopSuites]%c Initializing Application...", "color: #d4af37; font-weight: bold", "color: inherit");

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("[TopSuites] Fatal Error: Target mounting point '#root' was not found in the DOM.");
} else {
  try {
    const app = (
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    // Production pages arrive pre-rendered (scripts/prerender.mjs): attach to that HTML.
    // The dev server serves an empty #root, so render from scratch there.
    if (rootElement.hasChildNodes()) {
      hydrateRoot(rootElement, app, {
        onRecoverableError: (error) => console.error("[TopSuites] Hydration mismatch:", error),
      });
    } else {
      createRoot(rootElement).render(app);
    }
    console.log("%c[TopSuites]%c Residence Interface Rendered Successfully.", "color: #064e3b; font-weight: bold", "color: inherit");
  } catch (error) {
    console.error("[TopSuites] Initialization Exception:", error);
    rootElement.innerHTML = `
      <div style="height: 100vh; display: flex; align-items: center; justify-content: center; font-family: sans-serif; text-align: center; padding: 20px;">
        <div>
          <h1 style="font-family: serif; color: #022c22;">Residency Initialization Failed</h1>
          <p style="color: #666;">Please verify your connection or refresh the page.</p>
        </div>
      </div>
    `;
  }
}
