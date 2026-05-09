import { copyShareLink } from '../utils/share.js'

let app

export function render(container, params) {
  const sessionId = params?.sessionId || ''
  const name = params?.name || ''
  const answers = params?.answers || []

  container.innerHTML = `
    <div class="page active" id="pageInvite">
      <div class="invite-box">
        <span class="big-emoji">🎉</span>
        <h2>答完啦！快让TA来答</h2>
        <p>复制链接发给好友，TA答完就能看默契度 👇</p>
        <div class="invite-url" id="inviteUrl">生成中...</div>
        <button class="btn btn-white" id="btnCopyLink">📋 复制链接给好友</button>
        <br><br>
        <button class="btn btn-ghost" id="btnShare">📲 直接分享</button>
        <br><br>
        <button class="btn btn-ghost btn-sm" id="btnHome">← 返回首页</button>
      </div>
    </div>
  `

  const url = copyShareLink(sessionId, name, answers)
  document.getElementById('inviteUrl').textContent = url

  document.getElementById('btnCopyLink').onclick = () => {
    copyShareLink(sessionId, name, answers)
  }

  document.getElementById('btnShare').onclick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '默契大挑战',
          text: `来测测你和我的默契度！${name} 已经答完了，轮到你了！`,
          url: url,
        })
      } catch {}
    } else {
      copyShareLink(sessionId, name, answers)
    }
  }

  document.getElementById('btnHome').onclick = () => {
    app.navigate('home')
  }
}

export function init(router) { app = router }
