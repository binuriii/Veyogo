<script setup>
import car from '../../assets/shared/car.svg';
import Icon from '../Icon/Icon.vue';
import { componentProps, usePreview } from './Preview.js';
const props = defineProps(componentProps);
const { graphId, tab, labels, rows, values } = usePreview(props);
</script>

<template>
  <div :class="['preview',type,mode]" aria-label="Illustrative software preview">
    <div class="browser"><span class="window-dots"><i/><i/><i/></span><span>{{mode==='store'?'Your branded website':'Veyogo workspace'}}</span><span class="demo-label">Demo UI</span></div>
    <div v-if="mode==='store'" class="store-preview">
      <div class="store-nav"><strong>{{type==='parts'?'PARTS / CO':type==='market'?'AUTO / MARKET':'MOTOR / STUDIO'}}</strong><span>Browse &nbsp; About &nbsp; Contact</span></div>
      <div class="store-hero">
        <div>
          <small>YOUR BRAND. YOUR WAY.</small>
          <h3>{{type==='parts'?'Find the right part.':'Find your next drive.'}}</h3>
          <span class="store-button">Explore collection →</span>
        </div>
        <img v-if="type!=='parts'" :src="car" alt="Illustrative vehicle"/>
        <div v-else class="part-art"><Icon name="parts" :size="100"/></div>
      </div>
      <div class="store-filter"><span>{{type==='parts'?'Make':'Vehicle type'}}</span><span>Brand</span><span>Model</span><span>{{type==='parts'?'Year':'Price'}}</span><span class="filter-action">Search</span></div>
      <div class="store-cards">
        <div v-for="r in rows" :key="r[0]">
          <div class="store-thumb">
            <img v-if="type!=='parts'" :src="car" alt=""/>
            <Icon v-else name="parts" :size="34"/>
          </div>
          <strong>{{r[0]}}</strong>
          <small>{{r[1]}}</small>
        </div>
      </div>
    </div>
    <div v-else class="dash">
      <aside class="dash-side"><span class="dash-logo">V<span> / </span></span><span v-for="i in ['grid','car','users','chart','file']" :key="i" class="dash-icon"><Icon :name="i" :size="17"/></span></aside>
      <div class="dash-body">
        <div class="dash-top">
          <div>
            <small>YOUR WORKSPACE</small>
            <h3>{{feature||'Overview'}}</h3>
          </div>
          <span class="dash-user">V</span>
        </div>
        <div class="dash-tabs">
          <button v-for="(l,i) in labels" :key="l" :class="{selected:tab===i}" @click="tab=i">{{l}}</button>
        </div>
        <div class="dash-stats">
          <div v-for="(v,i) in values" :key="i"><small>{{labels[i]}}</small><strong>{{v}}</strong><span>Demo data</span></div>
        </div>
        <div v-if="tab!==1" class="dash-chart">
          <div><strong>Activity overview</strong><small>Illustrative trend</small></div>
          <svg viewBox="0 0 330 85" preserveAspectRatio="none">
            <defs>
              <linearGradient :id="graphId" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--teal-50)" stop-opacity=".45"/><stop offset="1" stop-color="var(--teal-50)" stop-opacity="0"/></linearGradient>
            </defs>
            <path d="M0 72 C30 75 40 33 65 47 S110 66 132 36 S172 52 195 24 S235 40 260 19 S303 37 330 7 V85 H0Z" :fill="`url(#${graphId})`"/>
            <path d="M0 72 C30 75 40 33 65 47 S110 66 132 36 S172 52 195 24 S235 40 260 19 S303 37 330 7" fill="none" stroke="var(--car-teal)" stroke-width="3"/>
          </svg>
        </div>
        <div class="dash-table">
          <div class="dash-table-title"><strong>{{tab===1?'Recent activity':'Latest listings'}}</strong><span>View all →</span></div>
          <div v-for="r in rows" :key="r[0]" class="dash-row">
            <span class="row-icon"><Icon :name="type==='parts'?'parts':type==='market'?'users':'car'" :size="16"/></span>
            <div><strong>{{r[0]}}</strong><small>{{r[1]}}</small></div>
            <span class="status">{{r[2]}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
