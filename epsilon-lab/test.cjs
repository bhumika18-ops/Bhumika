const assert = require('node:assert/strict')
const code = require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('const el=')[0]
const {cutoff,inside,offset}=Function(code+';return {cutoff,inside,offset}')()
for(let k=0;k<4;k++) for(let t=5;t<=100;t++){
 const N=cutoff(k,t)
 for(let n=1;n<=100;n++){
  const valid=Math.abs(offset(k,n))<t/100
  assert.equal(inside(k,n,t),valid)
  assert.equal(N!==null && n>=N,valid)
 }
}
console.log('384 settings passed')
