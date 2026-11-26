<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Collapse } from 'bootstrap'
import { poles } from '@/data/poles'

const route = useRoute()
const page = computed(() => route.name)
const pole = computed(() => route.name === 'pole')

// referme le menu mobile après chaque navigation
watch(() => route.fullPath, () => {
  const el = document.getElementById('nav')
  if (el && el.classList.contains('show')) Collapse.getOrCreateInstance(el, { toggle: false }).hide()
})
</script>

<template>
<nav class="navbar navbar-expand-lg sticky-top">
 <div class="container">
  <router-link class="brand" to="/"><span>Friendship</span> Group</router-link>
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="nav">
   <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
    <li class="nav-item"><router-link class="nav-link" :class="{active:page==='accueil'}" to="/">Accueil</router-link></li>
    <li class="nav-item"><router-link class="nav-link" :class="{active:page==='a-propos'}" to="/a-propos">À propos</router-link></li>
    <li class="nav-item dropdown">
     <a class="nav-link dropdown-toggle" :class="{active:pole||page==='poles'}" data-bs-toggle="dropdown" role="button">Nos pôles</a>
     <ul class="dropdown-menu border-0 shadow">
      <li><router-link class="dropdown-item" to="/poles">Vue d'ensemble</router-link></li>
      <li><hr class="dropdown-divider"></li>
      <li v-for="p in poles" :key="p.id"><router-link class="dropdown-item" :to="'/'+p.id"><i :class="'bi '+p.icon+' me-2'" :style="{color:p.color}"></i>{{p.short}}</router-link></li>
     </ul>
    </li>
    <li class="nav-item"><router-link class="nav-link" :class="{active:page==='catalogue'}" to="/catalogue"><i class="bi bi-journal-text me-1"></i>Catalogue</router-link></li>
    <li class="nav-item"><router-link class="nav-link" :class="{active:page==='partenaires'}" to="/partenaires">Partenaires</router-link></li>
    <li class="nav-item ms-lg-2"><router-link class="btn btn-fr" to="/contact">Nous contacter</router-link></li>
   </ul>
  </div>
 </div>
</nav>
</template>
