<template>
  <section id="contact" class="winter-section contact-section">
    <div class="section-container">
      <div class="contact-card frost-card" v-reveal="{ variant: 'scale' }">
        <div class="contact-intro">
          <span class="section-kicker">{{ contact.kicker }}</span>
          <h2 class="contact-title">{{ contact.closingMessage }}</h2>
          <p class="contact-subtitle">{{ contact.subMessage }}</p>

          <div class="contact-cta-row">
            <a
              :href="'mailto:' + contact.email"
              class="btn-contact-primary"
            >
              <span class="mdi mdi-email-outline"></span>
              <span>Send Email</span>
            </a>

            <button
              type="button"
              class="btn-contact-secondary"
              @click="copyEmail"
            >
              <span class="mdi" :class="copied ? 'mdi-check' : 'mdi-content-copy'"></span>
              <span>{{ copied ? 'Email Copied!' : 'Copy Email' }}</span>
            </button>
          </div>
        </div>

        <div class="contact-channels">
          <a
            :href="'mailto:' + contact.email"
            class="channel-item frost-card interactive-node"
          >
            <div class="channel-icon">
              <span class="mdi mdi-email-outline"></span>
            </div>
            <div class="channel-meta">
              <span class="channel-label">Email</span>
              <span class="channel-value">{{ contact.email }}</span>
            </div>
            <span class="mdi mdi-arrow-top-right channel-arrow"></span>
          </a>

          <a
            :href="contact.github"
            target="_blank"
            rel="noopener noreferrer"
            class="channel-item frost-card interactive-node"
          >
            <div class="channel-icon">
              <span class="mdi mdi-github"></span>
            </div>
            <div class="channel-meta">
              <span class="channel-label">GitHub</span>
              <span class="channel-value">github.com/manongmanop</span>
            </div>
            <span class="mdi mdi-arrow-top-right channel-arrow"></span>
          </a>

          <a
            :href="contact.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="channel-item frost-card interactive-node"
          >
            <div class="channel-icon">
              <span class="mdi mdi-linkedin"></span>
            </div>
            <div class="channel-meta">
              <span class="channel-label">LinkedIn</span>
              <span class="channel-value">linkedin.com/in/manop-vientiane</span>
            </div>
            <span class="mdi mdi-arrow-top-right channel-arrow"></span>
          </a>
        </div>
      </div>
    </div>

    <!-- Winter Ridge Footer -->
    <footer class="winter-footer">
      <svg class="footer-ridge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,96 L180,58 L360,88 L560,34 L760,78 L960,28 L1160,74 L1320,46 L1440,84 L1440,120 L0,120 Z"
          fill="currentColor"
          fill-opacity="0.16"
        />
        <path
          d="M0,108 L240,76 L460,98 L700,52 L920,92 L1180,58 L1440,96 L1440,120 L0,120 Z"
          fill="currentColor"
          fill-opacity="0.28"
        />
      </svg>

      <div class="footer-inner section-container">
        <div class="footer-brand">
          <span class="mdi mdi-snowflake"></span>
          <span>Manop Vientiane · Junior Software Engineer</span>
        </div>

        <p class="footer-note">
          Crafted in Modern Winter / Arctic Minimalism with Vue.js
        </p>
      </div>
    </footer>
  </section>
</template>

<script>
export default {
  name: 'ContactFooterSection',
  props: {
    contact: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      copied: false
    }
  },
  methods: {
    copyEmail() {
      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(this.contact.email).then(() => {
          this.copied = true
          setTimeout(() => {
            this.copied = false
          }, 2200)
        })
      }
    }
  }
}
</script>

<style scoped>
.contact-section {
  padding-bottom: 0;
}

.contact-card {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2.25rem;
  padding: 2.75rem;
  align-items: center;
  margin-bottom: 4.5rem;
}

.contact-title {
  font-size: clamp(1.85rem, 3.2vw, 2.55rem);
  font-weight: 800;
  margin: 0.75rem 0 0.9rem;
}

.contact-subtitle {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: 1.75rem;
}

.contact-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn-contact-primary,
.btn-contact-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.82rem 1.45rem;
  border-radius: var(--radius-pill);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: transform var(--transition-fast), background-color var(--transition-fast);
}

.btn-contact-primary {
  background: var(--deep-navy);
  color: var(--snow-white);
  border: 1px solid var(--deep-navy);
}

.btn-contact-primary:hover {
  transform: translateY(-2px);
  background: var(--steel-blue);
  border-color: var(--steel-blue);
}

.btn-contact-secondary {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
}

.btn-contact-secondary:hover {
  transform: translateY(-2px);
  background: var(--bg-ice-tint);
}

.contact-channels {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.channel-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: var(--radius-md);
  text-decoration: none;
  color: inherit;
}

.channel-item:hover {
  transform: translateX(4px);
}

.channel-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  color: var(--accent-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
}

.channel-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}

.channel-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
}

.channel-value {
  font-size: 0.94rem;
  font-weight: 600;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.channel-arrow {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

/* Footer */
.winter-footer {
  position: relative;
  padding-top: 3rem;
  color: var(--frost-blue);
}

.footer-ridge {
  display: block;
  width: 100%;
  height: 68px;
}

.footer-inner {
  padding: 1.4rem 1.5rem 2.2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-ice-tint);
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

.footer-brand .mdi {
  color: var(--accent-primary);
}

.footer-note {
  font-size: 0.84rem;
  color: var(--text-secondary);
}

@media (max-width: 900px) {
  .contact-card {
    grid-template-columns: 1fr;
    padding: 1.75rem;
  }
}
</style>
