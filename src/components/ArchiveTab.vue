<script setup>
import { ref, onMounted, computed } from 'vue'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const journalEntries = ref({})
const showModal = ref(false)
const selectedEntry = ref({ date: '', entry: {} })
const searchQuery = ref('')

function openModal(date, entry) {
  selectedEntry.value = { date, entry }
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  selectedEntry.value = { date: '', entry: {} }
}

onMounted(() => {
  const savedData = localStorage.getItem('journal_entries')
  if (savedData) {
    journalEntries.value = JSON.parse(savedData)
  }
})

const sortedJournals = computed(() => {
  const entriesArray = Object.entries(journalEntries.value)

  const sorted = entriesArray.sort((a, b) => {
    return b[0].localeCompare(a[0])
  })

  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return sorted

  return sorted.filter(([date, entry]) => {
    const text = (entry?.textJournal || '').toLowerCase()
    const mood = (entry?.mood || '').toLowerCase()
    return date.toLowerCase().includes(query) || text.includes(query) || mood.includes(query)
  })
})

const countJournals = computed(() => Object.keys(journalEntries.value).length)

const hasQuery = computed(() => searchQuery.value.trim().length > 0)
</script>
<template>
  <div class="archive-container container">
    <header class="page-header page-header--sticky">
      <div class="page-header-row">
        <div>
          <p class="eyebrow">Koleksi Kenangan</p>
          <h1>Arsip Jurnal</h1>
        </div>
        <span class="meta-pill">{{ countJournals }} entri</span>
      </div>
      <section class="search-card">
        <div class="search-field">
          <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Cari tanggal, mood, atau isi jurnal..."
            aria-label="Cari jurnal"
          />
          <button v-if="hasQuery" class="clear-button" @click="searchQuery = ''" aria-label="Hapus pencarian">
            ✕
          </button>
        </div>
      </section>
    </header>

    <div class="archive-content">
      <div v-if="countJournals === 0" class="empty-state">
        <div class="empty-icon">🗒️</div>
        <h3>Belum ada jurnal</h3>
        <p>Tulis jurnal pertamamu di tab Beranda.</p>
      </div>
      <div v-else-if="sortedJournals.length === 0" class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>Tidak ditemukan</h3>
        <p>Coba kata kunci yang berbeda.</p>
      </div>
      <div v-else class="journal-list">
        <article
          v-for="[date, entry] in sortedJournals"
          :key="date"
          class="journal-card"
          @click="openModal(date, entry)"
          tabindex="0"
          @keydown.enter.prevent="openModal(date, entry)"
          @keydown.space.prevent="openModal(date, entry)"
        >
          <div class="card-header">
            <span class="date">{{ date }}</span>
            <span class="mood" :class="'mood-' + entry.mood">{{ entry.mood }}</span>
          </div>
          <div class="card-body">
            <p>{{ entry.textJournal || '(Tidak ada isi)' }}</p>
          </div>
          <div class="card-footer">
            <span>Lihat</span>
            <span class="arrow">→</span>
          </div>
        </article>
      </div>
    </div>
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
          <div class="modal-content" role="dialog" aria-modal="true">
            <div class="modal-header">
              <div class="modal-title-group">
                <span class="mood" :class="'mood-' + selectedEntry.entry?.mood">{{
                  selectedEntry.entry?.mood
                }}</span>
                <span class="date">{{ selectedEntry.date }}</span>
              </div>
              <button class="close-button" @click="closeModal" aria-label="Tutup">✕</button>
            </div>
            <div class="modal-body">
              <p>{{ selectedEntry.entry?.textJournal }}</p>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.archive-container {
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
  gap: 10px;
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

.search-card {
  padding: 8px 12px;
  background: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(var(--blur-card));
  box-shadow: var(--shadow-sm);
}

.search-field {
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-icon {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--text-muted);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.search-field input {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-light);
  font-size: 0.96rem;
  outline: none;
}

.search-field input::placeholder {
  color: var(--text-muted);
}

.search-field input::-webkit-search-cancel-button {
  display: none;
}

.clear-button {
  border: none;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 0.95rem;
}

.archive-content {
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

.archive-content::-webkit-scrollbar {
  width: 6px;
}

.archive-content::-webkit-scrollbar-thumb {
  background: rgba(var(--primary-rgb), 0.32);
  border-radius: 10px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  margin: 24px auto 0;
  padding: 22px 18px;
  max-width: 320px;
  color: var(--text-muted);
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.12), transparent 76%), var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: calc(var(--border-radius) - 12px);
  backdrop-filter: blur(var(--blur-card));
}

