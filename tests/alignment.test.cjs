const test=require('node:test');
const assert=require('node:assert/strict');
const {align,tokenize}=require('../src/alignment.js');
test('identidade, normalização e acentos',()=>{
  assert.equal(align('Olá mundo','Olá mundo').similarity,100);
  assert.equal(align('CASA','casa').counts.equal,1);
  assert.equal(align('CASA','casa',{ignoreCase:false}).counts.replace,1);
  assert.equal(align('avó','avo').counts.replace,1);
  assert.equal(align('avó','avo',{ignoreAccents:true}).counts.equal,1);
  assert.equal(align('cafe\u0301','café').counts.equal,1);
});
test('inserções, remoções e substituição',()=>{
  assert.equal(align('a b','a x b').counts.insert,1);
  assert.equal(align('a x b','a b').counts.delete,1);
  assert.equal(align('gato preto','gato branco').counts.replace,1);
});
test('entrada inválida, pesos e limite',()=>{
  assert.throws(()=>align('...','a'));
  assert.throws(()=>align('a','b',{gap:0}));
  assert.throws(()=>align('a','b',{match:1.5}));
  assert.throws(()=>align('a '.repeat(251),'b'));
  assert.equal(align('a '.repeat(250),'b').a.length,250);
  assert.deepEqual(tokenize('Olá, mundo! 2026'),['Olá','mundo','2026']);
});
// Oráculo independente: enumera todos os caminhos de alinhamento de entradas pequenas.
function brute(a,b,o,i=0,j=0){
  if(i===a.length)return (b.length-j)*o.gap;
  if(j===b.length)return (a.length-i)*o.gap;
  return Math.max(brute(a,b,o,i+1,j+1)+(a[i]===b[j]?o.match:o.mismatch),brute(a,b,o,i+1,j)+o.gap,brute(a,b,o,i,j+1)+o.gap);
}
const seqs=[['a'],['b'],['a','a'],['a','b'],['b','a'],['b','b'],['a','b','a']];
test('ótimo e reconstrução conferem com força bruta em 147 combinações',()=>{
  for(const o of [{match:2,mismatch:-1,gap:-2},{match:1,mismatch:-5,gap:-1},{match:1,mismatch:0,gap:-1}])for(const a of seqs)for(const b of seqs){
    const r=align(a.join(' '),b.join(' '),o);
    assert.equal(r.score,brute(a,b,o));
    assert.deepEqual(r.operations.flatMap(x=>x.a===null?[]:[x.a]),a);
    assert.deepEqual(r.operations.flatMap(x=>x.b===null?[]:[x.b]),b);
    assert.equal(r.operations.reduce((s,x)=>s+(x.type==='equal'?o.match:x.type==='replace'?o.mismatch:o.gap),0),r.score);
    assert.deepEqual(r.path[0],[0,0]);assert.deepEqual(r.path.at(-1),[a.length,b.length]);
  }
});
test('empates produzem resultado determinístico',()=>assert.deepEqual(align('a a','a'),align('a a','a')));
