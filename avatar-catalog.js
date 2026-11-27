/**
 * Spieleabend 2.0 – lokale, reproduzierbare SVG-Avatare.
 * IDs 0–79: unverändert wie Spieleabend v1 (alte Spielerprofile behalten ihr Bild).
 * IDs 80–119: Frauen; 120–143: Tiere; 144–159: Aliens.
 * Keine externen Bilder, Uploads oder persönliche Bilddaten.
 */
export const AVATAR_COUNT = 160;
export const AVATAR_GROUPS = Object.freeze([
  {id:'all',label:'Alle',start:0,end:160},
  {id:'men',label:'Männer',start:0,end:80},
  {id:'women',label:'Frauen',start:80,end:120},
  {id:'animals',label:'Tiere',start:120,end:144},
  {id:'aliens',label:'Aliens',start:144,end:160}
]);

export function avatarGroup(index){
  const id = Math.max(0, Math.min(159, Math.trunc(Number(index) || 0)));
  return AVATAR_GROUPS.slice(1).find(group=>id>=group.start&&id<group.end)?.id||'men';
}

export function avatarIds(category='all'){
  const group=AVATAR_GROUPS.find(x=>x.id===category)||AVATAR_GROUPS[0];
  return Array.from({length:group.end-group.start},(_,i)=>group.start+i);
}

function baseAvatar(id){
  // Ursprüngliche 80 Portraits bleiben buchstabengetreu erhalten.
  const skin=['#f8c9ab','#de9a76','#a96d50','#704b3b','#eab398','#ba8167','#8f5c48','#f2d1ad'][id%8],hair=['#272236','#50382a','#9b5137','#d6aa6b','#151c2c','#955b2c','#673e63','#cf7c4b'][Math.floor(id/8)%8],bg=['#2d6687','#63509a','#2e836c','#b16063','#745a9c','#956c38','#376b7a','#774f5c'][Math.floor(id/10)%8],v=id%10,glasses=v===4||v===8,beard=v===2||v===7,fringe=v===1||v===5||v===9;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="${bg}"/><circle cx="53" cy="11" r="19" fill="#ffffff10"/><path d="M6 63 Q9 48 23 46 L42 46 Q55 48 58 63Z" fill="${['#294061','#5a3e68','#324b58','#583f47'][id%4]}"/><path d="M25 43h14v12H25z" fill="${skin}"/><ellipse cx="32" cy="28" rx="18" ry="21" fill="${skin}"/><ellipse cx="14" cy="29" rx="3" ry="6" fill="${skin}"/><ellipse cx="50" cy="29" rx="3" ry="6" fill="${skin}"/><path d="M14 27 Q10 6 26 8 Q42 0 51 16 L49 27 Q47 16 42 15 Q28 19 21 15 Q17 18 14 27Z" fill="${hair}"/>${fringe?`<path d="M17 13Q31 7 46 14Q42 26 28 23L20 20z" fill="${hair}"/>`:''}${v===6?`<circle cx="32" cy="7" r="9" fill="${hair}"/>`:''}<path d="M23 28h5m8 0h5" stroke="#2e2630" stroke-width="2.3" stroke-linecap="round"/>${glasses?'<path d="M21 25h11v8H21z M34 25h11v8H34z M32 28h2" stroke="#22324c" stroke-width="1.4" fill="none"/>':''}${beard?`<path d="M22 39Q32 52 42 39Q39 49 32 51Q25 49 22 39Z" fill="${hair}"/>`:''}<path d="M31 30l-1 7h4" stroke="#b17a61" stroke-width="1.3" fill="none"/><path d="M27 41 Q32 ${v%2===0?'45':'39'} 37 41" stroke="#8f4b4e" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>`;
}

function womanAvatar(id){
  const n=id-80;
  const skin=['#f7cfb4','#dca58a','#b97858','#80513d','#edb79a','#b78265','#7c4c42','#e2bd9e'][n%8];
  const hair=['#201d30','#583629','#a75635','#e0b56c','#823e5e','#311b1c','#c68b4b','#252d48'][Math.floor(n/5)%8];
  const bg=['#804a91','#316c83','#90703f','#4d7b74','#875473','#5866a0','#91615b','#406d8d'][Math.floor(n/5)%8];
  const hairStyle=n%5,glasses=n%7===1,earrings=n%4===0,freckles=n%6===2;
  const outerHair=[
    '<path d="M14 22Q12 4 31 5Q52 4 51 23L57 57H43L46 27Q45 13 32 13Q18 14 18 28L21 57H7Z"/>',
    '<path d="M11 26Q8 5 31 6Q53 4 53 24L54 50Q47 58 39 48L45 28Q45 15 31 15Q19 15 19 28L23 49Q14 56 10 47Z"/>',
    '<path d="M14 25Q10 7 31 8Q46 5 49 20L47 28Q45 14 31 14Q18 16 18 31L15 41Z"/><path d="M48 13Q60 14 61 24Q59 37 48 33Z"/>',
    '<path d="M12 24Q9 12 17 10Q18 2 28 7Q36 1 43 7Q55 6 52 26L49 39Q44 26 47 20Q35 12 24 18Q16 18 17 33L15 41Z"/>',
    '<path d="M14 24Q10 8 26 8Q39 7 48 18Q51 26 49 35L46 27Q46 17 33 16Q20 15 18 30L15 38Z"/><circle cx="36" cy="7" r="8"/>'
  ][hairStyle];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="${bg}"/><circle cx="54" cy="8" r="18" fill="#ffffff12"/><path d="M4 64Q10 47 23 46H41Q55 48 60 64Z" fill="${['#303b68','#653957','#315c66','#7a4344','#5a447d'][hairStyle]}"/><path d="M24 43H40V53H24Z" fill="${skin}"/><g fill="${hair}">${outerHair}</g><ellipse cx="32" cy="29" rx="16.5" ry="20" fill="${skin}"/><ellipse cx="17" cy="31" rx="3" ry="5" fill="${skin}"/><ellipse cx="47" cy="31" rx="3" ry="5" fill="${skin}"/><path d="M17 20Q20 9 32 10Q44 10 48 22Q43 17 35 17Q26 21 17 20Z" fill="${hair}"/>${hairStyle===0?`<path d="M16 21Q26 7 45 14Q40 26 26 23Z" fill="${hair}"/>`:''}<path d="M23 30q2-2 5 0m8 0q2-2 5 0" stroke="#302534" stroke-width="2.1" stroke-linecap="round" fill="none"/>${glasses?'<rect x="20" y="26" width="12" height="9" rx="3" fill="none" stroke="#222f47" stroke-width="1.5"/><rect x="33" y="26" width="12" height="9" rx="3" fill="none" stroke="#222f47" stroke-width="1.5"/><path d="M32 29h2" stroke="#222f47"/>':''}<path d="M31 32l-2 6 4 0" stroke="#ae735c" stroke-width="1.15" stroke-linecap="round" fill="none"/><path d="M27 43Q32 ${n%3===0?48:46} 37 43" stroke="#a84e6b" stroke-width="2" stroke-linecap="round" fill="none"/>${earrings?'<circle cx="16" cy="38" r="2" fill="#fbe3a5"/><circle cx="48" cy="38" r="2" fill="#fbe3a5"/>':''}${freckles?'<g fill="#a96e63"><circle cx="22" cy="36" r=".8"/><circle cx="25" cy="37" r=".8"/><circle cx="39" cy="37" r=".8"/><circle cx="42" cy="36" r=".8"/></g>':''}</svg>`;
}

