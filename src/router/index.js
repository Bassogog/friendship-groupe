import { createRouter, createWebHashHistory } from 'vue-router'
import { poles } from '@/data/poles'

const poleIds = poles.map((p) => p.id).join('|')

const routes = [
  { path: '/', name: 'accueil', component: () => import('@/views/HomeView.vue'), meta: { title: 'Formation, sport et éducation à Yaoundé' } },
  { path: '/a-propos', name: 'a-propos', component: () => import('@/views/AboutView.vue'), meta: { title: 'À propos' } },
  { path: '/poles', name: 'poles', component: () => import('@/views/PolesView.vue'), meta: { title: 'Nos pôles' } },
  { path: `/:id(${poleIds})`, name: 'pole', component: () => import('@/views/PoleView.vue') },
  { path: '/catalogue', name: 'catalogue', component: () => import('@/views/CatalogueView.vue'), meta: { title: 'Catalogue Friendship Building 2026' } },
  { path: '/partenaires', name: 'partenaires', component: () => import('@/views/PartnersView.vue'), meta: { title: 'Partenaires' } },
  { path: '/contact', name: 'contact', component: () => import('@/views/ContactView.vue'), meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', name: 'introuvable', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Page introuvable' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  const title = to.name === 'pole' ? poles.find((p) => p.id === to.params.id)?.name : to.meta.title
  document.title = `${title} · Friendship Group`
})

export default router
