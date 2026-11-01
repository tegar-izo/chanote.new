<script setup>
import { computed } from 'vue'
import importIcon from '@/assets/import.svg'
import exportIcon from '@/assets/export.svg'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const getCount = () => {
  try {
    const savedData = localStorage.getItem('journal_entries')
    if (!savedData) return 0
    const parsed = JSON.parse(savedData)
    return Object.keys(parsed).length
  } catch (error) {
    return 0
  }
}

const journalCount = computed(() => getCount())

const exportData = () => {
  const savedData = localStorage.getItem('journal_entries')

  if (!savedData || savedData === '{}') {
    addToast('Belum ada data jurnal untuk diekspor', 'error')
    return
  }

  try {
    const blob = new Blob([savedData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url

    const today = new Date().toISOString().slice(0, 10)
    a.download = `chanote_backup_${today}.json`

    a.click()
    URL.revokeObjectURL(url)
    addToast('Berhasil mengekspor backup jurnal')
  } catch (error) {
    addToast('Gagal mengekspor data', 'error')
  }
}

const importData = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'

  input.onchange = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result)

        const existingData = JSON.parse(localStorage.getItem('journal_entries') || '{}')

        const mergedData = { ...existingData, ...importedData }

        localStorage.setItem('journal_entries', JSON.stringify(mergedData))

        addToast('Data berhasil diimpor. Cek tab Arsip')
      } catch (error) {
        addToast('Gagal mengimpor. Pastikan file JSON valid', 'error')
      }
    }

    reader.readAsText(file)
  }

  input.click()
}

const resetData = () => {
  const isConfirmed = confirm(
    'Apakah kamu yakin? Semua data jurnal akan terhapus permanen dan tidak bisa dikembalikan.',
  )

  if (isConfirmed) {
    localStorage.removeItem('journal_entries')
    addToast('Semua data jurnal berhasil dihapus', 'error')
  }
}
</script>

<template>
  <div class="settings-container container">
    <header class="page-header page-header--sticky">
      <div class="page-header-row">
        <div>
          <p class="eyebrow">Pengaturan</p>
          <h1>Pengaturan</h1>
        </div>
        <span class="meta-pill">{{ journalCount }} entri</span>
      </div>
    </header>

    <div class="settings-content">
      <section class="settings-card">
        <div class="card-header">
          <div>
            <h3>Backup & Restore</h3>
            <p>Simpan atau pulihkan data jurnal.</p>
          </div>
        </div>
        <div class="button-grid">
          <button class="action-button" @click="exportData">
            <exportIcon class="icon-style" />
            <div>
              <span class="button-title">Ekspor</span>
              <span class="button-subtitle">File .JSON</span>
            </div>
          </button>
          <button class="action-button" @click="importData">
            <importIcon class="icon-style" />
            <div>
              <span class="button-title">Impor</span>
              <span class="button-subtitle">Gabung data</span>
            </div>
          </button>
        </div>
      </section>

      <section class="settings-card danger-card">
        <div class="card-header">
          <div>
            <h3>Zona Berbahaya</h3>
            <p>Hapus semua data jurnal di perangkat ini.</p>
          </div>
        </div>
        <button class="btn-danger" @click="resetData">
          <span>Hapus Semua Data</span>
        </button>
      </section>

      <section class="about-app">
        <div class="about-card">
          <h4>ChaNote</h4>
          <p>Jurnal harian minimalis</p>
          <span class="version">v1.3</span>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.settings-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}

.page-header--sticky {
  position: sticky;
  top: -12px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 12px 12px 10px;
  margin: -12px -12px 0;
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.16), transparent 80%), rgba(7, 21, 12, 0.92);
  backdrop-filter: blur(22px);
  border-bottom: 1px solid var(--color-border);
}

.page-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.page-header-row > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.28em;
  font-size: 0.72rem;
  color: var(--text-muted);
}

.page-header h1 {
  position: static;
  margin: 0;
  padding: 8px 16px;
  font-size: clamp(1.38rem, 4vw, 1.86rem);
  box-shadow: 0 10px 38px rgba(var(--primary-rgb), 0.22);
  align-self: flex-start;
}

.meta-pill {
  padding: 7px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.14), transparent 72%), var(--color-surface-alt);
  color: var(--text-light);
  font-size: 0.9rem;
  white-space: nowrap;
}

.settings-content {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 4px 0 0;
  -webkit-overflow-scrolling: touch;
}

.settings-content::-webkit-scrollbar {
  width: 6px;
}

.settings-content::-webkit-scrollbar-thumb {
  background: rgba(var(--primary-rgb), 0.32);
  border-radius: 10px;
}

.settings-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.12), transparent 76%), var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: calc(var(--border-radius) - 12px);
  backdrop-filter: blur(var(--blur-card));
  box-shadow: var(--shadow-sm);
}

.card-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-header h3 {
  margin: 0;
  color: var(--text-light);
  font-size: 1.14rem;
}

.card-header p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.96rem;
}

.button-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.action-button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  text-align: left;
  color: var(--text-light);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.action-button .icon-style {
  width: 20px;
  height: 20px;
}

.button-title {
  display: block;
  font-weight: 700;
}

.button-subtitle {
  display: block;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.danger-card {
  gap: 10px;
}

.btn-danger {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 11px 16px;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--color-danger-fg);
  background: var(--color-danger-bg);
  border: 1px solid rgba(255, 138, 128, 0.6);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.about-app {
  display: flex;
  justify-content: center;
  padding-bottom: calc(max(92px, env(safe-area-inset-bottom)) + 12px);
}

.about-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 18px;
  text-align: center;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  color: var(--text-muted);
}

.about-card h4 {
  color: var(--text-light);
}

.version {
  font-size: 0.88rem;
}

@media (min-width: 560px) {
  .page-header--sticky {
    top: -18px;
    margin: -18px -18px 0;
    padding: 18px 18px 10px;
  }

  .settings-card {
    padding: 18px;
    border-radius: calc(var(--border-radius) - 10px);
    gap: 14px;
  }

  .card-header h3 {
    font-size: 1.26rem;
  }

  .button-grid {
    gap: 12px;
  }

  .action-button {
    padding: 12px 16px;
    gap: 12px;
  }

  .action-button:hover {
    border-color: rgba(var(--primary-rgb), 0.6);
    transform: translateY(-2px);
  }

  .btn-danger:hover {
    color: var(--bg-dark);
    background: #ff8a80;
    border-color: transparent;
  }

  .about-app {
    padding-bottom: calc(max(110px, env(safe-area-inset-bottom)) + 14px);
  }
}
</style>
