import { QUESTIONS, RESULT_TAGS, COMMENTS } from '../data.js'
import { generateSessionId, calculateMatch } from '../algorithm.js'
import { getPlayerName, setPlayerName, addRanking } from '../store.js'
import { parseShareParams } from '../utils/share.js'

let app
let state = {
  role: 'creator',
  name: '',
  currentQ: 0,
  answers: [],
  creatorName: '',
  creatorAnswers: null,
  sessionId: '',
}

export function render(container, params) {
  const role = params?.role || 'creator'
  const share = parseShareParams()

  if (share && role !== 'creator') {
    state.role = 'receiver'
    state.creatorName = share.creatorName
    state.creatorAnswers = share.creatorAnswers
    state.sessionId = share.sessionId
    state.name = getPlayerName()
    showNameInput(container)
    return
  }

  if (role === 'receiver' && !share) {
    container.innerHTML = `
      <div class="page active" style="display:flex;justify-content:center;padding-top:80px;">
        <div style="text-align:center;">
          <div style="font-size:48px;margin-bottom:16px;">🔗</div>
          <h2 style="margin-bottom:8px;">链接无效</h2>
          <p style="opacity:0.7;margin-bottom:24px;">请让好友分享挑战链接给你</p>
          <button class="btn btn-white" onclick="location.hash='#/'">返回首页</button>
        </div>
      </div>
    `
    return
  }

  state.role = 'creator'
  state.sessionId = generateSessionId()
  state.creatorAnswers = null
  state.name = getPlayerName()
  showNameInput(container)
}

function showNameInput(container) {
  const isCreator = state.role === 'creator'
  const title = isCreator ? '你叫什么名字？' : `${state.creatorName} 邀请了你！你叫什么？`
  const sub = isCreator
    ? '先告诉我们要怎么称呼你～'
    : `答完就能看你和 ${state.creatorName} 的默契度！`

  container.innerHTML = `
    <div class="page active" id="pageNameInput" style="display:flex;padding-top:80px;">
      <div style="width:100%;text-align:center;">
        <div style="font-size:56px;margin-bottom:16px;">${isCreator ? '✋' : '💌'}</div>
        <h2 style="font-size:24px;margin-bottom:8px;">${title}</h2>
        <p style="opacity:0.7;margin-bottom:28px;font-size:15px;">${sub}</p>
        <input class="input" id="nameInput" placeholder="输入你的名字" value="${state.name || ''}" maxlength="10"
          style="max-width:260px;" autofocus>
        <br><br>
        <button class="btn btn-white" id="btnStartQuiz">开始答题 →</button>
      </div>
    </div>
  `

  const input = document.getElementById('nameInput')
  const btn = document.getElementById('btnStartQuiz')

  btn.onclick = () => {
    const name = input.value.trim()
    if (!name) {
      input.style.border = '2px solid #ff6b6b'
      input.placeholder = '名字不能为空！'
      return
    }
    state.name = name
    setPlayerName(name)
    startQuiz(container)
  }
  input.onkeydown = (e) => { if (e.key === 'Enter') btn.click() }
  setTimeout(() => input.focus(), 300)
}

function startQuiz(container) {
  state.currentQ = 0
  state.answers = Array(QUESTIONS.length).fill(-1)

  container.innerHTML = `
    <div class="page active" id="pageAnswer">
      <div class="answer-header">
        <div class="step" id="stepText">第 1 / ${QUESTIONS.length} 题</div>
        <div class="name" id="playerName">${state.name}</div>
        <div class="q" id="roleHint">
          ${state.role === 'creator' ? '按你的第一直觉选～' : `猜猜 ${state.creatorName} 会怎么选？`}
        </div>
      </div>
      <div class="progress-bar">
        <div class="fill" id="progressFill" style="width:${(1 / QUESTIONS.length) * 100}%"></div>
      </div>
      <div class="question-text" id="questionText">${QUESTIONS[0].text}</div>
      <div class="options" id="options"></div>
    </div>
  `
  renderQuestion()
}

function renderQuestion() {
  const q = QUESTIONS[state.currentQ]
  document.getElementById('stepText').textContent = `第 ${state.currentQ + 1} / ${QUESTIONS.length} 题`
  document.getElementById('questionText').textContent = q.text
  document.getElementById('progressFill').style.width = `${((state.currentQ + 1) / QUESTIONS.length) * 100}%`

  const el = document.getElementById('options')
  el.innerHTML = q.options.map((opt, i) =>
    `<div class="option ${state.answers[state.currentQ] === i ? 'selected' : ''}" data-index="${i}">${opt}</div>`
  ).join('')
  el.querySelectorAll('.option').forEach(el => {
    el.onclick = () => selectAnswer(parseInt(el.dataset.index))
  })
}

function selectAnswer(index) {
  state.answers[state.currentQ] = index
  document.querySelectorAll('.option').forEach(el =>
    el.classList.toggle('selected', parseInt(el.dataset.index) === index)
  )
  setTimeout(() => {
    if (state.currentQ < QUESTIONS.length - 1) {
      state.currentQ++
      renderQuestion()
    } else {
      finishAnswer()
    }
  }, 200)
}

function finishAnswer() {
  if (state.role === 'creator') {
    app.navigate('invite', {
      sessionId: state.sessionId,
      name: state.name,
      answers: state.answers,
    })
  } else {
    const result = calculateMatch(state.creatorAnswers, state.answers)
    addRanking({ nameA: state.creatorName, nameB: state.name, score: result.score })
    app.navigate('result', {
      result,
      nameA: state.creatorName,
      nameB: state.name,
      isReceiver: true,
    })
  }
}

export function init(router) { app = router }
