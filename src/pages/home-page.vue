<script setup lang="ts">
import HeroHomeSection from "../components/sections/hero-home-section.vue";
import ServicesSection from "../components/sections/services-section.vue";
import ApproachSection from "../components/sections/approach-section.vue";
// "Meet Neha" about section hidden for now — re-import and re-add below to restore.
// import AboutSection from "../components/sections/about-section.vue";
import ExperienceSection from "../components/sections/experience-section.vue";
import TestimonialsSection from "../components/sections/testimonials-section.vue";
import FaqSection from "../components/sections/faq-section.vue";
import ContactSection from "../components/sections/contact-section.vue";
</script>

<template>
  <div>
    <HeroHomeSection />
    <ServicesSection />
    <ApproachSection />
    <ExperienceSection />
    <TestimonialsSection />
    <FaqSection />
    <ContactSection />
  </div>
</template>
