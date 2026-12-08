<script setup>
import { products } from '../../data/content.js';
import Icon from '../Icon/Icon.vue';
import { componentProps, useLeadForm } from './LeadForm.js';
const props = defineProps(componentProps);
const { data, submitted, today, isLogin, isDemo, submit } = useLeadForm(props);
</script>

<template>
  <form class="lead-form" @submit.prevent="submit" data-reveal>
    <div class="form-title">
      <span class="symbol"><Icon :name="isLogin?'lock':'mail'"/></span>
      <h2>{{isLogin?'Welcome back':isDemo?'Choose your demo':'Tell us about yourself'}}</h2>
      <p>Preview form — no information is transmitted or stored.</p>
    </div>
    <label v-if="!isLogin">Product of interest<select v-model="data.product" required><option value="" disabled>Choose a product</option><option v-for="p in products" :key="p.id" :value="p.id">{{p.name}}</option></select></label>
    <div class="form-grid">
      <label v-if="!isLogin">Full name<input v-model="data.name" autocomplete="name" required placeholder="Your name"/></label>
      <label>Email address<input v-model="data.email" type="email" autocomplete="email" required placeholder="you@business.com"/></label>
      <label v-if="!isLogin">Phone number<input v-model="data.phone" type="tel" autocomplete="tel" required placeholder="Your phone number"/></label>
      <label v-if="!isLogin">Business name<input v-model="data.business" autocomplete="organization" required placeholder="Your business"/></label>
      <label v-if="isLogin">Password<input v-model="data.password" type="password" autocomplete="current-password" required placeholder="Password"/></label>
      <label v-if="isDemo">Preferred date<input v-model="data.date" type="date" :min="today" required/></label>
      <label v-if="isDemo">Preferred time<input v-model="data.time" type="time" required/></label>
    </div>
    <label v-if="kind==='contact-us'||kind==='reseller-program'">Message<textarea v-model="data.message" required rows="4" placeholder="How can we help?"/></label>
    <button class="btn primary" type="submit">{{isLogin?'Preview login':isDemo?'Preview demo request':kind==='free-trial'?'Preview free trial request':'Preview application'}} <Icon name="arrow" :size="18"/></button>
    <p v-if="submitted" class="form-notice" role="status">{{isLogin?'Login requires the live authentication service. No sign-in was attempted.':'Form validation complete. This demo does not send requests. Connect the approved Veyogo backend before launch.'}}</p>
    <RouterLink v-if="isLogin" to="/contact-us">Need to reset your password? Contact support.</RouterLink>
    <p class="fineprint" v-else>By continuing, review the <RouterLink to="/privacy-policy">privacy policy</RouterLink>. Do not enter sensitive data in this demo.</p>
  </form>
</template>
