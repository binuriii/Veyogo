<script setup>
import Icon from '../../Icon/Icon.vue';
import LeadForm from '../../LeadForm/LeadForm.vue';
import { useFormContent } from './FormContent.js';
const { p, k } = useFormContent();
</script>

<template>
  <section class="section soft">
    <div class="container form-layout">
      <div data-reveal>
        <span class="eyebrow">NEXT STEPS</span>
        <h2>{{k==='free-trial'?'From idea to online.':k==='book-a-demo'?'See the tools in action.':k==='login'?'Your Veyogo workspace.':'Let’s talk.'}}</h2>
        <div v-if="k==='contact-us'">
          <p>Phone: <a href="tel:+94112000568">0112 000 568</a></p>
          <p>Office address, email and map need to be confirmed before launch.</p>
          <RouterLink to="/book-a-demo" class="text-link">Book a demo <Icon name="up"/></RouterLink>
        </div>
        <div v-else-if="k!=='login'" class="mini-steps"><span v-for="(s,i) in (k==='free-trial'?['Choose your product','Share your business details','Set up your branded website']:['Choose your product','Pick a preferred date and time','Explore website and business tools'])" :key="s"><b>0{{i+1}}</b>{{s}}</span></div>
      </div>
      <LeadForm :kind="k"/>
    </div>
  </section>
</template>
