import { expect, test } from 'claude-code/testing'

const measure = (percentUsed: number) => ({
  context: { window: 200000 }, changed: ['rateLimits'],
  rateLimits: [{ kind: 'five_hour', percentUsed, resetsAt: '2026-12-14T00:00:00Z' }, { kind: 'spend_limit', percentUsed: 1 }],
}) as any

test('한도를 한 번만 보내고, 값이 바뀌면 다시 보낸다', async ($, on) => {
  const calls: any[] = []
  on('env.get', () => ({ value: 'Authorization=cc_ab12' }))
  on('http.fetch', (_, e: any) => { calls.push(e); return { value: { status: 200, ok: true, headers: {}, text: '' } } })
  on('session.measure', (_, e: any) => ({ changed: e.changed }))
  await ($ as any).session.measure(measure(12.4))
  await ($ as any).session.measure(measure(12.4))
  expect(calls.length).toBe(1)
  expect(JSON.parse(calls[0].init?.body ?? calls[0].body)).toEqual({ limits: [{ kind: 'five_hour', percent: 12, resetsAt: '2026-12-14T00:00:00Z' }] })
  await ($ as any).session.measure(measure(13))
  expect(calls.length).toBe(2)
})
