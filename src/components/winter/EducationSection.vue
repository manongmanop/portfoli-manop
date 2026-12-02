<template>
  <section id="education" class="winter-section education-section">
    <div class="section-container">
      <div class="section-header" v-reveal>
        <span class="section-kicker">{{ education.kicker }}</span>
        <h2 class="section-title">{{ education.title }}</h2>
        <p class="section-subtitle">{{ education.subtitle }}</p>
      </div>

      <div class="edu-timeline">
        <div class="edu-rail" aria-hidden="true">
          <div class="edu-rail-progress"></div>
        </div>

        <article
          v-for="(entry, index) in education.entries"
          :key="entry.id"
          class="edu-item"
          v-reveal="{ delay: 100 + index * 90 }"
        >
          <div class="edu-marker" aria-hidden="true">
            <span class="mdi mdi-school"></span>
          </div>

          <div class="edu-card frost-card">
            <div class="edu-header">
              <div>
                <span class="edu-period">{{ entry.period }}</span>
                <h3 class="edu-institution">{{ entry.institution }}</h3>
                <p class="edu-program">
                  {{ entry.degree }} · <strong>{{ entry.program }}</strong>
                </p>
              </div>

              <div class="edu-metrics">
                <div class="metric-pill">
                  <span class="metric-label">GPA</span>
                  <span class="metric-value">{{ entry.gpa }}</span>
                </div>
                <div class="metric-pill is-accent">
                  <span class="metric-label">Graduation</span>
                  <span class="metric-value">{{ entry.graduationYear }}</span>
                </div>
              </div>
            </div>

            <p class="edu-summary">{{ entry.summary }}</p>

            <div class="edu-focus">
              <span class="focus-title">Key Academic Focus</span>
              <div class="focus-chips">
                <span
                  v-for="area in entry.focusAreas"
                  :key="area"
                  class="focus-chip"
                >
                  <span class="mdi mdi-check-circle-outline"></span>
                  <span>{{ area }}</span>
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'EducationSection',
  props: {
    education: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.edu-timeline {
  position: relative;
  padding-left: 3.25rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.edu-rail {
  position: absolute;
  left: 19px;
  top: 12px;
  bottom: 12px;
  width: 3px;
  background: var(--border-frost);
  border-radius: 4px;
  overflow: hidden;
}

.edu-rail-progress {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, var(--steel-blue), var(--frost-blue));
}

.edu-item {
  position: relative;
}

.edu-marker {
  position: absolute;
  left: -3.25rem;
  top: 1.75rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--deep-navy);
  color: var(--snow-white);
  border: 4px solid var(--bg-canvas);
  box-shadow: 0 0 0 1px var(--border-strong);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.edu-card {
  padding: 2rem 2.25rem;
}

.edu-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-subtle);
  margin-bottom: 1.25rem;
}

.edu-period {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin-bottom: 0.45rem;
}

.edu-institution {
  font-size: clamp(1.25rem, 2.2vw, 1.55rem);
  font-weight: 800;
  margin-bottom: 0.35rem;
}

.edu-program {
  font-size: 1rem;
  color: var(--text-secondary);
}

.edu-program strong {
  color: var(--text-primary);
  font-weight: 600;
}

.edu-metrics {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.metric-pill {
  display: flex;
  flex-direction: column;
  padding: 0.55rem 1rem;
  border-radius: var(--radius-md);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  min-width: 96px;
}

.metric-pill.is-accent {
  background: var(--deep-navy);
  border-color: var(--deep-navy);
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.metric-pill.is-accent .metric-label {
  color: var(--frost-blue);
}

.metric-value {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text-primary);
}

.metric-pill.is-accent .metric-value {
  color: var(--snow-white);
}

.edu-summary {
  color: var(--text-secondary);
  font-size: 0.98rem;
  line-height: 1.75;
  margin-bottom: 1.4rem;
}

.focus-title {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent-primary);
  margin-bottom: 0.75rem;
}

.focus-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.focus-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 0.85rem;
  border-radius: var(--radius-pill);
  background: var(--bg-elevated);
  border: 1px solid var(--border-frost);
  font-size: 0.85rem;
  color: var(--text-primary);
}

.focus-chip .mdi {
  color: var(--accent-primary);
}

@media (max-width: 640px) {
  .edu-timeline {
    padding-left: 2.35rem;
  }

  .edu-rail {
    left: 12px;
  }

  .edu-marker {
    left: -2.35rem;
    width: 28px;
    height: 28px;
    font-size: 0.85rem;
  }

  .edu-card {
    padding: 1.4rem;
  }
}
</style>
