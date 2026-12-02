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
        <!-- Real Project Screenshot Showcase -->
        <div class="featured-visual" @click="openPreview(projects.featured)">
          <div class="media-window">
            <div class="media-bar">
              <div class="media-dots">
                <span></span><span></span><span></span>
              </div>
              <span class="media-label">{{ projects.featured.shortName || projects.featured.name }}</span>
            </div>

            <div class="media-stage">
              <img
                v-if="projects.featured.image && !featuredImgError"
                :src="projects.featured.image"
                :alt="projects.featured.imageAlt || projects.featured.name"
                class="featured-screenshot"
                @error="featuredImgError = true"
              />
              <div v-else class="screenshot-placeholder">
                <div class="placeholder-icon-ring">
                  <span class="mdi mdi-image-outline"></span>
                </div>
                <span class="placeholder-heading">Project Screenshot Ready</span>
                <p class="placeholder-hint">
                  Place your screenshot in <code>src/assets/</code> (or <code>public/img/projects/</code>) and set
                  <code>projectsData.featured.image</code> in <code>src/data/portfolioData.js</code>.
                </p>
              </div>

              <span v-if="featuredImageCount > 0 && !featuredImgError" class="preview-pill">
                <span class="mdi mdi-image-multiple-outline"></span>
                <span>
                  {{ featuredImageCount > 1 ? `Click to view ${featuredImageCount} images` : 'Click to view popup' }}
                </span>
              </span>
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
          <div class="placeholder-thumb" @click="openPreview(proj)">
            <img
              v-if="proj.image"
              :src="proj.image"
              :alt="proj.name"
              class="placeholder-img"
            />
            <div v-else class="thumb-pattern">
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

    <!-- Interactive Project Preview & Image Gallery Popup -->
    <transition name="modal-fade">
      <div
        v-if="activeModalProject"
        class="project-modal-backdrop"
        role="dialog"
        aria-modal="true"
        @click.self="closePreview"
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
              @click="closePreview"
            >
              <span class="mdi mdi-close"></span>
            </button>
          </div>

          <!-- Interactive Multi-Image Gallery inside Popup -->
          <div v-if="modalImages.length > 0" class="modal-gallery">
            <div class="gallery-stage">
              <img
                :src="currentModalImage.src"
                :alt="currentModalImage.caption || activeModalProject.name"
                class="modal-screenshot"
                @click="isLightboxZoomed = true"
              />

              <button
                v-if="modalImages.length > 1"
                type="button"
                class="gallery-nav prev"
                aria-label="Previous screenshot"
                @click.stop="prevImage"
              >
                <span class="mdi mdi-chevron-left"></span>
              </button>

              <button
                v-if="modalImages.length > 1"
                type="button"
                class="gallery-nav next"
                aria-label="Next screenshot"
                @click.stop="nextImage"
              >
                <span class="mdi mdi-chevron-right"></span>
              </button>

              <div class="gallery-overlay-bar">
                <span class="gallery-counter">
                  {{ activeImageIndex + 1 }} / {{ modalImages.length }}
                </span>
                <button
                  type="button"
                  class="zoom-btn"
                  aria-label="Enlarge screenshot"
                  @click.stop="isLightboxZoomed = true"
                >
                  <span class="mdi mdi-arrow-expand-all"></span>
                  <span>Zoom</span>
                </button>
              </div>
            </div>

            <p v-if="currentModalImage.caption" class="gallery-caption">
              {{ currentModalImage.caption }}
            </p>

            <!-- Thumbnail Strip -->
            <div v-if="modalImages.length > 1" class="gallery-thumbs">
              <button
                v-for="(img, idx) in modalImages"
                :key="'thumb-' + idx"
                type="button"
                class="thumb-item"
                :class="{ 'is-active': activeImageIndex === idx }"
                @click="activeImageIndex = idx"
              >
                <img :src="img.src" :alt="img.caption || `Screenshot ${idx + 1}`" />
              </button>
            </div>
          </div>

          <div v-else class="modal-empty-gallery">
            <span class="mdi mdi-image-multiple-outline"></span>
            <span>
              Add screenshots to <code>image</code> and <code>gallery</code> in
              <code>src/data/portfolioData.js</code> to display interactive project images here.
            </span>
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

    <!-- Fullscreen Image Lightbox Zoom -->
    <transition name="modal-fade">
      <div
        v-if="isLightboxZoomed && currentModalImage"
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        @click.self="isLightboxZoomed = false"
      >
        <button
          type="button"
          class="lightbox-close"
          aria-label="Close fullscreen image"
          @click="isLightboxZoomed = false"
        >
          <span class="mdi mdi-close"></span>
        </button>

        <button
          v-if="modalImages.length > 1"
          type="button"
          class="lightbox-nav prev"
          aria-label="Previous image"
          @click.stop="prevImage"
        >
          <span class="mdi mdi-chevron-left"></span>
        </button>

        <div class="lightbox-figure">
          <img
            :src="currentModalImage.src"
            :alt="currentModalImage.caption || activeModalProject.name"
            class="lightbox-img"
          />
          <p v-if="currentModalImage.caption" class="lightbox-caption">
            {{ currentModalImage.caption }} ({{ activeImageIndex + 1 }} / {{ modalImages.length }})
          </p>
        </div>

        <button
          v-if="modalImages.length > 1"
          type="button"
          class="lightbox-nav next"
          aria-label="Next image"
          @click.stop="nextImage"
        >
          <span class="mdi mdi-chevron-right"></span>
        </button>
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
      activeImageIndex: 0,
      isLightboxZoomed: false,
      linkNotice: '',
      featuredImgError: false
    }
  },
  computed: {
    featuredImageCount() {
      return this.normalizeProjectImages(this.projects.featured).length
    },
    modalImages() {
      if (!this.activeModalProject) return []
      return this.normalizeProjectImages(this.activeModalProject)
    },
    currentModalImage() {
      return this.modalImages[this.activeImageIndex] || null
    }
  },
  mounted() {
    window.addEventListener('keydown', this.onKeydown)
  },
  beforeDestroy() {
    window.removeEventListener('keydown', this.onKeydown)
  },
  methods: {
    normalizeProjectImages(project) {
      if (!project) return []
      const list = []
      const seen = new Set()

      const pushEntry = (entry) => {
        if (!entry) return
        const src = typeof entry === 'string' ? entry : entry.src
        if (!src || seen.has(src)) return
        seen.add(src)
        list.push({
          src,
          caption: typeof entry === 'object' ? (entry.caption || '') : ''
        })
      }

      if (project.image) {
        pushEntry({ src: project.image, caption: project.imageAlt || '' })
      }
      if (Array.isArray(project.gallery)) {
        project.gallery.forEach(pushEntry)
      }
      return list
    },
    openPreview(project) {
      this.linkNotice = ''
      this.activeImageIndex = 0
      this.isLightboxZoomed = false
      this.activeModalProject = project
    },
    closePreview() {
      this.isLightboxZoomed = false
      this.activeModalProject = null
    },
    prevImage() {
      if (this.modalImages.length <= 1) return
      this.activeImageIndex =
        (this.activeImageIndex - 1 + this.modalImages.length) % this.modalImages.length
    },
    nextImage() {
      if (this.modalImages.length <= 1) return
      this.activeImageIndex = (this.activeImageIndex + 1) % this.modalImages.length
    },
    onKeydown(e) {
      if (!this.activeModalProject) return
      if (e.key === 'Escape') {
        if (this.isLightboxZoomed) {
          this.isLightboxZoomed = false
        } else {
          this.closePreview()
        }
      } else if (e.key === 'ArrowLeft') {
        this.prevImage()
      } else if (e.key === 'ArrowRight') {
        this.nextImage()
      }
    },
    handleExternalLink(url, label) {
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
      if (!this.activeModalProject) {
        this.openPreview(this.projects.featured)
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

.media-window {
  border-radius: 20px;
  overflow: hidden;
  background: var(--bg-elevated);
  border: 1px solid var(--border-frost);
  box-shadow: var(--shadow-frost-lg);
  transition: transform var(--transition-base);
}

.featured-project:hover .media-window {
  transform: scale(1.015);
}

.media-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.72rem 1rem;
  background: var(--deep-navy);
  border-bottom: 1px solid rgba(169, 197, 220, 0.22);
}

.media-dots {
  display: flex;
  gap: 0.35rem;
}

.media-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(220, 234, 245, 0.4);
}

.media-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ice-blue);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.media-stage {
  position: relative;
  aspect-ratio: 16 / 10.5;
  background: linear-gradient(145deg, var(--ice-blue), rgba(244, 248, 252, 0.85));
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.featured-screenshot {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform var(--transition-slow);
}

.featured-project:hover .featured-screenshot {
  transform: scale(1.04);
}

.preview-pill {
  position: absolute;
  right: 0.85rem;
  bottom: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.35rem 0.78rem;
  border-radius: var(--radius-pill);
  background: rgba(37, 59, 85, 0.82);
  backdrop-filter: blur(8px);
  color: var(--snow-white);
  font-family: var(--font-mono);
  font-size: 0.72rem;
}

.screenshot-placeholder {
  padding: 1.75rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  color: var(--deep-navy);
}

.placeholder-icon-ring {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--border-frost);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.65rem;
  color: var(--steel-blue);
}

