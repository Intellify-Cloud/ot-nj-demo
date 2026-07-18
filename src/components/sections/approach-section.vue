<script setup lang="ts">
// "Our Approach" — the calm pathway to progress. Full-bleed image panel
// beside the numbered step cards. Holds the #approach anchor.
import { siteText } from "../../content/siteText";

const steps = siteText.steps;
</script>

<template>
  <section id="approach" v-reveal class="px-3 py-stack-lg md:px-4">
    <div class="mx-auto max-w-container-max overflow-hidden rounded-3xl bg-primary">
      <div class="grid min-h-[680px] grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]">
        <div class="relative flex min-h-[520px] items-end overflow-hidden p-6 sm:p-10 lg:min-h-full">
          <div
            class="absolute inset-0 bg-cover bg-center"
            :style="{ backgroundImage: `url('${steps.image}')` }"
            role="img"
            :aria-label="steps.imageAlt"
          ></div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/40"></div>

          <div class="relative z-10 max-w-xl text-white">
            <span class="mb-4 block font-label-md text-label-md uppercase tracking-[0.2em] text-primary-fixed">
              {{ steps.eyebrow }}
            </span>
            <h2 class="font-headline-xl text-headline-lg-mobile uppercase md:text-[48px] md:leading-[56px]">
              {{ steps.heading }}
            </h2>
            <p class="mt-6 font-body-lg text-body-md leading-7 text-white/90 md:text-body-lg md:leading-8">
              {{ steps.body }}
            </p>
            <a
              :href="steps.ctaHref"
              class="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-surface px-6 font-body-sm text-sm font-bold text-primary shadow-soft transition-[opacity,transform] hover:opacity-90 active:scale-95"
            >
              {{ steps.cta }}
            </a>
          </div>
        </div>

        <div class="bg-surface-container-low px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
          <div class="flex h-full flex-col justify-center gap-4">
            <article
              v-for="step in steps.items"
              :key="step.number"
              class="glass-edge-grey group relative overflow-hidden rounded-lg bg-surface-container-high p-5 shadow-soft transition-transform hover:-translate-y-1 sm:p-6"
            >
              <div class="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start">
                <div class="flex items-center gap-3 sm:block">
                  <div
                    class="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary transition-colors group-hover:bg-secondary"
                  >
                    <span class="material-symbols-outlined text-[22px]">{{ step.icon }}</span>
                  </div>
                  <span class="font-headline-md text-headline-md text-secondary sm:mt-5 sm:block">
                    {{ step.number }}
                  </span>
                </div>

                <div>
                  <span class="mb-2 block font-label-md text-label-md uppercase text-secondary">
                    {{ steps.label }} {{ step.number }}
                  </span>
                  <h3 class="font-headline-md text-headline-md text-primary">
                    {{ step.title }}
                  </h3>
                  <p class="mt-3 font-body-sm text-body-sm leading-6 text-on-surface-variant">
                    {{ step.description }}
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
