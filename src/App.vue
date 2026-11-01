<script setup>
import { ref, computed } from 'vue'
import HomeTab from './components/HomeTab.vue'
import ArchiveTab from './components/ArchiveTab.vue'
import SettingsTab from './components/SettingsTab.vue'
import NavBottom from './components/NavBottom.vue'
import ToastContainer from './components/ToastContainer.vue'

const activeTab = ref('home')

const tabs = {
  home: HomeTab,
  archive: ArchiveTab,
  settings: SettingsTab,
}

const currentTab = computed(() => tabs[activeTab.value])
</script>

<template>
  <div class="app-shell">
    <Transition name="tab-fade" mode="out-in">
      <component
        :is="currentTab"
        :key="activeTab"
        class="tab-view"
        :class="{ 'tab-view--home': activeTab === 'home' }"
      />
    </Transition>
    <NavBottom :activeTab="activeTab" @changeTab="activeTab = $event" />
    <ToastContainer />
  </div>
</template>

<style>
.app-shell {
  width: 100%;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.tab-view {
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.tab-view--home {
  overflow: hidden;
}

.tab-fade-enter-active,
.tab-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.tab-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.tab-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>