.placeholder-heading {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--deep-navy);
}

.placeholder-hint {
  max-width: 340px;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--slate-gray);
}

.placeholder-hint code {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.7);
  color: var(--deep-navy);
}

.placeholder-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform var(--transition-base);
}

.placeholder-card:hover .placeholder-img {
  transform: scale(1.04);
}

.modal-gallery {
  margin-bottom: 1.35rem;
}

.gallery-stage {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--border-frost);
  background: var(--bg-ice-tint);
}

.modal-screenshot {
  width: 100%;
  max-height: 380px;
  object-fit: cover;
  display: block;
  cursor: zoom-in;
}

.gallery-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(244, 248, 252, 0.38);
  background: rgba(37, 59, 85, 0.78);
  color: var(--snow-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  cursor: pointer;
  transition: background-color var(--transition-fast), transform var(--transition-fast);
}

.gallery-nav:hover {
  background: var(--deep-navy);
  transform: translateY(-50%) scale(1.06);
}

.gallery-nav.prev {
  left: 0.75rem;
}

.gallery-nav.next {
  right: 0.75rem;
}

.gallery-overlay-bar {
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
  bottom: 0.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}

.gallery-counter,
.zoom-btn {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.72rem;
  border-radius: var(--radius-pill);
  background: rgba(37, 59, 85, 0.82);
  backdrop-filter: blur(8px);
  color: var(--snow-white);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  border: 1px solid rgba(244, 248, 252, 0.2);
}

