<script setup>
import homeIcon from '@/assets/home.svg'
import archiveIcon from '@/assets/archive.svg'
import settingsIcon from '@/assets/settings.svg'

const props = defineProps(['activeTab'])
const emit = defineEmits(['changeTab'])
</script>

<template>
  <nav class="navbar">
    <button
      class="navbar-item"
      :class="{ active: props.activeTab === 'home' }"
      @click="emit('changeTab', 'home')"
      aria-label="Beranda"
    >
      <homeIcon class="icon-style" />
      <span>Beranda</span>
    </button>

    <button
      class="navbar-item"
      :class="{ active: props.activeTab === 'archive' }"
      @click="emit('changeTab', 'archive')"
      aria-label="Arsip"
    >
      <archiveIcon class="icon-style" />
      <span>Arsip</span>
    </button>

    <button
      class="navbar-item"
      :class="{ active: props.activeTab === 'settings' }"
      @click="emit('changeTab', 'settings')"
      aria-label="Pengaturan"
    >
      <settingsIcon class="icon-style" />
      <span>Pengaturan</span>
    </button>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  position: fixed;
  bottom: max(14px, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  width: min(92%, 360px);
  justify-content: space-between;
  padding: 5px;
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.16), transparent 74%), rgba(13, 36, 23, 0.9);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(24px);
  box-shadow: 0 22px 64px rgba(0, 0, 0, 0.56);
  gap: 4px;
  z-index: 20;
}

.navbar .navbar-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  flex: 1;
  padding: 6px 8px;
  font-weight: 700;
  text-align: center;
  color: var(--text-muted);
  background: transparent;
  border: none;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: all 0.25s ease-in-out;
}

.navbar-item span {
  font-size: 0.86rem;
}

.navbar-item.active {
  color: var(--bg-dark);
  background: var(--primary);
  box-shadow: 0 10px 30px rgba(var(--primary-rgb), 0.28);
}

.navbar-item:not(.active):hover {
  color: var(--text-light);
}

.icon-style {
  width: 20px;
  height: 20px;
}

@media (min-width: 560px) {
  .navbar {
    bottom: max(22px, env(safe-area-inset-bottom));
    padding: 6px;
    gap: 6px;
  }

  .navbar .navbar-item {
    padding: 8px 10px;
    gap: 4px;
  }

  .navbar-item span {
    font-size: 0.9rem;
  }
}
</style>
