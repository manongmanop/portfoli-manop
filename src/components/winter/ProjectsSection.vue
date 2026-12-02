<template>
  <section id="projects" class="winter-section projects-section">
    <div class="section-container">
      <div class="section-header" v-reveal>
        <span class="section-kicker">{{ projects.kicker }}</span>
        <h2 class="section-title">{{ projects.title }}</h2>
        <p class="section-subtitle">{{ projects.subtitle }}</p>
      </div>

      <!-- Featured Project Card -->
      <article class="featured-project frost-card" v-reveal="{ variant: 'scale', delay: 80 }">
        <!-- Visual Thumbnail / Interactive Winter UI Mockup -->
        <div class="featured-visual" @click="openPreview(projects.featured)">
          <div class="mockup-window">
            <div class="mockup-bar">
              <div class="mockup-dots">
                <span></span><span></span><span></span>
              </div>
              <span class="mockup-url">ai-posture-analysis / workout-session</span>
            </div>

            <div class="mockup-canvas">
              <!-- Pose Detection Skeletal Visualization -->
              <div class="pose-viewport">
                <span class="pose-chip">MediaPipe Pose</span>
                <svg class="pose-skeleton" viewBox="0 0 180 180" fill="none">
                  <circle cx="90" cy="36" r="12" stroke="currentColor" stroke-width="2" />
                  <line x1="90" y1="48" x2="90" y2="96" stroke="currentColor" stroke-width="2.2" />
                  <polyline points="54,78 72,62 90,60 108,62 126,78" stroke="currentColor" stroke-width="2.2" />
                  <polyline points="66,144 76,118 90,96 104,118 114,144" stroke="currentColor" stroke-width="2.2" />
                  <!-- Joint Keypoints -->
                  <circle cx="90" cy="60" r="3.5" fill="#F4F8FC" />
                  <circle cx="72" cy="62" r="3.5" fill="#F4F8FC" />
                  <circle cx="108" cy="62" r="3.5" fill="#F4F8FC" />
                  <circle cx="90" cy="96" r="3.5" fill="#F4F8FC" />
                  <circle cx="76" cy="118" r="3.5" fill="#F4F8FC" />
                  <circle cx="104" cy="118" r="3.5" fill="#F4F8FC" />
                </svg>
              </div>

              <!-- Live Telemetry Cards (Illustrative UI Mockup) -->
              <div class="mockup-metrics">
                <div class="mock-stat">
                  <span class="mock-stat-label">Posture Analysis</span>
                  <span class="mock-stat-val">Real-Time Keypoints</span>
                </div>
                <div class="mock-stat">
                  <span class="mock-stat-label">Rep Counter &amp; Timer</span>
                  <span class="mock-stat-val">Workout Tracking</span>
                </div>
                <div class="mock-stat">
                  <span class="mock-stat-label">Summary &amp; History</span>
                  <span class="mock-stat-val">MongoDB + Firebase</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Featured Project Details -->
        <div class="featured-content">
          <div class="featured-meta-row">
            <span class="project-badge is-featured">
              <span class="mdi mdi-star-four-points"></span>
              <span>{{ projects.featured.badge }}</span>
            </span>
          </div>

          <h3 class="featured-title">{{ projects.featured.name }}</h3>
          <p class="featured-desc">{{ projects.featured.description }}</p>

          <div class="tech-tag-row">
            <span
              v-for="tech in projects.featured.technologies"
              :key="tech"
              class="tech-tag"
            >
              {{ tech }}
            </span>
          </div>

          <div class="featured-columns">
            <div class="detail-block">
              <h4 class="detail-heading">Key Features</h4>
              <ul class="detail-list">
                <li v-for="feat in projects.featured.features" :key="feat">
                  <span class="mdi mdi-snowflake"></span>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>

            <div class="detail-block">
              <h4 class="detail-heading">My Contribution</h4>
              <ul class="detail-list">
                <li v-for="item in projects.featured.contributions" :key="item">
                  <span class="mdi mdi-check-circle-outline"></span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="project-actions">
            <button
              type="button"
              class="btn-project-primary"
              @click="openPreview(projects.featured)"
            >
              <span class="mdi mdi-eye-outline"></span>
              <span>View Project</span>
            </button>

            <button
              type="button"
              class="btn-project-secondary"
              @click="handleExternalLink(projects.featured.githubUrl, 'GitHub Repository')"
            >
              <span class="mdi mdi-github"></span>
              <span>GitHub</span>
            </button>
          </div>
        </div>
      </article>

      <!-- Additional Project Slots (Editable Placeholders) -->
      <div class="placeholder-grid">
        <article
          v-for="(proj, idx) in projects.placeholders"
          :key="proj.id"
          class="placeholder-card frost-card"
          v-reveal="{ delay: 140 + idx * 90 }"
        >
          <div class="placeholder-thumb">
            <div class="thumb-pattern">
              <span class="mdi mdi-cube-outline"></span>
              <span>Editable Project Preview</span>
            </div>
          </div>

          <div class="placeholder-body">
            <span class="project-badge">{{ proj.badge }}</span>
            <h3 class="placeholder-title">{{ proj.name }}</h3>
            <p class="placeholder-desc">{{ proj.description }}</p>

            <div class="tech-tag-row">
              <span
                v-for="tech in proj.technologies"
                :key="tech"
                class="tech-tag"
              >
                {{ tech }}
              </span>
            </div>

            <div class="project-actions compact-actions">
              <button
                type="button"
                class="btn-project-primary"
                @click="openPreview(proj)"
              >
                <span class="mdi mdi-eye-outline"></span>
                <span>View Project</span>
              </button>
              <button
                type="button"
                class="btn-project-secondary"
                @click="handleExternalLink(proj.githubUrl, 'GitHub Repository')"
              >
                <span class="mdi mdi-github"></span>
                <span>GitHub</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Interactive Project Preview Modal -->
    <transition name="modal-fade">
      <div
        v-if="activeModalProject"
        class="project-modal-backdrop"
        role="dialog"
        aria-modal="true"
        @click.self="activeModalProject = null"
      >
        <div class="project-modal frost-card">
          <div class="modal-top">
            <div>
              <span class="project-badge is-featured">{{ activeModalProject.badge }}</span>
              <h3 class="modal-title">{{ activeModalProject.name }}</h3>
            </div>
            <button
              type="button"
              class="modal-close"
              aria-label="Close project preview"
              @click="activeModalProject = null"
            >
              <span class="mdi mdi-close"></span>
            </button>
          </div>

          <p class="modal-desc">{{ activeModalProject.description }}</p>

          <div class="modal-stack">
            <span class="detail-heading">Technologies</span>
            <div class="tech-tag-row">
              <span v-for="t in activeModalProject.technologies" :key="t" class="tech-tag">{{ t }}</span>
            </div>
          </div>

          <div v-if="activeModalProject.contributions" class="modal-columns">
            <div>
              <span class="detail-heading">Features</span>
              <ul class="detail-list">
                <li v-for="f in activeModalProject.features" :key="f">
                  <span class="mdi mdi-snowflake"></span>
                  <span>{{ f }}</span>
                </li>
              </ul>
            </div>
            <div>
              <span class="detail-heading">My Contribution</span>
              <ul class="detail-list">
                <li v-for="c in activeModalProject.contributions" :key="c">
                  <span class="mdi mdi-check-circle-outline"></span>
                  <span>{{ c }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div v-if="linkNotice" class="link-notice">
            <span class="mdi mdi-information-outline"></span>
            <span>{{ linkNotice }}</span>
          </div>

          <div class="modal-footer">
            <button
              type="button"
              class="btn-project-primary"
              @click="handleExternalLink(activeModalProject.liveUrl, 'Live Demo')"
            >
              <span class="mdi mdi-open-in-new"></span>
              <span>Open Live Link</span>
            </button>
            <button
              type="button"
              class="btn-project-secondary"
              @click="handleExternalLink(activeModalProject.githubUrl, 'GitHub Repository')"
            >
              <span class="mdi mdi-github"></span>
              <span>Open GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script>
export default {
  name: 'ProjectsSection',
  props: {
    projects: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      activeModalProject: null,
      linkNotice: ''
    }
  },
  methods: {
    openPreview(project) {
      this.linkNotice = ''
      this.activeModalProject = project
    },
    handleExternalLink(url, label) {
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
      if (!this.activeModalProject) {
        this.activeModalProject = this.projects.featured
      }
      this.linkNotice = `${label} URL is not linked yet. Add your actual URL in src/data/portfolioData.js when ready.`
    }
  }
}
</script>

