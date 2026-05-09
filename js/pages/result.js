import { generateShareCard, downloadShareCard, showToast } from '../utils/share.js'

let app

export function render(container, params) {
  const { result, nameA, nameB } = params || {}
  if (!result) {
    container.innerHTML = '<div class="page active" style="padding-top:80px;text-align:center;"><p>数据异常</p><button class="btn btn-white" onclick="location.hash=\'#/\'">返回首页</button></div>'
    return
  }

  const { score, tag, comment } = result

  container.innerHTML = `
    <div class="page active" id="pageResult">
      <div class="result-box">
        <span class="big-emoji">${tag.emoji}</span>
        <div class="result-score">${score}%</div>
        <div class="result-label">${tag.label}</div>
        <div class="result-desc">${tag.desc}</div>
        <p style="font-size:15px;opacity:0.8;margin-bottom:20px;font-style:italic;">「${comment}」</p>
        <div style="font-size:14px;opacity:0.6;margin-bottom:20px;">${nameA || '你'} × ${nameB || 'TA'}</div>

        <!-- 分享卡片预览 -->
        <div class="share-card" id="shareCardPreview">
          <div class="card-title">💞 默契大挑战</div>
          <div class="card-score">${score}%</div>
          <div class="card-label">${tag.label}</div>
          <div class="card-names">${nameA || '你'} × ${nameB || 'TA'}</div>
        </div>

        <div class="result-actions">
          <button class="btn btn-white" id="btnSaveCard">💾 保存图片</button>
          <button class="btn btn-ghost" id="btnChallengeFriend">🎮 邀请好友来战</button>
          <button class="btn btn-ghost btn-sm" id="btnHome">← 返回首页</button>
        </div>
      </div>
    </div>
    <canvas id="shareCanvas" width="680" height="960"></canvas>
  `

  // 生成 Canvas 卡片
  let canvas
  setTimeout(() => {
    canvas = generateShareCard(nameA || '你', nameB || 'TA', score, tag.label, tag.emoji)
  }, 100)

  document.getElementById('btnSaveCard').onclick = () => {
    if (canvas) {
      downloadShareCard(canvas)
    } else {
      showToast('⏳ 请稍后再试')
    }
  }

  document.getElementById('btnChallengeFriend').onclick = () => {
    app.navigate('answer?role=creator')
  }

  document.getElementById('btnHome').onclick = () => {
    app.navigate('home')
  }
}

export function init(router) {
  app = router
}
