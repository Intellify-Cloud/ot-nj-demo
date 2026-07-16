<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import SmartLink from "../SmartLink.vue";
import { navigation } from "../../content/navigation";
import { siteText } from "../../content/siteText";

const mobileOpen = ref(false);
</script>

<template>
  <!-- Floating rounded bar over the hero, JTM-style. The transparent wrapper
       keeps the bar inset from the viewport edges while it sticks on scroll. -->
  <header class="sticky top-0 z-50 px-4 pt-[46px] md:px-6">
    <nav
      class="mx-auto flex h-20 max-w-container-max items-center justify-between rounded-xl border brass-border bg-surface px-5 shadow-soft md:px-8"
    >
      <RouterLink
        to="/"
        class="flex flex-col leading-tight"
        @click="mobileOpen = false"
      >
        <span class="font-headline-md text-lg font-bold tracking-[0.18em] text-on-surface uppercase">
          {{ siteText.brand.name }}
        </span>
        <span class="text-[10px] font-semibold tracking-[0.32em] text-on-surface-variant uppercase">
          {{ siteText.brand.subtitle }}
        </span>
      </RouterLink>

      <div class="hidden items-center gap-8 md:flex">
        <SmartLink
          v-for="item in navigation.main"
          :key="item.label"
          :link="item.link"
          class="font-label-md text-label-md uppercase tracking-[0.15em] text-on-surface-variant transition-colors hover:text-primary first:text-primary"
        >
          {{ item.label }}
        </SmartLink>
      </div>

      <SmartLink
        :link="navigation.cta.link"
        class="hidden items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-on-primary shadow-soft transition-all duration-200 hover:opacity-90 active:scale-95 md:flex"
      >
        <span class="material-symbols-outlined text-[20px]">call</span>
        {{ navigation.cta.label }}
      </SmartLink>

      <!-- Mobile menu toggle -->
      <button
        class="flex h-11 w-11 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface-container md:hidden"
        :aria-expanded="mobileOpen"
        aria-controls="mobile-nav"
        :aria-label="mobileOpen ? siteText.ui.closeMenu : siteText.ui.openMenu"
        @click="mobileOpen = !mobileOpen"
      >
        <span class="material-symbols-outlined">{{ mobileOpen ? "close" : "menu" }}</span>
      </button>
    </nav>

    <!-- Mobile dropdown -->
    <div
      v-if="mobileOpen"
      id="mobile-nav"
      class="mx-auto mt-2 flex max-w-container-max flex-col gap-1 rounded-xl border brass-border bg-surface px-4 pb-5 pt-3 shadow-soft md:hidden"
    >
      <SmartLink
        v-for="item in navigation.main"
        :key="item.label"
        :link="item.link"
        class="rounded-lg px-3 py-3 font-label-md text-label-md uppercase tracking-[0.15em] text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary"
        @click="mobileOpen = false"
      >
        {{ item.label }}
      </SmartLink>
      <SmartLink
        :link="navigation.cta.link"
        class="mt-3 flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-on-primary transition-all duration-200 hover:opacity-90 active:scale-95"
        @click="mobileOpen = false"
      >
        <span class="material-symbols-outlined text-[20px]">call</span>
        {{ navigation.cta.label }}
      </SmartLink>
    </div>
  </header>
</template>
