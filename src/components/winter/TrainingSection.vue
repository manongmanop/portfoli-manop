<template>
  <section id="training" class="winter-section training-section">
    <div class="section-container">
      <!-- Header & Completion Badge -->
      <div class="training-header-wrap" v-reveal>
        <div class="section-header compact-header">
          <span class="section-kicker">{{ training.kicker }}</span>
          <h2 class="section-title">{{ training.title }}</h2>
          <p class="section-subtitle">{{ training.subtitle }}</p>
        </div>

        <div class="completion-controls">
          <span class="completion-pill">
            <span class="mdi mdi-check-decagram"></span>
            <span>{{ training.completionBadge }}</span>
          </span>
          <button
            type="button"
            class="toggle-all-btn frost-card interactive-node"
            @click="toggleAllTopics"
          >
            <span class="mdi" :class="allExpanded ? 'mdi-unfold-less-horizontal' : 'mdi-unfold-more-horizontal'"></span>
            <span>{{ allExpanded ? 'Collapse Modules' : 'Expand All Modules' }}</span>
          </button>
        </div>
      </div>

      <!-- Unified Overview: What Was Trained & What Was Gained -->
      <div class="overview-summary-grid" v-reveal="{ variant: 'scale', delay: 60 }">
        <!-- Left: What I Trained -->
        <article class="summary-card frost-card">
          <div class="summary-card-head">
            <span class="summary-icon">
              <span class="mdi mdi-layers-triple-outline"></span>
            </span>
            <div>
              <span class="summary-kicker">Training Scope</span>
              <h3 class="summary-title">{{ training.overview.trainedTitle }}</h3>
            </div>
          </div>

          <p class="summary-lead">{{ training.overview.trainedSummary }}</p>

          <ul class="pillar-list">
            <li
              v-for="pillar in training.overview.trainedPillars"
              :key="pillar.title"
              class="pillar-item"
            >
              <span class="mdi mdi-check-circle"></span>
              <div>
                <strong>{{ pillar.title }}:</strong>
                <span>{{ pillar.detail }}</span>
              </div>
            </li>
          </ul>
        </article>

        <!-- Right: What I Gained -->
        <article class="summary-card is-navy-accent">
          <div class="summary-card-head">
            <span class="summary-icon is-light">
              <span class="mdi mdi-compass-rose"></span>
            </span>
            <div>
              <span class="summary-kicker is-light">Key Takeaways</span>
              <h3 class="summary-title is-light">{{ training.overview.gainedTitle }}</h3>
            </div>
          </div>

          <p class="summary-lead is-light">{{ training.overview.gainedSummary }}</p>

          <div class="outcomes-grid">
            <div
              v-for="outcome in training.overview.gainedOutcomes"
              :key="outcome.title"
              class="outcome-tile"
            >
              <h4 class="outcome-title">{{ outcome.title }}</h4>
              <p class="outcome-detail">{{ outcome.detail }}</p>
            </div>
          </div>
        </article>
      </div>

      <!-- Detailed Module Breakdown Roadmap -->
      <div class="roadmap-list">
        <article
          v-for="(topic, index) in training.topics"
          :key="topic.id"
          class="roadmap-node-card frost-card"
          :class="{ 'is-expanded': isExpanded(topic.id) }"
          v-reveal="{ delay: 80 + index * 60 }"
        >
          <button
            type="button"
            class="roadmap-trigger interactive-node"
            :aria-expanded="isExpanded(topic.id) ? 'true' : 'false'"
            @click="toggleTopic(topic.id)"
          >
            <div class="trigger-left">
              <div class="node-number">{{ topic.number }}</div>
              <div class="topic-icon-box">
                <TechIcon :iconKey="topic.iconKey" :size="24" />
              </div>
              <div class="topic-summary">
                <div class="topic-title-row">
                  <h3 class="topic-title">{{ topic.title }}</h3>
                  <span class="status-badge badge-completed">
                    <span class="mdi mdi-check-circle"></span>
                    <span>{{ topic.status }}</span>
                  </span>
                </div>
                <p class="topic-short-desc">{{ topic.shortDescription }}</p>
              </div>
            </div>

            <span class="expand-chevron" :class="{ 'is-open': isExpanded(topic.id) }">
              <span class="mdi mdi-chevron-down"></span>
            </span>
          </button>

          <!-- Expandable Learning Details -->
          <transition name="roadmap-expand">
            <div v-if="isExpanded(topic.id)" class="roadmap-details">
              <div class="details-grid">
                <div class="detail-panel">
                  <span class="detail-label">What I Learned</span>
                  <p class="detail-copy">{{ topic.whatILearned }}</p>
                </div>

                <div class="detail-panel">
                  <span class="detail-label">Practical Exercises / Assignments</span>
                  <p class="detail-copy">{{ topic.exercises }}</p>
                </div>
              </div>

              <div class="details-bottom">
                <div class="concepts-block">
                  <span class="detail-label">Key Concepts</span>
                  <ul class="concepts-list">
                    <li v-for="concept in topic.keyConcepts" :key="concept">
                      <span class="mdi mdi-snowflake"></span>
                      <span>{{ concept }}</span>
                    </li>
                  </ul>
                </div>

                <div class="tools-block">
                  <span class="detail-label">Technologies &amp; Tools</span>
                  <div class="tools-chips">
                    <span v-for="tool in topic.tools" :key="tool" class="tool-chip">
                      {{ tool }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import TechIcon from './TechIcon.vue'

export default {
  name: 'TrainingSection',
  components: {
    TechIcon
  },
  props: {
    training: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      expandedIds: []
    }
  },
  computed: {
    allExpanded() {
      return (
        this.training.topics &&
        this.expandedIds.length === this.training.topics.length
      )
    }
  },
  created() {
    if (this.training.topics && this.training.topics.length > 0) {
      this.expandedIds = [this.training.topics[0].id]
    }
  },
  methods: {
    isExpanded(id) {
      return this.expandedIds.includes(id)
    },
    toggleTopic(id) {
      if (this.isExpanded(id)) {
        this.expandedIds = this.expandedIds.filter((item) => item !== id)
      } else {
        this.expandedIds = [...this.expandedIds, id]
      }
    },
    toggleAllTopics() {
      if (this.allExpanded) {
        this.expandedIds = []
      } else {
        this.expandedIds = this.training.topics.map((t) => t.id)
      }
    }
  }
}
</script>