<style scoped>
.featured-project {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 2.25rem;
  padding: 2rem;
  margin-bottom: 2rem;
  align-items: center;
}

.featured-visual {
  cursor: pointer;
}

.mockup-window {
  border-radius: 20px;
  overflow: hidden;
  background: var(--deep-navy);
  border: 1px solid rgba(169, 197, 220, 0.28);
  box-shadow: var(--shadow-frost-lg);
  transition: transform var(--transition-base);
}

.featured-project:hover .mockup-window {
  transform: scale(1.018);
}

.mockup-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  background: rgba(18, 32, 48, 0.72);
  border-bottom: 1px solid rgba(169, 197, 220, 0.16);
}

.mockup-dots {
  display: flex;
  gap: 0.35rem;
}

.mockup-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(220, 234, 245, 0.35);
}

.mockup-url {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--frost-blue);
  opacity: 0.85;
}

.mockup-canvas {
  padding: 1.25rem;
  display: grid;
  grid-template-columns: 1fr 0.95fr;
  gap: 1rem;
  align-items: center;
}

.pose-viewport {
  position: relative;
  border-radius: 14px;
  padding: 1rem;
  background: linear-gradient(155deg, rgba(102, 136, 168, 0.24), rgba(220, 234, 245, 0.08));
  border: 1px solid rgba(169, 197, 220, 0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 210px;
}

.pose-chip {
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  padding: 0.2rem 0.55rem;
  border-radius: var(--radius-pill);
  background: rgba(244, 248, 252, 0.14);
  color: var(--ice-blue);
}

.pose-skeleton {
  width: 145px;
  height: 145px;
  color: var(--frost-blue);
}

.mockup-metrics {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.mock-stat {
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  background: rgba(244, 248, 252, 0.08);
  border: 1px solid rgba(169, 197, 220, 0.2);
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.mock-stat-label {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--frost-blue);
}

.mock-stat-val {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--snow-white);
}

.project-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.78rem;
  border-radius: var(--radius-pill);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--accent-primary);
  margin-bottom: 0.8rem;
}

