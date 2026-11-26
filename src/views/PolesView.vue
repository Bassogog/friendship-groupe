<script setup>
import { poles } from '@/data/poles'
</script>

<template>
<div class="ph" style="--accent:var(--gold);--ac-ink:var(--navy)"><div class="container"><span class="badge-p">Nos pôles</span><h1>Choisissez l'activité qui vous correspond.</h1><p>Cinq structures, un seul contact à Emombo.</p></div></div>
 <section><div class="container"><div class="row g-4">
  <div :class="i===poles.length-1&&poles.length%2?'col-12':'col-md-6'" v-for="(p,i) in poles" :key="p.id"><div class="pole-card" :style="{'--c':p.color,'--ci':p.ink}">
   <div class="top"><i :class="'bi '+p.icon"></i><div><h3>{{p.name}}</h3><small>{{p.tag}}</small></div></div>
   <div class="body"><p>{{p.intro}}</p>
    <ul class="mb-4"><li v-for="f in p.features.slice(0,3)" :key="f.t">{{f.t}}</li></ul>
    <router-link :to="'/'+p.id" class="btn btn-out mt-auto align-self-start">Voir le détail</router-link></div></div></div>
 </div></div></section>
</template>
