// Run with node tests/rules.js. The same source is used in the browser.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {questionnaire,SCENES,parentOf,screenList} = vm.runInNewContext(
  fs.readFileSync('survey.js','utf8')+';({questionnaire,SCENES,parentOf,screenList})'
);
const questions=questionnaire(false);
const byId=id=>questions.find(q=>q.id===id);
for(const role of [false,true]){
 const rows=questionnaire(role), ids=rows.map(q=>q.id);
 assert.equal(ids.length,new Set(ids).size);
 for(const q of rows){
  if(q.show)assert(q.gate);
  if(parentOf[q.id])assert(ids.includes(parentOf[q.id])&&ids.indexOf(parentOf[q.id])<ids.indexOf(q.id));
 }
}
for(const order of ["123","132","213","231","312","321"]){
 const list=questionnaire(false,order.split('').map(x=>'S'+x));
 assert(list.findIndex(q=>q.id==='F01') < list.findIndex(q=>q.type==='scene'));
 assert(list.findIndex(q=>q.id==='F02') > list.findLastIndex(q=>q.type==='scene'));
 for(let mask=0; mask<8;mask++){
  const a={};
  for(const [i,row] of SCENES.entries()){
   a[row[0]]=mask & (1<<i)?'Use glue':'Not sure';
   if(a[row[0]]==='Use glue')a[row[0]+'p']=row[4][0];
  }
  const route=screenList(list.filter(q=>!q.show||q.show(a)));
  assert.equal(route.filter(q=>q.type==='scene').length,3);
  const follow=route.filter(q=>/^S[123]s$/.test(q.id));
  assert.equal(follow.length,mask?1:0);
  if(mask)assert.equal(follow[0].story,route.find(q=>q.shelf).story);
 }
}
for(const B00 of ["Yes","No","Not sure"]){
 for(const B05 of B00==="Yes"?["Yes","No","Not sure"]:[undefined]){
  for(const B02 of byId("B02").options){
   const a={B00,B05,B02,B01:"For that project"};
   assert.equal(byId("B07").show(a),!["Other","Not sure","Online"].includes(B02));
   assert.equal(byId("B06").show(a),B00==="Yes");
   const outcomes=byId("B09").optionsFn(a);
   assert(outcomes.includes("Left without buying"));
   assert.equal(outcomes.includes("Bought the planned brand"),B00==="Yes"&&B05!=="No");
   for(const B09 of outcomes){
    const b={...a,B09};
    if(["Left without buying","Bought a different solution","Not sure"].includes(B09)){
     assert(!byId('B04').show(b)&&!byId('B11').show(b));
    }
   }
  }
 }
}
for(const F01 of [['Fevibond'],['None of these']]){
 for(const F02 of byId("F02").options){
  const a={F01,F02};
  assert.equal(byId('F06').show(a),F01.includes('Fevibond')&&F02==="Never");
  assert.equal(byId('F14').show(a),F02==="More than 12 months ago");
  assert.equal(byId('F04').show(a),F02==="In the past 12 months");
  assert(!byId('F10').show({...a,F19:'Yes'}));
 }
}
console.log("Story permutations, eligibility, purchase outcomes and brand routing passed");
