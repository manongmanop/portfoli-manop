<template>
  <canvas
    ref="canvas"
    class="snow-canvas"
    aria-hidden="true"
  ></canvas>
</template>

<script>
export default {
  name: 'SnowCanvas',
  props: {
    theme: {
      type: String,
      default: 'arctic-light'
    },
    enabled: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      rafId: null,
      particles: [],
      width: 0,
      height: 0
    }
  },
  watch: {
    enabled(val) {
      if (val) {
        this.start()
      } else {
        this.stop()
        this.clear()
      }
    }
  },
  mounted() {
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !this.enabled) return

    this.resize()
    this.initParticles()
    window.addEventListener('resize', this.handleResize, { passive: true })
    this.start()
  },
  beforeDestroy() {
    this.stop()
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    handleResize() {
      this.resize()
      this.initParticles()
    },
    resize() {
      const canvas = this.$refs.canvas
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      this.width = window.innerWidth
      this.height = window.innerHeight
      canvas.width = this.width * dpr
      canvas.height = this.height * dpr
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }
    },
    initParticles() {
      const isMobile = this.width < 768
      const count = isMobile ? 22 : 42
      const items = []
      for (let i = 0; i < count; i += 1) {
        items.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.2 + Math.random() * 2.4,
          vy: 0.25 + Math.random() * 0.55,
          vx: (Math.random() - 0.5) * 0.3,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.012,
          opacity: 0.22 + Math.random() * 0.45,
          isCrystal: i % 6 === 0
        })
      }
      this.particles = items
    },
    clear() {
      const canvas = this.$refs.canvas
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (ctx) ctx.clearRect(0, 0, this.width, this.height)
    },
    start() {
      if (this.rafId) return
      const loop = () => {
        this.draw()
        this.rafId = window.requestAnimationFrame(loop)
      }
      this.rafId = window.requestAnimationFrame(loop)
    },
    stop() {
      if (this.rafId) {
        window.cancelAnimationFrame(this.rafId)
        this.rafId = null
      }
    },
    draw() {
      const canvas = this.$refs.canvas
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      ctx.clearRect(0, 0, this.width, this.height)

      const isNight = this.theme === 'arctic-night'
      const baseRgb = isNight ? '220, 234, 245' : '102, 136, 168'
      const highlightRgb = isNight ? '244, 248, 252' : '169, 197, 220'

      for (let i = 0; i < this.particles.length; i += 1) {
        const p = this.particles[i]
        p.swayPhase += p.swaySpeed
        p.y += p.vy
        p.x += p.vx + Math.sin(p.swayPhase) * 0.22

        if (p.y > this.height + 10) {
          p.y = -10
          p.x = Math.random() * this.width
        }
        if (p.x > this.width + 10) p.x = -10
        if (p.x < -10) p.x = this.width + 10

        if (p.isCrystal) {
          // Subtle 4-point ice glint
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.strokeStyle = `rgba(${highlightRgb}, ${p.opacity * 0.9})`
          ctx.lineWidth = 1
          const arm = p.r * 1.9
          ctx.beginPath()
          ctx.moveTo(-arm, 0)
          ctx.lineTo(arm, 0)
          ctx.moveTo(0, -arm)
          ctx.lineTo(0, arm)
          ctx.stroke()
          ctx.restore()
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${baseRgb}, ${p.opacity})`
          ctx.fill()
        }
      }
    }
  }
}
</script>

<style scoped>
.snow-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
</style>
