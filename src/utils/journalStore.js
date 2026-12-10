import { reactive } from 'vue'

const KEY = 'daily_journals'

export function getFormattedDate() {
  const date = new Date()
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ]
  return `${date.getDate()}-${months[date.getMonth()]}-${date.getFullYear()}`
}

export function formatContentHTML(rawText) {
  if (!rawText) return ''
  const lines = rawText.split('\n')
  const firstLine = `<b>${lines[0]}</b>`
  if (lines.length > 1) {
    return `${firstLine}<br>${lines.slice(1).join('<br>')}`
  }
  return firstLine
}

export function isToday(timestamp) {
  return timestamp === getFormattedDate()
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000)
}

export function getAllJournals() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

function saveAll(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

function migrateOldComments() {
  const data = getAllJournals()
  let isUpdated = false

  data.forEach((journal) => {
    if (journal.comments && Array.isArray(journal.comments) && journal.comments.length > 0) {
      journal.reflections = journal.comments.map((text) => ({
        id: generateId(),
        createdAt: getFormattedDate(),
        content: text,
        tags: [],
      }))
      delete journal.comments
      isUpdated = true
    }
    if (!journal.reflections) {
      journal.reflections = []
      isUpdated = true
    }
  })

  if (isUpdated) saveAll(data)
  return data
}

migrateOldComments()

export function getByTimestamp(timestamp) {
  return getAllJournals().find((journal) => journal.timestamp === timestamp) || null
}

export function saveJournal(journalObj) {
  const data = getAllJournals()
  const index = data.findIndex((journal) => journal.timestamp === journalObj.timestamp)
  if (index > -1) {
    journalObj.reflections = data[index].reflections || []
    data[index] = journalObj
  } else {
    if (!journalObj.reflections) journalObj.reflections = []
    data.push(journalObj)
  }
  saveAll(data)
}

export function addReflection(timestamp, content, tagsArray) {
  const data = getAllJournals()
  const index = data.findIndex((journal) => journal.timestamp === timestamp)
  if (index === -1) return false

  if (!data[index].reflections) data[index].reflections = []
  data[index].reflections.push({
    id: generateId(),
    createdAt: getFormattedDate(),
    content: content.trim(),
    tags: tagsArray.map((tag) => tag.trim()).filter((tag) => tag.length > 0),
  })
  saveAll(data)
  return true
}

export function clearAll() {
  localStorage.removeItem(KEY)
}

// ============================================================
// SHARED APP STATE (draft jurnal hari ini)
// ============================================================
const todayJournal = getByTimestamp(getFormattedDate())

export const journalState = reactive({
  draftContent: todayJournal?.content || '',
  draftMood: todayJournal?.mood || 'Senang',
  isSaved: Boolean(todayJournal),
  savedContent: todayJournal?.content || '',
  savedMood: todayJournal?.mood || 'Senang',
})

export function resetJournalState() {
  journalState.draftContent = ''
  journalState.draftMood = 'Senang'
  journalState.isSaved = false
  journalState.savedContent = ''
  journalState.savedMood = 'Senang'
}
