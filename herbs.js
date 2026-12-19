function herbArt(i) {
  const id = `yao${herbArt.serial = (herbArt.serial || 0) + 1}_`;
  const paint = k => `url(#${id}${k})`;
  const repeat = (n, f) => Array.from({length:n}, (_, j) => f(j)).join('');
  const path = (d, fill='none', stroke='#855026', w=.9) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const oval = (x,y,a,b,c,s='none',w=1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const use = (key,x,y,r=0,z=1) => `<use href="#${id}${key}" transform="translate(${x} ${y}) rotate(${r}) scale(${z})"/>`;
  const scatter = (key, spots) => spots.map(p => use(key,...p)).join('');
  let defs = '';
  const gradient = (k,a,b,c) => defs += `<linearGradient id="${id}${k}" x2="34%" y2="100%"><stop stop-color="${a}"/><stop offset=".46" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const shape = (k,s) => defs += `<g id="${id}${k}">${s}</g>`;
  gradient('rim','#fff1b9','#ebbc6f','#bc763a');
  gradient('bark','#ddaa61','#b9753b','#79411e');
  gradient('leaf','#c2d27d','#829e4e','#476635');
  gradient('gold','#fffcbd','#f8d65b','#dc8623');
  defs += `<pattern id="${id}mat" patternUnits="userSpaceOnUse" width="12" height="10" patternTransform="rotate(31)"><rect width="12" height="10" fill="#c58d4d"/>${path('M0 2H12 M0 7H12','none','#e5b973',4)}${path('M3 0V5 M9 5V10','none','#f4d18f',5)}${path('M1 0V5 M7 5V10','none','#fff0b6',.6)}</pattern>`;
  shape('bind',path('M-2 -53 Q-3 -58 -1 -61 L2 -61 Q0 -57 1 -53Z','#f4d28a','#9d632e',.65));
  const tray = oval(75,70,72,58,'#66361529')+oval(75,67,71,59,paint('bark'),'#75421e',1.5)+oval(75,64,71,58,paint('rim'),'#86502a',1.4)+oval(75,64,67,55,'none','#fff0ae',1.2)+oval(75,64,63,51,paint('mat'),'#9e632b',1.5)+oval(75,64,61,49,'none','#7340163d',4)+`<g transform="translate(75 64) scale(1.16 .95)">${repeat(32,j=>use('bind',0,0,j*11.25))}</g>`+oval(75,66,54,41,'#7d391a49');
  shape('l',path('M0 0Q-13 -15 -2 -32Q11 -14 0 0Z',paint('leaf'),'#526033')+path('M0 0L-2 -27M-1 -11L-6 -17M-1 -16L3 -22','none','#ebdc91',.8));
  let pile;
  if (i === 0) {
    gradient('ivory','#fffef6','#fff9cb','#f0b846');
    shape('p',path('M0 0C-1 -6 -7 -18 -2 -20Q1 -22 2 -19C6 -17 3 -7 0 0Z',paint('ivory'),'#b6813a',.65)+path('M0 -3L-1 -15','none','#e5bd65',.6));
    shape('flower',oval(0,3,20,18,'#70380d55')+repeat(14,j=>use('p',0,0,j*25.71,1-(j%3)*.04))+repeat(10,j=>use('p',0,0,12+j*36,.72))+oval(0,0,7,6.6,paint('gold'),'#b97114')+repeat(14,j=>oval((j%5+1)*Math.cos(j*2.4),(j%5+1)*Math.sin(j*2.4),1.2,1.1,j%2?'#fff28b':'#f9b51d','#c97b16',.35)));
    pile = scatter('l',[[51,58,-55],[77,57,35],[102,79,75],[56,80,-125]])+scatter('flower',[[71,35,8,.91],[46,45,-18,.91],[103,44,17,.97],[36,69,17,.78],[112,71,5,.87],[91,86,18,1.05],[55,85,-17,1.03],[74,58,14,1.18]]);
  } else if (i === 1) {
    shape('bud',path('M0 1C-2 -11 12 -14 8 -26C6 -32 11 -37 14 -32C20 -24 9 -14 6 -11Q1 -6 2 1Z',paint('gold'),'#a27832')+path('M1 -3Q5 -11 11 -18L12 -29','none','#fffdd3',1.6)+path('M0 4L-2 -6L1 -4L4 -5L2 4Z','#99a557','#696631',.6));
    shape('sprig',use('l',0,1,-41,.88)+use('bud',0,0,-25,1.15)+use('bud',1,0,15)+use('bud',1,2,-4,.85));
    pile = scatter('sprig',[[56,55,-61],[74,55,-29],[84,55,12],[96,65,44],[49,72,-72],[80,69,-38],[72,78,57],[103,84,13],[67,89,-80],[68,84,77],[58,72,12],[90,84,-37],[81,95,-74],[51,86,23]]);
  } else if (i === 2) {
    gradient('cut','#fff7cc','#f5d98d','#d59747');
    shape('slice',oval(0,3,15,12,paint('bark'),'#713717',1.3)+oval(0,0,15,12,paint('cut'),'#8a4722',1.6)+oval(0,0,12,9.6,'none','#fff3ad',1.1)+`<g transform="scale(1 .8)">${repeat(22,j=>`<g transform="rotate(${j*16.36})">${path(`M0 ${3+j%4}L1 ${11+j%3}`,'none',j%2?'#bf7e35':'#fff2ab',.85)}</g>`)}</g>`+oval(0,0,3,2.3,'#ce8e3c','#edbd62'));
    pile = scatter('slice',[[63,32,-23],[89,33,19],[44,44,31],[110,51,44],[31,63,-39,.86],[59,55,-5],[87,51,24],[116,70,-15,.88],[47,76,35],[71,92,-1],[96,86,-37],[63,74,-29],[100,63,-20],[79,61,21,1.16]]);
  } else if (i === 3) {
    gradient('orange','#ffb339','#e76a14','#983517');
    gradient('pith','#fff3bd','#f7cd81','#cf782d');
    shape('peel',path('M-21 -8Q-17 -17 -8 -12C5 -5 13 -19 20 -9Q28 3 12 13Q2 17 -12 12Q-23 7 -21 -8Z',paint('orange'),'#803116',1.3)+path('M-21 -8Q-17 -17 -8 -12C5 -5 13 -19 20 -9C8 -9 12 6 -7 5Q-18 5 -21 -8Z',paint('pith'),'#a44417')+path('M-17 -8Q-11 3 0 -1Q-6 -10 -13 -5Q-9 -12 1 -6L6 -7Q3 2 -5 3Q-17 4 -17 -8Z','#ab4218','#ed9e41',.8)+path('M-13 6Q-3 12 8 3M-17 -10L-11 -11M10 -6L6 -1','none','#ffca6c',1.5)+repeat(19,j=>oval(j*13%28-11,7+(j%4)-Math.max(0,j*13%28-17)*.65,.85,.75,j%3?'#a23c16':'#ffaf36')));
    pile = scatter('peel',[[61,35,-22],[94,39,19],[39,57,-53,.89],[78,54,33],[111,62,66],[49,82,41],[82,89,-12],[102,78,-32,.83],[66,63,-29,1.12]]);
  } else if (i === 4) {
    gradient('chalk','#fffef9','#fffdf1','#ebddbf');
    gradient('edge','#eee4ce','#d4c4a8','#bd9974');
    shape('cube',path('M-15 -7L-1 -15L14 -10L15 8L2 15L-14 10Z',paint('edge'),'#885d39',1.2)+path('M-15 -7L2 -2L2 15L-14 10Z','#f3e7ce','#aa8f6e')+path('M-15 -7L-8 -12L-1 -15L14 -10L9 -6L2 -2Z',paint('chalk'),'#ae9272')+path('M-12 -5L0 -1L0 11M4 -2L12 -7','none','#fffdf6',1.5)+path('M7 7L10 5M-10 6L-7 7M-6 -8L-4 -9','none','#b4916f',.75));
    pile = scatter('cube',[[57,37,-13],[83,33,14],[106,45,29],[36,56,-29,.9],[64,55,19],[94,62,-23],[114,69,43,.8],[46,78,11],[72,91,-19,.96],[97,84,16],[63,72,25],[80,55,-12,1.08]]);
  } else {
    gradient('ginger','#fff1a9','#ecbf62','#b46b29');
    shape('root',path('M-41 4Q-43 -7 -29 -7Q-32 -22 -18 -20Q-11 -19 -12 -9L1 -11C-2 -26 16 -29 17 -17L15 -9Q24 -4 30 -10C46 -14 47 5 33 7Q32 19 20 16L9 10C1 11 -2 25 -15 18Q-21 15 -18 9Q-39 18 -41 4Z',paint('ginger'),'#8a491c',1.4)+path('M-30 -7Q-22 -4 -18 -9M-29 -12Q-21 -9 -17 -13M-18 9Q-14 4 -16 0M-14 9Q-10 4 -12 1M1 -11Q8 -6 15 -9M3 -15Q7 -12 14 -14M18 10Q13 4 19 -3M22 10Q17 6 21 0M31 -8Q27 1 33 7','none','#ac6929',1.3)+path('M-36 1Q-33 -5 -24 -2M-24 -15L-20 -16M-10 -4L-1 -6M7 -18L10 -20M32 -4L37 -6','none','#fff0ab',2.8));
    shape('round',oval(0,2,18,13,'#bc762e','#875024')+oval(0,0,18,13,paint('gold'),'#965222',1.2)+oval(0,0,15,10,'none','#fff6aa',1.5)+path('M-10 1L-6 -4L2 -6M5 4L11 0','none','#e2aa3e',.8));
    pile = scatter('root',[[72,44,9,1.02],[78,69,-21,1.17]])+scatter('round',[[47,79,-35],[60,89,-23],[86,87,14]]);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 130" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${defs}</defs>${tray}${pile}</svg>`;
}
