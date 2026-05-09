import '../css/style.css'
import { showToast } from './utils/share.js'
import * as home from './pages/home.js'
import * as answer from './pages/answer.js'
import * as invite from './pages/invite.js'
import * as result from './pages/result.js'

// ===== 路由表 =====
const routes = {
  home: { page: home, render: (c) => home.render(c) },
  answer: { page: answer, render: (c, p) => answer.render(c, p) },
  invite: { page: invite, render: (c, p) => invite.render(c, p) },
  result: { page: result, render: (c, p) => result.render(c, p) },
}

const container = document.getElementById('app')

// ===== 导航器 =====
const router = {
  navigate(page, params) {
    const route = routes[page]
    if (!route) {
      showToast('页面不存在')
      return
    }
    // 构建 hash
    let hash = '#' + page
    if (params && page === 'answer') {
      // answer 页可能带 query 参数
      if (typeof params === 'string') hash += params.startsWith('?') ? params : '?' + params
    }
    window.location.hash = hash
    // 存储参数供 render 使用
    window.__routeParams = params
    route.render(container, params)
  },
}

// ===== 初始化各页面 =====
home.init(router)
answer.init(router)
invite.init(router)
result.init(router)

// ===== Hash 路由处理 =====
function handleRoute() {
  const hash = window.location.hash.slice(1) || 'home'
  const qIndex = hash.indexOf('?')
  let page = qIndex === -1 ? hash : hash.slice(0, qIndex)
  let query = qIndex === -1 ? '' : hash.slice(qIndex)

  const route = routes[page]
  if (!route) {
    window.location.hash = '#home'
    return
  }

  // 解析参数
  let params = window.__routeParams || null
  if (!params && query) {
    const q = new URLSearchParams(query)
    const role = q.get('role')
    if (role) params = { role }
  }

  route.render(container, params)
  window.__routeParams = null
}

// 监听 hash 变化
window.addEventListener('hashchange', handleRoute)

// ===== 启动 =====
// 检查是否有分享参数（深链接）
if (window.location.hash.includes('answer?sid=')) {
  // 保留 hash，handleRoute 会处理
} else if (!window.location.hash || window.location.hash === '#') {
  window.location.hash = '#home'
}

handleRoute()
