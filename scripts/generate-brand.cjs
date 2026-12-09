const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const out = path.resolve(__dirname, '../public/brand');
// Original modular lettering. Glyphs share 2-unit strokes, open terminals,
// and a 14-unit cap height. No font dependency or outlined third-party type.
const glyphs = {
 D: { w:10, d:'M1 2V15H4.8C8.3 15 10 12.6 10 8S8.3 1 4.8 1H3.5' },
 I: { w:2, d:'M1 1V15' },
 L: { w:8, d:'M1 1V15H8' },
 O: { w:10, d:'M5.5 1C2.4 1 1 3.2 1 8S2.4 15 5.5 15 10 12.8 10 8 8.6 1 5.5 1Z' },
 N: { w:10, d:'M1 15V1L10 15V1' },
 M: { w:12, d:'M1 15V1L6.5 8.5 12 1V15' },
 A: { w:11, d:'M1 15L5.5 1H6.5L11 15M3 10H9' },
 R: { w:10, d:'M1 15V1H5.5C8.5 1 10 2.2 10 5S8.5 9 5.5 9H3.5M5.5 9L10 15' },
 E: { w:9, d:'M9 1H1V15H9M1 8H7' },
 Z: { w:10, d:'M1 1H10L1 15H10' },
};
function lettering(color) {
 let x=0, p='';
 for(const c of 'DILLON MARINEZ'){
  if(c===' '){x+=7;continue;}
  const g=glyphs[c];
  p+=`<path transform="translate(${x} 0)" d="${g.d}"/>`;
  x+=g.w+3.8;
 }
 return `<g fill="none" stroke="${color}" stroke-width="1.85" stroke-linecap="square" stroke-linejoin="miter" transform="translate(4 10) scale(1.2)">${p}</g>`;
}
const markPath = 'M5 8V26H10C16 26 19 22.5 19 16S16 6 10 6H8M20 26V6L25 13 30 6V26';
function mark(color, bg){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 32">${bg?`<path fill="${bg}" d="M0 0h36v32H0z"/>`:''}<path d="${markPath}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/></svg>`;}
function save(name,s){fs.writeFileSync(path.join(out,name),s)}
for(const [suffix,color] of [['','#20211e'],['-black','#000000'],['-white','#ffffff']]) {
 save(`wordmark${suffix}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 40" role="img" aria-label="Dillon Marinez"><title>Dillon Marinez</title>${lettering(color)}</svg>`);
 save(`mark${suffix}.svg`,mark(color));
}
save('favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#fa4b2b"/><g transform="translate(1 3) scale(.82)"><path d="${markPath}" fill="none" stroke="#20211e" stroke-width="3.5" stroke-linecap="square" stroke-linejoin="miter"/></g></svg>`);
const social=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#f1f2ec"/><path d="M56 118H1144M56 562H1144" stroke="#20211e" stroke-width="1"/><g transform="translate(55 40) scale(1.45)">${lettering('#20211e')}</g><text x="57" y="249" font-family="Helvetica,Arial,sans-serif" font-size="88" letter-spacing="-5" fill="#20211e">The work.</text><text x="57" y="344" font-family="Helvetica,Arial,sans-serif" font-size="88" letter-spacing="-5" fill="#20211e">And the workings.</text><text x="60" y="475" font-family="Helvetica,Arial,sans-serif" font-size="24" fill="#20211e">Senior full-stack engineer.</text><text x="60" y="511" font-family="Helvetica,Arial,sans-serif" font-size="24" fill="#20211e">Interfaces, integrations, and the decisions behind them.</text><path d="M925 174H1124V373H1085V212H925Z" fill="#fa4b2b"/><path d="M882 222H1038V418H882Z" fill="#d9f275"/><g transform="translate(895 260) scale(3.6)"><path d="${markPath}" fill="none" stroke="#20211e" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/></g><text x="60" y="599" font-family="Helvetica,Arial,sans-serif" font-size="18" fill="#20211e">DILLONMARINEZ.COM</text><text x="922" y="599" font-family="Helvetica,Arial,sans-serif" font-size="18" fill="#20211e">THOUGHT THROUGH.</text></svg>`;
save('social.svg',social);
(async()=>{
 await sharp(Buffer.from(social)).png().toFile(path.join(out,'social.png'));
 for(const size of [16,32,180,192,512]) await sharp(path.join(out,'favicon.svg')).resize(size,size).png().toFile(path.join(out,`favicon-${size}.png`));
 console.log('Saved editable wordmarks, marks, favicon, social SVG/PNG, and PNG icons.');
})();
