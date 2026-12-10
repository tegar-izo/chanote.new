<script setup>
import { computed } from 'vue'
import { getFormattedDate, getByTimestamp, saveJournal, journalState } from '@/utils/journalStore'

const todayStr = getFormattedDate()

const isSaveDisabled = computed(() => {
  const isContentEmpty = journalState.draftContent.trim() === ''
  const isContentSame = journalState.draftContent === journalState.savedContent
  const isMoodSame = journalState.draftMood === journalState.savedMood

  if (isContentEmpty) return true
  if (journalState.isSaved && isContentSame && isMoodSame) return true
  return false
})

const saveLabel = computed(() =>
  journalState.isSaved ? 'Perbarui Jurnal' : 'Simpan Jurnal',
)

function handleSave() {
  const content = journalState.draftContent.trim()
  if (!content) return

  const timestamp = getFormattedDate()
  const existing = getByTimestamp(timestamp)
  saveJournal({
    id: Date.now(),
    timestamp,
    mood: journalState.draftMood,
    content,
    reflections: existing?.reflections || [],
  })
  alert('Jurnal berhasil disimpan! Sugoi!')

  journalState.isSaved = true
  journalState.savedContent = journalState.draftContent
  journalState.savedMood = journalState.draftMood
}
</script>

<template>
  <section id="tab-create" class="tab-content active">
    <h1 class="page-title">Jurnal Hari Ini</h1>
    <p id="today-date" class="subtitle">{{ todayStr }}</p>

    <div class="mood-selector">
      <p>Bagaimana perasaanmu?</p>
      <div class="mood-options">
        <label class="mood-chip">
          <input type="radio" name="mood" value="Senang" v-model="journalState.draftMood" />
          <span>Senang</span>
        </label>
        <label class="mood-chip">
          <input type="radio" name="mood" value="Biasa" v-model="journalState.draftMood" />
          <span>Biasa</span>
        </label>
        <label class="mood-chip">
          <input type="radio" name="mood" value="Sedih" v-model="journalState.draftMood" />
          <span>Sedih</span>
        </label>
      </div>
    </div>

    <textarea
      id="journal-input"
      v-model="journalState.draftContent"
      placeholder="Tulis sesuatu... (Baris pertama akan menjadi judul)"
      inputmode="text"
    ></textarea>
    <button id="btn-save" class="btn-primary" :disabled="isSaveDisabled" @click="handleSave">
      {{ saveLabel }}
    </button>
  </section>
</template>
