import React from "react";

export default function InlineNotFound({ home = "/" }) {
  return (
    <div className="cc-empty" style={{ padding: "40px 24px" }}>
      <div className="cc-empty-art">
        <span style={{ fontSize: 22, fontWeight: 700 }}>404</span>
      </div>
      <h3>Page not found</h3>
      <p>This section doesn't exist in your portal.</p>
      <a href={home} className="cc-btn cc-btn--secondary">Back to overview</a>
    </div>
  );
}
