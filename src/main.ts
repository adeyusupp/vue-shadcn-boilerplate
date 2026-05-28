import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { VueQueryPlugin } from '@tanstack/vue-query';
import VueApexCharts from 'vue3-apexcharts';

import App from '@/App.vue';
import router from '@/router';
import { queryClient } from '@/api/queryClient';
import { installHrefInterceptor } from '@/utils/hrefInterceptor';

import 'vue-sonner/style.css';
import '@/assets/index.css';

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(VueQueryPlugin, { queryClient });
app.component('Apexchart', VueApexCharts);

installHrefInterceptor(router);

app.mount('#app');
