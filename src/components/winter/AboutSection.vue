<template>
  <section id="about" class="winter-section about-section">
    <div class="section-container">
      <div class="section-header" v-reveal>
        <span class="section-kicker">{{ about.kicker }}</span>
        <h2 class="section-title">{{ about.title }}</h2>
      </div>

      <div class="about-editorial-grid">
        <!-- Left Editorial Narrative -->
        <article class="about-narrative frost-card" v-reveal="{ variant: 'left', delay: 80 }">
          <div class="narrative-top">
            <span class="editorial-tag">Developer Profile</span>
            <span class="editorial-mark">Khon Kaen, Thailand</span>
          </div>

          <div class="narrative-body">
            <p
              v-for="(paragraph, idx) in about.paragraphs"
              :key="idx"
              class="narrative-paragraph"
            >
              {{ paragraph }}
            </p>
          </div>

          <div class="narrative-footer">
            <a
              href="#journey"
              class="journey-jump"
              @click.prevent="scrollToJourney"
            >
              <span>Explore My Development Journey</span>
              <span class="mdi mdi-arrow-down"></span>
            </a>
          </div>
        </article>

        <!-- Right Modular Fact Cards -->
        <div class="about-cards-grid">
          <div
            v-for="(card, index) in about.highlights"
            :key="card.label"
            class="about-mini-card frost-card"
            v-reveal="{ variant: 'scale', delay: 100 + index * 70 }"
          >
            <div class="mini-icon-box">
              <span class="mdi" :class="card.icon"></span>
            </div>
            <span class="mini-label">{{ card.label }}</span>
            <h3 class="mini-value">{{ card.value }}</h3>
            <p class="mini-detail">{{ card.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  props: {
    about: {
      type: Object,
      required: true
    }
  },
  methods: {
    scrollToJourney() {
      const el = document.getElementById('journey')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}
</script>

<style scoped>
.about-editorial-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 1.75rem;
  align-items: stretch;
}

.about-narrative {
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.75rem;
}

.narrative-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-bottom: 1.15rem;
  border-bottom: 1px solid var(--border-subtle);
}

.editorial-tag {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  color: var(--text-primary);
  border: 1px solid var(--border-frost);
}

.editorial-mark {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.narrative-body {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.narrative-paragraph {
  font-size: 1.03rem;
  line-height: 1.8;
  color: var(--text-secondary);
}

.narrative-footer {
  padding-top: 0.5rem;
}

.journey-jump {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--accent-primary);
  text-decoration: none;
  padding: 0.5rem 0.95rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  transition: transform var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast);
}

.journey-jump:hover {
  transform: translateY(-2px);
  background: var(--deep-navy);
  color: var(--snow-white);
}

.about-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.15rem;
}

.about-mini-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.about-mini-card:hover {
  transform: translateY(-4px);
}

.mini-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-primary);
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.mini-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-primary);
}

.mini-value {
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.35;
}

.mini-detail {
  font-size: 0.87rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

@media (max-width: 920px) {
  .about-editorial-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .about-cards-grid {
    grid-template-columns: 1fr;
  }

  .about-narrative {
    padding: 1.6rem;
  }
}
</style>
