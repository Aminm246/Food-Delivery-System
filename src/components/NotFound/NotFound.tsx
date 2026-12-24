import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main>
      <h1>Page Not Found</h1>
      <p>Sorry, we couldn't find that page.</p>
      <Link to="/">Back to Home</Link>
    </main>
  );
}

export default NotFound;
