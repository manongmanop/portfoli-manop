<template>
  <section id="home" class="hero-section">
    <!-- Subtle Parallax Winter Atmosphere -->
    <div class="hero-backdrop" aria-hidden="true">
      <div class="glacial-orb orb-1" :style="orbParallax(0.03)"></div>
      <div class="glacial-orb orb-2" :style="orbParallax(-0.025)"></div>
      <svg class="ice-lattice" viewBox="0 0 800 500" fill="none">
        <path d="M0 380 Q220 310 420 360 T800 320" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" />
        <path d="M0 430 Q260 355 490 410 T800 375" stroke="currentColor" stroke-width="1" stroke-opacity="0.14" />
        <polygon points="640,70 675,105 640,140 605,105" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" />
        <polygon points="110,120 132,142 110,164 88,142" stroke="currentColor" stroke-width="1" stroke-opacity="0.18" />
      </svg>
    </div>

    <div class="section-container hero-grid">
      <!-- Left: Editorial Typography & CTAs -->
      <div class="hero-copy">
        <div class="hero-badge" v-reveal="{ delay: 40 }">
          <span class="badge-crystal"></span>
          <span>{{ hero.badge }}</span>
        </div>

        <p class="hero-greeting" v-reveal="{ delay: 100 }">Hello, I’m</p>
        <h1 class="hero-name" v-reveal="{ delay: 140 }">
          {{ hero.name }}
        </h1>
        <h2 class="hero-role" v-reveal="{ delay: 190 }">
          {{ hero.title }}
        </h2>

        <p class="hero-intro" v-reveal="{ delay: 240 }">
          {{ hero.intro }}
        </p>

        <div class="hero-ctas" v-reveal="{ delay: 300 }">
          <button
            type="button"
            class="btn-primary-winter"
            @click="scrollToSection('projects')"
          >
            <span>View My Projects</span>
            <span class="mdi mdi-arrow-right"></span>
          </button>

          <button
            type="button"
            class="btn-frost-winter"
            @click="scrollToSection('contact')"
          >
            <span>Contact Me</span>
            <span class="mdi mdi-email-outline"></span>
          </button>
        </div>

        <!-- Subtle Tech Labels -->
        <div class="hero-tech-strip" v-reveal="{ delay: 360 }">
          <span class="strip-label">Core Stack</span>
          <div class="tech-pill-row">
            <span
              v-for="tech in hero.floatingTechs"
              :key="tech"
              class="mini-tech-pill"
            >
              {{ tech }}
            </span>
          </div>
        </div>
      </div>

      <!-- Right: Frosted Glass Developer Portrait Frame -->
      <div
        class="hero-visual"
        v-reveal="{ variant: 'scale', delay: 180 }"
        @mousemove="onCardMove"
        @mouseleave="resetCardTilt"
      >
        <div class="portrait-stage" :style="portraitTiltStyle">
          <div class="frost-halo" aria-hidden="true"></div>

          <div class="portrait-card frost-card">
            <div class="portrait-frame">
              <img
                :src="profileImage"
                alt="Manop Vientiane — Junior Software Engineer"
                class="portrait-img"
              />
              <div class="portrait-frost-veil"></div>
            </div>

            <div class="portrait-caption">
              <div class="caption-main">
                <span class="caption-name">{{ hero.name }}</span>
                <span class="caption-sub">KKU · IT &amp; Innovation Intelligence</span>
              </div>
              <span class="caption-chip">
                <span class="mdi mdi-snowflake"></span>
                <span>2026</span>
              </span>
            </div>
          </div>

          <!-- Floating Ice-Glass Accent Chips -->
          <div class="floating-chip chip-top frost-card">
            <span class="mdi mdi-code-tags"></span>
            <span>Full-Stack Web</span>
          </div>

          <div class="floating-chip chip-bottom frost-card">
            <span class="mdi mdi-compass-rose"></span>
            <span>Junior Software Engineer</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll-Down Indicator -->
    <a
      href="#about"
      class="scroll-cue"
      aria-label="Scroll to About Me section"
      @click.prevent="scrollToSection('about')"
    >
      <span class="scroll-cue-text">Scroll to explore</span>
      <span class="scroll-mouse" aria-hidden="true">
        <span class="scroll-wheel"></span>
      </span>
    </a>
  </section>
</template>

<script>
import profileImage from '@/assets/Profile.png'

export default {
  name: 'HeroSection',
  props: {
    hero: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      profileImage,
      scrollY: 0,
      tiltX: 0,
      tiltY: 0
    }
  },
  computed: {
    portraitTiltStyle() {
      return {
        transform: `perspective(1000px) rotateX(${this.tiltX}deg) rotateY(${this.tiltY}deg)`
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true })
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll() {
      this.scrollY = Math.min(window.scrollY, 600)
    },
    orbParallax(factor) {
      return {
        transform: `translate3d(0, ${this.scrollY * factor}px, 0)`
      }
    },
    onCardMove(e) {
      const rect = e.currentTarget.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      this.tiltX = Number((-py * 6).toFixed(2))
      this.tiltY = Number((px * 6).toFixed(2))
    },
    resetCardTilt() {
      this.tiltX = 0
      this.tiltY = 0
    },
    scrollToSection(id) {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 7.5rem 1.5rem 4rem;
  overflow: hidden;
  z-index: 2;
}

.hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.glacial-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  will-change: transform;
}

