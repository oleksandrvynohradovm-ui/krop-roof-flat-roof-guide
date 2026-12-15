import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';

const number = { type: ['number', 'null'], minimum: 0 };
const text = { type: ['string', 'null'] };
const boolean = { type: ['boolean', 'null'] };
const classification = { enum: [...JSON.parse(readFileSync('data/defect-taxonomy.json','utf8')).map(item=>item.id), null] };
const fields = {
 'repair-costs': { area_m2:number, amount:number, currency:text, scope:text, tax_basis:text },
 'material-usage': { material_id:text, planned_quantity:number, actual_quantity:number, unit:text, layer:number, waste_quantity:number, leftover_quantity:number },
 'defects': { zone:text, symptom:text, classification, confirmed_cause:text, extent:number, unit:text, confirmed_by:text },
 'repair-outcomes': { followup_date:text, recurrence:boolean, observation:text, intervention:text },
 'productivity': { person_hours:number, crew_count:number, quantity:number, unit:text, task:text },
 'material-properties': { material_id:text, edition:text, property:text, value:{type:['number','null']}, unit:text, application_limits:text },
 'supplier-prices': { material_id:text, supplier_id:text, pack_quantity:number, unit:text, price:number, currency:text, tax_basis:text, valid_from:text, valid_until:text },
 'operation-followup': { inspection_date:text, weather_event:text, observation:text, action:text, warranty_notice_date:text }
};
mkdirSync('data/templates',{recursive:true});mkdirSync('schemas',{recursive:true});
const defs={};const datasets={};
for(const [name,values] of Object.entries(fields)){
 const properties={id:{type:'string',minLength:1},project_id:{type:'string',minLength:1},record_status:{const:'observed'},date:{type:'string',pattern:'^\\d{4}-\\d{2}-\\d{2}$'},consent_for_publication:{const:true},evidence:{type:'array',minItems:1,items:{type:'string',minLength:1}},values:{type:'object',additionalProperties:false,required:Object.keys(values),properties:values}};
 defs[name]={type:'object',additionalProperties:false,required:Object.keys(properties),properties};
 datasets[name]={type:'array',items:{$ref:'#/$defs/'+name}};
 const template={id:null,project_id:null,record_status:'template',date:null,consent_for_publication:false,evidence:[],values:Object.fromEntries(Object.keys(values).map(key=>[key,null]))};
 writeFileSync('data/templates/'+name+'.json',JSON.stringify(template,null,2)+'\n');
}
const schema={$schema:'https://json-schema.org/draft/2020-12/schema',title:'Consented de-identified field datasets',type:'object',additionalProperties:false,required:Object.keys(datasets),properties:datasets,$defs:defs};
writeFileSync('schemas/field-datasets.schema.json',JSON.stringify(schema,null,2)+'\n');
if(!existsSync('data/field-datasets.json')) writeFileSync('data/field-datasets.json',JSON.stringify(Object.fromEntries(Object.keys(fields).map(key=>[key,[]])),null,2)+'\n');
writeFileSync('data/templates/project.json',JSON.stringify({record_status:'template',project_id:null,approximate_region:null,building_type:null,area_m2:null,before_condition:null,confirmed_defect_ids:[],technology:null,material_ids:[],cost_record_ids:[],person_hours:null,warranty_terms:null,followup_record_ids:[],consent_for_publication:false,evidence:[]},null,2)+'\n');
