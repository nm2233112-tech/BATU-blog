import { createRouter, createWebHistory } from 'vue-router'


import { auth } from '@/firebase/config'
import Loginviewpage from '@/views/LoginViewPage.vue'
import Registerviewpage from '@/views/RegisterViewPage.vue'
import Homeviewpage from '@/views/HomeViewPage.vue'
import CreatePostView from '@/views/CreatePostView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'login',
      path: '/Login',
      component: Loginviewpage,
      meta: { requireAuth: false },
    },
    {
      name: 'createpost',
      path: '/createpost',
      component: CreatePostView,
      meta: {requireAuth: true }
    },
    {
      name: 'register',
      path: '/Register',
      component: Registerviewpage,
      meta: { requireAuth: false },
    },
    {
      name: 'home',
      path: '/Home',
      component: Homeviewpage,
      meta: { requireAuth: true },
    },
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/login',
    },
  ],
})

router.beforeEach((to, from, next) => {
  const user = auth.currentUser
  if (to.meta.requireAuth && !user) {
    next('/login')
  } else {
    next()
  }
})

export default router
