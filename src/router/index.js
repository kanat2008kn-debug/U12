import { createRouter, createWebHistory } from 'vue-router'

import home from "@/vues/home.vue";
import second from "@/vues/second.vue";
import tri from "@/vues/tripages.vue";
import products from "@/vues/products.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: home,
    },
    {
      path: '/second',
      name: 'second',
      component: second,
    },
    {
      path: '/tri',
      name: 'tri',
      component: tri,
    },
    {
      path: '/products/:id',
      name: 'products',
      component: products,
    },
  ],
})

export default router
