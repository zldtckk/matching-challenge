import { RESULT_TAGS, COMMENTS } from './data.js'

/**
 * 计算两人默契度
 * @param {number[]} answersA - 创作者的答案索引数组
 * @param {number[]} answersB - 接收者的答案索引数组
 * @returns {{ score: number, tag: object, comment: string }}
 */
export function calculateMatch(answersA, answersB) {
  if (!answersA || !answersB || answersA.length !== answersB.length) {
    return { score: 0, tag: RESULT_TAGS[RESULT_TAGS.length - 1], comment: '数据异常' }
  }

  const total = answersA.length
  let correct = 0
  for (let i = 0; i < total; i++) {
    if (answersA[i] === answersB[i]) correct++
  }

  const score = Math.round((correct / total) * 100)
  const tag = RESULT_TAGS.find(t => score >= t.min) || RESULT_TAGS[RESULT_TAGS.length - 1]

  // 随机选一条评论
  let commentPool
  if (score >= 70) commentPool = COMMENTS.high
  else if (score >= 40) commentPool = COMMENTS.mid
  else commentPool = COMMENTS.low
  const comment = commentPool[Math.floor(Math.random() * commentPool.length)]

  return { score, tag, comment }
}

/**
 * 生成分享用的 session ID
 */
export function generateSessionId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let id = ''
  for (let i = 0; i < 6; i++) {
    id += chars[Math.floor(Math.random() * chars.length)]
  }
  return id
}
