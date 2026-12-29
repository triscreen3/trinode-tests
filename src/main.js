import { createApp, ref } from "vue/dist/vue.esm-bundler.js";
import "./style.css";
createApp({
  setup() {
    return { count: ref(0) };
  },
  template: `<main>
  <header><b>Trinode</b><code>Test site 06 / 07</code></header>
  <small>FRAMEWORK CHECK</small>
  <h1>Vue + Vite</h1>
  <p>Click the counter to check that JavaScript loaded with this page.</p>
  <button type="button" aria-live="polite" @click="count++">Clicks · {{ count }}</button>
  <footer><span>Branch · vue-vite</span><span>Revision 02</span></footer>
</main>`,
}).mount("#root");
