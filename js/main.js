import '../css/style.css'
import { showToast } from './utils/share.js'
import * as home from './pages/home.js'
import * as answer from './pages/answer.js'
import * as invite from './pages/invite.js'
import * as result from './pages/result.js'

const routes = {
  home: { page: home, render: (c) => home.render(c) },
  answer: { page: answer, render: (c, p) => answer.render(c, p) },
  invite: { page: invite, render: (c, p) => invite.render(c, p) },
  result: { page: result, render: (c, p) => result.render(c, p) },
}

const container = document.getElementById('app')

/**
 * 核心渲染 — 根据 page 名和 params 渲染页面
 */
function renderPage(page, params) {
  const route = routes[page]
  if (!route) {
    showToast('页面不存在')
    return false
  }
  route.render(container, params)
  return true
}

/**
 * 解析 hash 中的 page 和 params
 */
function parseHash() {
  const hash = window.location.hash.slice(1) || 'home'
  const qIndex = hash.indexOf('?')
  const page = qIndex === -1 ? hash : hash.slice(0, qIndex)
  const query = qIndex === -1 ? '' : hash.slice(qIndex)
  let params = null
  if (query) {
    const q = new URLSearchParams(query)
    params = {}
    for (const [k, v] of q) params[k] = v
  }
  return { page, params }
}

/**
 * Hash 变化处理（浏览器前进/后退、分享链接）
 */
function handleRoute() {
  const { page, params } = parseHash()
  const route = routes[page]
  if (!route) {
    window.location.hash = '#home'
    return
  }
  // 优先使用 __routeParams（复杂对象），否则用 hash 中解析的 params
  const p = window.__routeParams || params
  window.__routeParams = null
  renderPage(page, p)
}

const router = {
  navigate(page, params) {
    // 构建 URL hash
    let hash = '#' + page
    if (params) {
      if (typeof params === 'string') {
        hash += params.startsWith('?') ? params : '?' + params
      } else if (page === 'answer') {
        // answer: 简单 query 参数 → URL 可分享
        const q = new URLSearchParams()
        for (const [k, v] of Object.entries(params)) q.set(k, String(v))
        const qs = q.toString()
        if (qs) hash += '?' + qs
      } else {
        // 其他页（如 result）: 复杂对象 → 存起来不塞 URL
        window.__routeParams = params
      }
    }

    if (window.location.hash === hash) {
      // hash 相同不会触发 hashchange → 直接渲染
      renderPage(page, params)
    } else {
      // hash 变化会触发 hashchange → handleRoute 负责渲染
      window.location.hash = hash
    }
  },
}

home.init(router)
answer.init(router)
invite.init(router)
result.init(router)

window.addEventListener('hashchange', handleRoute)

// 启动
if (!window.location.hash || window.location.hash === '#') {
  window.location.hash = '#home'
}
// hash 已存在（包括 #home 或分享链接）→ 渲染
handleRoute()
