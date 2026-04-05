import { createRouter, createWebHistory } from 'vue-router'
import NotesView from '../views/HomeView.vue'
import NoteView from '../views/NoteView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'notes',
      component: NotesView
    },
    {
      path: '/note/:id',
      name: 'note',
      component: NoteView
    }
  ]
})

export default router