.project-badge.is-featured {
  background: var(--deep-navy);
  border-color: var(--deep-navy);
  color: var(--snow-white);
}

.featured-title {
  font-size: clamp(1.25rem, 2.2vw, 1.65rem);
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 0.75rem;
}

.featured-desc {
  color: var(--text-secondary);
  font-size: 0.97rem;
  line-height: 1.7;
  margin-bottom: 1.15rem;
}

.tech-tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.35rem;
}

.tech-tag {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  padding: 0.28rem 0.68rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--text-primary);
}

.featured-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.detail-heading {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
  margin-bottom: 0.55rem;
}

.detail-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
}

.detail-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.48rem;
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.45;
}

.detail-list .mdi {
  color: var(--accent-primary);
  margin-top: 2px;
  flex-shrink: 0;
}

.project-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn-project-primary,
.btn-project-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  padding: 0.68rem 1.25rem;
  border-radius: var(--radius-pill);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast);
}

.btn-project-primary {
  border: 1px solid var(--deep-navy);
  background: var(--deep-navy);
  color: var(--snow-white);
}

.btn-project-primary:hover {
  transform: translateY(-2px);
  background: var(--steel-blue);
  border-color: var(--steel-blue);
}

.btn-project-secondary {
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.btn-project-secondary:hover {
  transform: translateY(-2px);
  background: var(--bg-ice-tint);
  border-color: var(--accent-primary);
}

/* Additional Placeholders */
.placeholder-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.placeholder-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.placeholder-card:hover {
  transform: translateY(-4px);
}

.placeholder-thumb {
  height: 165px;
  background: linear-gradient(135deg, var(--ice-blue), rgba(169, 197, 220, 0.35));
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.thumb-pattern {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  color: var(--deep-navy);
  opacity: 0.72;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  transition: transform var(--transition-base);
}

.placeholder-card:hover .thumb-pattern {
  transform: scale(1.06);
}

.thumb-pattern .mdi {
  font-size: 2rem;
}

.placeholder-body {
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.placeholder-title {
  font-size: 1.18rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.placeholder-desc {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 1rem;
}

.compact-actions {
  margin-top: auto;
}

/* Modal */
.project-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(27, 44, 64, 0.58);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.project-modal {
  max-width: 680px;
  width: 100%;
  max-height: 88vh;
  overflow-y: auto;
  padding: 2rem;
  background: var(--bg-elevated);
}

.modal-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.modal-title {
  font-size: 1.35rem;
  font-weight: 800;
}

.modal-close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border-frost);
  background: var(--bg-ice-tint);
  color: var(--text-primary);
  cursor: pointer;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.modal-desc {
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 1.25rem;
}

.modal-stack {
  margin-bottom: 1.25rem;
}

.modal-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
  margin-bottom: 1.25rem;
}

.link-notice {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 1rem;
  border-radius: var(--radius-sm);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-strong);
  font-size: 0.86rem;
  color: var(--text-primary);
  margin-bottom: 1.25rem;
}

.modal-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 220ms ease;
}

.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 960px) {
  .featured-project {
    grid-template-columns: 1fr;
    padding: 1.5rem;
  }
}

@media (max-width: 680px) {
  .mockup-canvas,
  .featured-columns,
  .placeholder-grid,
  .modal-columns {
    grid-template-columns: 1fr;
  }
}
</style>
