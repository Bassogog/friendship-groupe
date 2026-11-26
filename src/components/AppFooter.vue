<script setup>
import { poles } from '@/data/poles'

const year = new Date().getFullYear()
</script>

<template>
<footer>
 <div class="container"><div class="row g-4">
  <div class="col-lg-4"><h5>Friendship Group</h5><p>Formation, sport, éducation et BTP à Emombo, Yaoundé.</p></div>
  <div class="col-6 col-lg-3"><h5>Nos pôles</h5><ul class="list-unstyled d-grid gap-1"><li v-for="p in poles" :key="p.id"><router-link :to="'/'+p.id">{{p.name}}</router-link></li></ul></div>
  <div class="col-6 col-lg-2"><h5>Le groupe</h5><ul class="list-unstyled d-grid gap-1"><li><router-link to="/catalogue">Catalogue BTP</router-link></li><li><router-link to="/a-propos">À propos</router-link></li><li><router-link to="/partenaires">Partenaires</router-link></li><li><router-link to="/contact">Contact</router-link></li></ul></div>
  <div class="col-lg-3"><h5>Contact</h5><p class="mb-1">Emombo, Yaoundé</p><p class="mb-1">697 09 67 03</p><p class="mb-1">653 51 90 14</p><p><a href="mailto:deffotongfo@gmail.com">deffotongfo@gmail.com</a></p></div>
 </div>
 <hr style="border-color:rgba(255,255,255,.15)"><p class="small mb-0">© {{ year }} Friendship Group. Tous droits réservés.</p></div>
</footer>
</template>