.empty-icon {
  font-size: 1.8rem;
}

.empty-state h3 {
  color: var(--text-light);
}

.journal-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: calc(max(92px, env(safe-area-inset-bottom)) + 12px);
}

.journal-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.1), transparent 76%), var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: calc(var(--border-radius) - 12px);
  backdrop-filter: blur(var(--blur-card));
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;
  outline: none;
}

.journal-card:hover,
.journal-card:focus-visible {
  border-color: rgba(var(--primary-rgb), 0.6);
  transform: translateY(-2px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.card-body {
  color: var(--text-muted);
  line-height: 1.8;
}

.card-body p {
  margin: 0;
  white-space: pre-line;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-word;
}

.card-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--primary);
  font-weight: 600;
  font-size: 0.94rem;
}

.arrow {
  transition: transform 0.2s ease;
}

.journal-card:hover .arrow,
.journal-card:focus-visible .arrow {
  transform: translateX(4px);
}

.date,
.mood {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  text-transform: capitalize;
  font-size: 0.92rem;
}

.date {
  font-weight: 700;
  background: var(--primary);
  color: var(--bg-dark);
}

.mood {
  border: 1px solid transparent;
}

.mood-sedih {
  background: var(--color-mood-sedih-bg);
  color: var(--color-mood-sedih-fg);
}

.mood-biasa {
  background: var(--color-mood-biasa-bg);
  color: var(--color-mood-biasa-fg);
}

.mood-senang {
  background: var(--color-mood-senang-bg);
  color: var(--color-mood-senang-fg);
}

.modal-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 0;
  background: radial-gradient(circle, rgba(var(--bg-dark-rgb), 0.9) 0%, rgba(var(--bg-dark-rgb), 0.98) 100%);
  backdrop-filter: blur(12px);
  z-index: 999;
}

.modal-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  height: min(94dvh, 780px);
  padding: 14px 14px 18px;
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.16), transparent 76%), var(--color-surface-alt);
  border-radius: calc(var(--border-radius) - 8px) calc(var(--border-radius) - 8px) 0 0;
  border: 1px solid var(--color-border);
  border-bottom: none;
  box-shadow: 0 -34px 94px rgba(0, 0, 0, 0.64);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.modal-title-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.modal-header .date {
  background: transparent;
  color: var(--text-light);
  border: 1px solid rgba(var(--primary-rgb), 0.5);
}

.modal-header .mood {
  background: var(--primary);
  color: var(--bg-dark);
  border: none;
}

.close-button {
  width: 42px;
  height: 42px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  font-weight: 700;
  color: var(--bg-dark);
  background: var(--primary);
  border: none;
  border-radius: var(--radius-pill);
  cursor: pointer;
}

.modal-body {
  flex: 1;
  min-height: 0;
  padding: 16px;
  overflow-y: auto;
  color: var(--text-light);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  line-height: 1.9;
  white-space: pre-line;
}

.modal-body::-webkit-scrollbar {
  width: 6px;
}

.modal-body::-webkit-scrollbar-thumb {
  background: rgba(var(--primary-rgb), 0.38);
  border-radius: 10px;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.22s ease;
}

.modal-fade-enter-active .modal-content,
.modal-fade-leave-active .modal-content {
  transition: transform 0.26s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-from .modal-content {
  transform: translateY(100%);
}

.modal-fade-leave-to .modal-content {
  transform: translateY(100%);
}

@media (min-width: 640px) {
  .page-header--sticky {
    top: -18px;
    margin: -18px -18px 0;
    padding: 18px 18px 12px;
  }

  .search-card {
    padding: 9px 16px;
  }

  .search-field input {
    font-size: 0.98rem;
  }

  .journal-list {
    gap: 12px;
    padding-bottom: calc(max(110px, env(safe-area-inset-bottom)) + 14px);
  }

  .journal-card {
    padding: 16px 18px;
    border-radius: calc(var(--border-radius) - 10px);
  }

  .modal-overlay {
    align-items: center;
    padding: 16px;
  }

  .modal-content {
    width: min(92%, 660px);
    height: min(92vh, 780px);
    padding: 16px 18px 18px;
    border-radius: calc(var(--border-radius) - 6px);
    border-bottom: 1px solid var(--color-border);
  }

  .modal-body {
    padding: 20px;
  }
}
</style>
