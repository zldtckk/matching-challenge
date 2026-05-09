import { getRankings, getPlayerName } from '../store.js'

let app

export function render(container) {
  container.innerHTML = `
    <div class="page active" id="pageHome">
      <div class="home-title">
        <span class="emoji">💞</span><br>
        默契大挑战
      </div>
      <p class="home-sub">10 道题测测你和 TA 有多了解彼此</p>

      <div class="home-box">
        <div class="card" id="btnStart">
          <span class="icon">🎮</span>
          <span class="label">发起挑战</span>
          <span class="desc">邀请好友来战</span>
        </div>
        <div class="card" id="btnRank">
          <span class="icon">🏆</span>
          <span class="label">默契排行榜</span>
          <span class="desc">看看谁和谁最默契</span>
        </div>
      </div>
    </div>

    <!-- 排行 Modal -->
    <div class="page" id="pageRank">
      <div style="width:100%;text-align:left;margin-bottom:16px;">
        <button class="btn btn-ghost btn-sm" id="btnRankBack">← 返回</button>
      </div>
      <h2 style="font-size:22px;margin-bottom:4px;">🏆 默契排行榜</h2>
      <p style="opacity:0.7;font-size:14px;margin-bottom:16px;">本机记录</p>
      <div class="rank-list" id="rankList"></div>
    </div>
  `

  document.getElementById('btnStart').onclick = () => {
    app.navigate('answer', { role: 'creator' })
  }

  const rankBtn = document.getElementById('btnRank')
  rankBtn.onclick = () => {
    renderRankings()
    showPage('pageRank')
  }

  document.getElementById('btnRankBack').onclick = () => {
    showPage('pageHome')
  }
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'))
  document.getElementById(id).classList.add('active')
}

function renderRankings() {
  const list = document.getElementById('rankList')
  const rankings = getRankings()
  if (rankings.length === 0) {
    list.innerHTML = '<p style="text-align:center;opacity:0.6;padding:40px 0;">还没有记录，快去发起挑战吧！</p>'
    return
  }
  list.innerHTML = rankings.map((r, i) => `
    <div class="rank-item">
      <span class="pos ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '#' + (i + 1)}</span>
      <span class="names">${r.nameA} × ${r.nameB}</span>
      <span class="rscore">${r.score}%</span>
    </div>
  `).join('')
}

export function init(router) {
  app = router
}
