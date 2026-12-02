<template>
  <span class="tech-icon-wrap" :style="{ width: size + 'px', height: size + 'px' }" aria-hidden="true">
    <!-- HTML5 -->
    <svg v-if="iconKey === 'html'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" />
      <path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-1.8" />
    </svg>

    <!-- CSS3 -->
    <svg v-else-if="iconKey === 'css'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" />
      <path d="M8 8h8l-4 3.5h3.5l-.4 3.6L12 16l-3.1-.9" />
    </svg>

    <!-- JavaScript -->
    <svg v-else-if="iconKey === 'javascript'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10 10v5a2 2 0 0 1-2 2h-.5" />
      <path d="M17 11.2a2 2 0 0 0-1.8-.9c-1 0-1.7.5-1.7 1.3 0 1 1 1.3 2 1.6 1 .3 1.7.7 1.7 1.7 0 1-.8 1.6-2 1.6a2.3 2.3 0 0 1-2-.9" />
    </svg>

    <!-- React -->
    <svg v-else-if="iconKey === 'react'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </svg>

    <!-- Vue.js -->
    <svg v-else-if="iconKey === 'vue'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 4l10 17L22 4h-4l-6 10.2L6 4H2z" />
      <path d="M6.5 4L12 13.5 17.5 4" />
    </svg>

    <!-- Node.js -->
    <svg v-else-if="iconKey === 'nodejs'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" />
      <path d="M9.5 14.5V9.5l5 5V9.5" />
    </svg>

    <!-- Express.js -->
    <svg v-else-if="iconKey === 'express'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 12h7.5a3.5 3.5 0 1 0-3.5-3.5v4A3.5 3.5 0 0 0 10.5 16H12" />
      <path d="M14.5 9l6 7" />
      <path d="M20.5 9l-6 7" />
    </svg>

    <!-- Golang -->
    <svg v-else-if="iconKey === 'golang'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3.5 9.5h4" />
      <path d="M2.5 12.5h4.5" />
      <path d="M4 15.5h3.5" />
      <circle cx="11.5" cy="12" r="3.5" />
      <path d="M12 12h3v1.5" />
      <circle cx="18.5" cy="12" r="3" />
    </svg>

    <!-- MongoDB -->
    <svg v-else-if="iconKey === 'mongodb'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5c3.5 4 5 7.3 5 10.5a5 5 0 0 1-10 0c0-3.2 1.5-6.5 5-10.5z" />
      <path d="M12 8v13.5" />
    </svg>

    <!-- MySQL -->
    <svg v-else-if="iconKey === 'mysql'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
      <path d="M5 5.5v13c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-13" />
      <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
    </svg>

    <!-- Docker -->
    <svg v-else-if="iconKey === 'docker'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <rect x="6" y="7" width="3" height="3" />
      <rect x="10" y="7" width="3" height="3" />
      <rect x="10" y="3.5" width="3" height="3" />
      <rect x="14" y="7" width="3" height="3" />
      <path d="M2.5 13h16.5c.8 0 1.7-.6 2.5-1.6-.6 3.5-3.2 7.1-9 7.1C6.5 18.5 3.3 16 2.5 13z" />
    </svg>

    <!-- Linux / Nginx / Infrastructure -->
    <svg v-else-if="iconKey === 'linux'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M7 9l3 3-3 3" />
      <path d="M12.5 15h4.5" />
    </svg>

    <!-- Vercel -->
    <svg v-else-if="iconKey === 'vercel'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">
      <path d="M12 4L21 19.5H3L12 4z" />
    </svg>

    <!-- Render -->
    <svg v-else-if="iconKey === 'render'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 19V5h8a5 5 0 0 1 0 10H5" />
      <path d="M12 15l6 4" />
    </svg>

    <!-- Git / GitHub -->
    <svg v-else-if="iconKey === 'git'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="7" cy="6" r="2.2" />
      <circle cx="7" cy="18" r="2.2" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M7 8.2v7.6" />
      <path d="M17 11.2c0 3-3.5 3.8-10 3.8" />
    </svg>

    <!-- Postman -->
    <svg v-else-if="iconKey === 'postman'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 15.5L16 8" />
      <path d="M11 8h5v5" />
    </svg>

    <!-- Figma -->
    <svg v-else-if="iconKey === 'figma'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
      <circle cx="15" cy="12" r="3" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3z" />
    </svg>

    <!-- Fallback Snow Crystal -->
    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <path d="M12 2v20M4.93 7l14.14 10M19.07 7L4.93 17" />
    </svg>
  </span>
</template>

<script>
export default {
  name: 'TechIcon',
  props: {
    iconKey: {
      type: String,
      default: 'crystal'
    },
    size: {
      type: Number,
      default: 22
    }
  }
}
</script>

<style scoped>
.tech-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tech-icon-wrap svg {
  width: 100%;
  height: 100%;
}
</style>
