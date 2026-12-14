<script setup>
import { launchContent as c } from './LaunchBanner.js';
import './LaunchBanner.css';

const b = c.banner;
</script>

<template>
    <section class="lb" aria-labelledby="lb-title">

        <div class="lb__inner">

            <!-- Section heading -->

            <header class="lb__head">

                <span class="lb__pill">
                    {{ c.tag }}
                </span>

                <h2 id="lb-title">
                    {{ c.title }}
                </h2>

            </header>

            <!-- Main layout -->

            <div class="lb-banner">

                <!-- Left portrait image -->

                <figure class="lb-banner__photo">

                    <img
                        v-if="b.image"
                        :src="b.image"
                        :alt="b.imageAlt"
                        loading="lazy"
                        decoding="async"
                    />

                    <!-- Decorative corner lines -->

                    <span class="lb-corner lb-corner--tl"></span>
                    <span class="lb-corner lb-corner--tr"></span>
                    <span class="lb-corner lb-corner--bl"></span>
                    <span class="lb-corner lb-corner--br"></span>

                </figure>

                <!-- Right side -->

                <div class="lb-banner__right">

                    <!-- Introductory paragraph -->

                    <div class="lb-banner__copy">

                        <p>{{ b.description }}</p>

                    </div>

                    <!-- Two bottom cards -->

                    <div class="lb-banner__cards">

                        <!-- Information card -->

                        <article class="lb-insight">

                            <div class="lb-insight__header">

                                <span>
                                    {{ b.insight.label }}
                                </span>


                            </div>

                            <!-- Information content -->

                            <div class="lb-insight__body">

                                <div class="lb-insight__value">

                                    {{ b.insight.value }}

                                    <span>
                                        {{ b.insight.highlight }}
                                    </span>

                                </div>

                                <p>
                                    {{ b.insight.description }}
                                </p>

                            </div>

                            <!-- CTA button -->

                            <RouterLink
                                class="lb-banner__btn"
                                :to="b.insight.ctaHref"
                            >
                                {{ b.insight.cta }}
                            </RouterLink>

                        </article>

                        <!-- Feature image card -->

                        <article class="lb-feature">

                            <div class="lb-feature__image">

                                <img
                                    v-if="b.feature.image"
                                    :src="b.feature.image"
                                    :alt="b.feature.imageAlt"
                                    loading="lazy"
                                    decoding="async"
                                />

                                <div class="lb-feature__overlay"></div>

                                <div class="lb-feature__content">

                                    <h3>
                                        {{ b.feature.title }}
                                    </h3>

                                    <p>
                                        {{ b.feature.description }}
                                    </p>

                                </div>

                            </div>

                        </article>

                    </div>

                </div>

            </div>

        </div>

    </section>
</template>