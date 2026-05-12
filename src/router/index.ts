import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Users from '../views/Users.vue'

const routes = [
  { 
    path: '/',
    name: 'Home',  
    component: Home,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
  {
    path: '/users',
    name: 'Users',
    component: Users,
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router