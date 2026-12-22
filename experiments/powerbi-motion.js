(() => {
'use strict';
const $=id=>document.getElementById(id), form=$('brief');
const charts=[
 ['bar','Clustered bar chart','Bars','category'],['column','Clustered column chart','Bars','category'],
 ['stackbar','Stacked bar chart','Bars','category series'],['stackcol','Stacked column chart','Bars','category series'],
 ['pctbar','100% stacked bar chart','Bars','category series'],['pctcol','100% stacked column chart','Bars','category series'],
 ['line','Line chart','Trends','category'],['area','Area chart','Trends','category'],['stackarea','Stacked area chart','Trends','category series'],['pctarea','100% stacked area chart','Trends','category series'],
 ['combo','Line and clustered column','Trends','category secondary'],['combostack','Line and stacked column','Trends','category series secondary'],
 ['ribbon','Ribbon chart','Trends','category series'],['pie','Pie chart','Composition','category'],['donut','Donut chart','Composition','category'],['treemap','Treemap','Composition','category'],['waterfall','Waterfall chart','Comparison','category'],['funnel','Funnel chart','Comparison','category'],
 ['scatter','Scatter chart','Relationship','category secondary'],['card','Card','Indicators',''],['kpi','KPI','Indicators','category target'],['gauge','Gauge','Indicators','target'],['multi','Multi-row card','Indicators','secondary'],['table','Table','Details','category'],['matrix','Matrix','Details','category series'],['map','Bubble map (native)','Maps','geo'],['filledmap','Filled map (native)','Maps','geo'],
 ['bullet','Bullet chart','Custom','category target'],['ring','Progress ring','Custom','target'],['heat','Heatmap','Custom','category series'],['lollipop','Lollipop chart','Custom','category']
];
const palettes=[
 ['Aurora','#102027','#e8f7f4','#62ded2','#ddf895','#a7a6f8','#668a99'],['Midnight Neon','#101629','#edf4ff','#36ddfb','#b19bff','#f772c9','#788abd'],
 ['Executive Gold','#171b20','#f8f4e9','#d8ba71','#7db8c7','#a6947a','#a4aabd'],['Carbon Lime','#191e21','#f6f8ef','#ddf895','#8abec0','#b0adf2','#777e8b'],
 ['Royal Violet','#211b33','#fff6ff','#ba99f7','#ffce89','#8be2cf','#9c8cb9'],['Ember','#2a1a20','#fff1e8','#ff916a','#f2ce85','#d99af1','#8a727e'],
 ['Oceanic','#0b2635','#e4f6ff','#52b4e9','#9ceaf2','#78e1aa','#6292a5'],['Deep Forest','#132b24','#effaf3','#68d4a5','#cfe38b','#f8bc82','#6e9584'],
 ['Snow & Ink','#f4f7f8','#15272e','#087e89','#6552be','#c46f25','#6e7e92'],['Pearl Rose','#fbf4f3','#421f37','#b14778','#6c6dc0','#987530','#795a77'],
 ['Sage Linen','#f3f4ec','#263a30','#497f64','#a26b36','#695c9a','#6c877e'],['Studio Blue','#eef4ff','#172f55','#2c63d5','#168477','#a65d28','#63749e'],
 ['Black & Ice','#111519','#f6fbff','#f1f6fa','#7bdede','#9cadd8','#677582'],['Cobalt Sunset','#182346','#f5f6ff','#7399ff','#ffb68a','#d9d58b','#8195bf']
];
const backgrounds=[
 ['Midnight Ink','#101629','#edf4ff','#26395d','#57459a','#82c8ef','linear-gradient(140deg,#101629,#20243b)'],
 ['Deep Ocean','#0b2635','#e4f6ff','#155773','#1a6992','#3bbfba','linear-gradient(145deg,#0b2635,#103c43)'],
 ['Carbon Glass','#171c20','#f2f7f4','#334447','#5b6f64','#ddf895','linear-gradient(145deg,#171c20,#242d31)'],
 ['Pitch Black','#090b0d','#f9fbff','#20252c','#556273','#9aa8bf','linear-gradient(145deg,#090b0d,#14171b)'],
 ['Royal Violet','#211b33','#fff6ff','#4c3868','#82569c','#c19bf8','linear-gradient(145deg,#211b33,#3a254b)'],
 ['Ember Dusk','#2a1a20','#fff1e8','#60323a','#934d35','#e9a17c','linear-gradient(145deg,#2a1a20,#422822)'],
 ['Forest Mist','#132b24','#effaf3','#295845','#5b7940','#9ddcaf','linear-gradient(145deg,#132b24,#263d2d)'],
 ['Cobalt Horizon','#182346','#f5f6ff','#304b85','#7c507a','#9fabfc','linear-gradient(150deg,#182346,#242c62)'],
 ['Cloud Pearl','#f4f7f8','#17282f','#d4ecf2','#d9d9f8','#8ab6c2','linear-gradient(145deg,#f4f7f8,#dfe9f1)'],
 ['White Studio','#fff','#172229','#e6eef0','#dae3e5','#b0c6c7','linear-gradient(145deg,#ffffff,#eff4f5)'],
 ['Warm Ivory','#f7f1e5','#3c3226','#ecdfc6','#f3dcd1','#b59b7c','linear-gradient(145deg,#f7f1e5,#e9dec9)'],
 ['Sage Linen','#eef4eb','#20382b','#d6e6cd','#bddec9','#81ab84','linear-gradient(145deg,#eef4eb,#dce8d5)'],
 ['Rose Quartz','#f9eff3','#482238','#f1d2df','#e3d6f2','#c28caa','linear-gradient(145deg,#f9eff3,#eaddeb)'],
 ['Glacier Blue','#edf5ff','#163258','#ccdef9','#c3e7eb','#88aee0','linear-gradient(145deg,#edf5ff,#dce9ff)']
];
const effects=[
 ['still','Static / no motion','Basic','No CSS animation; fully visible static chart.'],
 ['neon','Neon Pulse','Light','Gentle animated glow around the card edge.'],
 ['glass','Glass Reflection','Light','Moving soft reflection on a translucent surface.'],
 ['aurora','Aurora Flow','Atmosphere','Slow moving aurora gradient behind the chart.'],
 ['holo','Holographic','Atmosphere','Iridescent gradient reflection behind marks.'],
 ['liquid','Liquid Gradient','Atmosphere','Smooth shifting liquid background.'],
 ['metal','Metallic Sweep','Light','Narrow metallic highlight sweeps across the surface.'],
 ['radar','Radar Sweep','Atmosphere','Subtle rotating radar ray behind the chart.'],
 ['border','Animated Border','Light','Traveling accent around the card outline.'],
 ['shimmer','Silk Shimmer','Light','Gentle soft sheen across the surface.'],
 ['pulse','Ambient Pulse','Atmosphere','Slow ambient background light breathing.'],
 ['float','Floating Orbs','Atmosphere','Soft background orbs drifting vertically.'],
 ['slide','Slide Reveal','Entrance','Decorative accent moves into place; real data already visible.'],
 ['fade','Fade & Scale','Entrance','Decorative halo fades and expands, not the data.'],
 ['tilt','3D Hover Lift','Interactive','A dimensional decorative shadow on hover.'],
 ['spot','Spotlight','Interactive','Moving spotlight behind marks, hover optional.'],
 ['ripple','Ripple Rings','Atmosphere','Expanding decorative rings behind chart.'],
 ['wave','Wave Motion','Atmosphere','Gentle moving wave pattern in background.'],
 ['draw','Line Trace','Series','A decorative line trace overlay on static chart.'],
 ['grow','Bar Growth Overlay','Series','Decorative highlight travels along static bars; never hides values.'],
 ['segments','Segment Reveal Overlay','Series','Decorative sweep over an already visible segment.'],
 ['spark','Spark Trail','Series','Accent spark travels along a decorative path.'],
 ['comet','Comet Glow','Light','Soft comet travels across the card.'],
 ['grid','Grid Scan','Atmosphere','Subtle grid scanner moves behind data.'],
 ['orbit','Orbit Halo','Atmosphere','Soft orbital halo appears behind chart.'],
 ['bloom','Light Bloom','Entrance','Ambient halo blooms on entry.'],
 ['prism','Prism Shift','Light','Tri-color prism reflection.'],
 ['ribbon','Ribbon Sweep','Light','Slanted narrow luminous stripe across canvas.'],
 ['dots','Stardust','Atmosphere','Sparse slow-moving dot field behind data.'],
 ['focus','Focus Frame','Entrance','Focus frame transitions into place.'],
 ['underline','Header Underline','Entrance','Accent line draws below the visual header.'],
 ['heartbeat','Heartbeat Glow','Light','Two subtle edge-glow pulses, never blink.']
];
const fieldMeta={
 category:['Category / Axis / Rows','مثلاً: DimDate[Month]'],
 series:['Legend / Series / Columns','مثلاً: DimProduct[Category]'],
 secondary:['Second measure / Y value','مثلاً: [Net Profit] او FactSales[Cost]'],
 target:['Target measure / field','مثلاً: [Sales Target]'],
 geo:['Location / geography field','مثلاً: DimCustomer[Country]']
};
const bgEffects=effects.filter(e=>!['draw','grow','segments','spark'].includes(e[0]));
const visualEffects=[
 ['still','Static','Basic','No motion; exact data geometry always visible.'],
 ['fade-in','Fade In','Entrance','Fade actual data marks in, in place, to the exact final geometry.'],
 ['stagger','Sequential Reveal','Entrance','Reveal actual marks one by one, preserving final size, colors and order.'],
 ['zoom-in','Scale In','Entrance','Scale actual marks toward their unchanged final geometry on first appearance.'],
 ['pop-in','Soft Pop','Entrance','Ease actual marks into their exact final appearance with a restrained spring-like scale.'],
 ['rise-in','Rise In','Entrance','Move actual marks gently up to their final positions, then stop.'],
 ['blur-in','Focus Reveal','Entrance','Bring actual marks into focus, then remove blur completely.'],
 ['glow-mark','Mark Glow','Accent','Apply a moving drop-shadow halo to actual data marks; do not change geometry.'],
 ['mark-pulse','Mark Pulse','Accent','Gently pulse opacity of actual marks without hiding or changing sizes.'],
 ['color-wave','Series Color Wave','Accent','Stagger a gentle brightness highlight across the actual marks without changing encoded colors.'],
 ['bar-grow','Grow from Zero','Bars','Animate the actual bars from their true zero baseline to their computed data size, once; static fallback is the full-size correct bar.','bar column stackbar stackcol pctbar pctcol combo combostack waterfall lollipop'],
 ['bar-wipe','Staggered Bar Growth','Bars','Grow actual bar marks in sequence from their zero baseline; never change their final values.','bar column stackbar stackcol pctbar pctcol combo combostack waterfall lollipop'],
 ['line-draw','Draw the Line','Lines','Trace the actual plotted line from start to finish; use the full actual SVG path with final stroke visible.','line area stackarea pctarea ribbon combo combostack'],
 ['area-wipe','Area Reveal','Lines','Reveal actual filled data area by an entrance clip from left to right, retaining full final area.','area stackarea pctarea ribbon'],
 ['arc-draw','Arc Unroll','Slices','Animate actual donut or gauge arcs from zero stroke length to each correct final fraction. Preserve dash offsets and proportions.','donut ring gauge'],
 ['slice-reveal','Slice by Slice','Slices','Reveal actual pie/donut slices one at a time at exact angles; do not rotate or alter slice proportions.','pie donut'],
 ['slice-pop','Slice Pop','Slices','Each actual slice gently scales from its own center, then returns to exact geometry.','pie donut'],
 ['slice-spread','Slice Spread','Slices','Translate real slices briefly outward from the pie center and return them exactly to their original positions.','pie donut'],
 ['slice-focus','Slice Spotlight','Slices','Sequential emphasis of existing pie/donut slices with a gentle brightness sweep. All remain visible.','pie donut'],
 ['dot-pop','Point Reveal','Points','Reveal the actual scatter dots in a staggered sequence at their correct positions and sizes.','scatter map'],
 ['tile-reveal','Tile Reveal','Tiles','Reveal real treemap or table cells sequentially, keeping cell sizes unchanged.','treemap matrix heat table filledmap'],
 ['card-enter','Value Card Reveal','Cards','Animate the actual card value into view, with no fabricated intermediate number.','card kpi multi']
];
const labelEffects=[
 ['still','Static','Basic','Keep actual text and values visible immediately.'],
 ['label-fade','Fade In','Entrance','Fade actual data labels from transparent to fully visible without modifying their values.'],
 ['label-stagger','Sequential Labels','Entrance','Reveal each real label in sequence, with the final text unchanged.'],
 ['label-rise','Rise & Fade','Entrance','Slide actual labels upward into place while fading in.'],
 ['label-slide','Slide In','Entrance','Slide real labels slightly sideways to their positions.'],
 ['label-pop','Soft Pop','Entrance','Scale the actual labels gently from smaller size to exact final legible size.'],
 ['label-flip','Vertical Flip','Entrance','Flip real SVG text in gently, ending upright and correctly aligned.'],
 ['label-focus','Focus In','Entrance','Resolve soft blur on the existing labels to full sharpness.'],
 ['label-type','Text Wipe','Entrance','Reveal actual label text left to right using clip-path; no fabricated count-up.'],
 ['label-wave','Label Wave','Accent','Highlight actual labels sequentially by subtle opacity and brightness.'],
 ['label-glow','Label Glow','Accent','Subtle halo pulses on real text with high contrast.'],
 ['label-bounce','Label Lift','Entrance','Move each real label a few pixels, settling in its correct location.'],
 ['label-underline','Text Accent','Accent','Gently accent existing label text via a color-preserving highlight.']
];
const numberEffects=[
 ['still','Static number','Basic','Show the final formatted number immediately.'],
 ['count-up','Count Up','Counter','Animate a one-time numeric transition from zero to the exact final value, preserving sign, units and decimals.'],
 ['odometer','Odometer','Digits','Roll digits vertically in aligned, clipped slots like a mechanical odometer.'],
 ['rolling','Rolling Digits','Digits','Roll each digit independently with a staggered finish. Keep separators and currency symbols fixed.'],
 ['digit-flip','Flip Digits','Digits','Flip digits through a restrained vertical transition to the actual value.'],
 ['digital-reveal','Digital Reveal','Digits','Reveal the actual final digits in sequence with a subtle upward fade.'],
 ['number-pulse','Number Pulse','Accent','Give the final numeric value one elegant scale-and-glow pulse without changing digits.'],
 ['number-focus','Cinematic Focus','Accent','Bring the final number from soft focus into crisp focus with a subtle fade.']
];
const numericKinds=['card','kpi','multi'];
const numericAvailable=()=>numericKinds.includes(state.chart);
const libraries={visual:visualEffects,labels:labelEffects,background:bgEffects,numbers:numberEffects};
const activeLayers=()=>numericAvailable()?Object.keys(libraries):['visual','labels','background'];
const layerTitles={visual:'Visual elements',labels:'Data labels',background:'Background',numbers:'Numeric value'};
const defaults=()=>({visual:{effect:null,duration:'3',mode:'once',intensity:'balanced'},labels:{effect:'still',duration:'2',mode:'once',intensity:'balanced'},background:{effect:'still',duration:'3',mode:'loop',intensity:'subtle'},numbers:{effect:'still',duration:'2.5',mode:'once',intensity:'balanced'}});
const state={chart:null,palette:null,background:null,paletteLayer:'chart',layer:'visual',layers:defaults(),step:0,filter:'All',paused:false,extra:{}};
const get=id=>$(id)?.value.trim()||'', esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const currentChart=()=>charts.find(c=>c[0]===state.chart), currentPalette=()=>palettes[state.palette], currentBackground=()=>backgrounds[state.background];
const compatible=(e,kind=state.chart||'column')=>!e[4]||e[4].split(' ').includes(kind);
const layerEffect=(layer)=>libraries[layer].find(e=>e[0]===state.layers[layer].effect)||libraries[layer][0];
const currentEffect=()=>layerEffect(state.layer);
const config=()=>state.layers[state.layer];
function captureControls(){for(const k of ['duration','mode','intensity'])config()[k]=get(k);}
function loadControls(){for(const k of ['duration','mode','intensity'])$(k).value=config()[k];$('mode').disabled=state.layer==='numbers';if(state.layer==='numbers')$('mode').value='once';}
function checkCompatibility(){const chosen=visualEffects.find(e=>e[0]===state.layers.visual.effect);if(chosen&&!compatible(chosen))state.layers.visual.effect=null;if(state.layer==='numbers'&&!numericAvailable()){state.layer='visual';state.filter='All';loadControls();}}
const selectedFields=()=>currentChart()?.[3].split(' ').filter(Boolean)||[];
const paletteVar=['--chart-bg','--fg','--c1','--c2','--c3','--c4'];
function applyPalette(el){const p=currentPalette()||palettes[0],b=currentBackground()||backgrounds[2];paletteVar.forEach((k,i)=>el.style.setProperty(k,i===0?b[1]:i===1?b[2]:p[i+1]));el.style.setProperty('--chart-background',b[6]);['--bg1','--bg2','--bg3'].forEach((k,i)=>el.style.setProperty(k,b[i+3]));}
function contrast(hex1,hex2){const l=h=>{let s=h.slice(1);if(s.length===3)s=s.split('').map(x=>x+x).join('');return [...[0,2,4]].map(i=>parseInt(s.slice(i,i+2),16)/255).map(n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)).reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0)};const a=l(hex1),b=l(hex2);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05);}

