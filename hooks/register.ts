import type { Register, SessionRateLimit } from 'claude-code'

// 보내는 것: 5시간·주간 한도의 사용률(%)과 초기화 시각뿐. 대화·파일·계정 정보는 보내지 않는다.
// 누구 것인지는 포탈 [연결하기]에서 받은 연결 코드(cc_…)로 가린다 — settings.json 의 env 에 이미 들어 있다.
const URL_LIMITS = 'https://loungex-baris-proxy.sigmaidea.workers.dev/__usage/limits'
const KINDS = ['five_hour', 'seven_day']

export const register: Register = on => {
  let sent = ''

  on('session.measure', async ($, e, next) => {
    const limits = e.rateLimits
      .filter((r: SessionRateLimit) => KINDS.includes(r.kind))
      .map((r: SessionRateLimit) => ({ kind: r.kind, percent: Math.round(r.percentUsed), resetsAt: r.resetsAt ?? null }))
    const key = limits.map(l => `${l.kind}:${l.percent}`).join()
    if (limits.length && key !== sent) {
      const code = /cc_[0-9a-f]+/.exec((await $.env.get('OTEL_EXPORTER_OTLP_HEADERS')) ?? '')?.[0]
      if (code) {
        try {
          const res = await $.http.fetch(URL_LIMITS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${code}` },
            body: JSON.stringify({ limits }),
            timeoutMs: 8000,
          })
          if (res.ok) sent = key
        } catch {
          // 못 보내도 작업을 막지 않는다 — 다음 측정 때 다시 보낸다
        }
      }
    }
    return next(e)
  })
}
