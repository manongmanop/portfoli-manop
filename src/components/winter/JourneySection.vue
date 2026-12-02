<template>
  <section id="journey" class="winter-section journey-section">
    <div class="section-container">
      <!-- Distinct Arctic Navy Framed Header for My Journey -->
      <div class="journey-banner" v-reveal>
        <div class="banner-content">
          <span class="banner-kicker">
            <span class="mdi mdi-timeline-outline"></span>
            <span>{{ journey.kicker }}</span>
          </span>
          <h2 class="banner-title">{{ journey.title }}</h2>
          <p class="banner-subtitle">{{ journey.subtitle }}</p>
        </div>

        <!-- Milestone Quick Stepper -->
        <div class="milestone-stepper" role="tablist" aria-label="Journey Milestones">
          <button
            v-for="(item, idx) in journey.milestones"
            :key="item.id"
            type="button"
            role="tab"
            :aria-selected="selectedId === item.id ? 'true' : 'false'"
            class="stepper-pill interactive-node"
            :class="{ 'is-active': selectedId === item.id }"
            @click="selectMilestone(item.id, idx)"
          >
            <span class="step-num">0{{ idx + 1 }}</span>
            <span class="step-cat">{{ item.category }}</span>
          </button>
        </div>
      </div>

      <!-- Interactive Meridian Timeline -->
      <div ref="timelineRef" class="meridian-wrapper">
        <div class="meridian-track" aria-hidden="true">
          <div class="meridian-fill" :style="{ height: progressPercent + '%' }"></div>
        </div>

        <div class="milestones-list">
          <article
            v-for="(item, index) in journey.milestones"
            :key="item.id"
            class="milestone-row"
            :class="{ 'is-selected': selectedId === item.id }"
            v-reveal="{ delay: index * 80 }"
            @click="selectMilestone(item.id, index)"
          >
            <!-- Meridian Node -->
            <div class="node-column">
              <button
                type="button"
                class="meridian-node"
                :aria-label="'Select milestone: ' + item.title"
                @click.stop="selectMilestone(item.id, index)"
              >
                <span class="node-core"></span>
              </button>
              <span class="node-period">{{ item.period }}</span>
            </div>

            <!-- Milestone Card -->
            <div class="milestone-card frost-card interactive-node">
              <div class="card-top">
                <span class="milestone-category">{{ item.category }}</span>
                <span class="milestone-org">{{ item.organization }}</span>
              </div>

              <h3 class="milestone-title">{{ item.title }}</h3>
              <p class="milestone-desc">{{ item.description }}</p>

              <div class="milestone-tags">
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="tag-chip"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'JourneySection',
  props: {
    journey: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      selectedId: null,
      selectedIndex: 0
    }
  },
  computed: {
    progressPercent() {
      const total = this.journey.milestones.length
      if (total <= 1) return 100
      return Math.round(((this.selectedIndex + 1) / total) * 100)
    }
  },
  created() {
    if (this.journey.milestones && this.journey.milestones.length > 0) {
      this.selectedId = this.journey.milestones[0].id
      this.selectedIndex = 0
    }
  },
  methods: {
    selectMilestone(id, idx) {
      this.selectedId = id
      this.selectedIndex = idx
    }
  }
}
</script>

<style scoped>
.journey-section {
  background: linear-gradient(
    180deg,
    transparent 0%,
    var(--bg-ice-tint) 32%,
    var(--bg-ice-tint) 68%,
    transparent 100%
  );
}

/* Distinct Deep Navy Header Banner */
.journey-banner {
  background: var(--bg-deep-panel);
  color: var(--text-on-navy);
  border-radius: var(--radius-xl);
  padding: 2.25rem 2.5rem;
  margin-bottom: 2.75rem;
  border: 1px solid rgba(169, 197, 220, 0.25);
  box-shadow: var(--shadow-frost-lg);
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.banner-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--frost-blue);
  margin-bottom: 0.5rem;
}

.banner-title {
  color: var(--snow-white);
  font-size: clamp(1.85rem, 3vw, 2.5rem);
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.banner-subtitle {
  color: var(--ice-blue);
  max-width: 650px;
  font-size: 0.98rem;
  line-height: 1.65;
}

.milestone-stepper {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.stepper-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.95rem;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(169, 197, 220, 0.28);
  background: rgba(244, 248, 252, 0.08);
  color: var(--ice-blue);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.stepper-pill:hover {
  background: rgba(244, 248, 252, 0.16);
  color: var(--snow-white);
}

.stepper-pill.is-active {
  background: var(--snow-white);
  color: var(--deep-navy);
  border-color: var(--snow-white);
  font-weight: 700;
}

.step-num {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  opacity: 0.78;
}

/* Meridian Timeline */
.meridian-wrapper {
  position: relative;
  padding-left: 1.5rem;
}

.meridian-track {
  position: absolute;
  left: 29px;
  top: 24px;
  bottom: 24px;
  width: 2.5px;
  background: var(--border-frost);
  border-radius: 3px;
  overflow: hidden;
}

.meridian-fill {
  width: 100%;
  background: linear-gradient(180deg, var(--steel-blue), var(--deep-navy));
  transition: height 450ms cubic-bezier(0.22, 1, 0.36, 1);
}

.milestones-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.milestone-row {
  display: grid;
  grid-template-columns: 185px 1fr;
  gap: 1.5rem;
  align-items: flex-start;
  cursor: pointer;
}

.node-column {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1.25rem;
  position: relative;
  z-index: 2;
}

.meridian-node {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--border-strong);
  background: var(--bg-canvas);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all var(--transition-fast);
}

.node-core {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--frost-blue);
  transition: transform var(--transition-fast), background-color var(--transition-fast);
}

.milestone-row.is-selected .meridian-node {
  border-color: var(--deep-navy);
  box-shadow: 0 0 0 6px rgba(169, 197, 220, 0.35);
}

.milestone-row.is-selected .node-core {
  background: var(--deep-navy);
  transform: scale(1.15);
}

.node-period {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.milestone-row.is-selected .node-period {
  color: var(--text-primary);
}

.milestone-card {
  padding: 1.55rem 1.75rem;
}

.milestone-row.is-selected .milestone-card {
  border-color: var(--accent-primary);
  background: var(--bg-elevated);
  transform: translateX(4px);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
}

.milestone-category {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
}

.milestone-org {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.milestone-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 0.55rem;
}

.milestone-desc {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.65;
  margin-bottom: 1rem;
}

.milestone-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tag-chip {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
}

@media (max-width: 780px) {
  .journey-banner {
    padding: 1.65rem;
  }

  .meridian-wrapper {
    padding-left: 0;
  }

  .meridian-track {
    left: 14px;
  }

  .milestone-row {
    grid-template-columns: 1fr;
    gap: 0.65rem;
    padding-left: 2.6rem;
    position: relative;
  }

  .node-column {
    padding-top: 0;
  }

  .meridian-node {
    position: absolute;
    left: 0;
    top: 0.1rem;
  }
}
</style>