.zoom-btn {
  cursor: pointer;
}

.zoom-btn:hover {
  background: var(--deep-navy);
}

.gallery-caption {
  margin-top: 0.65rem;
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-align: center;
}

.gallery-thumbs {
  display: flex;
  gap: 0.55rem;
  margin-top: 0.75rem;
  overflow-x: auto;
  padding-bottom: 0.2rem;
}

.thumb-item {
  width: 74px;
  height: 52px;
  padding: 0;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid transparent;
  background: var(--bg-ice-tint);
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.68;
  transition: opacity var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}

.thumb-item:hover {
  opacity: 0.95;
}

.thumb-item.is-active {
  opacity: 1;
  border-color: var(--deep-navy);
  transform: translateY(-2px);
}

.thumb-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.modal-empty-gallery {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.9rem 1.1rem;
  border-radius: var(--radius-md);
  background: var(--bg-ice-tint);
  border: 1px dashed var(--border-strong);
  font-size: 0.84rem;
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.modal-empty-gallery .mdi {
  font-size: 1.35rem;
  color: var(--accent-primary);
  flex-shrink: 0;
}

.modal-empty-gallery code {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-primary);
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
  cursor: pointer;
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
  align-items: flex-start;
  justify-content: center;
  overflow-y: auto;
  padding: 5.75rem 1.25rem 2rem;
}

.project-modal {
  max-width: 760px;
  width: 100%;
  max-height: calc(100vh - 7.75rem);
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

/* Fullscreen Lightbox */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(16, 28, 42, 0.9);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.lightbox-figure {
  max-width: 92vw;
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.lightbox-img {
  max-width: 100%;
  max-height: 80vh;
  border-radius: 14px;
  border: 1px solid rgba(169, 197, 220, 0.3);
  box-shadow: var(--shadow-frost-lg);
  object-fit: contain;
}

.lightbox-caption {
  color: var(--ice-blue);
  font-size: 0.9rem;
  text-align: center;
}

.lightbox-close {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(244, 248, 252, 0.3);
  background: rgba(37, 59, 85, 0.85);
  color: var(--snow-white);
  font-size: 1.25rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.lightbox-nav {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(244, 248, 252, 0.3);
  background: rgba(37, 59, 85, 0.85);
  color: var(--snow-white);
  font-size: 1.65rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.lightbox-nav.prev {
  left: 1.25rem;
}

.lightbox-nav.next {
  right: 1.25rem;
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
  .featured-columns,
  .placeholder-grid,
  .modal-columns {
    grid-template-columns: 1fr;
  }
}
</style>
