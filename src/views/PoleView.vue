<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { poles } from '@/data/poles'
import { wa } from '@/utils/contact'

const route = useRoute()
const pole = computed(() => poles.find((p) => p.id === route.params.id))
</script>

<template>
<div :style="{'--accent':pole.color,'--ac-ink':pole.ink}">
  <div class="ph"><div class="container"><div class="row align-items-center g-4">
   <div class="col-lg-8"><span class="badge-p">{{pole.name}}</span><h1>{{pole.headline}}</h1><p>{{pole.intro}}</p>
    <div class="d-flex flex-wrap gap-2 mt-4">
     <a class="btn btn-ac btn-lg" :href="wa(pole.cta)" target="_blank" rel="noopener"><i class="bi bi-whatsapp me-2"></i>{{pole.cta}}</a>
     <a class="btn btn-outline-light btn-lg" style="border-radius:.6rem" href="tel:+237697096703">Appeler</a></div></div>
    <div class="col-lg-4 text-lg-end d-none d-lg-block"><i :class="'bi '+pole.icon" style="font-size:8rem;color:var(--accent)"></i></div>
  </div></div></div>

  <section><div class="container">
   <h2 class="mb-4">Ce que nous vous offrons</h2>
   <div class="row g-4"><div class="col-md-6 col-lg-4" v-for="f in pole.features" :key="f.t"><div class="d-flex gap-3">
    <div class="ico"><i :class="'bi '+f.i"></i></div><div><h3 class="h5 mb-1">{{f.t}}</h3><p class="text-muted mb-0">{{f.d}}</p></div></div></div></div>
  </div></section>

  <section class="alt"><div class="container">
   <h2 class="mb-3">{{pole.progTitle}}</h2>
   <div><span class="chip fs-6 px-3 py-2" v-for="x in pole.programs" :key="x">{{x}}</span></div>

   <div v-if="pole.scholar" class="row g-4 mt-4">
    <div class="col-lg-6"><div class="box h-100"><h3 class="h5 mb-3"><i class="bi bi-bullseye me-2" style="color:var(--accent)"></i>Nos missions</h3>
     <ul class="d-grid gap-2 mb-0"><li v-for="m in pole.missions" :key="m">{{m}}</li></ul></div></div>
    <div class="col-lg-6"><div class="box mb-4"><h3 class="h5 mb-3"><i class="bi bi-clock me-2" style="color:var(--accent)"></i>Horaires des cours</h3>
     <table class="table sched mb-0"><tr v-for="h in pole.horaires" :key="h[0]"><td class="fw-bold">{{h[0]}}</td><td class="text-end">{{h[1]}}</td></tr></table></div>
     <div class="box"><h3 class="h5 mb-3"><i class="bi bi-info-circle me-2" style="color:var(--accent)"></i>Infos pratiques</h3>
      <ul class="list-unstyled mb-0 d-grid gap-2"><li v-for="i in pole.infos" :key="i"><i class="bi bi-check2-circle me-2" style="color:var(--accent)"></i>{{i}}</li></ul></div></div>
   </div>
  </div></section>

  <section><div class="container"><div class="row g-4 align-items-center">
   <div class="col-lg-7"><h2>Prêt à commencer ?</h2><p class="text-muted mb-0">{{pole.closing}}</p></div>
   <div class="col-lg-5"><div class="box">
    <p class="mb-2"><i class="bi bi-geo-alt-fill me-2" style="color:var(--accent)"></i>Yaoundé, Emombo<span v-if="pole.lieu"> · {{pole.lieu}}</span></p>
    <p class="mb-2"><i class="bi bi-telephone-fill me-2" style="color:var(--accent)"></i>697 09 67 03 / 653 51 90 14</p>
    <p class="mb-3" v-if="pole.email"><i class="bi bi-envelope-fill me-2" style="color:var(--accent)"></i><a :href="'mailto:'+pole.email">{{pole.email}}</a></p>
    <router-link v-if="pole.id==='building'" to="/catalogue" class="btn btn-out w-100 mb-2"><i class="bi bi-journal-text me-2"></i>Voir le catalogue complet</router-link>
    <a class="btn btn-ac w-100" :href="wa(pole.cta)" target="_blank" rel="noopener">{{pole.cta}}</a></div></div>
  </div></div></section>

  <section class="pt-0"><div class="container"><h3 class="h5 mb-3">Découvrir aussi</h3>
   <div class="d-flex flex-wrap gap-2"><router-link v-for="p in poles.filter(x=>x.id!==pole.id)" :key="p.id" :to="'/'+p.id" class="btn btn-out">{{p.short}}</router-link></div></div></section>
 </div>
</template>
