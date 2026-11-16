import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from './App.vue';
import router from './router';
import './assets/css/style.css';
import './assets/css/temas/index.css';
import { aplicarTemaSazonal } from './composables/useTemaSazonal';

aplicarTemaSazonal();

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount('#app');
