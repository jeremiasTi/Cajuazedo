import { createRouter, createWebHistory } from 'vue-router';

/**
 * Rotas da aplicação.
 *
 * PREPARADO PARA AUTENTICAÇÃO: quando houver login (futuro backend),
 * adicione meta: { requiresAuth: true } nas rotas protegidas e descomente
 * o guard abaixo. Ex.:
 *
 *   router.beforeEach((to) => {
 *     const token = localStorage.getItem('cajutec_token');
 *     if (to.meta.requiresAuth && !token) return { name: 'login' };
 *   });
 */
const routes = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/views/HomeView.vue'),
        meta: { public: true },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

export default router;
