import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';

const app = createApp(App);

// 安裝 Pinia
app.use(createPinia());

// 安裝 Vue Router
app.use(router);

// 掛載應用
app.mount('#app');
