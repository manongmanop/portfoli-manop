<template>
  <div class="winter-portfolio" :data-theme="theme">
    <!-- Subtle Atmospheric Gradients -->
    <div class="winter-ambient-bg" aria-hidden="true"></div>

    <!-- Subtle Snowfall Canvas -->
    <SnowCanvas :theme="theme" :enabled="snowEnabled" />

    <!-- Subtle Winter Cursor Interaction -->
    <WinterCursor />

    <!-- Frosted Glass Navigation Bar -->
    <WinterNavbar
      :items="navItems"
      :activeSection="activeSection"
      :scrollProgress="scrollProgress"
      :theme="theme"
      :snowEnabled="snowEnabled"
      @toggle-theme="toggleTheme"
      @toggle-snow="snowEnabled = !snowEnabled"
    />

    <!-- Single-Page Sections -->
    <main class="portfolio-main">
      <!-- 01. Hero / Home -->
      <HeroSection :hero="heroData" />

      <!-- 02. About Me -->
      <AboutSection :about="aboutData" />

      <!-- Mandatory 1. My Journey — Career & Development Timeline -->
      <JourneySection :journey="journeyData" />

      <!-- 03. Education -->
      <EducationSection :education="educationData" />

      <!-- 04. Skills & Mandatory 2. Technology I Work With -->
      <TechStackSection
        :categories="techCategories"
        :items="techStackItems"
      />

      <!-- 05. Projects -->
      <ProjectsSection :projects="projectsData" />

      <!-- 06. Training In INET & Mandatory 3. Learning Journey in INET -->
      <TrainingSection :training="trainingData" />

      <!-- 07. Contact & Footer -->
      <ContactFooterSection :contact="contactData" />
    </main>

    <!-- Floating Back-to-Top Crystal Button -->
    <BackToTop />
  </div>
</template>

<script>
import {
  navItems,
  heroData,
  aboutData,
  journeyData,
  educationData,
  techCategories,
  techStackItems,
  projectsData,
  trainingData,
  contactData
} from '@/data/portfolioData'

import SnowCanvas from '@/components/winter/SnowCanvas.vue'
import WinterCursor from '@/components/winter/WinterCursor.vue'
import WinterNavbar from '@/components/winter/WinterNavbar.vue'
import HeroSection from '@/components/winter/HeroSection.vue'
import AboutSection from '@/components/winter/AboutSection.vue'
import JourneySection from '@/components/winter/JourneySection.vue'
import EducationSection from '@/components/winter/EducationSection.vue'
import TechStackSection from '@/components/winter/TechStackSection.vue'
import ProjectsSection from '@/components/winter/ProjectsSection.vue'
import TrainingSection from '@/components/winter/TrainingSection.vue'
import ContactFooterSection from '@/components/winter/ContactFooterSection.vue'
import BackToTop from '@/components/winter/BackToTop.vue'

export default {
  name: 'HomeView',
  components: {
    SnowCanvas,
    WinterCursor,
    WinterNavbar,
    HeroSection,
    AboutSection,
    JourneySection,
    EducationSection,
    TechStackSection,
    ProjectsSection,
    TrainingSection,
    ContactFooterSection,
    BackToTop
  },
  data() {
    return {
      navItems,
      heroData,
      aboutData,
      journeyData,
      educationData,
      techCategories,
      techStackItems,
      projectsData,
      trainingData,
      contactData,
      theme: 'arctic-light',
      snowEnabled: true,
      activeSection: 'home',
      scrollProgress: 0,
      sectionOrder: ['home', 'about', 'journey', 'education', 'skills', 'projects', 'training', 'contact']
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
    this.handleScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    toggleTheme() {
      this.theme = this.theme === 'arctic-light' ? 'arctic-night' : 'arctic-light'
    },
    handleScroll() {
      const doc = document.documentElement
      const scrollTop = window.scrollY || doc.scrollTop || 0
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      this.scrollProgress = Math.min(100, Math.round((scrollTop / maxScroll) * 100))

      const probeY = scrollTop + 180
      let current = 'home'
      for (let i = 0; i < this.sectionOrder.length; i += 1) {
        const id = this.sectionOrder[i]
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probeY) {
          // Map journey highlight smoothly to about or keep nav accurate
          current = id === 'journey' ? 'about' : id
        }
      }
      this.activeSection = current
    }
  }
}
</script>

<style scoped>
.winter-portfolio {
  position: relative;
  min-height: 100vh;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  transition: background-color var(--transition-base), color var(--transition-base);
}

.winter-ambient-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(900px 540px at 8% 6%, rgba(220, 234, 245, 0.72), transparent 65%),
    radial-gradient(760px 520px at 92% 24%, rgba(169, 197, 220, 0.3), transparent 62%),
    radial-gradient(820px 600px at 50% 82%, rgba(220, 234, 245, 0.5), transparent 70%);
}

[data-theme="arctic-night"] .winter-ambient-bg {
  background:
    radial-gradient(900px 540px at 8% 6%, rgba(102, 136, 168, 0.2), transparent 65%),
    radial-gradient(760px 520px at 92% 24%, rgba(169, 197, 220, 0.12), transparent 62%),
    radial-gradient(820px 600px at 50% 82%, rgba(37, 59, 85, 0.45), transparent 70%);
}

.portfolio-main {
  position: relative;
  z-index: 2;
}
</style>
