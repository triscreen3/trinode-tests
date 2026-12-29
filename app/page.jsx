import Counter from "./counter";
import Link from "next/link";
export default function Page() {
return (
<main>
  <header><b>Trinode</b><code>Test site 03 / 07</code></header>
  <small>FRAMEWORK CHECK</small>
  <h1>Next.js</h1>
  <p>Click the counter to check that JavaScript loaded with this page.</p>
  <Counter /><p><Link href="/about">Check a second page</Link></p>
  <footer><span>Branch · nextjs</span><span>Revision 01</span></footer>
</main>
);
}
