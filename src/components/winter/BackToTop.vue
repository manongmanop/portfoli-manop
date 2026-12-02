<template>
  <transition name="crystal-pop">
    <button
      v-if="visible"
      type="button"
      class="back-to-top"
      aria-label="Back to top"
      title="Back to top"
      @click="scrollToTop"
    >
      <span class="mdi mdi-arrow-up"></span>
    </button>
  </transition>
</template>

<script>
export default {
  name: 'BackToTop',
  data() {
    return {
      visible: false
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
      this.visible = window.scrollY > 420
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.back-to-top {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 50;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--text-primary);
  box-shadow: var(--shadow-frost);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  cursor: pointer;
  transition: transform var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast);
}

.back-to-top:hover {
  transform: translateY(-4px);
  background: var(--deep-navy);
  color: var(--snow-white);
}

.crystal-pop-enter-active,
.crystal-pop-leave-active {
  transition: opacity 240ms ease, transform 240ms ease;
}

.crystal-pop-enter,
.crystal-pop-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.9);
}
</style>
