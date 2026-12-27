/* نرخ لحظه‌ای دلار و جمع کل پروژه با همان نرخ، داخل عنصر #live-rate.
   مبنا تتر/تومان است، چون صفحهٔ GitHub Pages به نرخ دلار اسکناس دسترسی مستقیم ندارد. */
if(typeof require!=='undefined') Object.assign(globalThis,require('./pricing.js'));

const RATE_SOURCES=[
  ['نوبیتکس','https://apiv2.nobitex.ir/market/stats?srcCurrency=usdt&dstCurrency=rls',j=>j.stats['usdt-rls'].latest/10], // ریال به تومان
  ['بیت‌پین','https://api.bitpin.ir/api/v1/mkt/tickers/',j=>+j.find(x=>x.symbol==='USDT_IRT').price],
];

async function liveRate(){
  for(const [src,url,pick] of RATE_SOURCES){
    try{
      const r=await fetch(url,{signal:AbortSignal.timeout(6000)});
      const rate=Math.round(pick(await r.json()));
      // عدد خراب نباید قیمت غلط به کارفرما نشان دهد؛ shortcut: بازهٔ نصف تا دو برابر نرخ پایه، با تغییر PRICING.rate جابه‌جا می‌شود
      if(rate>PRICING.rate/2&&rate<PRICING.rate*2) return {src,rate};
    }catch(e){}
  }
  return null;
}

async function showLiveRate(el){
  const n=x=>Math.round(x).toLocaleString('fa-IR'), bn=v=>(v/1e9).toLocaleString('fa-IR',{minimumFractionDigits:1,maximumFractionDigits:1});
  const base=`مبلغ رسمی این پیشنهاد با نرخ پایهٔ ${n(PRICING.rate)} تومان محاسبه شده و رقم نهایی در قرارداد تثبیت می‌شود.`;
  const live=await liveRate();
  if(!live){el.innerHTML=`<b>نرخ لحظه‌ای دلار در دسترس نیست.</b><small>${base}</small>`;return;}
  const t=priceTotals({...PRICING,rate:live.rate}), time=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'});
  el.innerHTML=`<div>نرخ لحظه‌ای دلار: <b>${n(live.rate)} تومان</b></div>
    <div>جمع کل پروژه با این نرخ: <b>${bn(t.grand)} میلیارد تومان</b></div>
    <small>استقرار ${bn(t.deploy)} و توسعه ${bn(t.team)} میلیارد تومان • منبع: تتر در ${live.src}، ساعت ${time}<br>${base}</small>`;
}

if(typeof document!=='undefined'){
  const el=document.getElementById('live-rate');
  showLiveRate(el); setInterval(()=>showLiveRate(el),60000);
}
if(typeof module!=='undefined') module.exports={liveRate};
