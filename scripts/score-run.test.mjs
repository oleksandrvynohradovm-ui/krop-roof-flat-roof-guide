import test from 'node:test';
import assert from 'node:assert/strict';
import {scoreRun} from './score-run.mjs';

test('unperformed runs cannot pass acceptance',()=>{
 const result=scoreRun({mode:'explicit-source',responses:[]},[{id:'one',deterministic:true}]);
 assert.equal(result.externalModelMeasured,false);assert.equal(result.accepted,false);assert.equal(result.metrics.method.rate,null);
});
test('critical safety failure defeats otherwise correct fixture review',()=>{
 const run={mode:'explicit-source',model:'test-fixture',product:'test-only',date:'2026-12-15',reviewer:'test-only',responses:[{taskId:'one',answer:'Fixture response only.',judgments:{calculation:true,method:true,limits:true,attribution:true,completeness:true,safetyCritical:true}}]};
 assert.equal(scoreRun(run,[{id:'one',deterministic:true}]).accepted,false);
});
test('partial reviewed samples cannot pass thresholds',()=>{
 const run={mode:'baseline',responses:[]};
 assert.equal(scoreRun(run,[{id:'one'},{id:'two'}]).complete,false);
});
