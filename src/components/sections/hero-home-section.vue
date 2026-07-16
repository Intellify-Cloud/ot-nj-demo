<script setup lang="ts">
// Home-page hero. Full-bleed rounded card, JTM-style: left-aligned uppercase
// headline, trust-line subheading, short body, single CTA, and a light
// stats/trust bar. The staggered mount reveal is driven by the CSS
// `hero-rise` keyframes in assets/theme.css. The -mt-[126px] pulls the card up
// behind the floating sticky nav (nav wrapper pt-[46px] + bar h-20 = 126px).
import { siteText } from "../../content/siteText";

const hero = siteText.hero;
</script>

<template>
  <section class="relative -mt-[126px] w-full px-4 pt-3 md:px-6">
    <div
      class="relative mx-auto flex h-[85vh] min-h-[700px] w-full max-w-[95vw] items-center overflow-hidden rounded-3xl"
    >
      <!-- Background image; anchored to the top of the photo so heads aren't cropped -->
      <div
        class="hero-bg absolute inset-0 z-0 bg-cover bg-top bg-no-repeat"
        :style="{ backgroundImage: `url('${hero.image}')` }"
        role="img"
        :aria-label="hero.imageAlt"
      ></div>

      <!-- Overlay for text readability, heavier on the left where the copy sits -->
      <div
        class="absolute inset-0 z-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20"
        aria-hidden="true"
      ></div>

      <!-- Left-aligned content -->
      <div
        class="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-start px-margin-mobile pt-[126px] md:px-margin-desktop"
      >
        <h1
          class="hero-rise d1 hero-shadow max-w-3xl font-headline-xl text-headline-lg-mobile uppercase text-white md:text-headline-xl"
        >
          {{ hero.heading }}
        </h1>
        <p
          class="hero-rise d1 hero-shadow mt-4 font-headline-md text-lg font-bold uppercase tracking-wide text-white md:text-headline-md"
        >
          {{ hero.subheading }}
        </p>
        <p class="hero-rise d2 mt-6 max-w-xl font-body-lg text-body-md leading-7 text-white/90 md:text-body-lg md:leading-8">
          {{ hero.body }}
        </p>
        <div class="hero-rise d3 mt-8">
          <a
            :href="hero.ctaHref"
            class="inline-block rounded-lg bg-primary px-8 py-4 font-semibold text-on-primary shadow-soft transition-[opacity,transform] hover:opacity-90 active:scale-95"
          >
            {{ hero.cta }}
          </a>
        </div>

        <!-- Stats / trust bar -->
        <div
          v-if="hero.stats.length"
          class="hero-rise d3 mt-14 flex w-full max-w-2xl flex-wrap items-center gap-x-12 gap-y-6 rounded-xl border brass-border bg-surface px-8 py-6 shadow-soft"
        >
          <div v-for="stat in hero.stats" :key="stat.value" class="flex flex-col">
            <span class="font-headline-md text-headline-md uppercase text-on-surface">
              {{ stat.value }}
            </span>
            <span class="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              {{ stat.label }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-shadow {
  text-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
}

/* On phones, shift the hero image 15% to the left (show more of its right side),
   still anchored to the top so heads aren't cropped */
@media (max-width: 767px) {
  .hero-bg {
    background-position: 65% top;
  }
}
</style>
