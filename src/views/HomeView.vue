<script setup>
import { poles } from '@/data/poles'
import { catalogue } from '@/data/catalogue'
import { valeurs } from '@/data/site'
import { wa } from '@/utils/contact'
</script>

<template>
<header class="hero">
  <div class="arc"></div><div class="arc arc2"></div>
  <div class="container position-relative">
   <div class="row align-items-center g-5">
    <div class="col-lg-7">
     <p class="mb-3 fw-bold" style="color:var(--gold)">Emombo, Yaoundé</p>
     <h1>Apprendre, bouger, progresser : tout au même endroit.</h1>
     <p class="my-4">Friendship Group accompagne les familles, les jeunes et les entreprises à travers la formation, le sport, l’éducation et désormais des solutions BTP, sécurité, aménagement et logistique.</p>
     <div class="d-flex flex-wrap gap-3">
      <router-link class="btn btn-fr btn-lg" style="background:var(--gold);color:var(--navy)" to="/poles">Découvrir nos pôles</router-link>
      <a class="btn btn-outline-light btn-lg" style="border-radius:.6rem;font-weight:700" :href="wa()" target="_blank" rel="noopener"><i class="bi bi-whatsapp me-2"></i>Écrire sur WhatsApp</a>
     </div>
    </div>
    <div class="col-lg-5">
     <div class="d-grid gap-3">
      <router-link v-for="p in poles" :key="p.id" class="pole-tile" :style="{'--c':p.color}" :to="'/'+p.id">
       <i :class="'bi '+p.icon"></i><span><b>{{p.name}}</b><small>{{p.tag}}</small></span>
       <i class="bi bi-chevron-right ms-auto" style="font-size:1rem;color:#fff"></i>
      </router-link>
     </div>
    </div>
   </div>
  </div>
 </header>

 <div class="facts"><div class="container"><div class="row text-center g-3">
  <div class="col-6 col-md-3"><div class="n">5</div><div class="text-muted">pôles & divisions</div></div>
  <div class="col-6 col-md-3"><div class="n">1 lieu</div><div class="text-muted">Emombo, Yaoundé</div></div>
  <div class="col-6 col-md-3"><div class="n">10 000 FCFA</div><div class="text-muted">par mois, cours de répétition</div></div>
  <div class="col-6 col-md-3"><div class="n">7 j / 7</div><div class="text-muted">activités du jour, du soir et du week-end</div></div>
 </div></div></div>

 <section>
  <div class="container">
   <h2 class="mb-2">Nos pôles & solutions</h2>
   <p class="text-muted mb-5">Des activités complémentaires pour apprendre, bouger, progresser et construire des solutions concrètes.</p>
   <div class="row g-4">
    <div :class="i===poles.length-1&&poles.length%2?'col-12':'col-md-6'" v-for="(p,i) in poles" :key="p.id">
     <div class="pole-card" :style="{'--c':p.color,'--ci':p.ink}">
      <div class="top"><i :class="'bi '+p.icon"></i><h3>{{p.name}}</h3></div>
      <div class="body">
       <p>{{p.intro}}</p>
       <div class="mb-3"><span class="chip" v-for="x in p.programs.slice(0,4)" :key="x">{{x}}</span></div>
       <router-link :to="'/'+p.id" class="btn btn-out mt-auto align-self-start">Voir le détail</router-link>
      </div>
     </div>
    </div>
   </div>
  </div>
 </section>

 <section id="catalogue-preview" class="catalogue-section">
  <div class="container">
   <div class="row align-items-end g-4 mb-4">
    <div class="col-lg-8">
     <span class="badge-p catalogue-badge">FRIENDSHIP BUILDING · ÉDITION 2026</span>
     <h2 class="mt-3 mb-2">Catalogue officiel des prestations & services</h2>
     <p class="text-muted mb-0">Bâtiment, travaux publics, sécurité électronique, aménagement intérieur & extérieur, logistique et prestations diverses.</p>
    </div>
    <div class="col-lg-4 text-lg-end">
     <router-link to="/catalogue" class="btn btn-fr"><i class="bi bi-journal-text me-2"></i>Voir le catalogue complet</router-link>
    </div>
   </div>
   <div class="row g-3">
    <div class="col-6 col-lg-3" v-for="c in catalogue.slice(0,8)" :key="c.title">
     <router-link to="/catalogue" class="catalogue-mini text-decoration-none h-100">
      <div class="catalogue-icon"><i :class="'bi '+c.icon"></i></div>
      <h3 class="h6 mb-1">{{c.title}}</h3>
      <p class="small text-muted mb-0">{{c.short}}</p>
     </router-link>
    </div>
   </div>
   <div class="mt-4 p-3 p-lg-4 catalogue-strip">
    <div class="row align-items-center g-3">
     <div class="col-lg-9"><strong>Une solution complète pour vos chantiers et vos équipements.</strong><br><span class="small">Gros œuvre · Électricité · Menuiseries · Plomberie · Peinture · Sécurité & GPS · Solaire · Fret aérien · EPI</span></div>
     <div class="col-lg-3 text-lg-end"><router-link to="/contact" class="btn btn-light fw-bold">Demander un devis</router-link></div>
    </div>
   </div>
  </div>
 </section>

 <section class="alt">
  <div class="container">
   <div class="row g-5 align-items-center">
    <div class="col-lg-5"><h2>Pourquoi choisir Friendship ?</h2>
     <p class="text-muted">Des principes simples, appliqués dans chacun de nos pôles.</p></div>
    <div class="col-lg-7"><div class="row g-4">
     <div class="col-sm-6" v-for="v in valeurs" :key="v.t"><div class="d-flex gap-3">
      <div class="ico"><i :class="'bi '+v.i"></i></div><div><h3 class="h5 mb-1">{{v.t}}</h3><p class="text-muted mb-0">{{v.d}}</p></div></div></div>
    </div></div>
   </div>
  </div>
 </section>

 <section class="band">
  <div class="container text-center">
   <h2>Une question ? Un projet ?</h2>
   <p class="mx-auto mb-4">Appelez-nous ou écrivez-nous sur WhatsApp, nous vous répondons avec plaisir.</p>
   <a class="btn btn-light btn-lg fw-bold me-2 mb-2" href="tel:+237697096703"><i class="bi bi-telephone me-2"></i>697 09 67 03</a>
   <a class="btn btn-outline-light btn-lg fw-bold mb-2" :href="wa()" target="_blank" rel="noopener"><i class="bi bi-whatsapp me-2"></i>WhatsApp</a>
  </div>
 </section>
</template>
