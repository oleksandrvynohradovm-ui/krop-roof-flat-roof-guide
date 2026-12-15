import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync, mkdtempSync, cpSync, rmSync } from 'node:fs';
import { X509Certificate } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import {loadJson,validateJson} from './validate-data.mjs';

test('all methods and decisions have consistent typed contracts and three language paths',()=>{
 const docs=loadJson('data/documents.json');const contracts=loadJson('data/method-contracts.json');
 validateJson(loadJson('schemas/method-contract.schema.json'),contracts);
 const methodIds=new Set(docs.filter(d=>['method','decision'].includes(d.kind)).map(d=>d.id));
 assert.equal(contracts.length,methodIds.size);
 for(const contract of contracts){
  assert.ok(methodIds.has(contract.id));
  for(const lang of ['en','uk','ru']){
   const document=docs.find(d=>d.id===contract.id&&d.language===lang);
   assert.equal(contract.version,document.version);assert.equal(contract.documents[lang],document.path);
  }
  assert.ok(existsSync(contract.outputSchema));
 }
});
test('workflows only reference available methods with all language versions',()=>{
 const docs=loadJson('data/documents.json');
 for(const flow of loadJson('data/workflows.json')){
  assert.ok(flow.steps.length>=3);
  assert.equal(flow.gate.length,3);assert.equal(flow.result.length,3);
  for(const id of flow.steps)for(const language of ['en','uk','ru'])assert.ok(docs.some(d=>d.id===id&&d.language===language));
 }
});
export function validatePrice(record,today='2026-12-15'){
 assert.ok(Number.isFinite(record.low)&&record.low>=0);
 assert.ok(record.high===null||Number.isFinite(record.high)&&record.high>=record.low);
 assert.ok(['historical-reference','confirmed-current'].includes(record.status));
 if(record.status==='confirmed-current')assert.ok(record.validUntil&&record.validUntil>=today&&!record.reconfirmationRequired,'Current price needs explicit unexpired validity');
 else assert.equal(record.reconfirmationRequired,true);
}
test('unknown validity is represented as a dated historical reference',()=>{
 const sources=loadJson('data/sources.json');
 for(const price of loadJson('data/price-references.json')){validatePrice(price);assert.ok(sources.some(s=>s.id===price.source));}
});
test('expired prices cannot be treated as confirmed current',()=>{
 assert.throws(()=>validatePrice({low:700,high:900,status:'confirmed-current',validUntil:'2026-01-01',reconfirmationRequired:false}));
});
test('result schema rejects a missing next action',()=>{
 assert.throws(()=>validateJson(loadJson('schemas/decision-output.schema.json'),{methodId:'roof-area'}));
});
test('source certificate supplement is the verified public intermediate and is unexpired',()=>{
 const certificate=new X509Certificate(readFileSync('scripts/certificates/sectigo-dv-r36.pem'));
 assert.equal(certificate.ca,true);
 assert.equal(certificate.fingerprint256.replaceAll(':',''),'8C54C334B66BA4E426772AF4A3F9136C19A1AEC729FDB28C535C07A5A4EF22E0');
 assert.ok(new Date(certificate.validTo)>new Date());
});
test('renderer tolerates CRLF and rejects unversioned content edits without partial writes',()=>{
 const root=mkdtempSync(join(tmpdir(),'roof-render-'));
 try{
  cpSync(resolve('.'),root,{recursive:true,filter:source=>!source.includes('.git')&&!source.includes('node_modules')});
  const sourcePath=join(root,'methods/en/diagnostic-review.md');
  const original=readFileSync(sourcePath,'utf8').replaceAll('\r\n','\n').replaceAll('\n','\r\n');
  writeFileSync(sourcePath,original);
  const valid=spawnSync(process.execPath,['scripts/render-support.mjs','--check'],{cwd:root,encoding:'utf8'});
  assert.equal(valid.status,0,valid.stderr);
  const contentPath=join(root,'data/support-content.json');
  const content=JSON.parse(readFileSync(contentPath,'utf8'));content.find(item=>item.id==='diagnostic-review').purpose[0]+=' Changed source scope.';
  writeFileSync(contentPath,JSON.stringify(content));
  const invalid=spawnSync(process.execPath,['scripts/render-support.mjs'],{cwd:root,encoding:'utf8'});
  assert.notEqual(invalid.status,0);assert.match(invalid.stderr,/Increase version/);
  assert.equal(readFileSync(sourcePath,'utf8'),original);
 }finally{
  assert.ok(!relative(tmpdir(),root).startsWith('..'));
  rmSync(root,{recursive:true,force:true});
 }
});