<style scoped>
.training-section {
  background: linear-gradient(
    180deg,
    transparent 0%,
    var(--bg-ice-tint) 35%,
    var(--bg-ice-tint) 70%,
    transparent 100%
  );
}

.training-header-wrap {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.compact-header {
  margin-bottom: 0;
}

.completion-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.completion-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1rem;
  border-radius: var(--radius-pill);
  background: var(--deep-navy);
  color: var(--snow-white);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  box-shadow: var(--shadow-frost);
}

.toggle-all-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.52rem 1rem;
  border-radius: var(--radius-pill);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-primary);
  cursor: pointer;
}

.toggle-all-btn:hover {
  transform: translateY(-1px);
  background: var(--bg-elevated);
}

/* Unified Summary Grid */
.overview-summary-grid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 1.5rem;
  margin-bottom: 2.25rem;
  align-items: stretch;
}

.summary-card {
  padding: 1.85rem 2rem;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.summary-card.is-navy-accent {
  background: var(--bg-deep-panel);
  color: var(--snow-white);
  border: 1px solid rgba(169, 197, 220, 0.28);
  box-shadow: var(--shadow-frost-lg);
}

.summary-card-head {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.summary-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--accent-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  flex-shrink: 0;
}

.summary-icon.is-light {
  background: rgba(244, 248, 252, 0.12);
  border-color: rgba(169, 197, 220, 0.3);
  color: var(--ice-blue);
}

.summary-kicker {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--accent-primary);
  margin-bottom: 0.15rem;
}

.summary-kicker.is-light {
  color: var(--frost-blue);
}

.summary-title {
  font-size: 1.32rem;
  font-weight: 800;
}

.summary-title.is-light {
  color: var(--snow-white);
}

.summary-lead {
  font-size: 0.94rem;
  line-height: 1.68;
  color: var(--text-secondary);
}

.summary-lead.is-light {
  color: var(--ice-blue);
}

.pillar-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.72rem;
}

.pillar-item {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.pillar-item .mdi {
  color: var(--accent-primary);
  margin-top: 2px;
  flex-shrink: 0;
}

.pillar-item strong {
  color: var(--text-primary);
  margin-right: 0.25rem;
}

.outcomes-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
  margin-top: auto;
}

.outcome-tile {
  padding: 0.95rem 1.05rem;
  border-radius: var(--radius-md);
  background: rgba(244, 248, 252, 0.08);
  border: 1px solid rgba(169, 197, 220, 0.22);
}

.outcome-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--snow-white);
  margin-bottom: 0.35rem;
}

.outcome-detail {
  font-size: 0.82rem;
  line-height: 1.52;
  color: var(--ice-blue);
}

/* Module Breakdown Cards */
.roadmap-list {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.roadmap-node-card {
  overflow: hidden;
  border-left: 4px solid var(--deep-navy);
}

.roadmap-trigger {
  width: 100%;
  background: transparent;
  border: none;
  padding: 1.35rem 1.65rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  text-align: left;
  cursor: pointer;
  color: inherit;
}

.trigger-left {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  flex: 1;
  min-width: 0;
}

.node-number {
  font-family: var(--font-mono);
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--accent-primary);
  min-width: 26px;
}

.topic-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.topic-summary {
  flex: 1;
  min-width: 0;
}

.topic-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-bottom: 0.3rem;
}

.topic-title {
  font-size: 1.2rem;
  font-weight: 800;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.22rem 0.68rem;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 0.71rem;
  font-weight: 600;
}

.badge-completed {
  background: var(--deep-navy);
  color: var(--snow-white);
}

.topic-short-desc {
  font-size: 0.93rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.expand-chevron {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-primary);
  font-size: 1.25rem;
  flex-shrink: 0;
  transition: transform var(--transition-fast);
}

.expand-chevron.is-open {
  transform: rotate(180deg);
  background: var(--deep-navy);
  color: var(--snow-white);
}

.roadmap-details {
  padding: 1.35rem 1.65rem 1.65rem;
  border-top: 1px solid var(--border-subtle);
}

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
}

.detail-panel {
  padding: 1.1rem 1.25rem;
  border-radius: var(--radius-md);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-subtle);
}

.detail-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
  margin-bottom: 0.45rem;
}

.detail-copy {
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.details-bottom {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 1.25rem;
  align-items: start;
}

.concepts-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.concepts-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.concepts-list .mdi {
  color: var(--accent-primary);
  margin-top: 2px;
}

.tools-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tool-chip {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  padding: 0.3rem 0.7rem;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  border: 1px solid var(--border-frost);
  color: var(--text-primary);
}

.roadmap-expand-enter-active,
.roadmap-expand-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.roadmap-expand-enter,
.roadmap-expand-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 960px) {
  .overview-summary-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 780px) {
  .outcomes-grid,
  .details-grid,
  .details-bottom {
    grid-template-columns: 1fr;
  }

  .summary-card {
    padding: 1.5rem;
  }

  .roadmap-trigger {
    padding: 1.15rem;
  }

  .node-number {
    display: none;
  }
}
</style>
