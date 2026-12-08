import{mkdirSync,writeFileSync,readFileSync,existsSync}from'node:fs';import{variants,flowerSVG,flowers}from'./flowers.js';
mkdirSync('assets/flowers',{recursive:true});
for(const v of variants){writeFileSync(`assets/flowers/${v.key}.svg`,flowerSVG(v.id,v.color,'thumb'));}
console.log(`Generated ${variants.length} original SVG variations across ${flowers.length} flower and greenery types.`);
for(const f of ['index.html','style.css','app.js','model.js','art.js','flowers.js','facts.js'])if(!existsSync(f))throw Error('Missing '+f);
const {cpSync}=await import('node:fs');mkdirSync('dist',{recursive:true});
for(const name of ['index.html','style.css','app.js','model.js','art.js','flowers.js','facts.js'])cpSync(name,'dist/'+name);
cpSync('assets','dist/assets',{recursive:true});writeFileSync('dist/.nojekyll','');
console.log('Static GitHub Pages site prepared in dist/.');
