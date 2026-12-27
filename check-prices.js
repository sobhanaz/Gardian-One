// node check-prices.js — خطا می‌دهد اگر عددی در صفحه‌ها با pricing.js نخواند.
const fs=require('fs'),assert=require('assert');
const {PRICING,priceTotals}=require('./pricing.js');

// فرمول، با یک نمونهٔ کوچک که دستی حساب شده است
const s=priceTotals({rate:10,cust:10,cont:10,hw:[{items:[{q:2,u:5}]}],inst:[{q:1,r:50}],team:[{c:1,m:2,r:5}],ops:[{q:1,r:15}],misc:[{a:10}]});
assert.deepStrictEqual([s.ops,s.subtotal,s.deploy,s.grand],[20,190,209,219]);

const fa=x=>String(x).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace('.','٫').replace(/,/g,'٬');
const t=priceTotals(PRICING), bn=(v,d=1)=>fa((v/1e9).toFixed(d));
const rate=fa(PRICING.rate.toLocaleString('en-US')), usd=v=>`$${Math.round(v/PRICING.rate/1000)}K`;
const main=[t.deploy,t.team,t.grand].map(v=>bn(v));
const parts=[t.hwT,t.inst,t.cust,t.ops,t.misc,t.cont].map(v=>'~'+bn(v));
const pays=[25,15,20].map(p=>'~'+bn(t.grand*p/100));
const readme=[rate,...main,bn(t.ops,2),...[t.deploy,t.team,t.grand].map(usd)];
const want={
  'negahban-proposal.html':[rate,...main,...parts,...pays], 'content.js':[rate,...main,...parts,...pays],
  'negahban-commercial.html':[rate,...main,...parts,...pays], 'negahban-onepager.html':[rate,...main],
  'negahban-supplement.html':[rate,'src="pricing.js"'], 'negahban-roi.html':['src="pricing.js"'],
  'negahban-cost-calculator.html':['src="pricing.js"',`id="rate" type="number" value="${PRICING.rate}"`],
  'README.md':readme, 'README.fa.md':readme,
};
// تعداد تجهیزات مدل سه‌بعدی باید با فهرست قیمت یکی باشد
const {layout,DEVICES}=require('./building-3d.js'), items=PRICING.hw.flatMap(c=>c.items), placed=layout();
for(const [k,[name,,item]] of Object.entries(DEVICES))
  assert.strictEqual(placed.filter(d=>d[0]===k).length,items.find(i=>i.n.startsWith(item)).q,`مدل سه‌بعدی: ${name}`);

const bad=[];
for(const [f,list] of Object.entries(want)){
  const txt=fs.readFileSync(f,'utf8');
  for(const w of list) if(!txt.includes(w)) bad.push(`${f}: ${w}`);
}
if(bad.length){console.error('قیمت قدیمی یا جاافتاده:\n'+bad.join('\n'));process.exit(1);}
console.log(`OK: ${Object.keys(want).length} files match pricing.js (${bn(t.grand)} میلیارد تومان, ${usd(t.grand)})`);

// نرخ لحظه‌ای: تبدیل ریال، منبع پشتیبان، و رد کردن عدد خراب
(async()=>{
  const {liveRate}=require('./live-rate.js');
  const run=(nobitex,bitpin)=>{global.fetch=async u=>{const v=u.includes('nobitex')?nobitex:bitpin;if(v==null)throw 0;
    return {json:async()=>u.includes('nobitex')?{stats:{'usdt-rls':{latest:v}}}:[{symbol:'USDT_IRT',price:v}]};};return liveRate();};
  const r=PRICING.rate;
  assert.strictEqual((await run(String(r*10),null)).rate,r);
  assert.deepStrictEqual(await run(null,String(r)),{src:'بیت‌پین',rate:r});
  assert.strictEqual((await run('0',String(r))).src,'بیت‌پین');
  assert.strictEqual(await run(String(r),'abc'),null);
  console.log('OK: live rate');
})().catch(e=>{console.error(e);process.exit(1);});
