const assert=require('node:assert/strict')
const {resolve,validate}=require('./engine')
const events=[{start:60,activity:'Sleep',rain:''},{start:900,activity:'Cafe',rain:'Shop'}]
const p={version:1,npcs:[{name:'A',events}]}
validate(JSON.parse(JSON.stringify(p)))
assert.equal(resolve(events,0).activity,'Cafe')
assert.equal(resolve(events,60).activity,'Sleep')
assert.equal(resolve(events,899,true).activity,'Sleep')
assert.equal(resolve(events,900,true).activity,'Shop')
assert.equal(resolve(events,1439).activity,'Cafe')
events.push(events[1])
assert.throws(()=>validate(p))
events.pop()
events[1].start=1440
assert.throws(()=>validate(p))

const demo = validate(require('./example.json')).npcs[0].events
assert.equal(resolve(demo, 930, false).activity, 'Going to the coffeehouse')
assert.equal(resolve(demo, 930, true).activity, 'Staying at the shop')
assert.equal(resolve(demo, 1020, true).activity, 'Working at the shop')
assert.equal(resolve(demo, 0, false).activity, 'Relaxing')
console.log('All schedule tests passed.')