function animalAvatar(id){
  const n=id-120, species=Math.floor(n/4),v=n%4;
  const background=['#4b7f91','#6b5c9b','#957449','#4b8c81'][v];
  const coats=[['#d5a076','#9c7467','#efc69f','#726d7b'],['#b5805a','#d2a66b','#7b645b','#d9be98'],['#e89b58','#bf6b41','#dda76a','#b58968'],['#f5e5dd','#c2b9ae','#bba8a6','#a8bad0'],['#ac7f64','#d1ab83','#e0c397','#80766b'],['#f5ebd7','#dedbd7','#e8f0f3','#cec8c2']];
  const coat=coats[species][v],detail=['#f5d8b7','#ecc69a','#ffdfb4','#ffffff'][v];
  const ears=species===3?`<ellipse cx="21" cy="11" rx="8" ry="17" fill="${coat}"/><ellipse cx="43" cy="11" rx="8" ry="17" fill="${coat}"/><ellipse cx="21" cy="11" rx="4" ry="12" fill="#d6929d"/><ellipse cx="43" cy="11" rx="4" ry="12" fill="#d6929d"/>`:
    species===4||species===5?`<circle cx="15" cy="19" r="11" fill="${species===5?'#222b36':coat}"/><circle cx="49" cy="19" r="11" fill="${species===5?'#222b36':coat}"/>`:
    `<path d="M9 29L${species===1?'14 7 25 19':'9 5 26 20'}L29 32Z" fill="${coat}"/><path d="M55 29L${species===1?'50 7 39 19':'55 5 38 20'}L35 32Z" fill="${coat}"/><path d="M14 22l3-10 10 13 M50 22l-3-10-10 13" stroke="#ffffff77" stroke-width="2" fill="none"/>`;
  const markings=species===2?`<path d="M15 29Q24 35 28 33L24 45L15 42Z M49 29Q40 35 36 33L40 45L49 42Z" fill="#ffffffb8"/>`:
    species===5?'<ellipse cx="23" cy="31" rx="8" ry="10" fill="#26333e"/><ellipse cx="41" cy="31" rx="8" ry="10" fill="#26333e"/>':
    species===1?`<path d="M18 22Q23 19 30 25L25 40L14 38Z M46 22Q41 19 34 25L39 40L50 38Z" fill="#594b53aa"/>`:'';
  const muzzle=species===3?`<ellipse cx="26" cy="44" rx="7" ry="6" fill="${detail}"/><ellipse cx="38" cy="44" rx="7" ry="6" fill="${detail}"/><path d="M30 46q2 3 4 0" stroke="#664454" stroke-width="1.8" fill="none"/>`:
    `<ellipse cx="32" cy="44" rx="13" ry="10" fill="${species===5?'#ffffff':detail}"/><path d="M27 42q5-4 10 0l-5 5z" fill="${species===1?'#38353c':'#65454a'}"/><path d="M32 47v3m0 0q-4 3-6 0m6 0q4 3 6 0" stroke="#54434b" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="${background}"/><circle cx="52" cy="13" r="20" fill="#ffffff12"/>${ears}<ellipse cx="32" cy="35" rx="23" ry="24" fill="${coat}"/>${markings}<ellipse cx="23" cy="32" rx="3.6" ry="4.6" fill="#242937"/><ellipse cx="41" cy="32" rx="3.6" ry="4.6" fill="#242937"/><circle cx="22" cy="30" r="1.1" fill="white"/><circle cx="40" cy="30" r="1.1" fill="white"/>${muzzle}${species===0||species===2?'<path d="M10 41h12 M9 46h13 M42 41h12 M42 46h13" stroke="#f5ebdf" stroke-width="1.1" stroke-linecap="round"/>':''}${v===3?'<path d="M16 19q16-10 32 0" fill="none" stroke="#ffffff88" stroke-width="2"/>':''}</svg>`;
}

