
<script setup>
import {
    testimonialsContent as c,
    useTestimonials
} from './Testimonials.js';

import './Testimonials.css';

const {
    root,
    rail,
    trust,

    railVisible,
    trustActive,
    staticMode,

    cards,
    count,
    faces,

    shift,
    animate,
    digits
} = useTestimonials();
</script>

<template>
    <section
        ref="root"
        class="ts-sec"
        aria-labelledby="ts-title"
    >
        <!-- =================================
             SECTION HEADER
        ================================== -->

        <div class="ts__inner">
            <header class="ts__head">

                <!-- Heading -->

                <div>
                    <span class="ts__pill">
                        {{ c.tag }}
                    </span>

                    <h2
                        id="ts-title"
                        class="ts__title"
                    >
                        {{ c.title }}
                    </h2>
                </div>

                <!-- =========================
                     TRUST BLOCK
                ========================== -->

                <div
                    ref="trust"
                    class="ts-trust"
                    :class="{
                        'is-active': trustActive
                    }"
                >
                    <!-- Avatar group -->

                    <div
                        class="ts-trust__faces"
                        :aria-label="c.trust.label"
                    >
                        <div
                            class="ts-trust__window"
                            :style="{
                                '--vis': c.trust.visible
                            }"
                        >
                            <!-- Animated avatar strip -->

                            <ul
                                class="ts-trust__strip"
                                :class="{
                                    'is-still': !animate
                                }"
                                :style="{
                                    transform: `translateX(calc(var(--pitch) * ${-shift}))`
                                }"
                            >
                                <li
                                    v-for="(a, i) in faces"
                                    :key="i"
                                    :class="{
                                        'has-img': a.image
                                    }"
                                    :data-tone="
                                        i % c.trust.avatars.length
                                    "
                                    :title="a.name"
                                    :aria-hidden="
                                        i >= c.trust.avatars.length
                                            ? 'true'
                                            : null
                                    "
                                >
                                    <img
                                        v-if="a.image"
                                        :src="a.image"
                                        :alt="a.name"
                                        width="40"
                                        height="40"
                                        loading="lazy"
                                        decoding="async"
                                        fetchpriority="low"
                                        draggable="false"
                                    />

                                    <span v-else>
                                        {{ a.letter }}
                                    </span>
                                </li>
                            </ul>
                        </div>

                        <!-- Animated number counter -->

                        <b class="ts-count">
                            <span class="ts-count__plus">
                                +
                            </span>

                            <span
                                v-for="(d, i) in digits"
                                :key="digits.length - i"
                                class="ts-count__reel"
                                :aria-label="String(d)"
                            >
                                <span
                                    class="ts-count__col"
                                    :style="{
                                        transform: `translateY(${-d}em)`
                                    }"
                                    aria-hidden="true"
                                >
                                    <i
                                        v-for="k in 10"
                                        :key="k"
                                    >
                                        {{ k - 1 }}
                                    </i>
                                </span>
                            </span>
                        </b>
                    </div>

                    <!-- Trust stars -->

                    <div
                        class="ts-trust__stars"
                        role="img"
                        :aria-label="
                            `${c.trust.stars} out of 5 stars`
                        "
                    >
                        <svg
                            v-for="n in c.trust.stars"
                            :key="n"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 2.2l2.9 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17l-6 3.3 1.3-6.6L2.4 9.1l6.7-.8z"
                            />
                        </svg>
                    </div>

                    <!-- Trust description -->

                    <p class="ts-trust__label">
                        {{ c.trust.label }}
                    </p>
                </div>
            </header>
        </div>

        <!-- =================================
             OPTIMIZED TESTIMONIAL MARQUEE
        ================================== -->

        <div
            ref="rail"
            class="ts-rail"
            :class="{
                'is-visible': railVisible,
                'is-static': staticMode
            }"
            :tabindex="
                staticMode ? 0 : undefined
            "
            :role="
                staticMode ? 'region' : undefined
            "
            :aria-label="
                staticMode
                    ? 'Veyogo testimonials'
                    : undefined
            "
        >
            <ul class="ts-rail__track">
                <li
                    v-for="(card, i) in cards"
                    :key="i"
                    class="ts-card"
                    :data-tone="card.tone"
                    :aria-hidden="
                        i >= count ? 'true' : null
                    "
                >
                    <!-- Card background image -->

                    <img
                        v-if="card.image"
                        class="ts-card__img"
                        :src="card.image"
                        alt=""
                        loading="lazy"
                        decoding="async"
                        fetchpriority="low"
                        draggable="false"
                    />

                    <!-- Card header -->

                    <p class="ts-card__who">
                        <strong class="ts-card__name">
                            {{ card.name }}
                        </strong>

                        <i class="ts-card__dash">
                            -
                        </i>

                        <span class="ts-card__role">
                            {{ card.role }}
                        </span>
                    </p>

                    <!-- Card content -->

                    <div class="ts-card__body">
                        <b
                            v-if="card.stat"
                            class="ts-card__stat"
                        >
                            {{ card.stat }}
                        </b>

                        <p class="ts-card__text">
                            {{ card.text }}
                        </p>
                    </div>
                </li>
            </ul>
        </div>
    </section>
</template>
