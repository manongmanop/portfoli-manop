<template>
  <header class="winter-header" :class="{ 'is-scrolled': isScrolled }">
    <!-- Scroll Reading Progress Hairline -->
    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-bar" :style="{ width: scrollProgress + '%' }"></div>
    </div>

    <div class="nav-shell">
      <a href="#home" class="brand" @click.prevent="navigateTo('home')">
        <span class="brand-crystal" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5L4.2 17.5" />
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          </svg>
        </span>
        <span class="brand-text">
          <strong>Manop</strong><span class="brand-dot">.vt</span>
        </span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="desktop-nav" aria-label="Primary Navigation">
        <a
          v-for="item in items"
          :key="item.id"
          :href="'#' + item.id"
          class="nav-link"
          :class="{ 'is-active': activeSection === item.id }"
          @click.prevent="navigateTo(item.id)"
        >
          <span>{{ item.label }}</span>
          <span class="active-indicator" aria-hidden="true"></span>
        </a>
      </nav>

      <!-- Utility Controls -->
      <div class="nav-actions">
        <button
          type="button"
          class="icon-pill"
          :title="snowEnabled ? 'Pause gentle snowfall' : 'Enable gentle snowfall'"
          :aria-label="snowEnabled ? 'Pause gentle snowfall' : 'Enable gentle snowfall'"
          @click="$emit('toggle-snow')"
        >
          <span class="mdi" :class="snowEnabled ? 'mdi-snowflake' : 'mdi-snowflake-off'"></span>
        </button>

        <button
          type="button"
          class="theme-pill"
          :title="theme === 'arctic-light' ? 'Switch to Arctic Night' : 'Switch to Snow White'"
          :aria-label="theme === 'arctic-light' ? 'Switch to Arctic Night' : 'Switch to Snow White'"
          @click="$emit('toggle-theme')"
        >
          <span class="mdi" :class="theme === 'arctic-light' ? 'mdi-weather-night' : 'mdi-white-balance-sunny'"></span>
          <span class="theme-label">{{ theme === 'arctic-light' ? 'Frost' : 'Arctic' }}</span>
        </button>

        <button
          type="button"
          class="mobile-toggle"
          :aria-expanded="mobileOpen ? 'true' : 'false'"
          aria-label="Toggle menu"
          @click="mobileOpen = !mobileOpen"
        >
          <span class="mdi" :class="mobileOpen ? 'mdi-close' : 'mdi-menu'"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <transition name="frost-drawer">
      <nav v-if="mobileOpen" class="mobile-drawer" aria-label="Mobile Navigation">
        <a
          v-for="item in items"
          :key="'m-' + item.id"
          :href="'#' + item.id"
          class="mobile-link"
          :class="{ 'is-active': activeSection === item.id }"
          @click.prevent="navigateMobile(item.id)"
        >
          <span>{{ item.label }}</span>
          <span class="mdi mdi-arrow-top-right"></span>
        </a>
      </nav>
    </transition>
  </header>
</template>

<script>
export default {
  name: 'WinterNavbar',
  props: {
    items: {
      type: Array,
      required: true
    },
    activeSection: {
      type: String,
      default: 'home'
    },
    scrollProgress: {
      type: Number,
      default: 0
    },
    theme: {
      type: String,
      default: 'arctic-light'
    },
    snowEnabled: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      isScrolled: false,
      mobileOpen: false
    }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.onScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll() {
      this.isScrolled = window.scrollY > 24
    },
    navigateTo(id) {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    navigateMobile(id) {
      this.mobileOpen = false
      this.navigateTo(id)
    }
  }
}
</script>

<style scoped>
.winter-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 0.9rem 1.25rem 0;
  pointer-events: none;
}

.scroll-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  background: transparent;
  z-index: 70;
}

.scroll-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--frost-blue), var(--steel-blue), var(--deep-navy));
  transition: width 80ms linear;
}

.nav-shell {
  pointer-events: auto;
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.65rem 1.1rem;
  border-radius: var(--radius-pill);
  background: var(--bg-nav);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border-frost);
  box-shadow: 0 8px 28px -12px rgba(37, 59, 85, 0.12);
  transition: all var(--transition-base);
}

.winter-header.is-scrolled .nav-shell {
  box-shadow: var(--shadow-frost);
  border-color: var(--border-strong);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  text-decoration: none;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: 1rem;
  flex-shrink: 0;
}

.brand-crystal {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--accent-primary);
}

.brand-crystal svg {
  width: 16px;
  height: 16px;
}

.brand-dot {
  color: var(--accent-primary);
  font-weight: 600;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 0.2rem;
}

.nav-link {
  position: relative;
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 0.48rem 0.78rem;
  border-radius: var(--radius-pill);
  transition: color var(--transition-fast), background-color var(--transition-fast);
  white-space: nowrap;
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-ice-tint);
}

.nav-link.is-active {
  color: var(--text-primary);
  font-weight: 600;
  background: var(--bg-ice-tint);
}

.active-indicator {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--accent-primary);
  transform: translateX(-50%);
  transition: width var(--transition-base);
}

.nav-link.is-active .active-indicator {
  width: 18px;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.icon-pill,
.theme-pill,
.mobile-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  height: 34px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-frost);
  background: var(--bg-elevated);
  color: var(--text-primary);
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all var(--transition-fast);
}

.icon-pill {
  width: 34px;
}

.theme-pill {
  padding: 0 0.75rem;
}

.icon-pill:hover,
.theme-pill:hover,
.mobile-toggle:hover {
  border-color: var(--accent-primary);
  transform: translateY(-1px);
}

.mobile-toggle {
  display: none;
  width: 36px;
}

.mobile-drawer {
  pointer-events: auto;
  max-width: 1180px;
  margin: 0.6rem auto 0;
  padding: 0.75rem;
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border-frost);
  box-shadow: var(--shadow-frost-lg);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  transition: all var(--transition-fast);
}

.mobile-link.is-active,
.mobile-link:hover {
  background: var(--bg-ice-tint);
  color: var(--text-primary);
}

.frost-drawer-enter-active,
.frost-drawer-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.frost-drawer-enter,
.frost-drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 980px) {
  .desktop-nav {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 480px) {
  .theme-label {
    display: none;
  }

  .theme-pill {
    width: 34px;
    padding: 0;
  }
}
</style>