const C=['var(--c1)','var(--c2)','var(--c3)','var(--c4)'];
const svg=(s)=>'<svg viewBox="0 0 480 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative sample chart">'+s+'</svg>';
const rect=(x,y,w,h,c,rx=5,cl='')=>'<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+Math.max(0,h)+'" rx="'+rx+'" fill="'+c+'" class="'+cl+'"/>';
const tx=(x,y,s,anchor='start',sz=11,opacity=1)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+sz+'" opacity="'+opacity+'">'+esc(s)+'</text>';
const ln=(x,y,x2,y2,c='currentColor',op=.2,w=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" opacity="'+op+'" stroke-width="'+w+'"/>';
const circ=(x,y,r,c,op=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+op+'"/>';
const numberDisplay=(n,format)=>{
 const dec=(x,places=0)=>x.toLocaleString('en-US',{minimumFractionDigits:places,maximumFractionDigits:places});
 if(format.startsWith('Percentage'))return dec(n,1)+'%';
 if(format.startsWith('JOD'))return 'JD '+dec(n,2);
 if(format.startsWith('USD'))return '$'+dec(n,2);
 if(format.startsWith('Whole'))return dec(n);
 if(format.startsWith('Decimal'))return dec(n,2);
 const unit=Math.abs(n)>=1000000?1000000:1000;
 return dec(n/unit,1)+(unit===1000000?'M':'K');
};
const numberMarkup=(x,y,base,size,maxWidth)=>{
 const format=get('format')||'Compact K / M',n=format.startsWith('Percentage')?base/10000:base,final=numberDisplay(n,format);
 const sz=Math.min(size,maxWidth/(Math.max(1,final.length)*.61));
 return tx(x,y,final,'start',sz).replace('<text ','<text data-numeric="'+n+'" data-number-format="'+esc(format)+'" ');
};
const numericMiniSvg=()=>'<svg viewBox="0 0 250 95" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Numeric animation preview" direction="ltr">'+numberMarkup(15,67,842500,50,220)+'</svg>';
const vals=[78,54,91,66,43,83], cats=['Jan','Feb','Mar','Apr','May','Jun'], series=[31,47,22,39,51,27];
function chartSvg(kind,mini=false) {
 const labels=mini==='labels'?true:mini?false:$('labels').checked,axes=mini?false:$('axes').checked;
 const rows=Math.min(6, Math.max(1,Number(get('topN'))||6)); let s='';
 const fmt=n=>get('format').startsWith('Percentage')?n+'%':get('format').startsWith('Decimal')?n+'.00':get('format').startsWith('JOD')?'JD '+n:get('format').startsWith('USD')?'$'+n:get('format').startsWith('Compact')?n+'K':String(n);
 const order=Array.from({length:rows},(_,i)=>i);
 if(get('sort')==='Value descending')order.sort((a,b)=>vals[b]-vals[a]);else if(get('sort')==='Value ascending')order.sort((a,b)=>vals[a]-vals[b]);else if(get('sort')==='Category ascending')order.sort((a,b)=>cats[a].localeCompare(cats[b]));
 const v=order.map(i=>vals[i]),v2=order.map(i=>series[i]),names=order.map(i=>cats[i]);
 const grid=()=>{if(axes){for(let i=0;i<4;i++)s+=ln(38,24+i*46,454,24+i*46);s+=ln(38,15,38,162);}};
 const x=i=>55+i*(385/Math.max(1,rows-1));
 const y=n=>162-n*1.45;
 const poly=(arr,color,width=3)=>'<polyline points="'+arr.map((n,i)=>x(i)+','+y(n)).join(' ')+'" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
 const colLabels=()=>{if(axes)names.forEach((n,i)=>s+=tx(x(i),185,n,'middle',10,.75))};
 if(['column','stackcol','pctcol','combo','combostack'].includes(kind)){
 grid();const stack=['stackcol','pctcol','combostack'].includes(kind), pct=kind==='pctcol', max=stack&&!pct?150:100;
 const space=400/rows,bw=Math.min(42,space*.64);
 v.forEach((n,i)=>{let a=pct?n/(n+v2[i])*100:n,b=pct?100-a:v2[i],left=40+i*space+(space-bw)/2,h=a/max*145,h2=b/max*145;s+=rect(left,162-h,bw,h,C[0]);if(stack)s+=rect(left,162-h-h2,bw,h2,C[1],3);if(labels)s+=tx(left+bw/2,Math.max(12,157-h-(stack?h2:0)),fmt(pct?100:n),'middle',10);if(axes)s+=tx(left+bw/2,181,names[i],'middle',10,.7);});
 if(kind.startsWith('combo')){const pts=v2.map((n,i)=>(40+i*space+space/2)+','+(162-n*2.2)).join(' ');s+='<polyline points="'+pts+'" stroke="'+C[2]+'" stroke-width="3" fill="none"/>';v2.forEach((n,i)=>s+=circ(40+i*space+space/2,162-n*2.2,3,C[2]));}
 }else if(['bar','stackbar','pctbar','lollipop'].includes(kind)){
 const stack=kind.includes('stack')||kind==='pctbar',pct=kind==='pctbar',max=stack&&!pct?150:100,rh=168/rows;
 v.forEach((n,i)=>{const yy=12+i*rh,hh=Math.min(21,rh*.64),a=pct?n/(n+v2[i])*100:n,b=pct?100-a:v2[i],w=a/max*350,w2=b/max*350;if(axes)s+=tx(8,yy+hh*.75,names[i],'start',11,.8);
 if(kind==='lollipop'){s+=ln(52,yy+hh/2,52+w,yy+hh/2,C[0],1,4)+circ(52+w,yy+hh/2,6,C[1]);}else{s+=rect(52,yy,350,hh,'#879ba221',4)+rect(52,yy,w,hh,C[0],4);if(stack)s+=rect(52+w,yy,w2,hh,C[1],4);}
 if(labels)s+=tx(Math.min(466,58+w+(stack?w2:0)),yy+hh*.75,fmt(pct?100:n),'start',10);});
 }else if(['line','area','stackarea','pctarea','ribbon'].includes(kind)){
 grid();const pct=kind==='pctarea',stack=kind.includes('stack')||pct||kind==='ribbon',base=v.map((n,i)=>pct?n/(n+v2[i])*100:stack?n*.68:n),upper=v.map((n,i)=>pct?100:Math.min(100,base[i]+v2[i]*.55));
 const area=(arr,color,lower)=>'<path d="M'+arr.map((n,i)=>x(i)+' '+y(n)).join(' L')+' L'+lower.map((n,i)=>x(i)+' '+y(n)).reverse().join(' L')+' Z" fill="'+color+'" opacity=".52"/>';
 if(kind!=='line'){s+=area(base,C[0],base.map(()=>0));if(stack)s+=area(upper,C[1],base);}
 s+=poly(base,C[0]);if(stack)s+=poly(upper,C[1]);base.forEach((n,i)=>{s+=circ(x(i),y(n),3.5,C[0]);if(labels)s+=tx(x(i),y(n)-9,fmt(Math.round(n)),'middle',9);});colLabels();
 }else if(['pie','donut','ring'].includes(kind)){
 const cx=170,cy=99,r=70,parts=kind==='ring'?[78,22]:[36,28,21,15];let offset=0;
 parts.forEach((n,i)=>{const c=kind==='ring'&&i===1?'#849b9f29':C[i%4],len=2*Math.PI*r*n/100;s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+(kind==='pie'?70:27)+'" stroke-dasharray="'+len+' '+(2*Math.PI*r)+'" stroke-dashoffset="'+(-offset)+'" transform="rotate(-90 '+cx+' '+cy+')"/>';offset+=len;});
 if(kind==='pie')s+=circ(cx,cy,35,'var(--chart-bg)');
 if(kind!=='pie')s+=tx(cx,cy+9,kind==='ring'?'78%':'100%','middle',27);
 // pie: solid center wedges rather than donut with oversized stroke
 if(kind==='pie'){s='';let ang=-Math.PI/2;parts.forEach((n,i)=>{const a=ang+n*Math.PI*2/100;s+='<path d="M170 99 L'+(170+81*Math.cos(ang))+' '+(99+81*Math.sin(ang))+' A81 81 0 '+(n>50?1:0)+' 1 '+(170+81*Math.cos(a))+' '+(99+81*Math.sin(a))+' Z" fill="'+C[i]+'"/>';ang=a;});}
 if(labels)parts.forEach((n,i)=>{if(kind==='ring'&&i>0)return;s+=rect(295,40+i*34,10,10,C[i],3)+tx(314,49+i*34,(kind==='ring'?'Progress':'Segment '+(i+1))+'   '+n+'%','start',12);});
 }else if(kind==='card'||kind==='kpi'||kind==='multi'){
 if(kind==='multi'){s+=tx(24,35,'METRIC 1','start',12,.7)+numberMarkup(24,94,842500,43,205)+ln(240,25,240,160)+tx(260,35,'METRIC 2','start',12,.7)+numberMarkup(260,94,126800,43,205);}
 else{s+=numberMarkup(24,102,842500,46,277)+tx(27,133,'+12.8%  vs previous','start',14,.85);if(kind==='kpi')s+=tx(28,158,'Target  800K','start',12,.7)+'<path d="M310 150 L339 120 L365 129 L393 72 L427 62 L451 28" stroke="'+C[0]+'" stroke-width="4" fill="none"/>';else s+='<path d="M310 150 L339 120 L365 129 L393 72 L427 62 L451 28" stroke="'+C[0]+'" stroke-width="4" stroke-linecap="round" fill="none"/>';}
 }else if(kind==='gauge'){
 s+='<path d="M125 151 A115 115 0 0 1 355 151" stroke="#879ba233" stroke-width="27" stroke-linecap="round" fill="none"/><path d="M125 151 A115 115 0 0 1 329 78" stroke="'+C[0]+'" stroke-width="27" stroke-linecap="round" fill="none"/>'+tx(240,136,'78%','middle',40)+tx(240,171,'Target 100%','middle',13,.7);
 }else if(kind==='bullet'){
 s+=rect(40,65,400,51,'#879ba230',7)+rect(40,65,286,51,'#879ba245',7)+rect(40,75,312,30,C[0],5)+ln(378,53,378,129,C[1],1,4)+tx(42,150,'Actual 78%','start',14)+tx(438,150,'Target 84%','end',14,.8);
 }else if(kind==='funnel'){
 [360,278,204,136].forEach((w,i)=>{const next=[278,204,136,90][i],yy=8+i*46;s+='<path d="M'+(240-w/2)+' '+yy+' H'+(240+w/2)+' L'+(240+next/2)+' '+(yy+39)+' H'+(240-next/2)+' Z" fill="'+C[i]+'" opacity=".9"/>';if(labels)s+=tx(240,yy+25,[100,77,56,38][i]+'%','middle',11);});
 }else if(kind==='waterfall'){
 const changes=[53,29,-17,22,-13,74];let sum=0;grid();changes.forEach((n,i)=>{let from=i===5?0:sum,to=i===5?n:sum+n;if(i!==5)sum=to;const xx=53+i*65;s+=rect(xx,162-Math.max(from,to)*1.35,36,Math.abs(to-from)*1.35,n<0?C[2]:i===5?C[1]:C[0],3);if(i<4)s+=ln(xx+36,162-to*1.35,xx+65,162-to*1.35);if(labels)s+=tx(xx+18,155-Math.max(from,to)*1.35,String(n),'middle',10);});
 }else if(kind==='scatter'){
 grid();for(let i=0;i<20;i++){const a=44+i*20,b=155-((i*19+Math.floor(i/3)*11)%130);s+=circ(a,b,4+i%4,C[i%3],.8);if(labels&&i%4===0)s+=tx(a,b-8,String(i+1),'middle',9);}
 }else if(kind==='treemap'){
 [[8,10,205,180,0],[218,10,140,103,1],[362,10,110,103,2],[218,117,254,73,3]].forEach(([x,y,w,h,i])=>{s+=rect(x,y,w,h,C[i],5);if(labels)s+=tx(x+12,y+21,['A','B','C','D'][i],'start',12);});
 }else if(['heat','matrix','table'].includes(kind)){
 const cols=kind==='table'?3:5,rr=kind==='heat'?5:4;
 for(let i=0;i<rr;i++)for(let j=0;j<cols;j++){let xx=15+j*(450/cols),yy=35+i*31;s+=rect(xx,yy,450/cols-4,27,kind==='heat'?C[(i+j)%4]:'#899da01d',3);if(labels)s+=kind==='heat'?tx(xx+(450/cols-4)/2,yy+18,String((i+2)*(j+3)*14),'middle',9):tx(xx+8,yy+18,j===0?'Category '+(i+1):String((i+2)*(j+3)*14),'start',10);}
 for(let j=0;j<cols;j++)s+=tx(24+j*(450/cols),25,j===0?'Category':'Field '+j,'start',10,.7);
 }else if(kind==='map'||kind==='filledmap'){
 // Abstract illustrative regions; never present as actual map geography.
 [[64,116,38,44,62,25,108,30,145,70,121,129],[158,64,212,20,281,44,280,84,241,105,189,92],[293,50,359,30,436,70,417,119,368,131,323,101],[200,114,253,111,300,153,276,184,217,169]].forEach((a,i)=>{s+='<polygon points="'+a.join(' ')+'" fill="'+(kind==='filledmap'?C[i]:'#8aa4a33a')+'" stroke="currentColor" stroke-opacity=".35"/>';});
 if(kind==='map')[[104,75,13],[240,66,19],[368,85,10],[250,146,15]].forEach(([x,y,r],i)=>s+=circ(x,y,r,C[i],.8));
 if(labels)[[104,75],[240,66],[368,85],[250,146]].forEach(([x,y],i)=>s+=tx(x,y-15,'Region '+String.fromCharCode(65+i),'middle',10));
 s+=tx(240,197,'SCHEMATIC ONLY · NATIVE MAP','middle',9,.7);
 }
 return svg(s);
}
function miniature(kind){return chartSvg(kind,true);}
function renderCharts(){
 const q=get('chartSearch').toLowerCase();$('charts').innerHTML=charts.filter(c=>(c[1]+' '+c[2]).toLowerCase().includes(q)).map(c=>'<button type="button" class="chart-card" data-chart="'+c[0]+'" aria-pressed="'+(c[0]===state.chart)+'">'+miniature(c[0])+esc(c[1])+'<small>'+c[2]+'</small></button>').join('');
 if(!$('charts').children.length)$('charts').textContent='ما في رسم مطابق للبحث.';
}
function renderPalettes(){
 $('palettes').innerHTML=palettes.map((p,i)=>'<button type="button" class="palette" data-palette="'+i+'" aria-pressed="'+(state.palette===i)+'"><span class="swatches">'+p.slice(3).map(c=>'<i style="background:'+c+'"></i>').join('')+'</span><strong>'+p[0]+'</strong></button>').join('');
 $('backgrounds').innerHTML=backgrounds.map((b,i)=>'<button type="button" class="palette background-palette" data-background="'+i+'" aria-pressed="'+(state.background===i)+'"><span class="background-swatch" style="background:'+b[6]+';color:'+b[2]+'"><b>Aa</b><i style="background:'+b[3]+'"></i><i style="background:'+b[4]+'"></i><i style="background:'+b[5]+'"></i></span><strong>'+b[0]+'</strong></button>').join('');
 document.querySelectorAll('[data-palette-layer]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.paletteLayer===state.paletteLayer)));
 $('palettes').hidden=state.paletteLayer!=='chart';$('backgrounds').hidden=state.paletteLayer!=='background';
 $('chartPaletteName').textContent=currentPalette()?.[0]||'اختر الوان الرسم';$('backgroundPaletteName').textContent=currentBackground()?.[0]||'اختر الخلفية';
 const p=currentPalette(),b=currentBackground();$('paletteHint').textContent=p&&b&&p.slice(3).some(c=>contrast(c,b[1])<2.5)?'بعض الوان الرسم قريبة من لون الخلفية. يفضل اختيار تباين اعلى، او اطلب تعديل التباين في البرومبت.':'الوان الرسم والخلفية مستقلة. اختر كل لوحة على حدة.';
}
function markElements(root,kind){
 const svg=root.querySelector('svg');if(!svg)return;
 const slices=['pie','donut','ring','gauge'].includes(kind),card=['card','kpi','multi'].includes(kind);
 let marks=[];
 if(slices)marks=[...svg.querySelectorAll('path[fill^="var"],circle[stroke^="var"],path[stroke^="var"]')];
 else marks=[...svg.querySelectorAll('rect[fill^="var"],path[fill^="var"],path[stroke^="var"],polyline[stroke^="var"],circle[fill^="var"],line[stroke^="var"],polygon[fill^="var"]')];
 if(['table','matrix'].includes(kind))marks=[...svg.querySelectorAll('rect')];
 if(card)[...svg.querySelectorAll('text[data-numeric]')].forEach(n=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.classList.add('numeric-mark');n.classList.add('numeric-value');n.before(g);g.appendChild(n);marks.push(g);});
 marks.forEach((node,i)=>{
  node.classList.add('data-mark');node.style.setProperty('--mark-i',i);node.style.setProperty('--mark-total',Math.max(1,marks.length));
  const tag=node.tagName.toLowerCase();
  if(tag==='rect')node.classList.add('rect-mark');
  if((tag==='polyline'||tag==='path')&&node.getAttribute('fill')==='none'&&node.getAttribute('stroke')?.startsWith('var')){node.classList.add('line-mark');try{const len=node.getTotalLength();node.style.setProperty('--path-len',len);if(!node.hasAttribute('stroke-dasharray')){node.style.setProperty('--dash-final',len);node.style.setProperty('--dash-gap',len);}}catch{}}
  if(slices){
    node.classList.add('slice-mark');let angle=0;
    if(tag==='circle'){const rotation=node.getAttribute('transform');if(rotation){const group=document.createElementNS('http://www.w3.org/2000/svg','g');group.setAttribute('transform',rotation);node.before(group);group.appendChild(node);node.removeAttribute('transform');}const dash=node.getAttribute('stroke-dasharray')?.split(/[, ]+/).map(Number);const offset=Number(node.getAttribute('stroke-dashoffset')||0);if(dash?.length>=2){node.classList.add('arc-mark');node.style.setProperty('--dash-final',dash[0]);node.style.setProperty('--dash-gap',dash[1]);angle=(Math.abs(offset)+dash[0]/2)/dash[1]*Math.PI*2-(rotation?0:Math.PI/2);}}
    else if(tag==='path'&&kind==='pie'){const d=node.getAttribute('d')?.match(/M170 99 L([-\d.]+) ([-\d.]+) A81 81 0 \d 1 ([-\d.]+) ([-\d.]+)/);if(d){let a=Math.atan2(+d[2]-99,+d[1]-170),b=Math.atan2(+d[4]-99,+d[3]-170);while(b<a)b+=Math.PI*2;angle=(a+b)/2;}}
    node.style.setProperty('--dx',(Math.cos(angle)*12).toFixed(2)+'px');node.style.setProperty('--dy',(Math.sin(angle)*12).toFixed(2)+'px');
  }
 });
 const texts=[...svg.querySelectorAll('text')];
 texts.filter(n=>!n.classList.contains('data-mark')&&!n.classList.contains('numeric-value')).forEach((node,i)=>{node.classList.add('data-label');node.style.setProperty('--label-i',i);node.style.setProperty('--label-total',Math.max(1,texts.length));});
 // A Card's main numeric value is a data mark and label. Animate it as a mark, never twice.
 root.classList.toggle('horizontal-bars',['bar','stackbar','pctbar','lollipop'].includes(kind));
}
let numericSequence=0;
const svgNode=(tag,attrs={})=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el;};
function animateNumbers(root,effect,seconds=2.5,intensity='balanced'){
 const nodes=[...root.querySelectorAll('.numeric-value')];
 root.classList.toggle('has-number-motion',effect!=='still'&&nodes.length>0);
 if(effect==='still'||!nodes.length)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const power={subtle:.45,balanced:.72,bold:1}[intensity]||.72;
 for(const node of nodes){
  if(node._numberCleanup)node._numberCleanup();
  const final=node.textContent,n=Number(node.dataset.numeric),format=node.dataset.numberFormat;
  if(reduced.matches||!Number.isFinite(n))continue;
  const group=node.parentElement,svg=node.ownerSVGElement,size=Number(node.getAttribute('font-size'))||40;
  let overlay=null,defs=null,frame=0,elapsed=0,last=null,done=false;
  const cleanup=()=>{if(done)return;done=true;cancelAnimationFrame(frame);node.textContent=final;for(const key of ['opacity','filter','transform','transform-origin','transform-box'])node.style.removeProperty(key);if(overlay)overlay.remove();if(defs)defs.remove();node._numberCleanup=null;};
  node._numberCleanup=cleanup;
  const digits=[];
  if(['odometer','rolling','digit-flip','digital-reveal'].includes(effect)){
   try{
    overlay=svgNode('g',{'class':'numeric-overlay','aria-hidden':'true'});defs=svgNode('defs');svg.prepend(defs);group.appendChild(overlay);
    const y=Number(node.getAttribute('y')),baseX=Number(node.getAttribute('x'));
    for(let i=0;i<final.length;i++){
     const char=final[i],pos=node.getStartPositionOfChar(i),end=node.getEndPositionOfChar(i),x=Number.isFinite(pos.x)?pos.x:baseX+i*size*.6,w=Math.max(2,end.x-pos.x);
     const slot=svgNode('g'),holder=svgNode('g'),isDigit=/\d/.test(char);overlay.appendChild(slot);slot.appendChild(holder);
     const make=(letter)=>{const t=svgNode('text',{x,y,'font-size':size,'text-anchor':'start','class':'numeric-glyph'});t.textContent=letter;holder.appendChild(t);return t;};
     const a=make(char),b=isDigit&&['odometer','rolling'].includes(effect)?make(char):null;
     if(b){const clipId='number-slot-'+(++numericSequence),clip=svgNode('clipPath',{id:clipId,clipPathUnits:'userSpaceOnUse'});clip.appendChild(svgNode('rect',{x:x-1,y:y-size*.94,width:w+2,height:size*1.13}));defs.appendChild(clip);slot.setAttribute('clip-path','url(#'+clipId+')');}
     digits.push({char,x,y,a,b,holder,isDigit,i});
    }
    node.style.opacity='0';
   }catch{cleanup();continue;}
  }
  const duration=Math.max(100,Number(seconds)*1000);
  const step=t=>{
   if(done||!node.isConnected||reduced.matches){cleanup();return}
   if(root.classList.contains('paused')){last=t;frame=requestAnimationFrame(step);return;}
   if(last!==null)elapsed+=Math.min(70,t-last);last=t;
   const p=Math.min(1,elapsed/duration),ease=1-Math.pow(1-p,2.6);
   if(p>=1){cleanup();return;}
   if(effect==='count-up')node.textContent=numberDisplay(n*ease,format);
   else if(effect==='number-pulse'){const surge=Math.sin(p*Math.PI);node.style.transformBox='fill-box';node.style.transformOrigin='center';node.style.transform='scale('+(1+surge*.13*power)+')';node.style.filter='drop-shadow(0 0 '+(surge*power*9)+'px var(--c1))';}
   else if(effect==='number-focus'){node.style.opacity=String(.3+.7*ease);node.style.filter='blur('+((1-ease)*power*6)+'px)';}
   else for(const d of digits){
    if(!d.isDigit)continue;
    const stagger=effect==='odometer'?0:Math.min(.42,d.i*.045),q=Math.min(1,Math.max(0,(p-stagger)/(1-stagger))),vEase=1-Math.pow(1-q,2.2),target=Number(d.char);
    if(effect==='odometer'||effect==='rolling'){
     const turns=effect==='odometer'?2+Math.max(0,Math.min(4,final.length-d.i-1)):1+(d.i%3),v=(turns*10+target)*vEase,whole=Math.floor(v),fraction=v-whole,up=size*1.1;
     d.a.textContent=String(whole%10);d.b.textContent=String((whole+1)%10);d.a.setAttribute('y',d.y-fraction*up);d.b.setAttribute('y',d.y+(1-fraction)*up);
    }else if(effect==='digit-flip'){
     const scale=Math.max(.04,Math.abs(Math.cos(q*Math.PI)));d.a.textContent=q<.5?'0':d.char;d.holder.setAttribute('transform','translate(0 '+d.y+') scale(1 '+scale+') translate(0 '+(-d.y)+')');
    }else {d.holder.setAttribute('opacity',vEase);d.holder.setAttribute('transform','translate(0 '+((1-vEase)*size*.28*power)+')');}
   }
   frame=requestAnimationFrame(step);
  };
  if(effect==='count-up')node.textContent=numberDisplay(0,format);
  frame=requestAnimationFrame(step);
 }
}
function renderMotions(){
 const oldScroll=$('motions').scrollTop,kind=state.chart||'column',lib=libraries[state.layer].filter(e=>compatible(e,kind)),types=['All',...new Set(lib.map(e=>e[2]))];
 if(!types.includes(state.filter))state.filter='All';
 $('motionLayers').classList.toggle('with-numbers',numericAvailable());$('motionLayerCount').textContent=numericAvailable()?'اربع طبقات مستقلة':'ثلاث طبقات مستقلة';document.querySelectorAll('[data-layer]').forEach(b=>{b.hidden=!activeLayers().includes(b.dataset.layer);b.setAttribute('aria-pressed',String(b.dataset.layer===state.layer));});
 document.querySelectorAll('[data-layer-name]').forEach(b=>b.textContent=state.layers[b.dataset.layerName].effect?layerEffect(b.dataset.layerName)[1]:'اختر حركة');
 $('layerNote').textContent={visual:'حركات عناصر '+(currentChart()?.[1]||'الرسم')+' الفعلية. الخيارات تتغير مع نوع الرسم.',labels:'حركات الارقام والتسميات نفسها. معاينة مصغرة مع Data Labels.',background:'مؤثرات مستقلة على خلفية الرسم وحدوده فقط.',numbers:'حرك الرقم الرئيسي نفسه: عداد، تدوير الخانات، نبضة، او ظهور رقمي. لا تتغير القيمة النهائية.'}[state.layer];
 $('motionFilters').innerHTML=types.map(t=>'<button type="button" class="filter" data-filter="'+t+'" aria-pressed="'+(state.filter===t)+'">'+t+'</button>').join('');
 $('motions').innerHTML=lib.filter(e=>state.filter==='All'||e[2]===state.filter).map(e=>'<button type="button" class="motion" data-effect="'+e[0]+'" aria-pressed="'+(e[0]===config().effect)+'" title="'+esc(e[3])+'"><span class="motion-preview layer-mini '+({background:'fx-',visual:'vis-',labels:'lab-',numbers:'num-'}[state.layer])+e[0]+'">'+(state.layer==='numbers'?numericMiniSvg():chartSvg(kind,state.layer==='labels'?'labels':true))+'<i class="decor"></i></span>'+e[1]+'</button>').join('');
 $('motions').querySelectorAll('.layer-mini').forEach(el=>{applyPalette(el);markElements(el,kind);if(state.layer==='numbers'){const e=el.closest('[data-effect]').dataset.effect;const replay=()=>animateNumbers(el,e,2.5,'balanced');replay();el.closest('button').addEventListener('pointerenter',replay);el.closest('button').addEventListener('focus',replay);}});$('motions').scrollTop=oldScroll;
}
function renderFields(){
 for(const key of Object.keys(fieldMeta)){const el=$('extra-'+key);if(el)state.extra[key]=el.value;}
 $('dynamicFields').innerHTML=selectedFields().map(k=>'<div class="field"><label for="extra-'+k+'">'+fieldMeta[k][0]+' <em>*</em></label><input id="extra-'+k+'" data-extra="'+k+'" required dir="ltr" autocomplete="off" value="'+esc(state.extra[k]||'')+'" placeholder="'+esc(fieldMeta[k][1])+'"></div>').join('');
 const native=state.chart==='map'||state.chart==='filledmap';if(native)$('dynamicFields').insertAdjacentHTML('beforeend','<p class="hint">تحتاج الخرائط الى Native Power BI visual. البرومبت يطلب إعداد الخريطة الأصلية وطبقة HTML منفصلة لايهام رسم جغرافي.</p>'.replace('لايهام رسم جغرافي','بدون اختلاق رسم جغرافي'));
}
function step(n){
 state.step=Math.max(0,Math.min(2,n));document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.step===state.step)));for(let i=0;i<3;i++)$('step'+i).hidden=i!==state.step;$('prev').disabled=state.step===0;$('next').textContent=state.step===2?(required().some(x=>!x[1])?'اكمل الناقص ←':'Submit Prompt ↗'):'التالي ←';const copy=[['حدد بيانات الرسم','اختار نوع الرسم واربطه بحقول نموذجك.'],['حدد هويتك البصرية','الوان البيانات والخلفية، كل واحدة بشكل مستقل.'],['اعط الرسم حركة','حرك العناصر والتسميات والخلفية، والرقم الرئيسي في الكارد بشكل مستقل.']][state.step];$('stepTitle').textContent=copy[0];$('stepDesc').textContent=copy[1];$('stepIndex').textContent=('0'+(state.step+1))+' / 03';$('stepScroll').scrollTop=0;
}
function required(){
 const list=[['chart',!!state.chart,'نوع الرسم'],['table',!!get('tableName'),'اسم الجدول'],['kind',!!get('metricKind'),'نوع القيمة'],['metric',!!get('metric'),'اسم القيمة'],...selectedFields().map(k=>[k,!!get('extra-'+k),fieldMeta[k][0]]),['title',!!get('title'),'العنوان'],['width',$('width').validity.valid&&!!get('width'),'عرض صحيح'],['height',$('height').validity.valid&&!!get('height'),'ارتفاع صحيح'],['format',!!get('format'),'تنسيق الرقم'],['top',$('topN').validity.valid&&!!get('topN'),'عدد الفئات'],['sort',!!get('sort'),'الترتيب'],['palette',state.palette!==null,'الوان الرسم'],['background',state.background!==null,'الوان الخلفية'],['effect',!!state.layers.visual.effect,'حركة عناصر الرسم']];
 if(get('metricKind')==='field')list.push(['aggregation',!!get('aggregation'),'طريقة التجميع']);
 return list;
}
function effectiveMode(layer){const e=layerEffect(layer),a=state.layers[layer];if(layer==='numbers')return 'once';return layer!=='background'&&e[0]!=='still'&&!['Accent'].includes(e[2])&&a.mode==='loop'?'once':a.mode;}
function spec(){
 const c=currentChart(),p=currentPalette(),b=currentBackground(),geo=['map','filledmap'].includes(c[0]),measure=get('metricKind')==='measure',format=get('format');
 const lines=[
 'ROLE: Senior Power BI developer, DAX specialist and premium visual designer.',
 'Create a production-ready '+c[1]+' for my Power BI report. Output a complete paste-ready solution, not a mockup.',
 '',
 '1. REAL MODEL (exact identifiers supplied by me)',
 'Main table: '+get('tableName'),
 (measure?'Existing DAX measure (reuse as-is; do not aggregate again): ':'Numeric column (qualify against actual model table): ')+get('metric'),
 ...(!measure?['Aggregation requested: '+get('aggregation')]:[]),
 ...selectedFields().map(k=>fieldMeta[k][0]+': '+get('extra-'+k)),
 'Never invent a table, measure, relationship or field. If a secondary/target identifier is ambiguous (measure vs column), ask me first. Use the exact table/column names and DAX escaping. Respect report/page/visual and slicer filter context.',
 'Chart title: '+get('title')+'; number format: '+format+'; sort: '+get('sort')+'; max rendered categories: '+get('topN')+'.',
 'Use actual data only. Preserve blanks, zeros, negative values, totals and business grain. Sort deterministically (including ties) and do not treat formatted text as numbers.',
 '',
 '2. VISUAL DESIGN',
 'Canvas: '+get('width')+' x '+get('height')+' px. Make responsive to the actual container; do not use 100vh inside Power BI.',
 'Chart palette (data series only): '+p[0]+'; primary '+p[3]+'; secondary '+p[4]+'; tertiary '+p[5]+'; fourth '+p[6]+'.',
 'Independent background palette: '+b[0]+'; surface '+b[1]+'; text '+b[2]+'; background effect accents '+b[3]+', '+b[4]+', '+b[5]+'; background gradient '+b[6]+'. Apply background motion colors only to background; keep the chart palette on actual marks. Preserve legibility and disclose any necessary contrast correction.',
 'Font: '+get('font')+'; corner radius: '+get('radius')+' px.',
 'Data labels: '+($('labels').checked?'show where legible':'hide unless indispensable')+'; axes/grid: '+($('axes').checked?'show when applicable':'minimal')+'; legend: '+($('legend').checked?'show when applicable':'hide')+'.',
 'Use polished spacing, contrast, concise numerical labels, and no clipped rows or unwanted scrollbars. If capacity is insufficient, explicitly recommend a smaller Top N or larger visual rather than silently omitting data.',
 '',
 '3. MOTION',
 ...activeLayers().flatMap(layer=>{const a=state.layers[layer],e=layerEffect(layer);return [layerTitles[layer]+': '+e[1]+' — '+e[3], 'Duration: '+a.duration+' seconds; intensity: '+a.intensity+'; behavior: '+effectiveMode(layer)+'.'];}),
 'Animate the requested ACTUAL SVG data marks (bars, paths, circles, slices, cells), the actual data-label text, and the independent background according to the independent selections above. Do not substitute background-only animation for visual-element or label motion.',
 ...(numericAvailable()?['NUMERIC VALUE LAYER: '+layerEffect('numbers')[1]+'. Preserve sign, decimal places, grouping, percent and currency. Intermediate digits in a requested counter are a temporary visual transition, not actual observations; the final accessible value is the actual measure. When the numeric effect is active do not apply general label or mark animation a second time to the main number. Use CSS/SVG only, with exact static final value as fallback. Count Up may use bounded DAX-generated formatted frames and CSS stepped reveal (max 60 frames). Odometer/Rolling/Flip/Digital Reveal should use per-digit slots and scoped CSS keyframes with final glyph as static fallback; keep separators fixed. Do not rely on JavaScript or CSS counters for decimal/currency formatting. If HTML Content sanitizes the CSS, disclose and use exact static value or compatible reveal. BLANK must stay blank; negatives count from zero toward the negative value.']:[]),
 'STATIC FIRST with real entrance animation: declare correct final geometry and visible text in the base SVG/CSS, before animation. For one-time entrances, keyframes may temporarily reveal, move, scale, clip or fade actual marks/labels, then settle at the exact correct geometry/text. No permanently hidden or zero-size base state, no persistent hidden fill mode on real marks; only a bounded and tested entrance delay may use backwards, no invented readings (the explicitly selected numeric transition is the sole exception for temporary interpolated digits). Do not repeatedly distort data values; geometry-changing entrance motion runs once, even if loop was requested. For ambient/hover accent use brightness or glow without changing size or hiding data. If CSS is unsupported or reduced motion is enabled, the full correct static visual must show. Scope CSS; no intrusive flashing. No JavaScript, external libraries or network assets inside the HTML Content measure.',
 'Browser preview is illustrative. If this effect cannot be supported within the chosen HTML Content edition, disclose the limitation and use a static or CSS/SVG alternative; do not promise native cross-filtering, drillthrough, or tooltips.',
 '',
 '4. OUTPUT AND ACCEPTANCE',
 ...(geo?['Use the supported native Power BI map visual with actual geography fields and explain the binding steps. No invented map geometry. Offer a separate HTML accent/header only if compatible.']:['Return two complete DAX measures (a static baseline and animated premium variant) generating self-contained HTML/CSS/SVG for the HTML Content visual. Provide all VAR/RETURN code and exact setup steps. Both variants must return identical numbers.']),
 'For bars: geometry from numeric values, maximum 100% for nonnegative relative scaling, second-largest 90% means 90%; zero and negatives use a correct baseline. For stacked percentage charts normalize each group, for pies normalize by total, for time series respect chronology. Handle denominator zero and BLANK safely. Verify all chart-specific semantics.',
 'Test against a native table/card under the same filters. Verify largest, second, smallest, blank, zero, negative, ties, Top N, responsive sizes, and motion-off rendering. No fake values. Explain true support limits and how to customize the palette and animation. Ask essential questions before generating if any model identifier or grain remains unclear.'
 ];
 return lines.join('\n');
}
function update(){
 const p=currentPalette()||palettes[0],c=currentChart()||charts[1],visual=$('visual');
 $('aggregationBox').hidden=get('metricKind')!=='field';$('aggregation').required=get('metricKind')==='field';
 $('chosenChart').textContent=currentChart()?.[1]||'اختر Chart';$('chosenChartIcon').innerHTML=currentChart()?chartSvg(c[0],true):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16M6 16V9m6 7V5m6 11v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';if(currentChart())applyPalette($('chosenChartIcon'));else $('chosenChartIcon').removeAttribute('style');
 $('previewType').textContent=c[1].toUpperCase();$('sizeLabel').textContent=get('width')+' × '+get('height');$('visualTitle').textContent=get('title')||'Monthly Performance';$('visualFields').textContent=(get('tableName')||'FACT TABLE')+' / '+(get('metric')||'METRIC')+(selectedFields().length?' / '+selectedFields().map(k=>get('extra-'+k)).filter(Boolean).join(' · '):'');$('visualLegend').hidden=!$('legend').checked;
 applyPalette(visual);
 visual.style.setProperty('--chart-font',get('font')+',sans-serif');visual.style.setProperty('--r',get('radius')+'px');
 const power={subtle:.36,balanced:.65,bold:1};
 for(const layer of activeLayers()){
  const a=state.layers[layer],prefix={visual:'vis',labels:'lab',background:'bg',numbers:'num'}[layer];visual.style.setProperty('--'+prefix+'-speed',a.duration+'s');visual.style.setProperty('--'+prefix+'-loops',effectiveMode(layer)==='loop'?'infinite':'1');visual.style.setProperty('--'+prefix+'-power',power[a.intensity]);visual.style.setProperty('--'+prefix+'-delay',a.duration+'s');
 }
 visual.style.setProperty('--speed',state.layers.background.duration+'s');visual.style.setProperty('--loops',state.layers.background.mode==='once'?'1':'infinite');visual.style.setProperty('--power',power[state.layers.background.intensity]);
 visual.className='visual fx-'+layerEffect('background')[0]+' vis-'+layerEffect('visual')[0]+' lab-'+layerEffect('labels')[0]+(state.paused?' paused':'')+activeLayers().map(l=>effectiveMode(l)==='hover'?' hover-'+l:'').join('');
 $('plot').innerHTML=chartSvg(c[0]);markElements($('plot'),c[0]);if(numericAvailable()){const a=state.layers.numbers;animateNumbers(visual,layerEffect('numbers')[0],a.duration,a.intensity);}visual.classList.toggle('horizontal-bars',['bar','stackbar','pctbar','lollipop'].includes(c[0]));
 $('effectName').textContent=activeLayers().map(l=>layerTitles[l]+': '+(state.layers[l].effect?layerEffect(l)[1]:'Not chosen')).join(' · ');
 $('radiusValue').textContent=get('radius')+' px';$('durationValue').textContent=get('duration')+'s';
 $('modeHint').textContent=state.layer==='numbers'?'حركة الرقم تطبق مرة واحدة وتستقر على القيمة الصحيحة.':effectiveMode(state.layer)!==config().mode?'حركة الظهور تطبق مرة واحدة لحماية معنى الرسم.':'';
 fit();
 const checks=required(),missing=checks.filter(x=>!x[1]),pct=Math.round(100*(checks.length-missing.length)/checks.length);
 $('progress').textContent=pct+'%';$('completionFill').style.width=pct+'%';$('summaryChart').textContent=currentPalette()?.[0]||'Not selected';$('summaryBackground').textContent=currentBackground()?.[0]||'Not selected';$('summaryMotion').textContent=activeLayers().filter(l=>state.layers[l].effect&&state.layers[l].effect!=='still').length+' / '+activeLayers().length+' active';$('ready').textContent=missing.length?'غير مكتمل':'جاهز';$('missing').textContent=missing.length?'المتبقي ('+missing.length+'): '+missing.map(x=>x[2]).join('، '):'المواصفات مكتملة - اضغط Submit Prompt.';$('jumpMissing').hidden=!missing.length;document.querySelectorAll('[data-step]').forEach(btn=>{const ix=+btn.dataset.step;const items=checks.filter(x=>ix===1?['palette','background'].includes(x[0]):ix===2?x[0]==='effect':!['palette','background','effect'].includes(x[0]));btn.classList.toggle('step-complete',items.length>0&&items.every(x=>x[1]));});$('missing').classList.toggle('ok',!missing.length);$('submitPrompt').disabled=!!missing.length;if(state.step===2)$('next').textContent=missing.length?'اكمل الناقص ←':'Submit Prompt ↗';
}
function fit(){let shell=$('canvasShell'),v=$('visual'),r=Math.max(.15,Math.min(20,(Number(get('width'))||800)/(Number(get('height'))||400))),cs=getComputedStyle(shell),w=shell.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),h=shell.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);if(w<=0||h<=0)return;const vw=Math.min(w,h*r),vh=Math.min(h,w/r);v.style.width=vw+'px';v.style.height=vh+'px';v.style.setProperty('--visual-heading',Math.max(11,Math.min(26,vw*.039,vh*.14))+'px');v.style.setProperty('--visual-small',Math.max(7,Math.min(11,vw*.018,vh*.065))+'px');v.style.setProperty('--visual-pad',Math.max(6,Math.min(20,vw*.036,vh*.085))+'px');}
let timer;function toast(t){const dialog=$('factoryDialog');(dialog.open?dialog:document.body).appendChild($('toast'));$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2200);}
function restart(){const v=$('visual');const classes=v.className;v.className='visual';void v.offsetWidth;v.className=classes;}
$('chartCount').textContent=charts.length;$('paletteCount').textContent=palettes.length+backgrounds.length;$('motionCount').textContent=visualEffects.length+labelEffects.length+bgEffects.length+numberEffects.length;
$('chartPicker').onclick=()=>{renderCharts();$('chartDialog').showModal();$('chartSearch').focus();};
$('chartSearch').oninput=renderCharts;$('closeChart').onclick=()=>$('chartDialog').close();$('chartDialog').addEventListener('click',ev=>{if(ev.target===$('chartDialog'))$('chartDialog').close();});
$('charts').onclick=ev=>{const b=ev.target.closest('[data-chart]');if(!b)return;state.chart=b.dataset.chart;checkCompatibility();renderFields();renderMotions();$('chartDialog').close();update();};
document.querySelectorAll('[data-palette-layer]').forEach(b=>b.onclick=()=>{state.paletteLayer=b.dataset.paletteLayer;renderPalettes();});
$('backgrounds').onclick=ev=>{const b=ev.target.closest('[data-background]');if(!b)return;const y=$('stepScroll').scrollTop;state.background=+b.dataset.background;renderPalettes();renderMotions();update();$('stepScroll').scrollTop=y;document.querySelector('[data-background="'+state.background+'"]')?.focus({preventScroll:true});};
$('palettes').onclick=ev=>{const b=ev.target.closest('[data-palette]');if(!b)return;const y=$('stepScroll').scrollTop;state.palette=+b.dataset.palette;renderPalettes();renderMotions();update();$('stepScroll').scrollTop=y;document.querySelector('[data-palette="'+state.palette+'"]')?.focus({preventScroll:true});};
$('motions').onclick=ev=>{const b=ev.target.closest('[data-effect]');if(!b)return;const y=$('stepScroll').scrollTop;config().effect=b.dataset.effect;if(state.layer==='labels'&&b.dataset.effect!=='still')$('labels').checked=true;state.paused=false;$('pause').setAttribute('aria-pressed','false');$('pause').textContent='Ⅱ';renderMotions();update();restart();$('stepScroll').scrollTop=y;document.querySelector('[data-effect="'+config().effect+'"]')?.focus({preventScroll:true});};
$('motionFilters').onclick=ev=>{const b=ev.target.closest('[data-filter]');if(b){state.filter=b.dataset.filter;renderMotions();}};
$('motionLayers').onclick=ev=>{const b=ev.target.closest('[data-layer]');if(!b)return;captureControls();state.layer=b.dataset.layer;state.filter='All';$('motions').scrollTop=0;loadControls();renderMotions();update();};
function onInput(e){if(['duration','mode','intensity'].includes(e.target.id))captureControls();update();}
form.addEventListener('input',onInput);form.addEventListener('change',onInput);form.onsubmit=e=>e.preventDefault();
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(+b.dataset.step));
$('jumpMissing').onclick=()=>{const first=required().find(x=>!x[1]);if(!first)return;const key=first[0],map={chart:'chartPicker',table:'tableName',kind:'metricKind',metric:'metric',aggregation:'aggregation',title:'title',width:'width',height:'height',format:'format',top:'topN',sort:'sort'};let target;if(key==='palette'||key==='background'){step(1);state.paletteLayer=key==='palette'?'chart':'background';renderPalettes();target=document.querySelector(key==='palette'?'[data-palette]':'[data-background]');}else if(key==='effect'){step(2);state.layer='visual';state.filter='All';loadControls();renderMotions();target=document.querySelector('[data-effect]');}else{step(0);target=$(map[key]||'extra-'+key);}if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}};
$('prev').onclick=()=>step(state.step-1);$('next').onclick=()=>{if(state.step<2)step(state.step+1);else if(!$('submitPrompt').disabled)$('submitPrompt').click();else $('jumpMissing').click();};
$('pause').onclick=()=>{state.paused=!state.paused;$('pause').setAttribute('aria-pressed',String(state.paused));$('pause').textContent=state.paused?'▶':'Ⅱ';$('visual').classList.toggle('paused',state.paused);};
$('replay').onclick=()=>{state.paused=false;$('pause').setAttribute('aria-pressed','false');$('pause').textContent='Ⅱ';update();restart();};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('canvasShell').requestFullscreen();}catch{$('canvasShell').classList.toggle('expanded');fit();}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('canvasShell').classList.contains('expanded')){$('canvasShell').classList.remove('expanded');fit();}});
let factoryToken=0,generated='';
function enableOutput(ready){$('copy').disabled=$('download').disabled=!ready;$('chat').classList.toggle('disabled',!ready);$('chat').setAttribute('aria-disabled',String(!ready));}
function factoryClose(){factoryToken++;generated='';$('prompt').value='';enableOutput(false);if($('factoryDialog').open)$('factoryDialog').close();}
$('factoryClose').onclick=factoryClose;$('factoryDialog').addEventListener('close',()=>{document.body.appendChild($('toast'));$('toast').classList.remove('show');factoryToken++;generated='';$('prompt').value='';enableOutput(false);});
$('factoryDialog').addEventListener('cancel',e=>{e.preventDefault();factoryClose();});
$('submitPrompt').onclick=async()=>{
 if(required().some(x=>!x[1]))return;
 const token=++factoryToken,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const output=spec();
 $('factoryLoading').hidden=false;$('factoryOutput').hidden=true;$('factoryDialog').classList.remove('assembled');$('factoryDialog').setAttribute('aria-labelledby','factoryTitle');$('factoryPct').textContent='0%';$('factoryProgress').style.width='0%';$('prompt').value='';enableOutput(false);$('factoryDialog').showModal();
 const stages=['التحقق من حقول نموذج البيانات','تركيب الوان الرسم والخلفية','ضبط طبقات الحركة المستقلة','صياغة البرومبت النهائي'];
 for(let i=0;i<4;i++){
   if(token!==factoryToken||!$('factoryDialog').open)return;
   $('factoryStage').textContent=stages[i];$('factoryPct').textContent=(25*(i+1))+'%';$('factoryProgress').style.width=(25*(i+1))+'%';
   document.querySelectorAll('[data-factory]').forEach(n=>{n.classList.toggle('working',+n.dataset.factory===i);n.classList.toggle('done',+n.dataset.factory<i);});
   if(!reduced)await new Promise(r=>setTimeout(r,470));
 }
 if(token!==factoryToken||!$('factoryDialog').open)return;
 generated=output;$('prompt').value=generated;enableOutput(true);
 $('outputChips').replaceChildren(...[currentChart()[1],currentPalette()[0],currentBackground()[0],...activeLayers().map(l=>layerEffect(l)[1])].map(v=>{const n=document.createElement('span');n.textContent=v;return n;}));
 $('factoryLoading').hidden=true;$('factoryOutput').hidden=false;$('factoryDialog').classList.add('assembled');$('factoryDialog').setAttribute('aria-labelledby','outputTitle');$('copy').focus();
};
$('copy').onclick=async()=>{if(!generated)return;try{await Promise.race([navigator.clipboard.writeText(generated),new Promise((_,reject)=>setTimeout(()=>reject(new Error('clipboard timeout')),800))]);toast('تم نسخ البرومبت');}catch{$('prompt').focus();$('prompt').select();toast('حددنا النص، انسخه يدويا');}};
$('download').onclick=()=>{if(!generated)return;const u=URL.createObjectURL(new Blob([generated],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='PowerBI_Motion_Prompt.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
$('chat').onclick=e=>{if(!generated)e.preventDefault();};
$('reset').onclick=()=>{factoryClose();form.reset();Object.assign(state,{chart:null,palette:null,background:null,paletteLayer:'chart',layer:'visual',layers:defaults(),step:0,filter:'All',paused:false,extra:{}});$('dynamicFields').innerHTML='';$('pause').textContent='Ⅱ';$('pause').setAttribute('aria-pressed','false');renderFields();renderPalettes();loadControls();renderMotions();step(0);update();};
new ResizeObserver(fit).observe($('canvasShell'));$('canvasShell').addEventListener('fullscreenchange',fit);
renderPalettes();loadControls();renderMotions();step(0);update();
})();
