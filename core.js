/* Facility Management Toolkit v1.0.0 — MIT */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FMT=api})(globalThis,function(){
'use strict';
const f=(key,label,type='text',opts={})=>({key,label,type,required:true,...opts});
const s=(key,label,options)=>f(key,label,'select',{options});
const loc=f('location','Location','location');
const notes=f('notes','Notes','textarea',{required:false});
const amount=(key,label)=>f(key,label,'number');
const date=(key,label)=>f(key,label,'date');
const schemas={
 locations:{label:'Locations',singular:'location',icon:'⌖',description:'Manage your sites, offices and facilities.',fields:[f('name','Location name'),s('type','Type',['Office','Factory','Warehouse','Branch','Other']),f('city','City'),f('manager','Site contact','text',{required:false}),notes],columns:['name','type','city','manager']},
 assets:{label:'Assets',singular:'asset',icon:'▣',description:'Register equipment and track its operational condition.',fields:[f('name','Asset name'),f('code','Asset code'),loc,s('category','Category',['Electrical','HVAC','Fire & Safety','IT','Furniture','Plumbing','Other']),s('status','Status',['Operational','Under repair','Retired']),f('purchase','Purchase date','date',{required:false}),f('value','Purchase value (INR)','number',{required:false}),notes],columns:['name','code','location','category','status','value']},
 maintenance:{label:'Preventive maintenance',singular:'maintenance task',icon:'⚒',description:'Plan preventive maintenance and monitor due dates.',fields:[f('name','Task name'),loc,f('asset','Asset','asset',{required:false}),f('owner','Assigned to'),date('due','Next due date'),s('frequency','Frequency',['One-time','Weekly','Monthly','Quarterly','Half-yearly','Annual']),s('status','Status',['Scheduled','In progress','Completed']),notes],columns:['name','location','asset','owner','due','status']},
 amc:{label:'AMC contracts',singular:'AMC contract',icon:'▤',description:'Track annual maintenance contracts, value and expiry.',fields:[f('name','Contract / service'),loc,f('vendor','Vendor','vendor',{required:false}),date('start','Start date'),date('due','Expiry date'),amount('value','Contract value (INR)'),s('status','Status',['Active','Renewal pending','Closed']),notes],columns:['name','location','vendor','due','value','status']},
 vendors:{label:'Vendors',singular:'vendor',icon:'♧',description:'Maintain service provider contacts and status.',fields:[f('name','Vendor name'),loc,f('service','Service category'),f('contact','Contact person','text',{required:false}),f('email','Email','email',{required:false}),f('phone','Phone','text',{required:false}),s('status','Status',['Active','Inactive']),notes],columns:['name','location','service','contact','phone','status']},
 complaints:{label:'Complaints',singular:'complaint',icon:'◉',description:'Log service requests and follow them through resolution.',fields:[f('name','Issue / request'),loc,f('requester','Reported by','text',{required:false}),f('owner','Assigned to'),s('priority','Priority',['Low','Medium','High','Urgent']),date('reported','Reported date'),date('due','Target resolution date'),s('status','Status',['Open','In progress','Resolved','Closed']),notes],columns:['name','location','priority','owner','due','status']},
 inspections:{label:'Inspections',singular:'inspection',icon:'☑',description:'Record site inspections and complete operational checklists.',fields:[f('name','Inspection title'),loc,date('due','Inspection date'),f('owner','Inspector'),f('checks','Checklist','checks'),s('status','Status',['Planned','In progress','Completed']),notes],columns:['name','location','due','owner','checks','status']},
 budgets:{label:'Budget & expenses',singular:'budget entry',icon:'₹',description:'Compare planned budgets with actual expenses in Indian rupees.',fields:[f('name','Expense / budget item'),loc,f('period','Month','month'),s('category','Category',['Utilities','Maintenance','Housekeeping','Security','Rent','Projects','Other']),amount('planned','Budget (INR)'),amount('actual','Actual spend (INR)'),notes],columns:['name','location','period','category','planned','actual']},
 compliance:{label:'Statutory compliance',singular:'compliance item',icon:'♜',description:'Track your own statutory obligations, evidence and renewals.',fields:[f('name','Obligation / certificate'),loc,f('authority','Authority / reference','text',{required:false}),f('owner','Responsible person'),date('due','Renewal / review date'),s('status','Status',['Pending','In progress','Compliant','Not applicable']),notes],columns:['name','location','authority','owner','due','status']}
};
const checkItems=['Emergency access unobstructed','Housekeeping satisfactory','Electrical panels unobstructed','Fire equipment visually accessible','Water / sanitation operational','Issues documented and assigned'];
const dateISO=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const offset=(n,base=new Date())=>{let d=new Date(base);d.setDate(d.getDate()+n);return dateISO(d)};
const month=(d=new Date())=>dateISO(d).slice(0,7);
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(n)||0);
const id=()=>globalThis.crypto?.randomUUID?.()||'r-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const blank=()=>({version:1,demo:false,data:Object.fromEntries(Object.keys(schemas).map(k=>[k,[]]))});
function demo(base=new Date()){
const st=blank();st.demo=true;const d=st.data;const add=(k,o)=>d[k].push({id:o.id||id(),...o});
[['l1','Lotus Business Centre','Office','Noida'],['l2','Maple Works','Factory','Pune'],['l3','Cedar Logistics Hub','Warehouse','Jaipur']].forEach(([id,name,type,city])=>add('locations',{id,name,type,city,manager:'Demo coordinator',notes:'Fictional sample site'}));
[['a1','Air handling unit','AHU-001','l1','HVAC','Operational',185000],['a2','Diesel generator','DG-002','l2','Electrical','Operational',420000],['a3','Fire alarm panel','FAP-003','l3','Fire & Safety','Operational',76000],['a4','Water pump','WP-004','l1','Plumbing','Under repair',25000],['a5','UPS system','UPS-005','l2','Electrical','Operational',135000],['a6','Reception desk','FUR-006','l1','Furniture','Operational',38000]].forEach(([id,name,code,location,category,status,value])=>add('assets',{id,name,code,location,category,status,value,purchase:offset(-180,base),notes:''}));
[['v1','Demo Climate Services','l1','HVAC'],['v2','Demo Power Care','l2','Electrical'],['v3','Demo Safety Solutions','l3','Safety']].forEach(([id,name,location,service])=>add('vendors',{id,name,location,service,contact:'Sample contact',email:'',phone:'',status:'Active',notes:''}));
[['AHU filter service','l1','a1',-3,'Monthly','Scheduled'],['Generator service','l2','a2',5,'Quarterly','Scheduled'],['Alarm panel visual inspection','l3','a3',12,'Monthly','In progress'],['Pump check','l1','a4',20,'Weekly','Completed']].forEach(([name,location,asset,day,frequency,status])=>add('maintenance',{name,location,asset,owner:'Demo technician',due:offset(day,base),frequency,status,notes:''}));
[['HVAC annual service','l1','v1',18,96000,'Active'],['Generator maintenance','l2','v2',80,72000,'Active'],['Safety equipment service','l3','v3',-2,54000,'Renewal pending']].forEach(([name,location,vendor,day,value,status])=>add('amc',{name,location,vendor,start:offset(-280,base),due:offset(day,base),value,status,notes:''}));
[['Pantry water leak','l1','High','In progress',-1],['Loading bay lighting','l3','Medium','Open',2],['UPS alarm','l2','Urgent','Open',1],['Meeting room temperature','l1','Low','Resolved',-5]].forEach(([name,location,priority,status,day])=>add('complaints',{name,location,priority,status,reported:offset(-7,base),due:offset(day,base),owner:'Demo helpdesk',requester:'Sample user',notes:''}));
[['Weekly workplace walk','l1',2,3,'In progress'],['Warehouse safety round','l3',8,0,'Planned'],['Factory housekeeping check','l2',-2,6,'Completed']].forEach(([name,location,day,num,status])=>add('inspections',{name,location,due:offset(day,base),owner:'Demo inspector',checks:checkItems.slice(0,num),status,notes:''}));
[['Electricity','l1','Utilities',95000,80200],['Housekeeping','l1','Housekeeping',42000,41000],['Equipment service','l2','Maintenance',85000,92300],['Security','l3','Security',60000,57000],['Minor repairs','l2','Projects',30000,18000]].forEach(([name,location,category,planned,actual])=>add('budgets',{name,location,category,planned,actual,period:month(base),notes:''}));
[['Demo fire certificate review','l1',15,'Pending'],['Demo equipment inspection record','l2',-4,'Pending'],['Demo insurance review','l3',44,'Compliant']].forEach(([name,location,day,status])=>add('compliance',{name,location,due:offset(day,base),status,owner:'Demo compliance officer',authority:'Illustrative requirement only',notes:'Not a legal checklist'}));
return st;
}
const validDate=v=>/^\d{4}-\d\d-\d\d$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v;
function validateRecord(key,raw,state,ignoreUnique=false){
 const schema=schemas[key];if(!schema||!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid record.');
 const r={id:raw.id};if(typeof r.id!=='string'||!r.id.trim()||r.id.length>100)throw Error('Invalid record ID.');
 for(const field of schema.fields){let v=raw[field.key];const fail=()=>{throw Error(field.label+' is invalid or missing.');};
 if(field.type==='checks'){if(!Array.isArray(v)||v.some(x=>!checkItems.includes(x))||new Set(v).size!==v.length)fail();r[field.key]=[...v];continue;}
 if(v===undefined||v===null||v===''){if(field.required)fail();r[field.key]='';continue;}
 if(field.type==='number'){if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>1e12)fail();}
 else{if(typeof v!=='string'||!v.trim()||v.length>5000)fail();v=v.trim();
 if(field.type==='select'&&!field.options.includes(v))fail();
 if(field.type==='date'&&!validDate(v))fail();
 if(field.type==='month'&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(v))fail();
 if(field.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))fail();
 if(['location','asset','vendor'].includes(field.type)){const table={location:'locations',asset:'assets',vendor:'vendors'}[field.type];const ref=state.data[table].find(x=>x.id===v);if(!ref||(field.type!=='location'&&ref.location!==raw.location))fail();}
 }
 r[field.key]=v;
 }
 if(key==='amc'&&r.due<r.start)throw Error('Expiry date must not precede start date.');
 if(key==='complaints'&&r.due<r.reported)throw Error('Target date must not precede reported date.');
 if(key==='inspections'&&r.status==='Completed'&&r.checks.length!==checkItems.length)throw Error('Complete all checklist items before marking an inspection completed.');
 if(!ignoreUnique&&key==='assets'&&state.data.assets.some(x=>x.id!==r.id&&x.code.toLowerCase()===r.code.toLowerCase()))throw Error('Asset code must be unique.');
 if(!ignoreUnique&&key==='locations'&&state.data.locations.some(x=>x.id!==r.id&&x.name.toLowerCase()===r.name.toLowerCase()))throw Error('Location name must be unique.');
 return r;
}
function validateState(raw){if(!raw||raw.version!==1||typeof raw.demo!=='boolean'||!raw.data||typeof raw.data!=='object')throw Error('Expected a toolkit version 1 backup.');
 const st=blank();st.demo=raw.demo;
 for(const k of Object.keys(schemas)){if(!Array.isArray(raw.data[k])||raw.data[k].length>20000)throw Error('Invalid '+k+' collection.');const ids=new Set();for(const r of raw.data[k]){if(!r||typeof r.id!=='string'||ids.has(r.id))throw Error('Duplicate or invalid ID in '+k);ids.add(r.id);}st.data[k]=raw.data[k];}
 for(const k of Object.keys(schemas))st.data[k]=st.data[k].map(r=>validateRecord(k,r,st));
 return st;
}
function saveRecord(st,key,raw){const r=validateRecord(key,raw,st);const old=st.data[key].find(x=>x.id===r.id);
 if(old&&['assets','vendors'].includes(key)&&old.location!==r.location){const table=key==='assets'?'maintenance':'amc',field=key==='assets'?'asset':'vendor';if(st.data[table].some(x=>x[field]===r.id))throw Error('Remove linked records before moving this item to another location.');}
 const next=structuredClone(st);const i=next.data[key].findIndex(x=>x.id===r.id);if(i<0)next.data[key].push(r);else next.data[key][i]=r;return next;}
