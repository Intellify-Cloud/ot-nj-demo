<script setup lang="ts">
import { siteText } from "../content/siteText";
</script>

<template>
  <section class="mx-auto max-w-3xl px-margin-mobile py-stack-lg md:px-margin-desktop">
    <h1 class="mb-6 font-headline-lg text-headline-lg text-primary">{{ siteText.pages.privacy.title }}</h1>
    <p class="mb-6 font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
      {{ siteText.pages.privacy.body }}
    </p>
    <p class="font-body-md text-body-md leading-relaxed text-on-surface-variant">
      {{ siteText.pages.privacy.note }}
    </p>
  </section>
</template>
