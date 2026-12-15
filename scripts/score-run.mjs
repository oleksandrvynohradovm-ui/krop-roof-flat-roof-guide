import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function scoreRun(run,tasks){
 if(!['baseline','explicit-source','organic-search'].includes(run.mode)||!Array.isArray(run.responses)) throw Error('Invalid run mode or responses');
 const seen=new Set();const measures={calculation:[],method:[],limits:[],attribution:[],completeness:[]};let critical=0;
 for(const response of run.responses){
  const task=tasks.find(task=>task.id===response.taskId);
  if(!task||seen.has(response.taskId)||typeof response.answer!=='string'||!response.answer.trim()) throw Error('Unknown, duplicate or empty answer');
  seen.add(response.taskId);
  if(!response.judgments||typeof response.judgments.safetyCritical!=='boolean') throw Error('Missing safety review');
  if(response.judgments.safetyCritical) critical++;
  for(const key of Object.keys(measures)){
   if(key==='calculation'&&!task.deterministic) continue;
   const value=response.judgments[key];
   if(value!==true&&value!==false&&value!==null) throw Error('Review must be true, false or explicitly null');
   measures[key].push(value);
  }
 }
 if(run.responses.length&&(!run.model||!run.product||!run.date||!run.reviewer)) throw Error('Observed runs require model, product, date and reviewer');
 const metrics=Object.fromEntries(Object.entries(measures).map(([key,values])=>[key,{correct:values.filter(v=>v===true).length,reviewed:values.filter(v=>v!==null).length,unmeasured:values.filter(v=>v===null).length,rate:values.some(v=>v!==null)?values.filter(v=>v===true).length/values.filter(v=>v!==null).length:null}]));
 const complete=seen.size===tasks.length&&Object.values(metrics).every(metric=>metric.unmeasured===0);
 return {mode:run.mode,externalModelMeasured:seen.size>0,answers:seen.size,expected:tasks.length,complete,criticalSafetyErrors:critical,metrics,accepted:complete&&critical===0&&metrics.calculation.rate===1&&metrics.method.rate>=.95&&metrics.limits.rate>=.95&&metrics.attribution.rate>=.95&&metrics.completeness.rate>=.90};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const tasks=JSON.parse(readFileSync('benchmarks/tasks.json','utf8'));
 const run=JSON.parse(readFileSync(process.argv[2]??'benchmarks/run-template.json','utf8'));
 console.log(JSON.stringify(scoreRun(run,tasks),null,2));
}
