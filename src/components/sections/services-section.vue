<script setup lang="ts">
import { siteText } from "../../content/siteText";

const services = siteText.services.items;
</script>

<template>
  <section id="services" v-reveal class="bg-surface-container-low py-20 md:py-24">
    <div class="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
      <div class="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div class="max-w-4xl">
          <p class="mb-5 font-label-md text-label-md uppercase text-secondary">{{ siteText.services.eyebrow }}</p>
          <h2 class="mb-4 font-headline-lg text-headline-lg text-primary md:text-[40px] md:leading-[48px]">
            {{ siteText.services.heading }}
          </h2>
          <p class="font-body-md text-body-md text-on-surface-variant md:max-w-3xl">
            {{ siteText.services.body }}
          </p>
        </div>

        <a
          class="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 font-body-sm text-sm font-bold text-on-primary shadow-soft transition-colors hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-surface-container-low"
          :href="siteText.services.ctaHref"
        >
          {{ siteText.services.cta }}
        </a>
      </div>

      <div class="grid grid-cols-1 gap-gutter sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="(service, i) in services"
          :key="service.title"
          class="service-card glass-edge group relative min-h-[360px] overflow-hidden rounded-lg bg-primary"
        >
          <div class="absolute inset-0" :class="`card-gradient-${i % 4}`"></div>

          <a
            :href="service.href"
            class="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-primary shadow-soft transition-transform group-hover:translate-x-1 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-black/20"
            :aria-label="`Enquire about ${service.title}`"
          >
            <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
          </a>

          <div class="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
            <h3 class="mb-3 font-headline-md text-[22px] font-bold leading-7">
              {{ service.title }}
            </h3>
            <p class="font-body-sm text-body-sm leading-6 text-white/90">
              {{ service.description }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Fully opaque per-card gradients from the brand palette, lighter at the top
   and deepening toward the bottom so the white copy stays legible */
.card-gradient-0 {
  background: linear-gradient(180deg, #7e2a6b 0%, #3b0d2c 100%);
}

.card-gradient-1 {
  background: linear-gradient(180deg, #c158a6 0%, #7e2a6b 100%);
}

.card-gradient-2 {
  background: linear-gradient(180deg, #ff86c8 0%, #c158a6 55%, #7e2a6b 100%);
}

.card-gradient-3 {
  background: linear-gradient(180deg, #fff1fa 0%, #ff86c8 40%, #3b0d2c 100%);
}

/* Layered plum shadow + inner highlight for depth; lifts on hover so the card pops */
.service-card {
  box-shadow:
    inset 0 1px 0 rgba(255, 241, 250, 0.35),
    0 4px 12px -4px rgba(59, 13, 44, 0.35),
    0 18px 40px -12px rgba(59, 13, 44, 0.3);
  transition: transform 300ms ease, box-shadow 300ms ease;
}

.service-card:hover {
  transform: translateY(-6px);
  box-shadow:
    inset 0 1px 0 rgba(255, 241, 250, 0.45),
    0 8px 18px -6px rgba(59, 13, 44, 0.45),
    0 30px 60px -14px rgba(126, 42, 107, 0.45);
}

@media (prefers-reduced-motion: reduce) {
  .service-card,
  .service-card:hover {
    transform: none;
    transition: none;
  }
}

</style>
