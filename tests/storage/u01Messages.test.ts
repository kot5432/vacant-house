import assert from 'node:assert/strict'
import { test } from 'node:test'
import { deleteFailureMessage } from '../../src/features/organizer/u01Messages.ts'

test('does not claim the U01 list refreshed when a conflict refresh fails', () => {
  const message = deleteFailureMessage('conflict', '保存領域を利用できません。')
  assert.match(message, /更新されています/)
  assert.match(message, /再取得できませんでした/)
  assert.match(message, /保存領域を利用できません/)
  assert.doesNotMatch(message, /再取得しました/)
})

test('does not claim the U01 list refreshed when a not-found refresh fails', () => {
  const message = deleteFailureMessage('not_found', '一覧取得に失敗しました。')
  assert.match(message, /すでに削除されています/)
  assert.match(message, /再取得できませんでした/)
  assert.doesNotMatch(message, /再取得しました/)
})

test('reports a successful refresh after a conflict or not-found result', () => {
  assert.match(deleteFailureMessage('conflict', null), /再取得しました/)
  assert.match(deleteFailureMessage('not_found', null), /再取得しました/)
})
