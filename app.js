/* MOTOR CARD BATTLE — client-side prototype.
 * Vehicle specs and game balance are intentionally kept separate.
 * Demo vehicles are illustrative only; sourced catalogue records are loaded separately.
 */
const DEMO_CARS = [
  { id:"demo-crown-s200",maker:"TOYOTA",name:"Crown Athlete",generation:"S200",year_start:2008,year_end:2008,grade:"G (DEMO)",engine:{code:"3.5L V6 (demo)",displacement_cc:3500,induction:"NA"},power_ps:315,torque_nm:377,drive:"FR",transmission:"AT",weight_kg:1650,market:"JP",verification:"demo",sources:[] },
  { id:"demo-skyline-v36",maker:"NISSAN",name:"Skyline Coupe",generation:"V36",year_start:2007,year_end:2007,grade:"370GT Type SP (DEMO)",engine:{code:"VQ37VHR (demo)",displacement_cc:3696,induction:"NA"},power_ps:333,torque_nm:363,drive:"FR",transmission:"AT",weight_kg:1650,market:"JP",verification:"demo",sources:[] },
  { id:"demo-civic-fd2",maker:"HONDA",name:"Civic Type R",generation:"FD2",year_start:2007,year_end:2007,grade:"Type R (DEMO)",engine:{code:"K20A (demo)",displacement_cc:1998,induction:"NA"},power_ps:225,torque_nm:215,drive:"FF",transmission:"6MT",weight_kg:1270,market:"JP",verification:"demo",sources:[] },
  { id:"demo-impreza-grb",maker:"SUBARU",name:"Impreza WRX STI",generation:"GRB",year_start:2008,year_end:2008,grade:"WRX STI (DEMO)",engine:{code:"EJ20 turbo (demo)",displacement_cc:1994,induction:"Turbo"},power_ps:308,torque_nm:422,drive:"AWD",transmission:"6MT",weight_kg:1500,market:"JP",verification:"demo",sources:[] }
];
const STORAGE = { cars:"mcb-cars-v1", tunes:"mcb-tunes-v1" };
const PARTS = [
  {category:"ECU",items:[["純正書換 ECU Stage 1",3,2,0,0,0],["フルコン ECU",7,4,0,0,0],["現車セッティング",5,3,0,0,0]]},
  {category:"吸気",items:[["純正交換エアフィルター",1,0,0,0,0],["スポーツインテーク",3,1,0,0,0],["大容量インテーク",5,2,0,0,0]]},
  {category:"排気",items:[["スポーツマフラー",3,2,0,0,0],["等長エキマニ＋マフラー",6,4,0,0,0],["フルエキゾースト",8,5,0,0,0]]},
  {category:"過給機",items:[["小径ターボ／ブーストUP",12,10,0,0,0],["大容量ターボ",22,18,0,0,0],["スーパーチャージャーKit",18,15,0,0,0]]},
  {category:"駆動・変速",items:[["強化クラッチ／AT制御",1,1,0,0,0],["クロスミッション",0,0,0,4,0],["LSD",0,0,8,0,0],["ファイナル変更",0,0,0,6,0]]},
  {category:"サスペンション",items:[["スポーツダンパー",0,0,5,0,0],["車高調キット",0,0,8,0,0],["フルピロ／アーム",0,0,11,0,0]]},
  {category:"タイヤ・ブレーキ",items:[["スポーツラジアル",0,0,8,0,0],["ハイグリップラジアル",0,0,13,0,0],["大径ブレーキKit",0,0,7,0,0]]},
  {category:"軽量化・補強",items:[["軽量バッテリー／内装軽量化",0,0,0,0,-25],["カーボンパネル等",0,0,0,0,-55],["ロールケージ／補強",0,0,5,0,20]]},
  {category:"空力",items:[["フロントリップ／リアスポイラー",0,0,3,0,0],["フロアアンダーパネル",0,0,5,0,0],["大型ウイング＋ディフューザー",0,0,9,0,0]]}
];
const $ = (id) => document.getElementById(id);
const clone = (v) => JSON.parse(JSON.stringify(v));
function readStore(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v??fallback}catch{return fallback}}
let catalogueCars = [];
let importedCars = readStore(STORAGE.cars,[]);
let tunes = readStore(STORAGE.tunes,{});
let cars = [...DEMO_CARS,...catalogueCars,...importedCars];
let activeTuneId = cars[0]?.id || "";
const fmt = (v,d=0)=>Number.isFinite(Number(v))?Number(v).toLocaleString("ja-JP",{maximumFractionDigits:d}):"—";
function save(){localStorage.setItem(STORAGE.cars,JSON.stringify(importedCars));localStorage.setItem(STORAGE.tunes,JSON.stringify(tunes))}
function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function title(c){return c.maker+" "+c.name+" "+(c.generation||"")+" / "+(c.grade||"")}
function power(c){return Number(c.power_ps)||0}
function weight(c){return Number(c.weight_kg)||1500}
function installed(c){return tunes[c.id]||{}}
function derived(c){
 const chosen=Object.values(installed(c));
 const sum=(i)=>chosen.reduce((n,p)=>n+(Number(p.effects?.[i])||0),0);
 const p=Math.round(power(c)*(1+sum(0)/100));
 const t=Math.round((Number(c.torque_nm)||0)*(1+sum(1)/100));
 const grip=100+sum(2),shift=100+sum(3),kg=Math.max(500,weight(c)+sum(4));
 return {power:p,torque:t,grip,shift,weight:kg};
}
function carOptions(select,selected){select.innerHTML=cars.map(c=>'<option value="'+safe(c.id)+'">'+safe(title(c))+'</option>').join("");if(selected&&cars.some(c=>c.id===selected))select.value=selected}
function renderGarage(){
 const q=$("garage-search").value.trim().toLowerCase();
 let shown=cars.filter(c=>[c.maker,c.name,c.generation,c.grade,c.engine?.code].join(" ").toLowerCase().includes(q));
 const sort=$("garage-sort").value;
 shown.sort((a,b)=>sort==="power"?power(b)-power(a):sort==="year"?(Number(b.year_start)||0)-(Number(a.year_start)||0):title(a).localeCompare(title(b),"ja"));
 $("car-count").textContent=cars.length+"台";
 $("car-list").innerHTML=shown.length?shown.map(c=>{const s=derived(c);const model=c.model_code||c.generation||"型式未登録";const drivetrain=[c.drive||"駆動不明",c.transmission||"変速機不明"].join(" / ");return '<article class="car-card"><div class="maker">'+safe(c.maker)+'</div><h3>'+safe(c.name)+'</h3><p>'+safe(model)+' ・ '+safe(c.grade||"グレード未登録")+'</p><p>'+safe(drivetrain)+' ・ '+safe(c.generation||"世代未登録")+'</p><p>'+safe(c.year_start||"年式不明")+(c.year_end&&c.year_end!==c.year_start?"–"+safe(c.year_end):"")+' / '+safe(c.catalogue_period||"カタログ時期未登録")+' / '+safe(c.engine?.code||"エンジン不明")+'</p><div class="stats"><span>'+fmt(s.power)+' PS</span><span>'+safe(c.drive||"駆動不明")+'</span><span>'+fmt(s.weight)+' kg</span></div><div class="record-status">'+(c.verification==="verified"?"VERIFIED SOURCE":c.verification==="demo"?"DEMO DATA":"UNVERIFIED")+'</div><button data-tune="'+safe(c.id)+'">チューニングする</button></article>'}).join(""):'<p class="empty">該当する車両がありません。</p>';
 $("car-list").querySelectorAll("[data-tune]").forEach(b=>b.addEventListener("click",()=>{activeTuneId=b.dataset.tune;carOptions($("tune-car"),activeTuneId);showPanel("tuning");renderTuning()}));
}
function showPanel(id){document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.panel===id));document.querySelectorAll(".panel").forEach(p=>p.hidden=p.id!==id)}
function renderTuning(){
 const c=cars.find(x=>x.id===activeTuneId);if(!c)return;
 $("tune-base").innerHTML='<span>'+safe(c.engine?.code||"Engine N/A")+'</span><span>'+fmt(power(c))+' PS</span><span>'+fmt(weight(c))+' kg</span>';
 const cat=$("part-category").value||PARTS[0].category;
 $("part-category").innerHTML=PARTS.map(p=>'<option>'+safe(p.category)+'</option>').join("");$("part-category").value=cat;
 const group=PARTS.find(p=>p.category===cat)||PARTS[0];
 $("part-choice").innerHTML=group.items.map((p,i)=>'<option value="'+i+'">'+safe(p[0])+'</option>').join("");
 const equipped=installed(c);
 $("installed-parts").innerHTML=Object.entries(equipped).length?Object.entries(equipped).map(([category,p])=>'<div class="part-row"><span>'+safe(category)+'：'+safe(p.name)+'</span><button data-remove="'+safe(category)+'" class="secondary">外す</button></div>').join(""):'<p class="hint">まだパーツは装着されていません。</p>';
 $("installed-parts").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{delete equipped[b.dataset.remove];save();renderTuning()}));
 const s=derived(c);
 $("tuned-stats").innerHTML=[["最高出力",fmt(s.power)+" PS"],["最大トルク",fmt(s.torque)+" Nm"],["グリップ評価",fmt(s.grip)],["シフト評価",fmt(s.shift)],["車重",fmt(s.weight)+" kg"]].map(x=>'<div class="stat"><span class="subtle">'+x[0]+'</span><b>'+x[1]+'</b></div>').join("");
}
function validCar(c){
 return c&&typeof c.id==="string"&&typeof c.maker==="string"&&typeof c.name==="string"&&typeof c.grade==="string"&&Number.isInteger(Number(c.year_start))&&c.engine&&typeof c.engine==="object"&&typeof c.drive==="string"&&typeof c.market==="string"&&Array.isArray(c.sources)&&c.sources.length>0&&c.sources.every(u=>typeof u==="string"&&/^https?:\/\//.test(u))&&["verified","unverified"].includes(c.verification)&&Number(c.power_ps)>0&&Number(c.weight_kg)>0;
}
function importJSON(){
 try{
  const parsed=JSON.parse($("vehicle-json").value);if(!Array.isArray(parsed)||!parsed.length)throw Error("JSONは1台以上の配列にしてください。");
  const ids=new Set(cars.map(c=>c.id));const batch=[];
  for(const c of parsed){if(!validCar(c))throw Error("必須項目または出典URLが不足しています: "+(c?.id||"ID不明"));if(ids.has(c.id)||batch.some(x=>x.id===c.id))throw Error("IDが重複しています: "+c.id);batch.push({...c,verification:c.verification==="verified"?"verified":"unverified"});}
  importedCars.push(...batch);cars=[...DEMO_CARS,...catalogueCars,...importedCars];save();renderAll();$("import-status").textContent=batch.length+"台を登録しました。";
 }catch(e){$("import-status").textContent="登録できません: "+e.message;}
}
function exportJSON(){const blob=new Blob([JSON.stringify(importedCars,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="motor-card-battle-vehicles.json";a.click();URL.revokeObjectURL(url)}
function score(c,mode){
 const s=derived(c);const p=s.power,kg=s.weight;
 if(mode==="power")return p;
 if(mode==="grip")return s.grip+(p/kg)*5;
 if(mode==="overall")return p/kg*100+s.grip*.25+s.shift*.15;
 const driveBonus={AWD:1.04,FR:1.0,MR:1.02,RR:.99,FF:.96}[c.drive]||.98;
 return Math.pow(kg/Math.max(p,1),.5)*5.4/driveBonus;
}
function battle(){
 const a=cars.find(c=>c.id===$("battle-car-a").value),b=cars.find(c=>c.id===$("battle-car-b").value);if(!a||!b)return;
 const mode=$("battle-mode").value,sa=score(a,mode),sb=score(b,mode),win=mode==="drag"?sa<sb:sa>sb;
 let detail="";
 if(mode==="drag"){const ta=sa,tb=sb;detail=title(a)+"：推定 "+ta.toFixed(2)+" 秒<br>"+title(b)+"：推定 "+tb.toFixed(2)+" 秒";}
 else detail=title(a)+"："+sa.toFixed(1)+" pt<br>"+title(b)+"："+sb.toFixed(1)+" pt";
 $("battle-result").innerHTML=detail+"<br><br><strong>"+(Math.abs(sa-sb)<.01?"DRAW":(win?safe(a.name):safe(b.name))+" WIN!")+"</strong><p class='hint'>※ゲーム内の簡易計算。実測タイムや実車性能の予測値ではありません。</p>";
}
async function loadCatalogue(){
 try{const response=await fetch("./data/vehicles.json");if(!response.ok)throw new Error("catalogue unavailable");const records=await response.json();if(Array.isArray(records)){catalogueCars=records.filter(c=>c&&c.verification==="verified");cars=[...DEMO_CARS,...catalogueCars,...importedCars];renderAll();}}catch(error){console.info("Static catalogue could not be loaded; use the JSON importer if running locally.");}
}
function renderAll(){
 renderGarage();carOptions($("tune-car"),activeTuneId);carOptions($("battle-car-a"),cars[0]?.id);carOptions($("battle-car-b"),cars[1]?.id||cars[0]?.id);
 $("database-count").textContent=catalogueCars.length+" catalogue + "+importedCars.filter(c=>c.verification==="verified").length+" verified imported";
 renderTuning();
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showPanel(t.dataset.panel)));
$("garage-search").addEventListener("input",renderGarage);$("garage-sort").addEventListener("change",renderGarage);
$("tune-car").addEventListener("change",e=>{activeTuneId=e.target.value;renderTuning()});
$("part-category").addEventListener("change",renderTuning);
$("install-part").addEventListener("click",()=>{
 const c=cars.find(x=>x.id===activeTuneId),group=PARTS.find(p=>p.category===$("part-category").value),part=group?.items[Number($("part-choice").value)];if(!c||!part)return;
 const equipped=installed(c);equipped[group.category]={name:part[0],effects:part.slice(1)};tunes[c.id]=equipped;save();renderAll();
});
$("reset-tuning").addEventListener("click",()=>{delete tunes[activeTuneId];save();renderAll()});
$("import-vehicles").addEventListener("click",importJSON);$("export-vehicles").addEventListener("click",exportJSON);$("run-battle").addEventListener("click",battle);
renderAll();
loadCatalogue();
