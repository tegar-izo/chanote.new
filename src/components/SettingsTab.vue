<script setup>
import {
  clearAll,
  getAllJournals,
  getFormattedDate,
  resetJournalState,
} from '@/utils/journalStore'
import { ref } from 'vue'

const importInput = ref(null)

function exportData() {
  const allData = getAllJournals()
  const dataString = JSON.stringify(allData, null, 2)
  const blob = new Blob([dataString], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `backup_jurnal_${getFormattedDate()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function triggerImport() {
  importInput.value?.click()
}

function handleImport(event) {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const parsedData = JSON.parse(e.target.result)
      localStorage.setItem('daily_journals', JSON.stringify(parsedData))
      alert('Data berhasil diimpor! Yokatta!')
      location.reload()
    } catch {
      alert('Gagal! Pastikan file yang diunggah adalah file JSON yang valid. Shikata ga nai!')
    }
  }
  reader.readAsText(file)
  event.target.value = ''
}

function resetData() {
  const confirmDelete = confirm(
    'Honto ni? (Apakah kamu benar-benar yakin ingin menghapus semua jurnal?)',
  )
  if (confirmDelete) {
    clearAll()
    alert('Seluruh data telah dihapus. Sayonara!')
    resetJournalState()
  }
}
</script>

<template>
  <section id="tab-settings" class="tab-content active">
    <h1 class="page-title">Pengaturan</h1>
    <div class="settings-card">
      <h3>Data Management</h3>
      <button class="btn-secondary" id="btn-export" @click="exportData">Export Data (JSON)</button>
      <button class="btn-secondary" id="btn-import-trigger" @click="triggerImport">
        Import Data (JSON)
      </button>
      <input
        type="file"
        id="import-input"
        ref="importInput"
        accept=".json"
        style="display: none"
        @change="handleImport"
      />
    </div>
    <div class="settings-card">
      <h3>Reset Data</h3>
      <p>Hapus seluruh data jurnal dari perangkat ini. Tindakan ini tidak dapat dibatalkan.</p>
      <button id="btn-reset" class="btn-danger" @click="resetData">Hapus Semua Data</button>
    </div>
  </section>
</template>
