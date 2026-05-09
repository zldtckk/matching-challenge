/**
 * 本地存储工具 — 纯前端 H5 原型版
 * 数据存在 localStorage 里，分享时答案通过 URL 传递
 */

const STORAGE_KEY = 'matching_data'

function getAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch { return {} }
}

function saveAll(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

// ===== 排行榜 =====
export function getRankings() {
  const data = getAll()
  return data.rankings || []
}

export function addRanking(entry) {
  const data = getAll()
  if (!data.rankings) data.rankings = []
  data.rankings.unshift({
    ...entry,
    timestamp: Date.now(),
  })
  // 最多保留 100 条
  if (data.rankings.length > 100) data.rankings = data.rankings.slice(0, 100)
  saveAll(data)
}

// ===== Session 会话 =====
export function getSession(id) {
  const data = getAll()
  return data.sessions?.[id] || null
}

export function saveSession(id, sessionData) {
  const data = getAll()
  if (!data.sessions) data.sessions = {}
  data.sessions[id] = { ...sessionData, updatedAt: Date.now() }
  saveAll(data)
}

// ===== 当前玩家名 =====
export function getPlayerName() {
  return localStorage.getItem('matching_player_name') || ''
}

export function setPlayerName(name) {
  localStorage.setItem('matching_player_name', name)
}

// ===== 清空所有记录 =====
export function clearAll() {
  localStorage.removeItem(STORAGE_KEY)
}
