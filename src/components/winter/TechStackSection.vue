<template>
  <section id="skills" class="winter-section skills-section">
    <div class="section-container">
      <div class="skills-top-row" v-reveal>
        <div class="section-header compact-header">
          <span class="section-kicker">04 / Skills &amp; Stack</span>
          <h2 class="section-title">Technology I Work With</h2>
          <p class="section-subtitle">
            Technologies I have studied and applied across academic and personal web development projects.
            Hover any crystal node to preview, or click to inspect my hands-on context.
          </p>
        </div>

        <!-- View Mode Switcher -->
        <div class="view-switcher frost-card" role="group" aria-label="Tech stack view mode">
          <button
            type="button"
            class="mode-btn"
            :class="{ 'is-active': viewMode === 'constellation' }"
            @click="viewMode = 'constellation'"
          >
            <span class="mdi mdi-crystal-ball"></span>
            <span>Constellation</span>
          </button>
          <button
            type="button"
            class="mode-btn"
            :class="{ 'is-active': viewMode === 'categories' }"
            @click="viewMode = 'categories'"
          >
            <span class="mdi mdi-view-grid-outline"></span>
            <span>Categories</span>
          </button>
        </div>
      </div>

      <!-- Category Filter Pills -->
      <div class="category-filter-bar" v-reveal="{ delay: 60 }" role="tablist" aria-label="Technology Categories">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.id ? 'true' : 'false'"
          class="filter-pill interactive-node"
          :class="{ 'is-active': activeCategory === cat.id }"
          @click="selectCategory(cat.id)"
        >
          <span>{{ cat.label }}</span>
          <span class="filter-count">{{ getCategoryCount(cat.id) }}</span>
        </button>
      </div>

      <!-- Main Interactive Showcase + Inspector Layout -->
      <div class="stack-workspace" v-reveal="{ delay: 120 }">
        <!-- Left: Constellation OR Categorized Grid -->
        <div class="stack-stage frost-card">
          <!-- CONSTELLATION MODE -->
          <div v-if="viewMode === 'constellation'" class="constellation-board">
            <svg class="constellation-lines" viewBox="0 0 640 420" preserveAspectRatio="none" aria-hidden="true">
              <line
                v-for="edge in constellationEdges"
                :key="edge.id"
                :x1="edge.x1"
                :y1="edge.y1"
                :x2="edge.x2"
                :y2="edge.y2"
                class="constellation-edge"
                :class="{ 'is-lit': edge.isLit }"
              />
            </svg>

            <div class="constellation-nodes">
              <button
                v-for="(tech, idx) in filteredTechs"
                :key="tech.id"
                type="button"
                class="crystal-node interactive-node"
                :class="{
                  'is-selected': selectedTech && selectedTech.id === tech.id,
                  'is-hovered': hoveredTech && hoveredTech.id === tech.id
                }"
                :style="nodePositionStyle(idx, filteredTechs.length)"
                :aria-label="tech.name + ' — ' + tech.categoryLabel"
                @mouseenter="hoveredTech = tech"
                @mouseleave="hoveredTech = null"
                @focus="hoveredTech = tech"
                @blur="hoveredTech = null"
                @click="selectedTech = tech"
              >
                <span class="node-ring"></span>
                <TechIcon :iconKey="tech.iconKey" :size="24" />
                <span class="node-tooltip">{{ tech.name }}</span>
                <span class="node-label-below">{{ tech.name }}</span>
              </button>
            </div>
          </div>

          <!-- CATEGORIZED GRID MODE -->
          <div v-else class="categorized-grid-board">
            <div
              v-for="group in groupedVisibleTechs"
              :key="group.id"
              class="tech-group-block"
            >
              <div class="group-heading">
                <span class="group-title">{{ group.label }}</span>
                <span class="group-line"></span>
              </div>

              <div class="tech-chip-grid">
                <button
                  v-for="tech in group.items"
                  :key="tech.id"
                  type="button"
                  class="tech-tile interactive-node"
                  :class="{ 'is-selected': selectedTech && selectedTech.id === tech.id }"
                  @mouseenter="hoveredTech = tech"
                  @mouseleave="hoveredTech = null"
                  @click="selectedTech = tech"
                >
                  <span class="tile-icon">
                    <TechIcon :iconKey="tech.iconKey" :size="22" />
                  </span>
                  <span class="tile-meta">
                    <span class="tile-name">{{ tech.name }}</span>
                    <span class="tile-context">{{ tech.context }}</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Interactive Technology Inspector Panel -->
        <aside class="tech-inspector frost-card" aria-live="polite">
          <transition name="frost-swap" mode="out-in">
            <div v-if="activeInspectorTech" :key="activeInspectorTech.id" class="inspector-body">
              <div class="inspector-header">
                <div class="inspector-icon-badge">
                  <TechIcon :iconKey="activeInspectorTech.iconKey" :size="30" />
                </div>
                <div>
                  <span class="inspector-cat">{{ activeInspectorTech.categoryLabel }}</span>
                  <h3 class="inspector-name">{{ activeInspectorTech.name }}</h3>
                </div>
              </div>

              <div class="inspector-context-pill">
                <span class="mdi mdi-snowflake"></span>
                <span>{{ activeInspectorTech.context }}</span>
              </div>

              <div class="inspector-section">
                <span class="inspector-label">Overview</span>
                <p class="inspector-text">{{ activeInspectorTech.description }}</p>
              </div>

              <div class="inspector-section">
                <span class="inspector-label">Practical Experience &amp; Study</span>
                <p class="inspector-text">{{ activeInspectorTech.experience }}</p>
              </div>

              <div class="inspector-footer">
                <span class="hint-text">
                  <span class="mdi mdi-cursor-default-click-outline"></span>
                  Click any technology to pin its details here
                </span>
              </div>
            </div>
          </transition>
        </aside>
      </div>
    </div>
  </section>
