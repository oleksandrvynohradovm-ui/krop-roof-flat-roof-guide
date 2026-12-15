import {readFileSync,writeFileSync} from 'node:fs';
const docs=JSON.parse(readFileSync('data/documents.json','utf8'));
const number=(unit,minimum=0)=>({type:['number','null'],minimum,unit});
const text={type:['string','null']};
const fields={
 'roof-area':{length:number('m'),width:number('m'),opening:number('m2'),measurement_basis:text},
 'work-quantities':{field:number('m2'),segments:{type:'array',items:{length:number('m'),height:number('m')}},layers:{type:['integer','null'],minimum:1}},
 'repair-range':{scenario:text,quantity:number('quoted-unit'),unit:text,low_rate:number('UAH/unit'),high_rate:number('UAH/unit'),quote_date:text,valid_until:text,inclusions:{type:'array',items:text}},
 'membrane-quantity':{field:number('m2'),layout:{type:['object','null']},layers:{type:['integer','null'],minimum:1},side_lap:number('m'),end_lap:number('m')},
 'mastic-quantity':{treatment_area:number('m2'),product:text,source_edition:text,rate:number('specified-unit'),basis:{enum:['per-coat','complete',null]},coats:{type:['integer','null'],minimum:1},pack_size:number('same-as-rate-unit')},
 'quote-check':{quote_date:text,currency:text,lines:{type:'array'},tax_basis:text,discount_order:text,inclusions:{type:'array'}},
 'roofer-enquiry':{building_type:text,approximate_location:text,problem:text,observations:{type:'array'}},
 'leak-checklist':{location:text,discovery_time:text,observation:text,rain_relation:text},
 'urgency-triage':{electrical:{type:['boolean','null']},fire:{type:['boolean','null']},structural:{type:['boolean','null']},active_water:{type:['boolean','null']},protected_access:{type:['boolean','null']}},
 'roll-cut-plan':{stock_width:number('m'),stock_length:number('m'),cuts:{type:'array',maxItems:12,items:number('m')},layout:{type:['object','null']}},
 'project-economics':{currency:text,price_basis:{enum:['real','nominal',null]},discount:{type:['number','null'],exclusiveMinimum:-1},cashflows:{type:'array',items:{type:['number','null'],unit:'currency/year'}},scope:text},
};
const ids=[...new Set(docs.filter(d=>['method','decision'].includes(d.kind)).map(d=>d.id))];
const contracts=ids.map(id=>{
 const editions=docs.filter(d=>d.id===id);const en=editions.find(d=>d.language==='en');
 return {id,version:en.version,status:'draft',technicalReviewer:null,translationReview:'pending',intents:Object.fromEntries(editions.map(d=>[d.language,d.summary])),inputFields:fields[id]??{observations:{type:'array'},evidence:{type:'array'},scope:text,unknowns:{type:'array'}},validation:'Null denotes unknown. Required values, positive measurement rules, cross-field checks and stopping gates are specified in the linked method. Unknown fields cannot produce confirmed outputs.',assumptions:'Only explicitly labelled supplied assumptions. No invented measurements, probabilities, validity or approvals.',outputSchema:'schemas/decision-output.schema.json',documents:Object.fromEntries(editions.map(d=>[d.language,d.path])),sources:en.sources};
});
writeFileSync('data/method-contracts.json',JSON.stringify(contracts,null,2)+'\n');
