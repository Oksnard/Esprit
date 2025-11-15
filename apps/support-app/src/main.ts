import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import '@esprit/ui/tailwind.css';
import './assets/main.css';
import { installApiClient } from './app/providers/api';

const app = createApp(App);
app.use(createPinia());
app.use(router);
installApiClient(app);
app.mount('#app');
