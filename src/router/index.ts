import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

import DefaultLayout from '../layouts/DefaultLayout.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'LandingBTS',
        component: () => import('../pages/LandingBTS.vue'), 
        meta: {
          title: 'HOUSE OF LOTES | Merch Oficial BTS',
          description: 'Venta de merch oficial de BTS. Únete a nuestros Group Orders desde Corea y Japón.',
        }
      },
      {
        path: 'txt',
        name: 'LandingTXT',
        component: () => import('../pages/LandingTXT.vue'),
        meta: {
          title: 'HOUSE OF LOTES | Merch Oficial TXT',
          description: 'Consigue tu merch de TXT con nuestros Group Orders.',
        }
      },
      {
        path: 'exo',
        name: 'LandingEXO',
        component: () => import('../pages/LandingEXO.vue'),
        meta: {
          title: 'HOUSE OF LOTES | Merch Oficial EXO',
          description: 'Únete a los Group Orders de mercancía oficial de EXO.',
        }
      },
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.beforeEach((to, from, next) => {
  document.title = (to.meta.title as string) || 'HOUSE OF LOTES';
  const descriptionTag = document.querySelector('meta[name="description"]');
  if (descriptionTag && to.meta.description) {
      (descriptionTag as HTMLMetaElement).content = to.meta.description as string;
  }
  next();
});

export default router;