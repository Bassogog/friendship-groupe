<script setup>
import { valeurs } from '@/data/site'
</script>

<template>
<div class="ph" style="--accent:var(--gold);--ac-ink:var(--navy)"><div class="container"><span class="badge-p">À propos</span><h1>Un groupe né d'une conviction : l'apprenant au cœur de tout.</h1></div></div>
 <section><div class="container"><div class="row g-5">
  <div class="col-lg-7">
   <h2>Qui sommes-nous</h2>
   <p>Friendship Group est basé à Emombo, à Yaoundé. Il réunit une auto-école, une salle de musculation et de fitness, un club sportif et un centre éducatif de cours de répétition. Notre division Friendship Building y ajoute le bâtiment, les travaux publics, la sécurité électronique et la logistique par fret aérien.</p>
   <p>Nos activités paraissent différentes, mais elles répondent au même besoin : apprendre, se dépasser et grandir dans un environnement sain, accessible à tous les budgets.</p>
   <p class="quote mt-4">« L'apprenant au cœur de l'école. Chaque enfant, une promesse pour demain. »<br><small class="text-muted" style="font-family:'Nunito Sans'">Devise de Friendship Scholar</small></p>
  </div>
  <div class="col-lg-5"><div class="box"><h3 class="h5">En bref</h3>
   <ul class="list-unstyled mb-0 d-grid gap-2">
    <li><i class="bi bi-geo-alt-fill text-success me-2"></i>Yaoundé, Emombo</li>
    <li><i class="bi bi-grid-fill text-success me-2"></i>5 pôles d'activité</li>
    <li><i class="bi bi-cash-coin text-success me-2"></i>Tarifs accessibles</li>
    <li><i class="bi bi-tree-fill text-success me-2"></i>Un cadre sain, propre et convivial</li>
    <li><i class="bi bi-people-fill text-success me-2"></i>Public : enfants, jeunes et adultes</li>
   </ul></div></div>
 </div></div></section>
 <section class="alt"><div class="container">
  <h2 class="mb-4">Nos valeurs</h2>
  <div class="row g-4"><div class="col-md-4 col-sm-6" v-for="v in valeurs" :key="v.t"><div class="box h-100">
   <div class="ico mb-3"><i :class="'bi '+v.i"></i></div><h3 class="h5">{{v.t}}</h3><p class="text-muted mb-0">{{v.d}}</p></div></div></div>
 </div></section>
</template>
