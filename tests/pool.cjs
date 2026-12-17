const fs=require('node:fs')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const read=file=>fs.readFileSync(__dirname+'/../'+file,'utf8')
const context={window:{addEventListener(){}},localStorage:{getItem(){return null}}}
vm.runInNewContext(read('pool.js')+'\n'+read('exam.js').replace('const poolSize=', 'globalThis.bank=bank;const poolSize=')+'\n'+read('app.js').split('\n').find(line=>line.startsWith('function shuffle(')),context)
const {bank,drawExam,selectedExam,shuffle}=context
assert.equal(bank.length,12)
const signatures=new Set()
for(const group of bank){
 assert.equal(group.length,10)
 for(const task of group){
   assert.equal(task.criteria.length+task.fields.reduce((s,f)=>s+f.points,0),5)
   assert.equal(task.criteria.length,group[0].criteria.length)
   assert(!/undefined|NaN|Placeholder/.test(JSON.stringify(task)))
   assert(task.solution.length>120)
   for(const f of task.fields)assert(f.key&&(!f.options.length||f.options.includes(f.key)))
   if(typeof task.figure==='object')assert(!/undefined|NaN/.test(context.examDiagram(task.figure)))
   signatures.add(JSON.stringify([task.fields,task.prompt]))
 }
}
assert.equal(signatures.size,120)
let last=null,cycle=new Set()
for(let n=1;n<=10000;n++){
 const sel=drawExam(bank,last,shuffle)
 const paper=selectedExam(bank,sel)
 assert.equal(sel.attempt,n)
 assert.equal(new Set(sel.order).size,12)
 assert.equal(paper.reduce((s,p)=>s+p.criteria.length,0),35)
 const goals=new Set(paper.flatMap(p=>p.targets))
 for(let g=1;g<=36;g++)assert(goals.has(g))
 for(let i=0;i<12;i++){
   const j=sel.used[i].at(-1)
   assert.notEqual(j,last?.used[i].at(-1))
   assert(!cycle.has(i+':'+j))
   cycle.add(i+':'+j)
 }
 if(n%10===0){assert.equal(cycle.size,120);cycle.clear()}
 last=sel
}
console.log('120 Varianten, 10 000 Ziehungen, 36 Lernziele, 60 Punkte und Wiederholungsschutz geprüft.')