</template>

<script>
import TechIcon from './TechIcon.vue'

export default {
  name: 'TechStackSection',
  components: {
    TechIcon
  },
  props: {
    categories: {
      type: Array,
      required: true
    },
    items: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      activeCategory: 'all',
      viewMode: 'constellation',
      selectedTech: null,
      hoveredTech: null
    }
  },
  computed: {
    filteredTechs() {
      if (this.activeCategory === 'all') return this.items
      return this.items.filter((item) => item.category === this.activeCategory)
    },
    groupedVisibleTechs() {
      const targetCats =
        this.activeCategory === 'all'
          ? this.categories.filter((c) => c.id !== 'all')
          : this.categories.filter((c) => c.id === this.activeCategory)

      return targetCats
        .map((cat) => ({
          id: cat.id,
          label: cat.label,
          items: this.items.filter((item) => item.category === cat.id)
        }))
        .filter((group) => group.items.length > 0)
    },
    activeInspectorTech() {
      return this.hoveredTech || this.selectedTech || this.filteredTechs[0] || null
    },
    constellationEdges() {
      const list = this.filteredTechs
      const edges = []
      const coords = list.map((_, idx) => this.getSvgPoint(idx, list.length))
      const activeId = this.activeInspectorTech ? this.activeInspectorTech.id : null

      for (let i = 0; i < coords.length; i += 1) {
        const nextIdx = (i + 1) % coords.length
        if (list.length > 1) {
          edges.push({
            id: `ring-${i}`,
            x1: coords[i].x,
            y1: coords[i].y,
            x2: coords[nextIdx].x,
            y2: coords[nextIdx].y,
            isLit:
              list[i].id === activeId ||
              list[nextIdx].id === activeId
          })
        }
        if (list.length > 4) {
          const crossIdx = (i + 3) % coords.length
          edges.push({
            id: `cross-${i}`,
            x1: coords[i].x,
            y1: coords[i].y,
            x2: coords[crossIdx].x,
            y2: coords[crossIdx].y,
            isLit:
              list[i].id === activeId ||
              list[crossIdx].id === activeId
          })
        }
      }
      return edges
    }
  },
  created() {
    if (this.items.length > 0) {
      this.selectedTech = this.items.find((i) => i.id === 'vuejs') || this.items[0]
    }
  },
  methods: {
    getCategoryCount(catId) {
      if (catId === 'all') return this.items.length
      return this.items.filter((i) => i.category === catId).length
    },
    selectCategory(catId) {
      this.activeCategory = catId
      if (
        this.selectedTech &&
        catId !== 'all' &&
        this.selectedTech.category !== catId
      ) {
        this.selectedTech = this.filteredTechs[0] || null
      }
    },
    getCoordsPercent(idx, total) {
      if (total <= 1) return { x: 50, y: 50 }
      if (total <= 6) {
        const angle = (idx / total) * Math.PI * 2 - Math.PI / 2
        return {
          x: 50 + Math.cos(angle) * 32,
          y: 50 + Math.sin(angle) * 31
        }
      }
      // Dual concentric ice-crystal rings for full 17-tech constellation
      const innerCount = 6
      if (idx < innerCount) {
        const angle = (idx / innerCount) * Math.PI * 2 - Math.PI / 2
        return {
          x: 50 + Math.cos(angle) * 20,
          y: 50 + Math.sin(angle) * 21
        }
      }
      const outerTotal = total - innerCount
      const outerIdx = idx - innerCount
      const angle = (outerIdx / outerTotal) * Math.PI * 2 - Math.PI / 3
      return {
        x: 50 + Math.cos(angle) * 40,
        y: 50 + Math.sin(angle) * 39
      }
    },
    getSvgPoint(idx, total) {
      const pt = this.getCoordsPercent(idx, total)
      return {
        x: (pt.x / 100) * 640,
        y: (pt.y / 100) * 420
      }
    },
    nodePositionStyle(idx, total) {
      const pt = this.getCoordsPercent(idx, total)
      return {
        left: pt.x + '%',
        top: pt.y + '%'
      }
    }
  }
}
</script>

<style scoped>
.skills-top-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.75rem;
}

.compact-header {
  margin-bottom: 0;
}

