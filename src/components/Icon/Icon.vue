<script setup>
import { componentProps, useIcon } from './Icon.js';
defineProps(componentProps);
const { paths } = useIcon();
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]||paths.arrow"/></svg>
</template>
