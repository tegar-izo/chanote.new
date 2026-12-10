<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import {
  addReflection,
  formatContentHTML,
  getAllJournals,
  getByTimestamp,
  isToday,
} from '@/utils/journalStore'

const journals = ref([])
const showModal = ref(false)
const activeTimestamp = ref(null)
const modalJournal = ref(null)
const reflections = ref([])
const reflectionText = ref('')
const reflectionTags = ref('')
const reflectionList = ref(null)

onMounted(() => {
  journals.value = getAllJournals().reverse()
})

onUnmounted(() => {
  document.getElementById('app')?.classList.remove('no-scroll')
})

const isTodayJournal = computed(
  () => Boolean(modalJournal.value) && isToday(modalJournal.value.timestamp),
)

const showReflectionSection = computed(
  () => Boolean(modalJournal.value) && !isTodayJournal.value,
)

function openModal(timestamp) {
  const journal = getByTimestamp(timestamp)
  if (!journal) {
    alert('Jurnal tidak ditemukan! Chotto matte!')
    return
  }

  activeTimestamp.value = journal.timestamp
  modalJournal.value = journal
  reflectionText.value = ''
  reflectionTags.value = ''

  if (!isToday(journal.timestamp)) {
    renderReflections(journal.reflections || [])
  }

  document.getElementById('app')?.classList.add('no-scroll')
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  activeTimestamp.value = null
  document.getElementById('app')?.classList.remove('no-scroll')
}

function renderReflections(reflectionsArray) {
  reflections.value = [...reflectionsArray].reverse()
  nextTick(() => {
    if (reflectionList.value) {
      reflectionList.value.scrollTop = reflectionList.value.scrollHeight
    }
  })
}

function handleAddReflection() {
  const text = reflectionText.value.trim()
  if (!text) {
    alert('Refleksi tidak boleh kosong! Mōichido!')
    return
  }
  if (!activeTimestamp.value) return

  const tagsRaw = reflectionTags.value.trim()
  let tagsArray = []
  if (tagsRaw) {
    tagsArray = tagsRaw.split(',').map((tag) => tag.trim().replace(/^#/, ''))
    tagsArray = tagsArray.filter((tag) => tag.length > 0)
  }

  const success = addReflection(activeTimestamp.value, text, tagsArray)
  if (success) {
    reflectionText.value = ''
    reflectionTags.value = ''
    const updatedJournal = getByTimestamp(activeTimestamp.value)
    if (updatedJournal) {
      renderReflections(updatedJournal.reflections || [])
    }
  }
}
</script>

<template>
  <section id="tab-archive" class="tab-content active">
    <h1 class="page-title">Arsip Jurnal</h1>
    <div id="archive-grid" class="grid-container">
      <div
        v-for="journal in journals"
        :key="journal.timestamp"
        class="journal-card"
        @click="openModal(journal.timestamp)"
      >
        <div class="card-date">{{ journal.timestamp }} • {{ journal.mood }}</div>
        <div class="card-preview" v-html="formatContentHTML(journal.content)"></div>
      </div>
    </div>
  </section>

  <div
    id="detail-modal"
    class="modal-overlay"
    :class="{ hidden: !showModal }"
    @click.self="closeModal"
  >
    <div class="modal-content">
      <div class="modal-header">
        <span id="modal-mood" class="chip">{{ modalJournal?.mood }}</span>
        <h2 id="modal-date">{{ modalJournal?.timestamp }}</h2>
        <button id="btn-close-modal" class="icon-button" aria-label="Tutup modal" @click="closeModal">
          <span class="material-icons">close</span>
        </button>
      </div>

      <div class="original-entry">
        <div id="modal-body" class="modal-body" v-html="formatContentHTML(modalJournal?.content)"></div>
      </div>

      <div class="divider"></div>

      <div
        id="reflection-section"
        class="reflection-section"
        :class="{ hidden: !showReflectionSection }"
      >
        <div class="reflection-header">
          <span class="reflection-title">Refleksi Masa Lampau</span>
          <span id="reflection-count" class="reflection-count">{{ reflections.length }} refleksi</span>
        </div>
        <div id="reflection-list" ref="reflectionList" class="reflection-list">
          <div
            v-if="reflections.length === 0"
            style="text-align: center; padding: var(--space-md); opacity: 0.5; font-size: 14px"
          >
            Belum ada refleksi untuk masa lalu ini. Mōsukoshi!
          </div>
          <div v-for="reflection in reflections" :key="reflection.id" class="reflection-card">
            <div class="card-meta">
              <span class="reflection-date">{{ reflection.createdAt || 'Tanpa tanggal' }}</span>
            </div>
            <div class="card-content">{{ reflection.content }}</div>
            <div v-if="reflection.tags && reflection.tags.length > 0" class="card-tags">
              <span v-for="tag in reflection.tags" :key="tag" class="tag-chip">#{{ tag }}</span>
            </div>
          </div>
        </div>

        <div id="reflection-input-area" class="reflection-input-area">
          <textarea
            id="reflection-text"
            v-model="reflectionText"
            placeholder="Tulis refleksi terhadap masa lalu..."
            inputmode="text"
            rows="2"
          ></textarea>
          <button id="btn-add-reflection" class="btn-primary small" @click="handleAddReflection">
            Simpan
          </button>

          <div class="reflection-tags-row">
            <input
              type="text"
              id="reflection-tags"
              v-model="reflectionTags"
              placeholder="Tag (pisah koma, misal: #growth, #kerja)"
              inputmode="text"
            />
          </div>
        </div>
      </div>

      <div id="today-message" class="today-message" :class="{ hidden: !isTodayJournal }">
        <span class="material-icons">wb_twilight</span>
        <p>
          Biarkan waktu berlalu. <br />Kamu baru bisa merefleksikan jurnal ini besok.
        </p>
      </div>
    </div>
  </div>
</template>
