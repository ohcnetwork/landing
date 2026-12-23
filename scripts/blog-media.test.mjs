import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

// Every committed file stays in git history for good, so series media keeps to
// a budget: short silent clips (about 10 s, 1080p, H.264 CRF 24 or so) and
// compressed stills. Re-encode anything over budget instead of raising it.
const mediaRoot = path.join(process.cwd(), 'public/blog/community-call')
const KB = 1024
const budget = {
  '.mp4': 600 * KB,
  '.jpg': 250 * KB,
  '.webp': 250 * KB,
  '.png': 250 * KB,
}
const postBudget = 2 * 1024 * KB

function postFolders() {
  if (!fs.existsSync(mediaRoot)) return []
  return fs
    .readdirSync(mediaRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(mediaRoot, entry.name))
}

test('community call media stays within its size budget', () => {
  for (const folder of postFolders()) {
    let total = 0
    for (const name of fs.readdirSync(folder)) {
      const file = path.join(folder, name)
      const ext = path.extname(name).toLowerCase()
      const size = fs.statSync(file).size
      total += size
      assert.ok(ext in budget, `${file}: unexpected file type ${ext}`)
      assert.ok(
        size <= budget[ext],
        `${file} is ${Math.round(size / KB)} KB; the budget for ${ext} is ${budget[ext] / KB} KB`,
      )
    }
    assert.ok(
      total <= postBudget,
      `${folder} holds ${Math.round(total / KB)} KB; a post's media budget is ${postBudget / KB} KB`,
    )
  }
})

test('every community call clip has its poster', () => {
  for (const folder of postFolders()) {
    for (const name of fs
      .readdirSync(folder)
      .filter((n) => n.endsWith('.mp4'))) {
      const poster = path.join(folder, name.replace(/\.mp4$/, '.jpg'))
      assert.ok(
        fs.existsSync(poster),
        `${poster} is missing (DemoClip uses it as the poster)`,
      )
    }
  }
})
