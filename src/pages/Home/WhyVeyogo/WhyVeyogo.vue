
<script setup>
import {
    whyContent as c,
    useWhy
} from './WhyVeyogo.js';

import './WhyVeyogo.css';

const {
    rail,
    visible,
    staticMode,
    slides,
    count
} = useWhy();
</script>

<template>
    <section
        class="wv"
        aria-labelledby="wv-title"
    >
        <!-- =================================
             SECTION CONTENT
        ================================== -->

        <div class="wv__inner">
            <header class="wv__head">

                <!-- Introduction -->

                <div class="wv__intro">
                    <span class="wv__pill">
                        {{ c.tag }}
                    </span>

                    <h2
                        id="wv-title"
                        class="wv__title"
                    >
                        {{ c.title }}
                    </h2>

                    <p class="wv__text">
                        {{ c.intro }}
                    </p>
                </div>

                <!-- Feature Grid -->

                <ul class="wv__features">
                    <li
                        v-for="f in c.features"
                        :key="f.title"
                        class="wv-feature"
                    >
                        <!-- Feature Icon -->

                        <span
                            class="wv-feature__icon"
                            aria-hidden="true"
                        >
                            <svg viewBox="0 0 24 24">
                                <path
                                    v-for="(d, n) in f.icon"
                                    :key="n"
                                    :d="d"
                                />
                            </svg>
                        </span>

                        <!-- Feature Title -->

                        <h3 class="wv-feature__title">
                            {{ f.title }}
                        </h3>

                        <!-- Feature Description -->

                        <p class="wv-feature__text">
                            {{ f.text }}
                        </p>
                    </li>
                </ul>

            </header>
        </div>

        <!-- =================================
             OPTIMIZED IMAGE MARQUEE
        ================================== -->

        <div
            ref="rail"
            class="wv-rail"
            :class="{
                'is-visible': visible,
                'is-static': staticMode
            }"
            :tabindex="staticMode ? 0 : undefined"
            :role="staticMode ? 'region' : undefined"
            :aria-label="staticMode ? 'Veyogo image gallery' : undefined"
        >
            <ul class="wv-rail__track">
                <li
                    v-for="(s, i) in slides"
                    :key="i"
                    class="wv-shot"
                    :class="`is-${s.size}`"
                    :data-tone="s.tone"
                    :aria-hidden="i >= count ? 'true' : null"
                >
                    <img
                        v-if="s.image"
                        :src="s.image"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        fetchpriority="low"
                        draggable="false"
                    />
                </li>
            </ul>
        </div>
    </section>
</template>
