// Plays the widget's own code: taps, midnight, undo and saving.
const vm=require('vm'),fs=require('fs');
const calls=[];let sheet={},mode='ok';
const connector={call:async(t,i)=>{calls.push([t,i.range,i.values?JSON.stringify(i.values):'']);
 const [a,b]=i.range.match(/\d+/g).map(Number);
 if(t==='get_values'){const v=[];for(let r=a;r<=b;r++)v.push(sheet[r]?[sheet[r][0]]:[]);while(v.length&&!v.at(-1).length)v.pop();return{text:'x',data:{range:i.range,...(v.length?{values:v}:{})}}}
 if(mode==='confirm'){mode='ok';const e=new Error('tap again');e.confirm=true;throw e}
 i.values.forEach((row,k)=>sheet[a+k]=row);return{text:'ok',data:{}}}};
const box={connector,Intl,Date,console,Path2D:class{}};for(const n of ['ZStack','Canvas','Text','Button','Rectangle','VStack','HStack','Icon','Gauge','Progress'])box[n]=(...a)=>a;
vm.createContext(box);vm.runInContext(fs.readFileSync(__dirname+'/widget.js','utf8'),box);
const W=vm.runInContext('widget',box),state=JSON.parse(JSON.stringify(W.initialState));
const at=t=>({state,now:Date.parse(t),timeZone:'Europe/Amsterdam',locale:'en-GB',family:'medium',units:{}});
const word=c=>vm.runInContext('saveWord',box)(c);
(async()=>{let c=at('2026-12-28T20:00:00+01:00');
 for(let i=0;i<5;i++)W.actions.add(c);W.actions.add(c);W.actions.undo(c);
 console.log('28 Dec',vm.runInContext('totalOf',box)(c,vm.runInContext('todayOf',box)(c)),word(c));
 mode='confirm';await W.actions.save(c);console.log('1st tap:',word(c));c.now+=3000;await W.actions.save(c);console.log('2nd tap:',word(c),sheet);
 W.actions.add(c);console.log('after another drink:',word(c));
 c=at('2026-12-29T00:00:05+01:00');console.log('after midnight',vm.runInContext('dataOf',box)(c).n,vm.runInContext('dataOf',box)(c).stage);
 c=at('2026-12-31T09:00:00+01:00');W.actions.add(c);await W.actions.save(c);console.log(word(c),sheet);
 const n=calls.length;await W.actions.save(c);console.log('tap when saved sends',calls.length-n);
 sheet[5]=['2026-01-01',9];W.actions.add(c);await W.actions.save(c);console.log('rows moved by hand:',word(c),sheet[5]);
})();
