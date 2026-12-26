// 用法：node tools/check.js [文件名...]  （不带参数则检查全部 data-*.js）
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'..');
const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
const run=f=>{try{vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});}catch(e){console.log('语法错误',f,e.message);process.exitCode=1;}};
run('data-core.js');
const files=process.argv.slice(2).length?process.argv.slice(2):fs.readdirSync(dir).filter(f=>/^data-.*\.js$/.test(f)&&f!=='data-core.js'&&f!=='data-china.js');
files.forEach(run);
const W=ctx.window,P=new Set(W.POL0.map(p=>p[0])),PS=Object.fromEntries(W.POL0.map(p=>[p[0],p]));
let err=0;const bad=(...a)=>{err++;if(err<200)console.log(...a);};
const yr=(v,where)=>{if(v!==null&&!(Number.isInteger(v)&&v>=-10000&&v<=2026))bad('年份不对',where,v);};
const str=(v,where,min=0)=>{if(typeof v!=='string'||v.length<min)bad('应为文字',where,JSON.stringify(v));};
if(W.POLX)for(const[id,x]of Object.entries(W.POLX)){if(!P.has(id))bad('POLX 未知政权',id);for(const k of['full','cap','f','l','d','q','modern'])str(x[k],'POLX.'+id+'.'+k,1);if(!Array.isArray(x.h)||x.h.length<3)bad('POLX 要点不足',id);}
let nr=0;if(W.RUL)for(const[id,list]of Object.entries(W.RUL)){if(!P.has(id))bad('RUL 未知政权',id);list.forEach((r,i)=>{nr++;const w='RUL.'+id+'['+i+'] '+r[0];if(r.length!==8)bad('应有8项',w,r.length);str(r[0],w,1);str(r[1],w);yr(r[2],w);yr(r[3],w);str(r[4],w);str(r[5],w,8);if(![0,1].includes(r[6]))bad('约数标记应为0或1',w);str(r[7],w,1);if(r[2]!=null&&r[3]!=null&&r[3]<r[2])bad('止早于起',w);});}
if(W.PEOPLE)W.PEOPLE.forEach((r,i)=>{const w='PEOPLE['+i+'] '+r[0];if(r.length!==8)bad('应有8项',w);yr(r[2],w);yr(r[3],w);if(!P.has(r[4]))bad('未知政权',w,r[4]);if(!['政治家与大臣','立法者与改革者','思想家','文学家','艺术家','音乐家','科学家','军事家','宗教人物','探险家'].includes(r[5]))bad('类别不对',w,r[5]);str(r[6],w,8);str(r[7],w,1);});
if(W.EVT){const C=W.CATS||[];W.EVT.forEach((r,i)=>{const w='EVT['+i+'] '+r[2];if(r.length!==7)bad('应有7项',w);yr(r[0],w);yr(r[1],w);if(!P.has(r[3]))bad('未知政权',w,r[3]);if(!C.includes(r[4]))bad('类别不对',w,r[4]);str(r[5],w,20);str(r[6],w,1);});}
if(W.LAWS)W.LAWS.forEach((r,i)=>{const w='LAWS['+i+'] '+r[1];if(r.length!==7)bad('应有7项',w);yr(r[0],w);if(!P.has(r[2]))bad('未知政权',w,r[2]);if(!['法典','宪章与宪法','改革','条约与国际法','宗教法令','人权与社会'].includes(r[3]))bad('类别不对',w,r[3]);str(r[4],w,20);str(r[5],w,1);});
if(W.WORLD)W.WORLD.forEach((r,i)=>{const w='WORLD['+i+'] '+r[2];if(r.length!==6)bad('应有6项',w);yr(r[0],w);yr(r[1],w);str(r[3],w,1);str(r[4],w,10);});
if(W.PL)W.PL.forEach((r,i)=>{const w='PL['+i+'] '+r[0];if(r.length!==9)bad('应有9项',w);if(!(r[5]>-30&&r[5]<65&&r[6]>25&&r[6]<72))bad('坐标超出欧洲范围',w,r[5],r[6]);(r[7]||[]).forEach(id=>{if(!P.has(id))bad('未知政权',w,id);});});
console.log('检查完毕：',files.join(', '),'| POLX',W.POLX?Object.keys(W.POLX).length:0,'| 君主',nr,'| 人物',W.PEOPLE?W.PEOPLE.length:0,'| 大事',W.EVT?W.EVT.length:0,'| 法律',W.LAWS?W.LAWS.length:0,'| 世界',W.WORLD?W.WORLD.length:0,'| 地名',W.PL?W.PL.length:0,'| 问题',err);
if(err)process.exitCode=1;
