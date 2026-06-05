import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from './store'; // 引入 Vuex store

const app = createApp(App);
app.use(router);
app.use(store); // 使用 Vuex store
app.mount('#app');