.orb-1 {
  width: 520px;
  height: 520px;
  top: -120px;
  right: -80px;
  background: radial-gradient(circle, rgba(169, 197, 220, 0.45), rgba(220, 234, 245, 0.12) 70%);
}

.orb-2 {
  width: 440px;
  height: 440px;
  bottom: -100px;
  left: -100px;
  background: radial-gradient(circle, rgba(220, 234, 245, 0.72), transparent 72%);
}

.ice-lattice {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--frost-blue);
  opacity: 0.75;
}

.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 3.5rem;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.42rem 0.95rem;
  border-radius: var(--radius-pill);
  background: var(--bg-frosted);
  border: 1px solid var(--border-frost);
  backdrop-filter: blur(12px);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--accent-primary);
  margin-bottom: 1.35rem;
}

.badge-crystal {
  width: 8px;
  height: 8px;
  background: var(--accent-primary);
  transform: rotate(45deg);
  border-radius: 2px;
}

.hero-greeting {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: var(--accent-primary);
  margin-bottom: 0.45rem;
}

.hero-name {
  font-size: clamp(2.65rem, 5.4vw, 4.35rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  line-height: 1.06;
  color: var(--text-primary);
  margin-bottom: 0.65rem;
}

.hero-role {
  font-size: clamp(1.25rem, 2.3vw, 1.75rem);
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 1.35rem;
}

.hero-intro {
  max-width: 560px;
  font-size: 1.08rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 2.25rem;
}

.btn-primary-winter,
.btn-frost-winter {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.88rem 1.55rem;
  border-radius: var(--radius-pill);
  font-size: 0.94rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast);
}

.btn-primary-winter {
  border: 1px solid var(--deep-navy);
  background: var(--deep-navy);
  color: var(--snow-white);
  box-shadow: 0 12px 26px -10px rgba(37, 59, 85, 0.45);
}

.btn-primary-winter:hover {
  transform: translateY(-2px);
  background: var(--steel-blue);
  border-color: var(--steel-blue);
  box-shadow: 0 16px 30px -10px rgba(37, 59, 85, 0.4);
}

.btn-frost-winter {
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  backdrop-filter: blur(14px);
  color: var(--text-primary);
}

.btn-frost-winter:hover {
  transform: translateY(-2px);
  background: var(--bg-ice-tint);
  border-color: var(--accent-primary);
}

.hero-tech-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.strip-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-muted);
}

.tech-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.mini-tech-pill {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  padding: 0.28rem 0.68rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--text-primary);
}

/* Portrait Stage */
.hero-visual {
  display: flex;
  justify-content: center;
}

.portrait-stage {
  position: relative;
  width: 100%;
  max-width: 390px;
  transition: transform 180ms ease-out;
  will-change: transform;
}

.frost-halo {
  position: absolute;
  inset: -16px;
  border-radius: var(--radius-xl);
  background: linear-gradient(135deg, rgba(169, 197, 220, 0.35), rgba(220, 234, 245, 0.15));
  filter: blur(22px);
  z-index: 0;
}

.portrait-card {
  position: relative;
  z-index: 1;
  padding: 0.9rem;
  border-radius: var(--radius-xl);
}

.portrait-frame {
  position: relative;
  aspect-ratio: 4 / 4.65;
  border-radius: 24px;
  overflow: hidden;
  background: var(--ice-blue);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 18%;
  display: block;
  transition: transform var(--transition-slow);
}

.portrait-card:hover .portrait-img {
  transform: scale(1.03);
}

.portrait-frost-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(37, 59, 85, 0.38) 0%,
    rgba(37, 59, 85, 0.04) 42%,
    transparent 100%
  );
  pointer-events: none;
}

.portrait-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.95rem 0.45rem 0.25rem;
}

.caption-main {
  display: flex;
  flex-direction: column;
}

.caption-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--text-primary);
}

.caption-sub {
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.caption-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.32rem 0.7rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-primary);
}

.floating-chip {
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.9rem;
  border-radius: var(--radius-pill);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-primary);
  animation: gentleFloat 5.5s ease-in-out infinite;
}

.chip-top {
  top: 1.5rem;
  left: -1.4rem;
}

.chip-bottom {
  bottom: 4.5rem;
  right: -1.25rem;
  animation-delay: -2.6s;
}

@keyframes gentleFloat {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}

/* Scroll Cue */
.scroll-cue {
  position: relative;
  z-index: 2;
  margin: 2.5rem auto 0;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  text-decoration: none;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  transition: color var(--transition-fast);
}

.scroll-cue:hover {
  color: var(--text-primary);
}

.scroll-mouse {
  width: 22px;
  height: 36px;
  border-radius: 12px;
  border: 1.5px solid var(--border-strong);
  display: flex;
  justify-content: center;
  padding-top: 6px;
}

.scroll-wheel {
  width: 3px;
  height: 7px;
  border-radius: 3px;
  background: var(--accent-primary);
  animation: scrollWheel 1.9s ease-in-out infinite;
}

@keyframes scrollWheel {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  70% {
    opacity: 0.2;
    transform: translateY(11px);
  }
  100% {
    opacity: 0;
    transform: translateY(11px);
  }
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.75rem;
  }

  .hero-visual {
    order: -1;
  }

  .portrait-stage {
    max-width: 320px;
  }

  .chip-top {
    left: -0.5rem;
  }

  .chip-bottom {
    right: -0.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-chip,
  .scroll-wheel {
    animation: none;
  }
}
</style>
