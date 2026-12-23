import React from "react";

interface PlaceholderProps {
  title: string;
}

// Stands in for pages that are not built yet. Replace it in App.tsx with the real page.
function Placeholder({ title }: PlaceholderProps) {
  return (
    <main>
      <h1>{title}</h1>
      <p>This page is coming soon.</p>
    </main>
  );
}

export default Placeholder;
