import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
function App() {
  const [count, setCount] = useState(0);
  return (
<main>
  <header><b>Trinode</b><code>Test site 05 / 07</code></header>
  <small>FRAMEWORK CHECK</small>
  <h1>Create React App</h1>
  <p>Click the counter to check that JavaScript loaded with this page.</p>
  <button type="button" aria-live="polite" onClick={() => setCount(count + 1)}>Clicks · {count}</button>
  <footer><span>Branch · react-cra</span><span>Revision 01</span></footer>
</main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
