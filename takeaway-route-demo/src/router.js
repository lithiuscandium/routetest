import { createRouter, createWebHistory } from 'vue-router';
const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('./views/HomeView.vue')
        },
        {
            path: '/merchant/:merchantId',
            name: 'merchant',
            component: () => import('./views/MerchantView.vue')
        },
        {
            path: '/route',
            name: 'route',
            component: () => import('./views/RouteView.vue')
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/'
        }
    ]
});
export default router;
