<script setup>
import { reactive, onMounted, computed } from 'vue'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const getTodayDate = () => {
  const now = new Date()
  const day = String(now.getDate()).padStart(2, '0')
  const month = now.toLocaleString('id-ID', { month: 'long' })
  const year = now.getFullYear()
  return `${day}-${month}-${year}`
}

const todayNote = reactive({
  mood: 'biasa',
  textJournal: '',
})

const wordCount = computed(() => {
  const text = todayNote.textJournal.trim()
  if (!text) return 0
  return text.split(/\s+/).filter(Boolean).length
})

const charCount = computed(() => todayNote.textJournal.length)

onMounted(() => {
  const today = getTodayDate()
  const savedData = localStorage.getItem('journal_entries')

  if (savedData) {
    const allJournals = JSON.parse(savedData)

    if (allJournals[today]) {
      todayNote.mood = allJournals[today].mood
      todayNote.textJournal = allJournals[today].textJournal
    }
  }
})

const simpanJurnal = () => {
  const today = getTodayDate()

  const savedData = localStorage.getItem('journal_entries')
  const allJournals = savedData ? JSON.parse(savedData) : {}

  allJournals[today] = {
    mood: todayNote.mood,
    textJournal: todayNote.textJournal,
  }

  localStorage.setItem('journal_entries', JSON.stringify(allJournals))

  addToast('Jurnal hari ini berhasil disimpan')
}
</script>

<template>
  <div class="home-container container home-container--no-scroll">
    <header class="page-header">
      <div class="page-header-top">
        <div>
          <p class="eyebrow">Catatan Harian</p>
          <h1>Jurnal Hari Ini</h1>
        </div>
        <span class="date-pill">{{ getTodayDate() }}</span>
      </div>
    </header>
    <form class="home-form" @submit.prevent="simpanJurnal">
      <section class="mood-card">
        <div class="section-header compact">
          <h3>Mood</h3>
          <p>Pilih perasaanmu</p>
        </div>
        <div class="mood-field">
          <button
            type="button"
            class="mood-selector"
            :class="{ active: todayNote.mood === 'sedih' }"
            @click="todayNote.mood = 'sedih'"
          >
            <span class="mood-emoji">😥</span>
            <span>sedih</span>
          </button>
          <button
            type="button"
            class="mood-selector"
            :class="{ active: todayNote.mood === 'biasa' }"
            @click="todayNote.mood = 'biasa'"
          >
            <span class="mood-emoji">😐</span>
            <span>biasa</span>
          </button>
          <button
            type="button"
            class="mood-selector"
            :class="{ active: todayNote.mood === 'senang' }"
            @click="todayNote.mood = 'senang'"
          >
            <span class="mood-emoji">😆</span>
            <span>senang</span>
          </button>
        </div>
      </section>
      <section class="editor-card">
        <div class="section-header editor-header compact">
          <div>
            <h3>Curhatan</h3>
            <p>Tulis sesingkat atau sepanjang yang kamu mau</p>
          </div>
          <div class="counter">
            <span>{{ wordCount }} kata</span>
          </div>
        </div>
        <textarea
          id="today-text-input"
          v-model="todayNote.textJournal"
          placeholder="Tulis hari ini..."
        ></textarea>
      </section>
      <div class="action-row">
        <button class="submit" type="submit">
          <span>Simpan</span>
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.home-container--no-scroll {
  overflow: hidden;
  padding-bottom: calc(max(92px, env(safe-area-inset-bottom)) + 16px);
}

.home-container {
  gap: 10px;
  height: 100%;
  min-height: 0;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: stretch;
}

.page-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.page-header-top > div {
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

.date-pill {
  padding: 7px 14px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.14), transparent 72%), var(--color-surface-alt);
  color: var(--text-light);
  font-size: 0.92rem;
  white-space: nowrap;
}

.home-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}

.mood-card,
.editor-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background: radial-gradient(circle at top, rgba(var(--primary-rgb), 0.12), transparent 76%), var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: calc(var(--border-radius) - 12px);
  backdrop-filter: blur(var(--blur-card));
  box-shadow: var(--shadow-sm);
}

.section-header.compact {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.section-header h3 {
  font-size: 1.08rem;
  color: var(--text-light);
}

.section-header p {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.editor-header.compact {
  flex-direction: row;
  align-items: center;
}

.counter {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border);
  color: var(--text-muted);
  font-size: 0.88rem;
}

.mood-field {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.mood-field .mood-selector {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 8px;
  font-size: 0.96rem;
  font-weight: 700;
  color: var(--text-light);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  backdrop-filter: blur(var(--blur-card));
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.mood-emoji {
  font-size: 1.2rem;
}

.mood-selector.active {
  color: var(--bg-dark);
  background: var(--primary);
  border-color: transparent;
  box-shadow: 0 8px 26px rgba(var(--primary-rgb), 0.28);
}

.editor-card {
  flex: 1;
  min-height: 0;
}

#today-text-input {
  flex: 1;
  min-height: 0;
  padding: 14px;
  color: var(--text-light);
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  resize: none;
  outline: none;
  line-height: 1.8;
}

#today-text-input::placeholder {
  color: var(--text-muted);
}

.action-row {
  display: flex;
  justify-content: stretch;
}

.submit {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 11px 18px;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--bg-dark);
  background: var(--primary);
  border: none;
  border-radius: var(--radius-pill);
  box-shadow: 0 10px 34px rgba(var(--primary-rgb), 0.32);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.submit:active {
  transform: translateY(1px);
}

@media (min-width: 560px) {
  .home-container--no-scroll {
    padding-bottom: calc(max(110px, env(safe-area-inset-bottom)) + 18px);
  }

  .home-container {
    gap: 12px;
  }

  .mood-card,
  .editor-card {
    padding: 14px 16px;
    border-radius: calc(var(--border-radius) - 10px);
    gap: 12px;
  }

  .mood-field {
    gap: 10px;
  }

  .mood-field .mood-selector {
    padding: 10px 12px;
    font-size: 0.98rem;
  }

  #today-text-input {
    padding: 16px;
  }

  .action-row {
    justify-content: center;
  }

  .submit {
    width: auto;
    padding: 12px 40px;
  }
}
</style>
