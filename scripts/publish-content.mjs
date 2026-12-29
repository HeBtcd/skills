import {execFileSync} from 'node:child_process'
import {setTimeout as wait} from 'node:timers/promises'

const {GITHUB_REPOSITORY:repository,GITHUB_REPOSITORY_ID:repositoryId,GITHUB_SHA:revision,
  GITHUB_REF:ref,GITHUB_RUN_NUMBER:run,CONTENT_ENDPOINT:endpoint,CONTENT_PATTERN:pattern,
  CONTENT_TOKEN:token,CONTENT_PAGE:page} = process.env
if (!endpoint || !page || !pattern || !token || !/^[a-f0-9]{40}$/.test(revision)) throw Error('Missing configuration')
const git = (...args)=>execFileSync('git',args,{encoding:'utf8'})
if (git('rev-parse','HEAD').trim()!==revision) throw Error('Unexpected checkout')
const [prefix,suffix] = pattern.split('{slug}')
const files = []
for (const row of git('ls-tree','-rz',revision).split('\0').filter(Boolean)) {
  const [meta,path] = row.split('\t')
  if (!path.startsWith(prefix) || !path.endsWith(suffix) || path.slice(prefix.length,-suffix.length).includes('/')) continue
  if (!meta.startsWith('100644 blob ')) throw Error('Expected an ordinary file')
  files.push({path,markdown:git('show',revision+':'+path)})
}
if (!files.length) throw Error('No documents matched')
const sequence = Number(run)
const body = JSON.stringify({schema:1,repository,repositoryId,ref,revision,sequence,files})
for (let attempt=0;attempt<4;attempt++) {
  try {
    const response = await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(30000),
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body})
    if (!response.ok) throw Error('Publish '+response.status+' '+(await response.text()).slice(0,200))
    const live = await response.json()
    console.log(live)
    if (live.sequence>sequence) break
    if (live.revision!==revision) throw Error('Revision mismatch')
    const check = await fetch(page,{method:'HEAD',signal:AbortSignal.timeout(15000)})
    if (check.ok && check.headers.get('X-Content-Revision')===revision) break
    throw Error('Public page verification failed')
  } catch(error) {
    if (attempt===3) throw error
    await wait(2000*2**attempt)
  }
}
