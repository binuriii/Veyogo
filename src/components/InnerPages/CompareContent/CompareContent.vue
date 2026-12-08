<script setup>
import Comparison from '../../Comparison/Comparison.vue';
import { useCompareContent } from './CompareContent.js';
const { p } = useCompareContent();
</script>

<template>
  <section class="section">
    <div class="container">
      <Comparison/>
      <div class="three-grid spaced">
        <article v-for="b in [['Custom development','Build your own automotive website and tools from scratch.'],['General store builders','General-purpose stores may require automotive-specific integrations.'],['Marketplaces only','List vehicles on someone else’s platform rather than building your own brand.']]" :key="b[0]" class="clean-card">
          <h3>{{b[0]}}</h3>
          <p>{{b[1]}}</p>
        </article>
      </div>
    </div>
  </section>
</template>