function removeRecord(st,key,id){if(key==='locations'&&Object.keys(schemas).some(k=>k!=='locations'&&st.data[k].some(r=>r.location===id)))throw Error('Move or remove all records at this location first.');
 if(key==='assets'&&st.data.maintenance.some(r=>r.asset===id))throw Error('This asset is linked to a maintenance task.');
 if(key==='vendors'&&st.data.amc.some(r=>r.vendor===id))throw Error('This vendor is linked to an AMC contract.');
 const next=structuredClone(st);next.data[key]=next.data[key].filter(r=>r.id!==id);return next;}
const scoped=(st,key,location='all')=>st.data[key].filter(r=>location==='all'||(key==='locations'?r.id:r.location)===location);
const closed=(key,r)=>({maintenance:['Completed'],amc:['Closed'],complaints:['Resolved','Closed'],inspections:['Completed'],compliance:['Compliant','Not applicable']}[key]||[]).includes(r.status);
function upcoming(st,location='all',base=new Date()){const today=dateISO(base),end=offset(30,base);return ['maintenance','amc','complaints','inspections','compliance'].flatMap(k=>scoped(st,k,location).filter(r=>r.due<=end&&(!closed(k,r)||(k==='compliance'&&r.status==='Compliant'))).map(r=>({...r,module:k,overdue:r.due<today}))).sort((a,b)=>a.due.localeCompare(b.due));}
function metrics(st,location='all',base=new Date()){const assets=scoped(st,'assets',location),requests=scoped(st,'complaints',location),tasks=upcoming(st,location,base);const budgets=scoped(st,'budgets',location).filter(r=>r.period===month(base));return {assets:assets.length,operational:assets.filter(x=>x.status==='Operational').length,open:requests.filter(x=>!closed('complaints',x)).length,overdue:tasks.filter(x=>x.overdue).length,upcoming:tasks.length,planned:budgets.reduce((a,r)=>a+r.planned,0),spent:budgets.reduce((a,r)=>a+r.actual,0)};}
function display(st,field,v){if(v===null||v===undefined||v==='')return '';if(field.type==='checks')return v.length+'/'+checkItems.length;if(field.type==='number')return money(v);if(['location','asset','vendor'].includes(field.type)){return st.data[{location:'locations',asset:'assets',vendor:'vendors'}[field.type]].find(r=>r.id===v)?.name||'';}return String(v);}
const csvEscape=v=>{let s=String(v??'');if(/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
function csv(st,key,rows){const fields=schemas[key].fields;return '\uFEFF'+[fields.map(f=>csvEscape(f.label)).join(','),...rows.map(r=>fields.map(f=>csvEscape(f.type==='number'?r[f.key]:f.type==='checks'?r[f.key].join('; '):display(st,f,r[f.key]))).join(','))].join('\r\n');}
return {schemas,checkItems,blank,demo,validateState,validateRecord,saveRecord,removeRecord,scoped,upcoming,metrics,display,csv,dateISO,offset,month,money,id,closed};
});
