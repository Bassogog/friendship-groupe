<script setup>
import { reactive } from 'vue'
import { sujets } from '@/data/site'
import { waMessage } from '@/utils/contact'

const f = reactive({ nom: '', tel: '', sujet: sujets[0], msg: '' })

function send() {
  const t = `Bonjour, je suis ${f.nom}${f.tel ? ' (' + f.tel + ')' : ''}. Sujet : ${f.sujet}. ${f.msg}`
  window.open(waMessage(t), '_blank', 'noopener')
}
</script>

<template>
<div class="ph" style="--accent:var(--gold);--ac-ink:var(--navy)"><div class="container"><span class="badge-p">Contact</span><h1>Contactez-nous.</h1><p>Inscription, tarifs, horaires ou partenariat : écrivez-nous, le message arrive directement sur WhatsApp.</p></div></div>
 <section><div class="container"><div class="row g-5">
  <div class="col-lg-7"><form class="box" @submit.prevent="send">
   <div class="row g-3">
    <div class="col-md-6"><label class="form-label fw-bold" for="n">Nom complet</label><input id="n" class="form-control" v-model.trim="f.nom" required></div>
    <div class="col-md-6"><label class="form-label fw-bold" for="t">Téléphone</label><input id="t" class="form-control" v-model.trim="f.tel" type="tel"></div>
    <div class="col-12"><label class="form-label fw-bold" for="s">Votre demande concerne</label>
     <select id="s" class="form-select" v-model="f.sujet"><option v-for="s in sujets" :key="s">{{s}}</option></select></div>
    <div class="col-12"><label class="form-label fw-bold" for="m">Message</label><textarea id="m" rows="5" class="form-control" v-model.trim="f.msg" required></textarea></div>
    <div class="col-12"><button class="btn btn-fr btn-lg"><i class="bi bi-whatsapp me-2"></i>Envoyer par WhatsApp</button></div>
   </div></form></div>
  <div class="col-lg-5 d-grid gap-3 align-content-start">
   <div class="box"><h3 class="h5"><i class="bi bi-geo-alt-fill me-2 text-success"></i>Adresse</h3><p class="mb-0">Emombo, Yaoundé, Cameroun</p></div>
   <div class="box"><h3 class="h5"><i class="bi bi-telephone-fill me-2 text-success"></i>Téléphone et WhatsApp</h3>
    <p class="mb-0"><a href="tel:+237697096703">697 09 67 03</a> · <a href="tel:+237653519014">653 51 90 14</a></p></div>
   <div class="box"><h3 class="h5"><i class="bi bi-envelope-fill me-2 text-success"></i>E-mail (devis BTP)</h3><p class="mb-0"><a href="mailto:deffotongfo@gmail.com">deffotongfo@gmail.com</a></p></div>
   <div class="box"><h3 class="h5"><i class="bi bi-clock-fill me-2 text-success"></i>Horaires</h3><p class="mb-0">Variables selon le pôle. Consultez la page de chaque pôle ou appelez-nous.</p></div>
  </div>
 </div></div></section>
</template>
