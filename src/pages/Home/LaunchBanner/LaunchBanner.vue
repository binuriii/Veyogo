<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { launchContent as c } from './LaunchBanner.js';
import './LaunchBanner.css';

const b = c.banner;

const root = ref(null);
const armed = ref(false); // hidden start-state only applies once JS is running
const seen = ref(false);  // plays the animation
let io;

onMounted(async () => {
  if (!('IntersectionObserver' in window)) return; // no animation, content stays visible

  armed.value = true;
  await nextTick(); // make sure the hidden state is rendered first

  io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        seen.value = true;
        io.disconnect();
      }
    },
    { threshold: 0, rootMargin: '0px 0px -10% 0px' }
  );
  io.observe(root.value);
});

onBeforeUnmount(() => io && io.disconnect());
</script>

<template>
  <section
    ref="root"
    class="lb"
    :class="{ 'is-armed': armed, 'is-in': seen }"
    aria-labelledby="lb-title"
  >
    <div class="lb__inner">
      <header class="lb__head">
        <span class="lb__pill" data-reveal style="--d:0s">{{ c.tag }}</span>
        <h2 id="lb-title" data-reveal style="--d:.1s">{{ c.title }}</h2>
      </header>

      <div class="lb-frame">
        <div class="lb-banner">
          <figure class="lb-banner__photo" data-reveal style="--d:.2s">
            <img v-if="b.image" :src="b.image" :alt="b.imageAlt" loading="lazy" decoding="async" />
          </figure>

          <div class="lb-banner__copy">
            <h3>
              <span class="lb-line" data-reveal style="--d:.3s">
                <span>{{ b.lines[0] }}</span>
                <small>{{ b.noteTop }}</small>
              </span>
              <span class="lb-line" data-reveal style="--d:.4s">
                <span>{{ b.lines[1] }}</span>
              </span>
              <span class="lb-line is-last" data-reveal style="--d:.5s">
                <small>{{ b.noteBottom }}</small>
                <span>{{ b.lines[2] }}</span>
              </span>
            </h3>
          </div>

          <div class="lb-banner__badge" data-reveal style="--d:.6s">
            <strong>{{ b.badge.big }}</strong>
            <small>{{ b.badge.small }}</small>
          </div>

          <RouterLink class="lb-banner__btn" :to="b.ctaHref" data-reveal style="--d:.7s">
            {{ b.cta }}
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>