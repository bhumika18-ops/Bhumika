const assert = require('node:assert/strict')
const code = require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('const el=')[0]
const {cutoff,inside,offset,feedback}=Function(code+';return {cutoff,inside,offset,feedback}')()
for(let k=0;k<6;k++) for(let t=5;t<=100;t++){
 const N=cutoff(k,t)
 assert.equal(N===null,k===3||k===5)
 assert.match(feedback(k,t,N),/Correct/)
 for(let n=1;n<=100;n++){
  const expected = [1/n,(-1)**n/n,1/n,(-1)**n,n===30?1:1/n,n%30===0?1:1/n][k]
  assert.equal(offset(k,n),expected)
  const valid=Math.abs(expected)<t/100
  assert.equal(inside(k,n,t),valid)
  if(N!==null && n>=N) assert.ok(valid)
  if(n===N-1) assert.ok(!valid)
 }
}
console.log('576 settings passed')
assert.match(feedback(4,25,5),/n = 30/)
assert.match(feedback(5,25,61),/n = 90/)
assert.match(feedback(0,25,4),/at least/)
assert.match(feedback(0,25,6),/smaller/)

// Exercise the actual page handlers with minimal stand-ins for the controls.
const html=require('node:fs').readFileSync('index.html','utf8')
const controls={}
for(const [,id] of html.matchAll(/id="(\w+)"/g)){
 controls[id]={selectedIndex:0,focus(){},click(){this.onclick()},setAttribute(key,v){this[key]=v}}
}
controls.eps.value=25
Function('document',html.split('<script>')[1].split('</script>')[0])({getElementById:id=>controls[id]})
for(const mode of ['once','repeat']){
 controls[mode].click()
 for(let i=0;i<3;i++){
  controls.window.selectedIndex=i
  controls.window.onchange()
  assert.equal(controls.plot.innerHTML.split('<circle').length-1,[20,23,mode==='once'?24:23][i])
 }
 controls.guess.value='31'
 controls.guess.onkeydown({key:'Enter'})
 assert.match(controls.reply.textContent,mode==='once'?/Correct/:/n = 60/)
}
controls.none.click()
assert.match(controls.reply.textContent,/Correct/)
