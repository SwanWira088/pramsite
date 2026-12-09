import { createApp } from 'vue';
import App from './App.vue';
import router from './router.js';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/living.css';
createApp(App).use(router).mount('#app');
// PWA aktif pada build produksi (HTTPS atau localhost).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').then(reg => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) reg.update().catch(() => {});
    });
  }).catch(console.warn));
}
