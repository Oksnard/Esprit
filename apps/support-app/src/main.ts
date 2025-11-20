import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import '@esprit/ui/tailwind.css';
import './assets/main.css';
import { installApiClient } from './app/providers/api';
import { i18n } from './i18n';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(i18n);
installApiClient(app);
app.mount('#app');
