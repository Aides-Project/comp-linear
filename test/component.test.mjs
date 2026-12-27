import { test } from 'node:test'
import assert from 'node:assert/strict'
import graph from '../component/connectors/linear.json' with {type:'json'}
import remote from '../component/connectors/linearagent.json' with {type:'json'}
import manifest from '../component/component.json' with {type:'json'}

test('GraphQL and read-only MCP have separate grants and closed shapes', () => {
  assert.equal(manifest.minAidesVersion,'0.8.6')
  for(const [connector,id,origin] of [[graph,'linear','https://api.linear.app'],[remote,'linearagent','https://mcp.linear.app']]){
    assert.deepEqual(connector.connections,[{id,origin}])
    for(const op of connector.operations){
      assert.deepEqual(op.resources,['team'])
      assert.deepEqual(op.execution,{adapter:'host',version:1,capability:'service',action:op.effects[0],profile:{id}})
      assert.equal(op.connection,id)
      assert.equal(op.input.additionalProperties,false)
      assert.equal(op.output.additionalProperties,false)
      for(const key of ['query','headers','url','token','tool','digest','variables','actor']) assert.ok(!(key in op.input.properties))
    }
  }
  assert.deepEqual(remote.operations.map(op=>[op.id,op.availability,op.effects]),[['search',['agent'],['read','outbound']]])
})

test('Writes pin the approved resource and existing issues require previous values',()=>{
  const writes=graph.operations.filter(op=>op.effects[0]!=='read')
  assert.deepEqual(writes.map(op=>op.id),['create','update','comment'])
  for(const op of writes){
    assert.ok(op.input.required.includes('resource'))
    assert.deepEqual(op.availability,['view','agent'])
    if(op.id!=='update') assert.equal(op.input.properties.newId.format,'uuid')
    if(op.id!=='create') for(const key of ['version','key','id','assigneeId','stateId','priority']) assert.ok(op.input.required.includes(key))
  }
  assert.deepEqual(graph.operations.filter(op=>op.availability.includes('widget')).map(op=>op.id),['blockers'])
})