function alienAvatar(id){
  const n=id-144,v=n%4,variant=Math.floor(n/4);
  const skin=['#8af5c3','#a9b5fc','#d0a6fb','#9ce4f7'][v],dark=['#4a9d8a','#666cb5','#9564b8','#548da5'][v];
  const bg=['#493a87','#3c567c','#685493','#346f76'][variant];
  const antennae=variant===0?`<path d="M23 20L17 6 M41 20L47 6" stroke="${skin}" stroke-width="4" stroke-linecap="round"/><circle cx="17" cy="6" r="4" fill="#f9cd7a"/><circle cx="47" cy="6" r="4" fill="#f9cd7a"/>`:
    variant===1?`<path d="M32 15V3" stroke="${skin}" stroke-width="5"/><circle cx="32" cy="6" r="5" fill="#f8b8d5"/>`:
    variant===2?`<path d="M16 25Q6 21 7 9Q13 16 22 17 M48 25Q58 21 57 9Q51 16 42 17" fill="${skin}"/>`:
    `<circle cx="19" cy="17" r="5" fill="${skin}"/><circle cx="45" cy="17" r="5" fill="${skin}"/>`;
  const eyes=v===0?`<ellipse cx="23" cy="33" rx="7" ry="9" fill="#142a40"/><ellipse cx="41" cy="33" rx="7" ry="9" fill="#142a40"/>`:
    v===1?`<ellipse cx="23" cy="33" rx="5" ry="7" fill="#23315e"/><ellipse cx="41" cy="33" rx="5" ry="7" fill="#23315e"/><circle cx="32" cy="27" r="3" fill="#25335d"/>`:
    v===2?`<ellipse cx="24" cy="33" rx="8" ry="6" fill="#302651"/><ellipse cx="42" cy="33" rx="8" ry="6" fill="#302651"/>`:
    `<ellipse cx="22" cy="32" rx="6" ry="9" fill="#154c64"/><ellipse cx="42" cy="32" rx="6" ry="9" fill="#154c64"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="${bg}"/><circle cx="53" cy="9" r="20" fill="#ffffff0c"/><path d="M7 64Q8 50 22 48H42Q56 50 58 64Z" fill="${dark}"/>${antennae}<path d="M32 12Q53 12 52 34Q51 54 32 53Q12 52 12 34Q11 12 32 12Z" fill="${skin}"/><path d="M16 26Q15 16 29 15Q45 12 49 27" fill="none" stroke="#ffffff40" stroke-width="2"/>${eyes}<circle cx="21" cy="30" r="1.3" fill="#ffffff9c"/><circle cx="39" cy="30" r="1.3" fill="#ffffff9c"/><path d="M27 44Q32 ${variant===3?'50':'42'} 37 44" stroke="#344963" stroke-width="2" fill="none" stroke-linecap="round"/>${variant===2?'<circle cx="32" cy="38" r="2" fill="#5a90a6"/>':''}<circle cx="13" cy="12" r="2" fill="#ffffff88"/><circle cx="56" cy="36" r="1.5" fill="#ffffff77"/></svg>`;
}

export function avatarSvg(index=0){
  const id = Math.max(0, Math.min(AVATAR_COUNT-1, Math.trunc(Number(index)||0)));
  if(id<80)return baseAvatar(id);
  if(id<120)return womanAvatar(id);
  if(id<144)return animalAvatar(id);
  return alienAvatar(id);
}
