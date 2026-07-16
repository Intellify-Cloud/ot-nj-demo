<script setup lang="ts">
// Contact CTA over a de-saturated map background. Holds the #contact anchor.
import { siteText } from "../../content/siteText";

const contact = siteText.contact;
</script>

<template>
  <section id="contact" class="relative h-[400px]">
    <!-- Map background -->
    <div class="absolute inset-0 bg-surface-container">
      <div
        class="h-full w-full bg-cover bg-center grayscale contrast-75"
        :style="{ backgroundImage: `url('${contact.mapImage}')` }"
        role="img"
        :aria-label="contact.mapImageAlt"
      ></div>
    </div>

    <div class="absolute inset-0 flex items-center justify-center bg-primary/20">
      <div
        class="mx-margin-mobile max-w-md rounded-xl border border-secondary/20 bg-surface/95 p-6 text-center shadow-soft backdrop-blur-md sm:p-10"
      >
        <h3 class="mb-4 font-headline-md text-headline-md text-primary">{{ contact.heading }}</h3>
        <p class="mb-6 font-body-md text-body-md text-on-surface-variant">{{ contact.address }}</p>
        <button class="rounded-full bg-secondary px-8 py-3 font-bold text-on-secondary shadow-soft hover:opacity-90">
          {{ contact.cta }}
        </button>
      </div>
    </div>
  </section>
</template>
