<script setup>
import { offresPart } from '@/data/site'
</script>

<template>
<div class="ph" style="--accent:var(--gold);--ac-ink:var(--navy)"><div class="container"><span class="badge-p">Partenaires</span><h1>Construisons ensemble.</h1><p>Entreprises, associations, écoles et institutions : Friendship Group est ouvert aux collaborations.</p></div></div>
 <section><div class="container"><div class="row g-4">
  <div class="col-md-6 col-lg-3" v-for="o in offresPart" :key="o.t"><div class="box h-100"><div class="ico mb-3"><i :class="'bi '+o.i"></i></div><h3 class="h5">{{o.t}}</h3><p class="text-muted mb-0">{{o.d}}</p></div></div>
 </div></div></section>
 <section class="band"><div class="container text-center"><h2>Parlons de votre projet</h2><p class="mx-auto mb-4">Décrivez-nous votre idée, nous reviendrons vers vous rapidement.</p><router-link class="btn btn-light btn-lg fw-bold" to="/contact">Proposer un partenariat</router-link></div></section>
</template>
