import React from "react";
import "./LoadingPage.css";

/**
 * Loading page for initial app startup.
 * Shows the product title and a subtle loading indicator.
 */
// PUBLIC_INTERFACE
export default function LoadingPage() {
  /** This is a public component that renders the loading screen. */
  return (
    <main className="loadingPage" aria-label="Loading screen">
      <div className="loadingCard" role="status" aria-live="polite" aria-busy="true">
        <div className="loadingBrand">
          <h1 className="loadingTitle">Demo On Demand</h1>
          <p className="loadingSubtitle">Loading…</p>
        </div>

        <div className="loadingSpinner" aria-hidden="true" />
      </div>
    </main>
  );
}
