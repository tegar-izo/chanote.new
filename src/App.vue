<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import HomeTab from './components/HomeTab.vue'
import ArchiveTab from './components/ArchiveTab.vue'
import SettingsTab from './components/SettingsTab.vue'
import NavBottom from './components/NavBottom.vue'

const activeTab = ref('tab-create')

const tabs = {
  'tab-create': HomeTab,
  'tab-archive': ArchiveTab,
  'tab-settings': SettingsTab,
}

const currentTab = computed(() => tabs[activeTab.value])

let initialHeight = 0

function handleViewportResize() {
  const app = document.getElementById('app')
  if (!app) return

  const diff = initialHeight - window.visualViewport.height
  if (diff > 50) {
    app.classList.add('keyboard-open')
  } else {
    app.classList.remove('keyboard-open')
  }
}

onMounted(() => {
  if (window.visualViewport) {
    initialHeight = window.visualViewport.height
    window.visualViewport.addEventListener('resize', handleViewportResize)
  }
})

onBeforeUnmount(() => {
  window.visualViewport?.removeEventListener('resize', handleViewportResize)
})
</script>

<template>
  <component :is="currentTab" :key="activeTab" />
  <NavBottom :activeTab="activeTab" @changeTab="activeTab = $event" />
</template>
