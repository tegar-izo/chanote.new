<script setup>
const props = defineProps(['activeTab'])
const emit = defineEmits(['changeTab'])
</script>

<template>
  <nav class="bottom-nav">
    <button
      class="nav-item"
      :class="{ active: props.activeTab === 'tab-create' }"
      data-target="tab-create"
      aria-label="Buat jurnal"
      @click="emit('changeTab', 'tab-create')"
    >
      <span class="material-icons">edit</span>
      <span>Create</span>
    </button>
    <button
      class="nav-item"
      :class="{ active: props.activeTab === 'tab-archive' }"
      data-target="tab-archive"
      aria-label="Arsip"
      @click="emit('changeTab', 'tab-archive')"
    >
      <span class="material-icons">inventory_2</span>
      <span>Arsip</span>
    </button>
    <button
      class="nav-item"
      :class="{ active: props.activeTab === 'tab-settings' }"
      data-target="tab-settings"
      aria-label="Pengaturan"
      @click="emit('changeTab', 'tab-settings')"
    >
      <span class="material-icons">settings</span>
      <span>Pengaturan</span>
    </button>
  </nav>
</template>