.view-switcher {
  display: inline-flex;
  padding: 0.3rem;
  border-radius: var(--radius-pill);
  gap: 0.25rem;
}

.mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.48rem 0.95rem;
  border-radius: var(--radius-pill);
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.mode-btn.is-active {
  background: var(--deep-navy);
  color: var(--snow-white);
}

.category-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 2rem;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.52rem 0.95rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-frost);
  background: var(--bg-frosted);
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.filter-pill:hover {
  border-color: var(--accent-primary);
  color: var(--text-primary);
}

.filter-pill.is-active {
  background: var(--deep-navy);
  color: var(--snow-white);
  border-color: var(--deep-navy);
}

.filter-count {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  opacity: 0.78;
}

.stack-workspace {
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 1.5rem;
  align-items: stretch;
}

.stack-stage {
  padding: 1.5rem;
  min-height: 460px;
  display: flex;
  flex-direction: column;
}

/* Constellation View */
.constellation-board {
  position: relative;
  flex: 1;
  min-height: 420px;
  border-radius: var(--radius-md);
  background: radial-gradient(circle at 50% 50%, var(--bg-ice-tint) 0%, transparent 72%);
  overflow: hidden;
}

.constellation-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.constellation-edge {
  stroke: var(--frost-blue);
  stroke-width: 1;
  stroke-opacity: 0.35;
  transition: stroke-opacity var(--transition-fast), stroke-width var(--transition-fast);
}

.constellation-edge.is-lit {
  stroke: var(--steel-blue);
  stroke-width: 1.8;
  stroke-opacity: 0.75;
}

.constellation-nodes {
  position: relative;
  width: 100%;
  height: 420px;
}

.crystal-node {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 52px;
  height: 52px;
  border-radius: 16px;
  border: 1px solid var(--border-frost);
  background: var(--bg-elevated);
  backdrop-filter: blur(12px);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-frost);
  transition:
    transform var(--transition-fast),
    border-color var(--transition-fast),
    background-color var(--transition-fast),
    color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.crystal-node:hover,
.crystal-node.is-hovered {
  transform: translate(-50%, -50%) scale(1.12);
  border-color: var(--accent-primary);
  z-index: 6;
}

.crystal-node.is-selected {
  background: var(--deep-navy);
  color: var(--snow-white);
  border-color: var(--deep-navy);
  transform: translate(-50%, -50%) scale(1.12);
  box-shadow: 0 0 0 6px rgba(169, 197, 220, 0.35);
  z-index: 5;
}

.node-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-pill);
  background: var(--deep-navy);
  color: var(--snow-white);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms ease, transform 160ms ease;
}

.crystal-node:hover .node-tooltip,
.crystal-node:focus-visible .node-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.node-label-below {
  position: absolute;
  top: calc(100% + 5px);
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--text-secondary);
  white-space: nowrap;
  pointer-events: none;
}

/* Categorized Grid View */
.categorized-grid-board {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.group-heading {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 0.75rem;
}

.group-title {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
  white-space: nowrap;
}

.group-line {
  flex: 1;
  height: 1px;
  background: var(--border-subtle);
}

.tech-chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 0.7rem;
}

.tech-tile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0.85rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-frost);
  background: var(--bg-elevated);
  text-align: left;
  cursor: pointer;
  color: var(--text-primary);
  transition: all var(--transition-fast);
}

.tech-tile:hover {
  transform: translateY(-2px);
  border-color: var(--accent-primary);
}

.tech-tile.is-selected {
  background: var(--deep-navy);
  border-color: var(--deep-navy);
  color: var(--snow-white);
}

.tile-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--bg-ice-tint);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tech-tile.is-selected .tile-icon {
  background: rgba(244, 248, 252, 0.14);
}

.tile-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tile-name {
  font-size: 0.9rem;
  font-weight: 700;
}

.tile-context {
  font-size: 0.72rem;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tech-tile.is-selected .tile-context {
  color: var(--ice-blue);
}

/* Inspector Panel */
.tech-inspector {
  padding: 1.85rem;
  display: flex;
  flex-direction: column;
}

.inspector-body {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  height: 100%;
}

.inspector-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.inspector-icon-badge {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: var(--deep-navy);
  color: var(--snow-white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.inspector-cat {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
  margin-bottom: 0.2rem;
}

.inspector-name {
  font-size: 1.5rem;
  font-weight: 800;
}

.inspector-context-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  align-self: flex-start;
  padding: 0.35rem 0.85rem;
  border-radius: var(--radius-pill);
  background: var(--bg-ice-tint);
  border: 1px solid var(--border-frost);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-primary);
}

.inspector-section {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.inspector-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-primary);
}

.inspector-text {
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.inspector-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle);
}

.hint-text {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.frost-swap-enter-active,
.frost-swap-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.frost-swap-enter,
.frost-swap-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

@media (max-width: 980px) {
  .stack-workspace {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 620px) {
  .constellation-nodes {
    height: 360px;
  }

  .crystal-node {
    width: 42px;
    height: 42px;
    border-radius: 12px;
  }

  .node-label-below {
    display: none;
  }
}
</style>
