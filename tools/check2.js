// 用法：node tools/check2.js [文件名...]（不带参数检查全部第二轮文件）
const fs=require('fs'),vm=require('vm'),path=require('path');const dir=path.join(__dirname,'..');
const ctx={window:{}};vm.createContext(ctx);const run=f=>{try{vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f})}catch(e){console.log('语法错误',f,e.message);process.exitCode=1}};
for(const f of fs.readdirSync(dir).filter(f=>/^data-(core|rul-[a-f]|people|events|laws|world|places)\.js$/.test(f)))run(f);
const W=ctx.window;const base=Object.assign({},W);
const files=process.argv.slice(2).length?process.argv.slice(2):fs.readdirSync(dir).filter(f=>/^data-(en-|stories|relations|videos)/.test(f));files.forEach(run);
let err=0;const bad=(...a)=>{err++;if(err<120)console.log(...a)};const S=(v,w,m=1)=>{if(typeof v!=='string'||v.length<m)bad('应为文字',w,JSON.stringify(v))};
const P=new Set(W.POL0.map(p=>p[0]));
if(W.EN_POL)for(const[id,x]of Object.entries(W.EN_POL)){if(!P.has(id))bad('EN_POL 未知',id);for(const k of['full','cap','f','l','d','modern'])S(x[k],'EN_POL.'+id+'.'+k);if(!Array.isArray(x.h)||!x.h.length)bad('EN_POL 缺 h',id)}
if(W.EN_RUL)for(const[id,list]of Object.entries(W.EN_RUL)){const o=W.RUL[id];if(!o){bad('EN_RUL 未知',id);continue}if(o.length!==list.length)bad('EN_RUL 条数不对',id,list.length,'应为',o.length);list.forEach((r,i)=>{if(!o[i])return;if(r[0]!==o[i][2])bad('EN_RUL 年份不对齐',id,i,r[0],o[i][2],o[i][0]);S(r[1],'EN_RUL '+id+i);S(r[2],'EN_RUL '+id+i,8);if(typeof r[3]!=='string')bad('EN_RUL 第4项',id,i)})}
const al=(name,arr,orig,kOrig,minDesc,descIdx)=>{if(!arr)return;if(arr.length!==orig.length)bad(name,'条数不对',arr.length,'应为',orig.length);arr.forEach((r,i)=>{if(!orig[i])return;if(r[0]!==orig[i][kOrig])bad(name,'不对齐',i,r[0],orig[i][kOrig]);S(r[1],name+i);S(r[descIdx],name+i,minDesc)})};
al('EN_PE',W.EN_PE,W.PEOPLE,2,10,2);al('EN_EVT',W.EN_EVT,W.EVT,0,15,2);al('EN_LAW',W.EN_LAW,W.LAWS,0,15,2);al('EN_WORLD',W.EN_WORLD,W.WORLD,0,10,2);al('EN_PL',W.EN_PL,W.PL,5,8,4);
const RN=new Set();for(const l of Object.values(W.RUL))l.forEach(r=>RN.add(r[0]));const HN=new Set(W.PEOPLE.map(h=>h[0]));const EN=new Set(W.EVT.map(e=>e[2]));
const VID=/^[A-Za-z0-9_-]{11}$/;
if(W.STORIES){const ids=new Set();W.STORIES.forEach((s,i)=>{const w='STORY '+(s.id||i);if(!s.id||ids.has(s.id))bad('id 重复或缺',w);ids.add(s.id);if(!Number.isInteger(s.y))bad('y',w);(s.p||[]).forEach(p=>{if(!P.has(p))bad('未知政权',w,p)});for(const k of['t','sum','q']){S(s[k]?.zh,w+k);S(s[k]?.en,w+k)}
 const zh=(s.body?.zh||[]).join(''),en=(s.body?.en||[]).join(' ');if(zh.length<400)bad('中文正文太短',w,zh.length);if(en.length<800)bad('英文正文太短',w,en.length);
 (s.rel?.r||[]).forEach(n=>{if(!RN.has(n))bad('君主名对不上',w,n)});(s.rel?.h||[]).forEach(n=>{if(!HN.has(n))bad('人物名对不上',w,n)});(s.rel?.e||[]).forEach(n=>{if(!EN.has(n))bad('大事标题对不上',w,n)});(s.v||[]).forEach(v=>{if(!VID.test(v))bad('视频ID格式',w,v)})})}
if(W.REL)W.REL.forEach((g,i)=>{const w='REL '+(g.id||i);S(g.t?.zh,w);S(g.t?.en,w);(g.nodes||[]).forEach((n,j)=>{S(n.n,w+j);S(n.en,w+j);if(n.k==='r'&&!RN.has(n.n))bad('君主名对不上',w,n.n);if(n.k==='h'&&!HN.has(n.n))bad('人物名对不上',w,n.n);if(!['r','h','x'].includes(n.k))bad('k',w,n.k)});(g.links||[]).forEach(l=>{if(!g.nodes[l[0]]||!g.nodes[l[1]])bad('连线下标',w,l);S(l[2]?.zh,w);S(l[2]?.en,w)})});
if(W.VIDEOS)W.VIDEOS.forEach((v,i)=>{const w='VIDEO '+i;if(!VID.test(v.id))bad('视频ID格式',w,v.id);S(v.t?.zh,w);S(v.t?.en,w);S(v.ch,w);(v.p||[]).forEach(p=>{if(!P.has(p))bad('未知政权',w,p)})});
console.log('检查完毕',files.join(', '),'| 问题',err);if(err)process.exitCode=1;
