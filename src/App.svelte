<script>
  let count = $state(0);
</script>
<main>
  <header><b>Trinode</b><code>Test site 07 / 07</code></header>
  <small>FRAMEWORK CHECK</small>
  <h1>Svelte + Vite</h1>
  <p>Click the counter to check that JavaScript loaded with this page.</p>
  <button type="button" aria-live="polite" onclick={() => count += 1}>Clicks · {count}</button>
  <footer><span>Branch · svelte-vite</span><span>Revision 01</span></footer>
</main>
