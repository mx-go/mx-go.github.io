const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')

function loadBtf () {
  const context = { window: {}, document: { documentElement: { getAttribute: () => 'light' } } }
  const source = fs.readFileSync('themes/butterfly/source/js/utils.js', 'utf8')
  vm.runInNewContext(source + '\nthis.__btf = btf;', context)
  return context.__btf
}

test('formatRuntime renders calendar years, months and days accurately', () => {
  const btf = loadBtf()
  assert.equal(btf.formatRuntime('2017/03/07', new Date(2026, 11, 2)), '9年8月25天')
  assert.equal(btf.formatRuntime('2017/03/07', new Date(2027, 2, 7)), '10年0月0天')
  assert.equal(btf.formatRuntime('2026/06/15', new Date(2026, 11, 2)), '5月17天')
  assert.equal(btf.formatRuntime('2026/11/25', new Date(2026, 11, 2)), '7天')
})

test('formatRuntime handles month-end borrow, leap years, and invalid dates', () => {
  const btf = loadBtf()
  assert.equal(btf.formatRuntime('2024/01/31', new Date(2024, 2, 1)), '1月1天')
  assert.equal(btf.formatRuntime('2023/01/31', new Date(2023, 2, 1)), '1月1天')
  assert.equal(btf.formatRuntime('2026/12/02', new Date(2026, 11, 2)), '0天')
  assert.equal(btf.formatRuntime('2027/01/01', new Date(2026, 11, 2)), '0天')
  assert.equal(btf.formatRuntime('not-a-date', new Date(2026, 11, 2)), '')
})
