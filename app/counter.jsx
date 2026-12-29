"use client";
import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  return <button type="button" aria-live="polite" onClick={() => setCount(count + 1)}>Clicks · {count}</button>;
}
