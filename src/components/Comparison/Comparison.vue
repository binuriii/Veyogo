<script setup>
import Icon from '../Icon/Icon.vue';
import { useComparison } from './Comparison.js';
const { rows } = useComparison();
</script>

<template>
  <div class="compare-scroll" data-reveal>
    <table class="compare">
      <thead>
        <tr>
          <th>What matters</th>
          <th>Traditional web development</th>
          <th>Veyogo</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r[0]">
          <th>{{r[0]}}</th>
          <td>{{r[1]}}</td>
          <td><Icon name="check" :size="19"/> {{r[2]}}</td>
        </tr>
      </tbody>
    </table>
    <p class="fineprint">General comparison; individual development providers and product plans vary.</p>
  </div>
</template>
