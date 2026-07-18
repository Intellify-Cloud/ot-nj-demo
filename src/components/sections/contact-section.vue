<script setup lang="ts">
// Contact CTA over a de-saturated map background. Holds the #contact anchor.
// The map layer is oversized and translated against scroll for a parallax
// drift; disabled when the user prefers reduced motion.
import { onBeforeUnmount, onMounted, ref } from "vue";
import { siteText } from "../../content/siteText";

const contact = siteText.contact;

const sectionEl = ref<HTMLElement | null>(null);
const mapEl = ref<HTMLElement | null>(null);

let rafId = 0;
let active = false;

const updateParallax = () => {
  rafId = 0;
  const section = sectionEl.value;
  const map = mapEl.value;
  if (!section || !map) return;

  const rect = section.getBoundingClientRect();
  // -1 when the section's centre is a full viewport below the viewport centre,
  // +1 when a full viewport above — 0 while centred on screen.
  const progress =
    (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
  const clamped = Math.max(-1, Math.min(1, progress));

  // The map layer is 40% taller than the section, so ±15% keeps it covering.
  map.style.transform = `translateY(${(-clamped * 15).toFixed(2)}%) scale(1.02)`;
};

const onScroll = () => {
  if (!rafId) rafId = requestAnimationFrame(updateParallax);
};

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  active = true;
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateParallax();
});

onBeforeUnmount(() => {
  if (!active) return;
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <section ref="sectionEl" id="contact" class="relative h-[480px] overflow-hidden md:h-[560px]">
    <!-- Map background — oversized and shifted by scroll for parallax depth -->
    <div class="absolute inset-0 bg-surface-container">
      <div
        ref="mapEl"
        class="absolute -top-[20%] left-0 h-[140%] w-full bg-cover bg-center grayscale contrast-75 will-change-transform"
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
