/**
 * 分享工具 — Canvas 生成卡片 + 复制链接
 */

export function showToast(msg, duration = 2000) {
  const el = document.getElementById('toast')
  el.textContent = msg
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), duration)
}

/**
 * 生成分享海报（Canvas）
 */
export function generateShareCard(nameA, nameB, score, label, emoji) {
  const canvas = document.getElementById('shareCanvas')
  if (!canvas) return null
  const ctx = canvas.getContext('2d')
  const w = 340, h = 480
  canvas.width = w * 2
  canvas.height = h * 2
  ctx.scale(2, 2)

  // 背景渐变
  const grad = ctx.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, '#667eea')
  grad.addColorStop(1, '#764ba2')
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.roundRect(0, 0, w, h, 20)
  ctx.fill()

  // 装饰圆
  ctx.globalAlpha = 0.1
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.arc(280, 80, 100, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(60, 400, 70, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1

  // Emoji
  ctx.font = '48px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(emoji, w / 2, 90)

  // 标题
  ctx.font = 'bold 22px sans-serif'
  ctx.fillStyle = '#fff'
  ctx.fillText('默契大挑战', w / 2, 145)

  // 分数
  ctx.font = 'bold 72px sans-serif'
  ctx.fillStyle = '#feca57'
  ctx.fillText(score + '%', w / 2, 240)

  // 标签
  ctx.font = 'bold 20px sans-serif'
  ctx.fillStyle = '#fff'
  ctx.fillText(label, w / 2, 290)

  // 名字
  ctx.font = '16px sans-serif'
  ctx.fillStyle = 'rgba(255,255,255,0.8)'
  ctx.fillText(`${nameA} × ${nameB}`, w / 2, 335)

  // 底部提示
  ctx.font = '13px sans-serif'
  ctx.fillStyle = 'rgba(255,255,255,0.5)'
  ctx.fillText('扫码一起挑战默契度 →', w / 2, 400)

  return canvas
}

/**
 * 保存分享图片（移动端长按保存 / PC 下载）
 */
export function downloadShareCard(canvas) {
  if (!canvas) return
  const link = document.createElement('a')
  link.download = '默契大挑战.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}

/**
 * 复制分享链接
 */
export function copyShareLink(sessionId, name, answers) {
  const encoded = btoa(JSON.stringify(answers))
  const url = `${window.location.origin}${window.location.pathname}#/answer?role=receiver&sid=${sessionId}&n=${encodeURIComponent(name)}&a=${encoded}`
  navigator.clipboard.writeText(url).then(() => {
    showToast('✅ 链接已复制，分享给TA吧！')
  }).catch(() => {
    // fallback
    const input = document.createElement('input')
    input.value = url
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
    showToast('✅ 链接已复制到剪贴板')
  })
  return url
}

/**
 * 从 URL 解析接收者看到的参数
 */
export function parseShareParams() {
  const hash = window.location.hash
  const qIndex = hash.indexOf('?')
  if (qIndex === -1) return null
  const params = new URLSearchParams(hash.slice(qIndex))
  const sid = params.get('sid')
  const name = params.get('n')
  const encoded = params.get('a')
  if (!sid || !name || !encoded) return null
  try {
    const answers = JSON.parse(atob(encoded))
    return { sessionId: sid, creatorName: name, creatorAnswers: answers }
  } catch {
    return null
  }
}
