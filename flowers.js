/* Original botanical illustrations and palettes. New species can be added as data. */
export const palette={blush:'#e4a4b4',pink:'#dc7298',rose:'#c64f75',cream:'#f3e5bc',ivory:'#f9f3e5',white:'#f4f2eb',coral:'#ef9b87',peach:'#f0bea3',yellow:'#edc45b',gold:'#dba440',orange:'#e68e45',red:'#b84751',burgundy:'#7e354d',purple:'#9a79b2',lavender:'#bca6d1',blue:'#8ca6d5',violet:'#6b61a3',sage:'#99ad92',green:'#a3b581'};
const species=[
['rose','Rose','garden',['blush','pink','ivory','red','peach','yellow','burgundy']],
['tulip','Tulip','spring',['pink','ivory','yellow','red','purple','orange']],
['peony','Peony','garden',['blush','pink','ivory','coral','burgundy']],
['daisy','Daisy','meadow',['white','ivory']],
['sunflower','Sunflower','meadow',['yellow','gold','orange','red','burgundy']],
['hydrangea','Hydrangea','garden',['blush','pink','blue','purple','green','white']],
['lily','Lily','statement',['pink','white','yellow','orange','red','cream']],
['dahlia','Dahlia','garden',['blush','pink','cream','coral','red','purple','yellow']],
['carnation','Carnation','garden',['blush','pink','white','red','purple','yellow']],
['orchid','Orchid','statement',['pink','white','purple','yellow','cream']],
['ranunculus','Ranunculus','garden',['blush','pink','ivory','yellow','coral','orange']],
['anemone','Anemone','spring',['white','pink','red','purple','blue']],
['iris','Iris','statement',['purple','blue','white','yellow','violet']],
['lavender','Lavender','meadow',['lavender','purple','violet','pink','white']],
['babys-breath',"Baby’s breath",'filler',['white','pink']],
['chrysanthemum','Chrysanthemum','garden',['ivory','yellow','pink','purple','red','orange']],
['snapdragon','Snapdragon','meadow',['pink','white','yellow','red','coral','purple']],
['cosmos','Cosmos','meadow',['white','pink','rose','burgundy']],
['zinnia','Zinnia','meadow',['pink','coral','yellow','orange','red','purple','green']],
['calla-lily','Calla lily','statement',['white','ivory']],
['eucalyptus','Eucalyptus','greenery',['sage']],
['fern','Fern','greenery',['green']],
['ruscus','Leafy ruscus','greenery',['green']]
];
export const flowers=species.map(([id,name,category,colors])=>({id,name,category,colors}));
export const variants=flowers.flatMap(f=>f.colors.map(color=>({...f,color,key:f.id+'-'+color,hex:palette[color]})));
export const vases=[{id:'glass',name:'Classic glass',color:'#c6d6cf'},{id:'blush',name:'Blush ceramic',color:'#ddadb3'},{id:'ivory',name:'Ivory ceramic',color:'#eee6d5'},{id:'blue',name:'Vintage blue',color:'#91abc0'},{id:'terra',name:'Terracotta',color:'#c08267'},{id:'cylinder',name:'Tall cylinder',color:'#b9cdca'},{id:'round',name:'Round glass',color:'#c6d6cf'},{id:'pattern',name:'Botanical porcelain',color:'#e5e8dc'}];
const round=n=>Math.round(n*100)/100;
const ellipse=(cx,cy,rx,ry,attrs='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${attrs}/>`;
const circle=(cx,cy,r,attrs='')=>`<circle cx="${cx}" cy="${cy}" r="${r}" ${attrs}/>`;
function tint(hex,p){let rgb=hex.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16));return '#'+rgb.map(v=>Math.round(p>0?v+(255-v)*p:v*(1+p)).toString(16).padStart(2,'0')).join('')}
function seeded(n){const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)}
export function flowerHead(id,color='blush',uid='f'){
 const c=palette[color]||palette.blush,light=tint(c,.4),dark=tint(c,-.23),g=uid+'p';
 let art=`<defs><radialGradient id="${g}" cx="38%" cy="25%" r="78%"><stop stop-color="${light}"/><stop offset=".58" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>`;
 const petal=(a,path,opacity=1)=>`<path d="${path}" transform="rotate(${a})" fill="url(#${g})" stroke="${dark}" stroke-opacity=".3" stroke-width=".65" opacity="${opacity}"/>`;
 const ring=(n,r,len,width,phase=0,pointy=false)=>{let s='';for(let i=0;i<n;i++){const a=i*360/n+phase;const p=pointy?`M 0 ${-r+7} Q ${-width} ${-r-len*.45} 0 ${-r-len} Q ${width} ${-r-len*.45} 0 ${-r+7}Z`:`M 0 ${-r+7} C ${-width} ${-r-len*.25},${-width} ${-r-len},0 ${-r-len} C ${width} ${-r-len},${width} ${-r-len*.25},0 ${-r+7}Z`;s+=petal(a,p)}return s};
 const disk=(r,fill='#d6a244',count=50)=>{let s=circle(0,0,r,`fill="${fill}"`);for(let i=0;i<count;i++){const a=i*2.399963,rad=Math.sqrt((i+.5)/count)*r*.92;s+=circle(round(Math.cos(a)*rad),round(Math.sin(a)*rad),1.1,`fill="${i%3?'#ad8234':'#eed278'}" opacity=".8"`)}return s};
 const vein=(n,len)=>Array.from({length:n},(_,i)=>`<path d="M 0 -8 Q -3 ${-len/2} 0 ${-len}" transform="rotate(${i*360/n})" fill="none" stroke="${dark}" stroke-opacity=".2" stroke-width=".7"/>`).join('');
 if(id==='rose'){art+=ring(12,17,47,22,11)+ring(10,12,38,22,27)+ring(8,9,29,20,5)+ring(6,3,22,17,25)+ring(4,0,13,11,0)+`<path d="M -8 4 C -20 -11,8 -22,15 -9 C 26 5,1 16,-8 4 C -14 -5,4 -13,8 -3" fill="${c}" stroke="${dark}" stroke-width="2" opacity=".8"/>`;}
 else if(id==='peony'){art+=ring(15,23,47,20,0)+ring(17,17,40,18,12)+ring(15,10,32,16,5)+disk(13,'#d9b169',30)+ring(9,0,23,14,20);}
 else if(id==='tulip'){art+=petal(-27,'M 0 48 C -40 30,-58 -8,-40 -64 C -12 -57,11 -16,0 48Z')+petal(27,'M 0 48 C -40 30,-58 -8,-40 -64 C -12 -57,11 -16,0 48Z')+petal(0,'M 0 50 C -34 18,-33 -33,-14 -69 Q 0 -50 15 -69 C 35 -32,33 17,0 50Z')+`<path d="M 0 43 Q -12 -7,-9 -47 M 8 38 Q 20 -7,19 -40" stroke="${light}" opacity=".65" fill="none" stroke-width="1.3"/>`;}
 else if(id==='daisy'){art+=ring(24,12,56,9,0)+ring(18,12,47,9,9)+disk(17,'#dcb448',80);}
 else if(id==='sunflower'){art+=ring(24,24,44,11,0,true)+ring(20,20,42,12,8,true)+disk(31,'#65452d',130);}
 else if(id==='dahlia'){art+=ring(22,31,41,11,0,true)+ring(20,24,35,10,8,true)+ring(17,17,31,10,0,true)+ring(13,11,26,10,8,true)+ring(9,3,23,9,0,true)+disk(7,'#cfad6b',15);}
 else if(id==='ranunculus'){for(let i=0;i<8;i++)art+=ring(11-i,28-i*4,35-i*2,20-i*.9,i*16);art+=disk(5,'#b5a254',12);}
 else if(id==='anemone'){art+=ring(9,8,56,29,7)+ring(7,4,43,26,23);for(let i=0;i<36;i++){const a=i*Math.PI*2/36;art+=`<path d="M ${Math.cos(a)*13} ${Math.sin(a)*13} L ${Math.cos(a)*24} ${Math.sin(a)*24}" stroke="#514455" stroke-width="1.3"/>`+circle(Math.cos(a)*24,Math.sin(a)*24,2,'fill="#54465e"')}art+=disk(15,'#3d354c',60);}
 else if(id==='lily'){art+=ring(3,0,82,31,0,true)+ring(3,0,75,29,60,true)+vein(6,65);for(let i=0;i<6;i++){const a=i*Math.PI/3;art+=`<path d="M 0 0 Q ${Math.cos(a)*7} -15 ${Math.cos(a)*26} ${Math.sin(a)*26}" stroke="#9b9a59" stroke-width="2"/>`+ellipse(Math.cos(a)*26,Math.sin(a)*26,2.8,6,`fill="#9f6538" transform="rotate(${i*60} ${Math.cos(a)*26} ${Math.sin(a)*26})"`)}for(let i=0;i<35;i++){const a=seeded(i)*Math.PI*2,r=10+seeded(i+60)*25;art+=ellipse(Math.cos(a)*r,Math.sin(a)*r,.8,1.5,`fill="${dark}" opacity=".7"`)}}
 else if(id==='hydrangea'){for(let i=0;i<46;i++){const a=i*2.399963,r=Math.sqrt(i/46)*62,x=Math.cos(a)*r,y=Math.sin(a)*r;art+=`<g transform="translate(${x} ${y}) rotate(${i*33})">`;for(let k=0;k<4;k++)art+=ellipse(0,-7,6.5,9,`transform="rotate(${k*90})" fill="${[c,light,tint(c,.18)][i%3]}" stroke="${dark}" stroke-opacity=".22" stroke-width=".6"`);art+=circle(0,0,2,'fill="#e7dea5"')+'</g>';}}
 else if(id==='carnation'){for(let r=0;r<5;r++)for(let i=0;i<13;i++){const base=42-r*8;art+=petal(i*360/13+r*19,`M 0 ${-base+20} Q -21 ${-base-10},-22 ${-base-20} L -15 ${-base-16} -12 ${-base-25} -5 ${-base-19} 0 ${-base-27} 5 ${-base-20} 13 ${-base-25} 15 ${-base-16} 23 ${-base-19} Q 21 ${-base+1} 0 ${-base+20}Z`)}art+=circle(0,0,5,`fill="${dark}"`);}
 else if(id==='orchid'){art+=ring(3,1,73,24,0)+petal(-75,'M 0 10 C -40 -20,-60 -62,-23 -60 C 8 -62,36 -22,0 10Z')+petal(75,'M 0 10 C -40 -20,-60 -62,-23 -60 C 8 -62,36 -22,0 10Z')+`<path d="M -7 0 Q -38 18,-15 37 L 0 28 15 37 Q 38 18,7 0Z" fill="${dark}"/><path d="M -9 4 Q 0 -13,9 4 L 4 18 -4 18Z" fill="#edcf70"/>`+ellipse(0,-9,6,9,'fill="#f5e6c4"');}
 else if(id==='iris'){for(let i=0;i<3;i++){const a=i*120;art+=petal(a,'M 0 10 C -35 7,-58 55,-31 70 C -2 92,37 58,15 27Z')+`<path d="M 0 8 Q -6 30,-15 46" transform="rotate(${a})" stroke="#e6be65" stroke-width="5" fill="none"/>`+petal(a+60,'M 0 3 C -28 -15,-36 -65,-7 -77 C 21 -72,25 -21,0 3Z')}art+=circle(0,0,8,`fill="${dark}"`);}
 else if(id==='cosmos'){for(let i=0;i<8;i++)art+=petal(i*45,'M 0 -7 C -28 -21,-33 -50,-25 -65 L -12 -62 -5 -69 3 -64 14 -67 24 -59 Q 30 -28,0 -7Z');art+=disk(13,'#e3b94d',42);}
 else if(id==='zinnia'){art+=ring(16,24,40,17,0)+ring(14,17,34,15,12)+ring(12,10,27,13,0)+disk(16,'#b7a252',50);for(let i=0;i<10;i++){const a=i*Math.PI/5;art+=circle(Math.cos(a)*13,Math.sin(a)*13,2.8,'fill="#e9cb60"')}}
 else if(id==='chrysanthemum'){for(let r=0;r<6;r++)art+=ring(24-r*2,28-r*5,40-r*3,6.8-r*.45,r*7);art+=disk(4,'#c4a64c',9);}
 else if(id==='calla-lily'){art+=`<path d="M 2 72 C -9 32,-58 14,-47 -36 Q -33 -79,33 -75 C 21 -27,66 -5,32 35 Q 12 47,2 72Z" fill="url(#${g})" stroke="${dark}" stroke-width=".8" stroke-opacity=".3"/><path d="M 1 40 C -9 4,-26 -12,-11 -42 C 1 -27,8 -9,1 40Z" fill="${dark}" opacity=".23"/><path d="M 0 34 Q 7 0,12 -32" stroke="#e3ba58" stroke-width="9" stroke-linecap="round"/><path d="M -34 -36 Q -9 -59,25 -66" fill="none" stroke="${light}" stroke-width="2"/>`;}
 else if(id==='lavender'||id==='snapdragon'){art+=`<path d="M 0 80 Q 9 -3,0 -88" fill="none" stroke="#799279" stroke-width="3"/>`;for(let i=0;i<13;i++){const y=-85+i*12,w=6+Math.sin(i/13*Math.PI)*14;for(let side of [-1,1]){art+=`<g transform="translate(${side*w*.55} ${y}) rotate(${side*30})">`+ellipse(0,0,id==='lavender'?6:11,id==='lavender'?9:12,`fill="url(#${g})" stroke="${dark}" stroke-width=".45"`)+ellipse(0,-3,id==='lavender'?3:6,id==='lavender'?3:4,`fill="${light}"`)+(id==='snapdragon'?ellipse(0,4,3,2,'fill="#edce85"'):'')+'</g>'}}}
 else if(id==='babys-breath'){for(let i=0;i<19;i++){const a=i*2.399,r=15+Math.sqrt(i/19)*55,x=Math.cos(a)*r,y=Math.sin(a)*r;art+=`<path d="M 0 80 Q ${x*.3} 18 ${x} ${y}" stroke="#8fa188" stroke-width="1" fill="none"/>`;for(let k=0;k<5;k++)art+=circle(x+Math.cos(k*1.256)*3.2,y+Math.sin(k*1.256)*3.2,3.5,`fill="${light}" stroke="${dark}" stroke-opacity=".2" stroke-width=".5"`);art+=circle(x,y,1.7,'fill="#c0bb8b"')}}
 else if(id==='eucalyptus'){art+=`<path d="M 0 105 Q 18 10,0 -100" stroke="#6e8b79" stroke-width="2.2" fill="none"/>`;for(let i=0;i<7;i++)for(let side of [-1,1]){const y=-80+i*24,x=side*(8+i*.8),r=11+i*1.2;art+=ellipse(x,y,r,r*.8,`fill="${i%2?'#a5b9ab':'#8ca99a'}" opacity=".95" transform="rotate(${side*30} ${x} ${y})" stroke="#718e7a" stroke-width=".5"`)+`<path d="M 0 ${y+4} L ${x} ${y}" stroke="#d5e0cc" stroke-width=".7" opacity=".6"/>`}}
 else if(id==='fern'){art+=`<path d="M 0 105 Q -7 -2,0 -105" stroke="#6c8863" stroke-width="2" fill="none"/>`;for(let i=0;i<12;i++)for(let side of [-1,1]){const y=-90+i*15,w=5+Math.sin(i/12*Math.PI)*43;art+=`<path d="M 0 ${y+8} Q ${side*w*.6} ${y-21},${side*w} ${y-18} Q ${side*w*.7} ${y-2},0 ${y+8}Z" fill="${i%2?'#8aa176':'#71966b'}" stroke="#587c56" stroke-width=".5"/>`}}
 else if(id==='ruscus'){for(let branch of [-1,0,1]){art+=`<path d="M 0 105 Q ${branch*28} 18,${branch*50} -90" stroke="#688465" stroke-width="2" fill="none"/>`;for(let i=0;i<5;i++){let x=branch*(10+i*9),y=65-i*32;art+=`<path d="M ${x} ${y} Q ${x-30} ${y-36},${x-20} ${y-53} Q ${x+6} ${y-29},${x} ${y}Z M ${x} ${y} Q ${x+31} ${y-14},${x+36} ${y-36} Q ${x+4} ${y-34},${x} ${y}Z" fill="${i%2?'#90a783':'#7b9a70'}" stroke="#5f805b" stroke-width=".6"/>`}}}
 return art;
}
export function flowerSVG(id,color,uid='flower',full=false){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-105 -115 210 ${full?390:230}">${full?'<path d="M 0 48 Q -15 160,0 265" stroke="#79916f" stroke-width="4" fill="none"/><path d="M -3 160 Q -57 118,-41 106 Q -6 114,-3 160Z M -2 205 Q 44 155,49 166 Q 44 195,-2 205Z" fill="#8da57e"/>':''}${flowerHead(id,color,uid)}</svg>`}
