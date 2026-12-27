import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import view from '../component/views/issues.json' with {type:'json'}
import widget from '../component/widgets/blockers.json' with {type:'json'}
import data from './fixtures/preview.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}

function flatten(nodes) { return nodes.flatMap(n=>[n,...flatten(n.children??[])]) }

test('Team filters bind stable IDs and the Widget is a live, read-only projection',()=>{
  const controls=flatten(view.layout)
  for(const source of [...view.dataSources,...widget.dataSources]) assert.ok(data[source.id].items.length)
  for(const id of ['state','assignee','label','project','cycle']){
    const filter=controls.find(n=>n.id===id)
    assert.deepEqual(filter.fields,['id','choice'])
    assert.ok(data[filter.source].items.every(row=>row.choice.includes(row.id)))
    assert.equal(view.dataSources.find(s=>s.id==='issues').input[id],'$state.'+id)
  }
  assert.equal(widget.target,'issues')
  assert.deepEqual(widget.actions,[])
  assert.deepEqual(widget.dataSources.map(s=>s.operation),['blockers'])
  assert.ok(flatten(widget.layout).some(n=>n.fields?.includes('asOf')))
  assert.equal(view.chat[0].mode,'temporary')
})

test('Only deliberate row actions can post a comment or edit an existing issue',()=>{
  const table=flatten(view.layout).find(n=>n.source==='issues' && n.type==='table')
  const children=flatten(table.children)
  for(const action of view.actions.filter(a=>a.operation!=='create')){
    assert.ok(children.some(n=>n.type==='button' && n.action===action.id))
    assert.equal(action.input.id,'$row.id')
    assert.equal(action.input.resource,'$data.issues.resource')
    if(action.operation==='detail') continue
    for(const key of ['key','version','assigneeId','stateId','priority']) assert.equal(action.input[key],'$row.'+key)
  }
  assert.ok(view.dataSources.every(op=>['issues','directory'].includes(op.operation)))
  assert.ok(flatten(view.layout).some(n=>n.itemsKey==='comments' && n.action==='detail'))
})

test('Both locales cover resource setup and all rendered copy, including recovery',()=>{
  assert.deepEqual(Object.keys(en).sort(),Object.keys(zh).sort())
  for(const row of [view,widget]) {
    for(const [,key] of JSON.stringify(row).matchAll(/@l10n:([\w.-]+)/g)) assert.ok(en[key]?.length && zh[key]?.length,key)
  }
  for(const lang of [en,zh]) for(const key of ['connector.linear.resourceHint','connector.linearagent.resourceHint','error','empty']) assert.ok(lang[key].length>15)
  const skill=readFileSync(new URL('../component/skills/triage/SKILL.md',import.meta.url),'utf8')
  for(const rule of ['explicitly selected issue','Never replay','仅对用户明确选择的问题','禁止盲重发']) assert.ok(skill.includes(rule))
})

test('Blocker previews show localized issues at three sizes without feeding live rows',()=>{
  const {version,variants,sample}=widget.widgetPresentation
  assert.equal(widget.size,'medium')
  assert.equal(version,1)
  assert.deepEqual(variants,{small:{maxRows:1},medium:{maxRows:3},large:{maxRows:6}})
  const {widgetPresentation,...live}=widget
  const liveJSON=JSON.stringify(live)
  for(const lang of [en,zh]){
    const rows=sample.rows.map(row=>Object.fromEntries(Object.entries(row).map(([field,ref])=>{
      assert.match(ref,/^@l10n:widget\.blockers\.sample\./)
      assert.ok(!liveJSON.includes(ref))
      return [field,lang[ref.slice(6)]]
    })))
    assert.equal(new Set(rows.map(row=>row.title)).size,4)
    for(const {title,value,detail} of rows){
      assert.match(title,/^APP-\d+$/)
      assert.match(value,lang===en?/[A-Za-z]/:/\p{Script=Han}/u)
      assert.match(detail,lang===en?/[A-Za-z]/:/\p{Script=Han}/u)
    }
  }
})
