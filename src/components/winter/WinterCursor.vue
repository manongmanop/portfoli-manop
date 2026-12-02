<template>
  <div v-if="active" class="winter-cursor-layer" aria-hidden="true">
    <div
      class="frost-aurora"
      :style="auroraStyle"
    ></div>
    <div
      class="frost-dot"
      :class="{ 'is-hovering': isInteractive }"
      :style="dotStyle"
    ></div>
  </div>
</template>

<script>
export default {
  name: 'WinterCursor',
  data() {
    return {
      active: false,
      x: -200,
      y: -200,
      isInteractive: false
    }
  },
  computed: {
    auroraStyle() {
      return {
        transform: `translate3d(${this.x - 160}px, ${this.y - 160}px, 0)`
      }
    },
    dotStyle() {
      return {
        transform: `translate3d(${this.x - 10}px, ${this.y - 10}px, 0)`
      }
    }
  },
  mounted() {
    const finePointer =
      window.matchMedia &&
      window.matchMedia('(pointer: fine)').matches
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!finePointer || reducedMotion) return
    this.active = true
    window.addEventListener('mousemove', this.onMove, { passive: true })
  },
  beforeDestroy() {
    window.removeEventListener('mousemove', this.onMove)
  },
  methods: {
    onMove(e) {
      this.x = e.clientX
      this.y = e.clientY
      const target = e.target
      this.isInteractive = Boolean(
        target && target.closest && target.closest('a, button, [role="button"], .interactive-node')
      )
    }
  }
}
</script>

<style scoped>
.winter-cursor-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 40;
  overflow: hidden;
}

.frost-aurora {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(169, 197, 220, 0.16) 0%,
    rgba(220, 234, 245, 0.06) 45%,
    transparent 70%
  );
  transition: transform 90ms linear;
  will-change: transform;
}

.frost-dot {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1.25px solid rgba(102, 136, 168, 0.48);
  background: rgba(220, 234, 245, 0.12);
  transition:
    transform 45ms linear,
    width 180ms ease,
    height 180ms ease,
    border-color 180ms ease,
    background-color 180ms ease;
  will-change: transform;
}

.frost-dot.is-hovering {
  border-color: rgba(37, 59, 85, 0.72);
  background: rgba(169, 197, 220, 0.25);
  transform-origin: center;
}
</style>
