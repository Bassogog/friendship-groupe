<script setup>
import { ref, computed } from 'vue'
import { catalogue, epi, groups } from '@/data/catalogue'
import { wa } from '@/utils/contact'

const cat = ref('')
const filtered = computed(() => (cat.value ? catalogue.filter((c) => c.g === cat.value) : catalogue))
</script>

<template>
<div class="ph catalogue-hero"><div class="container"><span class="badge-p">Catalogue officiel · Édition 2026</span><h1>Friendship Building</h1><p>Bâtiment, Travaux Publics, Sécurité Électronique, Aménagement & Prestations Diverses.</p></div></div>
 <section class="catalogue-page"><div class="container">
  <div class="filters" role="group" aria-label="Filtrer le catalogue">
   <button type="button" class="fbtn" :class="{on:cat===''}" @click="cat=''">Tout ({{catalogue.length}})</button>
   <button type="button" class="fbtn" v-for="g in groups" :key="g" :class="{on:cat===g}" @click="cat=g">{{g}}</button>
  </div>
  <div class="row g-4">
   <div class="col-md-6" v-for="c in filtered" :key="c.title">
    <article class="catalogue-card h-100">
     <div class="catalogue-card-head"><div class="catalogue-icon large"><i :class="'bi '+c.icon"></i></div><div><h2 class="h5 mb-1">{{c.title}}</h2><span class="small">{{c.category}}</span></div></div>
     <div class="p-4"><p class="text-muted">{{c.description}}</p><ul class="service-list"><li v-for="item in c.items" :key="item">{{item}}</li></ul><div v-if="c.equipment" class="equipment"><i class="bi bi-tools me-2"></i><strong>Matériel / équipements :</strong> {{c.equipment}}</div>
      <a :href="wa('un devis pour '+c.title)" target="_blank" rel="noopener" class="btn btn-out btn-sm mt-3"><i class="bi bi-whatsapp me-2"></i>Demander un devis</a></div>
    </article>
   </div>
  </div>
  <div class="catalogue-epibox mt-4">
   <div class="d-flex flex-wrap align-items-center gap-3 mb-3"><i class="bi bi-shield-check fs-2"></i><div><h2 class="h5 mb-1">Engagement sécurité & équipements (EPI)</h2><p class="mb-0 small">La sécurité de nos intervenants et le respect des normes sur le chantier sont nos garanties pour un travail d’excellence.</p></div></div>
   <div class="row g-2"><div class="col-6 col-md-4" v-for="e in epi" :key="e"><div class="epi-item">{{e}}</div></div></div>
  </div>
  <div class="text-center mt-5"><p class="text-muted">Friendship Building · Ingénierie & Solutions Clés en Main</p><router-link to="/contact" class="btn btn-fr btn-lg me-2">Demander un devis</router-link><a :href="wa('une demande de devis Friendship Building')" target="_blank" rel="noopener" class="btn btn-outline-success btn-lg"><i class="bi bi-whatsapp me-2"></i>WhatsApp</a></div>
 </div></section>
</template>
