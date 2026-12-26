// StudySort: multinomial Naive Bayes, trained entirely in the browser.
(function(root) {
  "use strict";
  const categories=['Math','Science','Writing','Languages','History'];
  const examples=[
    ['Math','solve quadratic equation factor polynomial algebra'],['Math','practice geometry triangle angle proof'],['Math','calculate fractions ratios probability statistics'],['Math','graph slope linear equation algebra'],['Math','study derivative integral calculus function'],['Math','practice multiplication division number theory'],
    ['Science','review cell organelle mitochondria biology'],['Science','balance chemical reaction molecule chemistry'],['Science','physics force acceleration motion energy'],['Science','explain ecosystem food web photosynthesis'],['Science','lab experiment hypothesis measurements results'],['Science','study atoms electron element periodic table'],
    ['Writing','draft essay thesis argument introduction'],['Writing','edit paragraph grammar sentence punctuation'],['Writing','write creative story character plot dialogue'],['Writing','analyze novel literary theme poetry'],['Writing','revise essay supporting evidence conclusion'],['Writing','prepare persuasive speech and outline'],
    ['Languages','memorize spanish vocabulary verb conjugation'],['Languages','practice french translation listening pronunciation'],['Languages','review german adjective noun phrases'],['Languages','learn russian vocabulary grammar cases'],['Languages','italian conversation verb tenses translation'],['Languages','spanish speaking practice conjugate verbs'],
    ['History','study ancient empire civilization timeline'],['History','review world war historical causes treaty'],['History','analyze primary source historical document'],['History','compare american revolution independence colonies'],['History','review medieval europe government monarchy'],['History','prepare timeline of civil rights movement'],
  ];
  const heldout=[
    ['Math','practice quadratic equations and graph slope'],['Math','calculate probability for a geometry question'],['Math','factor the polynomial and solve the equation'],
    ['Science','explain how mitochondria produce energy'],['Science','review chemical reaction and molecule'],['Science','write lab hypothesis about photosynthesis'],
    ['Writing','revise essay thesis and conclusion'],['Writing','analyze the novel character and theme'],['Writing','edit grammar punctuation in a paragraph'],
    ['Languages','spanish verb vocabulary flashcards'],['Languages','practice french pronunciation and conversation'],['Languages','translate german phrases and grammar'],
    ['History','review ancient civilization and empire'],['History','study american revolution timeline'],['History','analyze the causes of world war'],
  ];
  function tokens(s){return (String(s).toLowerCase().match(/[a-z]+/g)||[]).map(x=>x.length>4&&x.endsWith('s')?x.slice(0,-1):x).filter(x=>x.length>2&&!['the','and','for','with','this','that','from','about','into','how','your','you','are','was','have','will'].includes(x));}
  function train(rows=examples){
    const counts={}, totals={}, docs={}, vocabulary=new Set();
    for(const c of categories){ counts[c]=Object.create(null); totals[c]=0; docs[c]=0; }
    for(const [c,s] of rows){if(!categories.includes(c)||typeof s!=='string')continue;docs[c]++; for(const t of tokens(s)){counts[c][t]=(counts[c][t]||0)+1;totals[c]++;vocabulary.add(t);}}
    return {counts,totals,docs,vocabulary,documentCount:Object.values(docs).reduce((a,b)=>a+b,0)};
  }
  function predict(model,input){
    const all=tokens(input), known=all.filter(t=>model.vocabulary.has(t));
    const logs=categories.map(c=>({label:c, log:Math.log((model.docs[c]+1)/(model.documentCount+categories.length))+known.reduce((s,t)=>s+Math.log(((model.counts[c][t]||0)+1)/(model.totals[c]+model.vocabulary.size)),0)}));
    const max=Math.max(...logs.map(x=>x.log)), z=logs.reduce((s,x)=>s+Math.exp(x.log-max),0);
    const ranks=logs.map(x=>({label:x.label,p:Math.exp(x.log-max)/z})).sort((a,b)=>b.p-a.p);
    const top=ranks[0], runner=ranks[1];
    const evidence=[...new Set(known)].map(t=>({word:t,weight:Math.log(((model.counts[top.label][t]||0)+1)/(model.totals[top.label]+model.vocabulary.size))-Math.log(((model.counts[runner.label][t]||0)+1)/(model.totals[runner.label]+model.vocabulary.size))})).filter(x=>x.weight>0).sort((a,b)=>b.weight-a.weight).slice(0,5);
    return {ranks,evidence,known:known.length,coverage:all.length?known.length/all.length:0, uncertain:known.length<2||top.p<.55||top.p-runner.p<.2};
  }
  function evaluate(model, rows=heldout){let correct=0;const matrix=Object.fromEntries(categories.map(c=>[c,Object.fromEntries(categories.map(d=>[d,0]))])); for(const [c,s] of rows){const pred=predict(model,s).ranks[0].label;matrix[c][pred]++;if(c===pred)correct++;}return{correct,total:rows.length,accuracy:correct/rows.length,matrix};}
  const api={categories,examples,heldout,tokens,train,predict,evaluate};
  if(typeof module!=='undefined')module.exports=api; else root.StudySort=api;
})(globalThis);
