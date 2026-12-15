import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from './calculations.mjs';
import { loadJson, validateJson, validateFieldRecords } from './validate-data.mjs';

const tasks=loadJson('benchmarks/tasks.json');
test('at least 100 structured benchmarks reference valid methods and sources',()=>{
 validateJson(loadJson('schemas/benchmark.schema.json'),tasks);
 assert.equal(new Set(tasks.map(task=>task.id)).size,tasks.length);
 const documents=loadJson('data/documents.json');const sources=loadJson('data/sources.json');
 for(const task of tasks){
  assert.ok(documents.some(doc=>doc.id===task.method&&doc.language==='en'));
  for(const source of task.sources) assert.ok(sources.some(item=>item.id===source));
 }
});
for(const task of tasks.filter(item=>item.deterministic)){
 test(task.id+' '+task.category,()=>{
  if(task.expected.error){assert.throws(()=>calculate(task.input));return;}
  const actual=calculate(task.input);
  assert.equal(actual.unit,task.expected.unit);
  for(const key of ['value','low','high']) if(task.expected[key]!==undefined){
   assert.ok(Math.abs(actual[key]-task.expected[key])<=1e-9*Math.max(1,Math.abs(task.expected[key])),JSON.stringify({actual,expected:task.expected}));
  }
 });
}
test('invalid material unit is rejected',()=>{
 assert.throws(()=>calculate({operation:'consumption',area:4,rate:1,basis:'complete',unit:'unknown'}));
});
test('overflow cannot become a finite-looking estimate',()=>{
 assert.throws(()=>calculate({operation:'area',length:1e308,width:1e308}));
 assert.throws(()=>calculate({operation:'coverage',area:1e308,coverage:1e-308}));
});
test('field datasets satisfy consent and publication schema',()=>{
 const data=loadJson('data/field-datasets.json');validateJson(loadJson('schemas/field-datasets.schema.json'),data);
 validateFieldRecords(data);
});
test('unconsented or negative production records are rejected',()=>{
 const data=loadJson('data/field-datasets.json');
 data['repair-costs'].push({id:'test-only',project_id:'test-only',record_status:'observed',date:'2026-12-15',consent_for_publication:false,evidence:[],values:{area_m2:-1,amount:null,currency:null,scope:null,tax_basis:null}});
 assert.throws(()=>validateJson(loadJson('schemas/field-datasets.schema.json'),data));
});
