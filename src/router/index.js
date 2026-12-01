import { createRouter, createWebHistory } from 'vue-router'
import DevicesView from '@/views/DevicesView.vue'
import DeviceFormView from '@/views/DeviceFormView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // jede Route sagt: bei dieser URL wird diese Seite angezeigt
  routes: [
    { path: '/', component: DevicesView },
    { path: '/devices/new', component: DeviceFormView },
    // :id ist ein Parameter, z. B. /devices/3/edit -> id = "3"
    { path: '/devices/:id/edit', component: DeviceFormView },
    // alle anderen URLs zeigen die 404-Seite (muss ganz unten stehen)
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
})

export default router
