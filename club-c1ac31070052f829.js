
// Portraits stylisés, grille de 64 × 64 avec demi-pas pour les contours.
const FILMS=['Gus','Tony','Jesse','Walter','Paulie','Tommy','Jimmy','Lisa','Marge','Homer','Shrek','Michael','Jack Sparrow','Alan','Jordan','Biggie','Tupac','Kyle','Goku','Naruto','Jon Snow','Ivar','Ragnar','PUPUCE','ACE','Spectre Néon'];
const PIXEL_OPTIONS={
  face:['Personnage',FILMS],hair:['Cheveux',['Origine','Ébène','Châtain','Blond','Argent','Cobalt','Prune','Cuivre']],
  eyes:['Iris',['Origine','Noisette','Bleu','Vert','Ambre','Violet']],
  extra:['Détail',['Origine','Lunettes noires','Cicatrice','Diamant','Pansement','Grain de beauté']],
  skin:['Teint',['Origine','Clair','Doré','Cuivré','Foncé']],fit:['Tenue',['Origine','Cobalt','Violette','Émeraude','Bordeaux','Or']]
};
const PIXEL_CAST=FILMS.map((name,i)=>({name,look:{face:i+8,hair:0,eyes:0,extra:0,skin:0,fit:0}}));

function pixelPortrait(look){
 if(look.face===33)return '<img class="avatar portrait-hd" alt="" draggable="false" src="./spectre-neon.webp">';
 if(look.face===32)return aceAvatar(look);
 if(look.face===31)return pupucePortrait(look);
 if(look.face>=28)return northPortrait(look);
 if(look.face===18||look.face>=25)return heroesPortrait(look);
 if(look.face>=19)return starsPortrait(look);
 if(look.face>=15)return springPortrait(look);
 const i=look.face-8,key='p.'+[i,look.hair,look.eyes,look.extra,look.skin,look.fit].join('.');
 if(portraitCache.has(key))return portraitCache.get(key);
 // Logical grid 64 x 64. Half-steps for the contours on profile screens.
 const N=128,a=Array(N*N).fill(null),K='#0d0e1e',W='#ffffff',pearl='#ffe7c2',G='#e1b979';
 let faceLayer=false,featureOffset=0;
 const width=[.835,.865,.848,.86,.933,.884,.861][i],roll=[.044,-.035,.006,-.051,-.077,-.036,.025][i],tilt=[0,-.013,0,0,.03,.004,0][i];
 const coords=d=>typeof d==='string'?d.trim().split(/\s+/).map(Number):d;
 const map=d=>{
   const out=coords(d);
   if(!faceLayer)return out.map(v=>Math.round(2*v));
   const b=[];
   for(let j=0;j < out.length;j+=2){
     const x=out[j]-31.5,y=out[j+1]-30;
     b.push(Math.round(2*(31.5+featureOffset+x*width+y*(tilt-roll))),Math.round(2*(30+y+x*roll)))
   }
   return b
 };
 const stamp=(c,x,y)=>{if(x>=0&&y>=0&&x < N&&y < N)a[N*y+x]=c};
 const dot=(c,x,y)=>{const [u,v]=map([x,y]);stamp(c,u,v);stamp(c,u+1,v);stamp(c,u,v+1);stamp(c,u+1,v+1)};
 const r=(c,x,y,w=1,h=1)=>p(c,[x,y,x+w-.5,y,x+w-.5,y+h-.5,x,y+h-.5]);
 function line(c,b){
   for(let j=2;j < b.length;j+=2){
     const x=b[j-2],y=b[j-1],dx=b[j]-x,dy=b[j+1]-y,n=Math.max(Math.abs(dx),Math.abs(dy))||1;
     for(let q=0;q<=n;q++)stamp(c,Math.round(x+dx*q/n),Math.round(y+dy*q/n));
   }
 }
 function l(c,d){
   const b=map(d);
   line(c,b);line(c,b.map((v,j)=>v+(j%2)))
 }
 function p(c,d){
   const b=map(d),ys=b.filter((_,k)=>k%2);
   for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
     const xs=[];
     for(let j=0,k=b.length-2;j < b.length;k=j,j+=2){
       if((b[j+1]>y)!==(b[k+1]>y))xs.push(b[j]+(y-b[j+1])*(b[k]-b[j])/(b[k+1]-b[j+1]));
     }
     xs.sort((a,b)=>a-b);
     for(let j=0;j+1 < xs.length;j+=2)for(let x=Math.ceil(xs[j]);x<=xs[j+1];x++)stamp(c,x,y)
   }
   line(c,[...b,b[0],b[1]])
 }
 const m=d=>coords(d).map((v,j)=>j%2?v:63-v);
 const duo=(c,d)=>{p(c,d);p(c,m(d))};
 const pairLine=(c,d)=>{l(c,d);l(c,m(d))};
 const [S,M,D,F,L,H]=[
   ['#ffd4ad','#eea480','#bc6a56','#7c3d40','#fff0d4','#ffdfb6'],
   ['#f3b582','#d48760','#aa5947','#713638','#ffe2ad','#ffce94'],
   ['#cc8154','#ad583f','#7c3930','#50262b','#ffbe86','#e89d63'],
   ['#985637','#72392e','#502627','#321c28','#ed9c65','#c77c4a'],
   ['#a96343','#874331','#623032','#351c29','#edb184','#d68b5c'],
   ['#ffc198','#db8667','#99514b','#6f3a43','#fff0db','#ffdcaf'],
   ['#edac83','#c97c61','#985042','#5e2e33','#ffe5c0','#ffc895']
 ][look.skin?look.skin-1:[4,1,5,6,6,1,6][i]];
 const [B,C,A,T]=[
  ['#161522','#272535','#424157','#74788c'],['#211621','#432730','#754337','#b06948'],
  ['#68402d','#b07544','#dfac5d','#fff3b7'],['#494962','#7c839b','#c1ccdc','#f4f4ff'],
  ['#102466','#2441ac','#446cef','#93baff'],['#3c194d','#6d287d','#b54fbe','#ee96ec'],
  ['#581c21','#9a3727','#e66830','#ffb956'],['#47292b','#764637','#a76544','#d0905e']
 ][look.hair?look.hair-1:[0,0,7,1,0,0,0][i]];
 const iris=['#92552b','#5fbbdf','#478f91','#c99439','#9d77ee'][look.eyes?look.eyes-1:[0,0,1,0,0,0,2][i]];
 pixelWear(i,p,r,l,S,D,look.fit);
 for(let x=0;x < N;x++)a[N*(N-1)+x]=a[N*(N-2)+x];
 if(i===2)r(K,25,48,14,6);
 if(i===5)r(K,27,48,9,6);
 // Silhouettes: head size, tilt and gaze are independent of the jacket.
 faceLayer=true;
 duo(K,'14 27 10 26 8 28 9 35 12 39 16 39 18 31');
 duo(D,'14 29 11 28 10 29 11 35 13 37 16 37');
 pairLine(H,'10 32 10 29 12 29 14 31');
 pairLine(F,'12 34 12 32 14 33 14 36');
 const jaw=[
  '13 27 15 38 18 45 26 52 33 53 38 51 46 45 49 37 50 27',
  '12 28 14 38 17 43 23 50 29 53 36 52 44 47 49 40 51 27',
  '12 26 13 36 16 43 24 50 29 52 35 52 40 50 47 43 50 35 51 26',
  '12 27 15 39 18 46 24 51 29 54 35 54 42 50 47 44 50 36 51 27',
  '11 28 12 38 15 45 21 50 27 53 36 53 43 50 49 45 52 38 52 28',
  '12 27 12 37 14 45 18 49 23 51 32 51 39 48 49 41 51 36 51 26',
  '13 26 14 38 17 44 22 50 28 53 35 53 42 50 47 44 50 36 50 26'
 ][i];
 const shape=coords(jaw+' 49 19 43 11 36 8 26 8 18 12 13 19');
 p(K,shape);
 const contour=map(shape);
 for(const dx of [-2,-1,0,1,2])for(const dy of [0,1,2])line(K,contour.map((v,j)=>v+(j%2?dy:dx)));
 const inner=shape.map((n,j)=>j%2?(n>36?n-1:n+1):(n>31?n-1:n+1));
 p(D,inner);
 p(M,inner.map((n,j)=>j%2?(n>40?n-1:n):(n>39?n-2:n)));
 p(S,inner.map((n,j)=>j%2?(n>40?n-2:n):(n>39?n-4:n+1)));
 p(M,'39 13 46 17 48 27 47 33 43 36 40 40 42 44 36 49 31 50 38 45 37 40 33 37 37 33 39 27 43 25 43 20');
 p(D,'45 24 48 25 47 33 43 37 45 33 42 32 44 29');
 p(M,'15 29 18 32 21 34 23 37 20 39 22 44 18 41 15 35');
 p(H,'16 23 18 19 22 17 30 16 25 18 22 22 19 23 17 27');
 p(L,'17 24 18 21 21 20 19 23');
 p(H,'16 33 21 33 25 35 21 35 18 37');
 l(L,'18 33 21 33');
 if(i===4||i===5){p(H,'14 36 15 33 18 36 22 38 18 39 15 38');l(D,'22 39 25 37 27 37');l(M,'23 44 26 47 37 47 40 45')}
 if(i===4){
   line(M,map('23 18 29 18 34 19 39 18'));line(M,map('22 20 27 20 35 21 38 20'));
   pairLine(M,'16 32 19 33 23 33');
 }
 if(i===0||i===3||i===6){
   line(M,map('23 19 26 18 36 18 40 17'));line(M,map('24 21 31 21 35 20 39 20'));
   l(M,'29 22 30 24 30 27');line(D,map('34 22 33 25'));
   pairLine(D,'25 37 23 39 22 42 23 44');pairLine(M,'21 38 20 41 21 43')
 }
 if(i===2){
   p(M,'14 36 18 39 23 45 29 46 32 45 35 46 41 44 48 37 46 42 39 48 35 50 28 50 22 47 18 43');
   p(D,'16 40 22 46 28 49 33 50 40 47 47 40 44 45 36 51 28 51 21 47');
   for(let j=0;j < 12;j++)dot(F,22+j*2,49-Math.round(Math.abs(j-5.5)*.8));
   l('#794034','25 40 28 39 30 39');l('#794034','33 39 36 39 39 40')
 }
 featureOffset=[.4,-.8,0,.6,-.3,-2.2,-.1][i];
 // The expressions follow the reference poses, from the relaxed restaurant
 // owner to the half-lowered, tense look of the man in the black hat.
 const brows=[
 '16.5 26 19.5 24 24 24 28 25.5 28 26 23 25 20 25',
 '16 26 19 24 23 23 28 24.5 28 26 24 25 21 24.5',
 '16 24.5 20 24.5 29 26 29 27 23 26.5 18 25.5',
 '16 25.5 20 24 23 24 28.5 25 29 26.5 23 25.5 18 25.5',
 '15 24.5 20 23 24 23.5 28.5 25 28 26.5 21 25 17 25',
 '15.5 25.5 19 24 22 24 28 24.5 27 26 21 25.5 18 25',
 '16 24 19 23.5 29 25.5 29 27.5 22 26 17.5 25'
 ][i];
 const lid=[
 '18 29 20 27.5 25 27 28 29 25 31 21 31',
 '17 29.5 20 27 24.5 26.5 28 28.5 25 31 21 31',
 '17 28 20 27 27 28 28 29.5 25 31 21 30.5',
 '17 29 19 27.5 26 27.5 28 29 25 30.5 21 30.5',
 '17.5 29 20 27.5 24 27 28 29 25 31.5 20 31',
 '17 29 20 27.5 24.5 27.5 28 29 25 31 21 31',
 '17 28 20 27 26 28 28 29.5 25 31.5 21 31'
 ][i];
 for(let side=0;side<=1;side++){
   const off=i===5&&!side ? .5 : i===1&&side ? -.75 : 0;
   const tr=d=>coords(d).map((v,j)=>j%2?v+off:side?63-v:v);
   const cx=(side?40.5:22.5)+[.25,0,0,0,.5,-.5,0][i],cy=29+off;
   p(M,tr('16 26 21 23 28 26 29 30 27 33 21 33 17 31'));
   p(D,tr('16 26 22 24 29 27 28 30 24 28 19 29 16 28'));
   p(F,tr('18 27 22 26 28 28 24 31 19 30'));
   const arch=tr(brows).map((n,j)=>j%2&&side&&[1,5,6].includes(i)?n-.5:n);
   p(i===2?C:B,arch);
   if(i!==0)line(i===2?C:A,map(arch.slice(0,6)));
   const edge=tr(lid);
   p(K,edge);
   p('#dadff1',edge.map((n,j)=>j%2?n+(n < cy?1:-.5):n+(j===0||j===6?(n>cx?-1:1):0)));
   l(W,tr('19.5 29 21 29 24 29 26 29'));
   p(K,[cx-2.5,cy-1.5,cx+2.5,cy-1.5,cx+2,cy+1,cx+1,cy+2,cx-1,cy+2,cx-2,cy+1]);
   r(iris,cx-1.5,cy-1,3.5,2.5);
   r(K,cx-1,cy-1.5,2.5,2.5);
   l(K,edge.slice(0,8));
   r(W,cx-1.5,cy-.5,1.4,1.15);
   if(i===0||i===4||i===6)line(D,map(tr('20 32 24 32.5 26 31.5')));
   if(i!==2){l(M,tr('17 31 15 32'));l(H,tr('20 33.5 23 33.5'))}
 }
 // Nose bridge, wing, highlight, nostril
 p(M,'31 27 34 28 35 34 37 36 36 38 32 39 28 37 30 35');
 p(H,'30 28 31 30 31 35 34 36 31 37 28 36 30 32');
 l(L,'30 33 30 35 32 35');l(D,'33 31 34 35 36 36 36 37 33 38');
 l(F,'27 36 27 37 29 37 31 38 33 38 35 37 36 37');
 if(i===0||i===4||i===5)pairLine(F,'25 37 26 36 28 37');
 if(i===3){
   p(K,'20 42 23 39 28 38 31 39 35 38 40 39 43 42 42 49 38 53 35 55 28 55 24 52 21 49');
   p(B,'21 43 24 40 30 39 32 40 35 39 40 40 42 42 41 48 35 53 28 53 22 48');
   p(M,'23 43 27 42 35 42 39 43 37 46 34 45 32 44 29 45 26 46 24 45');
   l(C,'25 41 28 40 32 40 36 39.5 39 41');
   l(K,'24 43 29 42 35 42 39 43');l(H,'29 43 34 43');
   l(C,'22 42 25 40 28 40');l(A,'22 44 22 45 24 47');
   p(C,'25 49 28 50 33 49 38 49 36 51 31 52 28 51');
   l(A,'28 49 31 49');l(K,'38 49 40 46 41 44')
 }else{
   const mouths=['24 43 27 42 36 42 39 43','24 42 28 41 35 41 39 40.5','24 42 27 41.5 37 41.5 39 42 35 43 29 43','', '24 43.5 28 42 35 42 39 43.5','23 41.5 27 41.5 35 41 39 40.5 41 39.5','24 42.5 28 41 36 41 39 42 37 43 29 42.5'];
   p(D,'25 42 28 41 33 41 38 42 35 44 29 44');
   l(H,'29 43 34 43');l(K,mouths[i]);line(F,map('29 45 34 45'));l(H,'29 47 33 47');
   if(i===0){l(M,'23 44 24 46 27 48');l(D,'34 46 38 46 40 44')}
   if(i===2){r(K,26,42,12);r(pearl,28,42,7);r(C,29.5,45,5);r(B,30,46,4)}
   if(i===1){
     l(F,'19 30 20 32 20 34 22 37');l(H,'20 30 21 32 21 34 23 37');
     l(D,'39 36 41 38 41 40');l(H,'38 36 40 38 40 40');
     l(D,'32 48 32 49 34 50')
   }
   if(i===5){l(D,'40 37 42 39 42 41');l(F,'38 40 40 39');l(M,'35 35 37 36 39 36')}
   if(i===4) {pairLine(F,'22 39 24 37 26 37');pairLine(D,'20 42 22 40');l(M,'26 48 30 49 35 49 38 48')}
   if(i===6){r(F,41,36,1.5,1.5);l(D,'23 39 22 42 23 45');l(D,'28 44 35 44');l(D,'30 21 31 24');l(H,'32 21 32 25')}
 }
 featureOffset=0;
 // Silhouettes, darks and highlights from the seven photographs
 const cut=[
  '12 28 10 23 10 17 12 13 14 10 17 8 19 6 22 6 24 4 28 4 31 3 35 4 39 4 42 6 45 7 49 10 52 15 53 20 52 26 50 28 48 21 45 16 42 14 37 12 31 13 26 12 20 15 17 18 15 23 14 28',
  '10 30 8 26 7 20 8 17 9 13 12 10 13 8 18 6 21 4 25 4 22 2 28 4 32 3 36 4 35 2 40 4 44 5 48 8 52 12 54 18 55 21 54 26 52 29 51 35 49 32 48 25 44 19 46 23 42 20 40 17 40 20 37 18 34 15 36 21 32 19 30 16 30 20 27 17 20 21 21 19 17 22 15 25 14 31 13 34 12 31',
  '12 30 10 24 11 17 13 13 16 9 20 6 26 4 37 4 43 6 47 9 50 13 52 18 53 24 51 30 49 26 48 19 45 14 41 13 33 15 29 15 23 13 19 14 16 17 15 22 14 28',
  '12 30 11 19 13 15 50 15 52 26 50 32 48 24 45 19 18 19 15 23 14 30',
  '12 31 9 26 8 20 9 16 12 12 15 10 18 7 22 6 27 5 33 6 38 5 42 6 46 8 49 11 52 12 54 16 55 22 54 27 51 31 50 28 47 21 44 16 41 15 37 15 31 15 25 14 21 14 18 15 15 20 14 28',
  '12 32 10 28 9 22 8 17 10 13 12 11 14 8 20 7 23 5 28 4 31 2 36 3 40 2 45 4 49 6 52 9 54 13 53 17 56 21 55 27 52 33 49 35 47 30 46 24 43 19 39 16 34 15 28 16 22 16 18 17 15 19 14 25 13 29',
  '12 29 10 23 10 17 12 12 15 10 16 8 21 6 23 5 26 6 29 4 32 5 36 4 38 5 42 5 47 8 50 11 52 16 53 22 51 29 49 29 47 22 44 17 41 14 38 14 34 15 31 16 27 15 23 14 20 14 16 18 14 24 14 29'
 ][i];
 p(B,cut);l(K,[...coords(cut),...coords(cut).slice(0,2)]);
 if(i===0){
   p(C,'11 23 12 16 17 10 24 7 35 6 41 8 28 9 22 9 17 14 16 16 13 18');
   for(let j=0;j < 10;j++){
     let x=16+j*3,y=6+Math.round(.017*(x-30)**2);
     l(j%3?A:C,[x-1,y+2,x+1,y,x+2,y]);
     if(j%2)l(C,[x,y+5,x+2,y+3,x+4,y+3])
   }
   duo(A,'11 21 13 16 17 14 14 24 12 27');
   pairLine(T,'12 22 12 20 13 18');pairLine(C,'13 28 13 24 15 20');
   l(T,'19 10 21 9 23 9');l(A,'33 8 35 6 38 6');
   pairLine('#a7a5a9','13 22 14 17 16 15')
 }
 if(i===1){
   p(C,'10 18 12 12 19 8 26 7 28 6 36 6 40 8 32 8 36 15 31 11 27 16 27 12 20 17 22 12 15 17 13 16');
   p(C,'39 9 45 9 51 14 51 19 46 15 47 19 42 14');
   l(A,'12 16 15 12 20 10 17 13 24 9');
   l(A,'27 10 31 8 34 9');l(A,'44 11 48 14 49 16');
   l(T,'18 11 21 10');l(T,'30 9 31 9');
   p(K,'11 21 16 17 14 23 12 30 10 26');
   l(C,'16 19 14 24 13 24');l(C,'37 14 39 19 42 21');
   l(C,'24 14 22 17 18 20');l(C,'30 12 31 16 34 19');
   l(B,'33 15 34 19 37 22');l(B,'42 16 45 22 48 24');
   p(K,'23 41 28 41 27 44 15 49 11 48 10 45 13 43');
   p('#79352b','13 45 23 42 26 42 24 44 14 48');
   l('#d37846','15 45 22 43');l('#eeb362','19 44 20 46');
   r('#af7758',12,44,3.5,4);r('#ffc97d',12,44,2.5,3);
   r('#f94729',13,45,2,2);r('#ffee9f',13,45,1.5,1.5);l(pearl,'15 44 16 46 16 47')
 }
 if(i===2){
   p(C,'11 23 12 17 15 12 19 9 27 6 36 6 42 7 48 11 51 17 51 22 48 16 42 13 35 13 31 15 20 12 16 15 13 20');
   p(A,'13 17 16 12 23 9 29 8 34 9 28 10 25 12 21 11 16 14');
   l(T,'18 12 21 10 23 10');pairLine(A,'12 24 12 21 14 18');
   p(S,'15 18 18 13 22 12 28 14 35 14 41 12 46 14 48 19 43 18 39 19 26 18');
   for(let x=14;x < 50;x++){
     const y=Math.round(6+Math.pow((x-32)/7,2));
     if(x%2)dot(B,x,y+2);
     r(x%3?C:A,x,y+4,.5,1);r(x%2?M:A,x,y+5,.5,.5);
   }
   pairLine(D,'25 40 27 39.5 29 39.5');r(B,30,45,4);r(C,29.5,46,5);r(C,30,47,4);
   pairLine(C,'18 42 21 45 26 49 30 50');pairLine(F,'20 41 23 43');
 }
 if(i===3){
   p(K,'10 15 11 9 14 6 20 4 27 3 37 3 44 4 49 6 51 9 53 16');
   p('#252331','12 13 14 8 18 6 24 5 39 5 45 6 39 7 33 7 25 9 19 9 16 11');
   l('#454356','14 8 19 5 27 4 37 4');
   p('#493431','11 12 49 10 51 12 51 15 13 17');
   l('#906855','13 12 28 11 46 11');
   p(K,'1 19 4 16 14 15 31 13 49 13 58 14 62 16 62 18 57 21 50 23 44 20 32 19 20 20 13 24 7 23 2 21');
   p('#272738','4 19 8 17 20 16 36 15 54 15 59 16 45 16 27 17 12 20 6 21');
   l('#59566b','5 17 10 16 22 15 36 14 50 14');
   p(F,'15 23 21 20 43 20 48 22 45 22 39 21 24 22 19 22');
   l(D,'28 21 29 24');l(D,'34 20.5 33 24');l(M,'23 22 27 22')
 }
 if(i===4){
   p(C,'10 22 11 16 15 13 18 9 24 7 32 8 39 7 26 11 21 10 15 16 13 23');
   p(C,'31 10 42 7 48 10 52 15 46 12 41 11 38 13');
   l(A,'17 13 19 10 25 8 31 9 26 9 20 13');l(A,'15 14 18 11 23 10');
   l(A,'38 8 43 9 46 11');l(C,'30 12 36 10 42 12 46 16');
   duo(A,'9 23 10 18 13 15 16 15 13 20 12 27');
   pairLine('#ccc6ba','10 20 11 17 14 16');pairLine(T,'11 25 12 20 14 17')
 }
 if(i===5){
   p(C,'12 17 13 12 19 9 24 7 34 5 40 6 33 8 27 11 30 9 22 10 17 13');
   p(C,'35 11 38 6 43 6 48 10 51 15 42 10 38 11');
   p(C,'10 17 14 13 19 11 16 14 23 11 27 12 17 15 14 18 10 20');
   l(A,'12 16 16 12 23 9 28 9 24 10 19 12');l(A,'27 12 33 9 37 9');
   l(A,'39 5 44 6 48 9 50 13');l(T,'16 12 20 10');
   l(C,'42 12 47 14 50 20 52 21 52 24');
   p(C,'10 19 14 17 13 26 11 23');
   p(C,'48 25 48 19 51 22 53 23 50 24 49 31');
   p(B,'51 31 54 29 53 34 51 37 51 40 48 42 50 36');
   l(A,'33 8 39 5 42 5 45 7');l(A,'49 15 51 18 53 19')
 }
 if(i===6){
   p(C,'12 17 13 12 18 9 28 7 36 7 43 8 48 12 51 17 44 12 39 11 30 14 23 12 16 14');
   for(let j=0;j < 12;j++){
     const x=16+j*2.7;
     const y=8+Math.round(.016*(x-31)**2);
     const sh=.18*(x-30);
     l(A,[x,y+4,x+sh,y+1,x+sh+1,y-1]);l(C,[x-1,y+3,x+sh-1,y]);
     if(j%3!==0)l(T,[x,y+2,x+sh,y]);
   }
   duo(A,'11 19 13 16 19 13 16 18 14 25 13 28');
   pairLine('#b2b7c8','12 21 13 18 15 17');pairLine(T,'13 24 14 20 17 16');
   l(A,'21 10 22 8 25 7');l('#b6bbb9','27 12 26 10 26 8')
 }
 if((i===0||i===3)&&look.extra!==1){
   const rim=i===0?'#341920':'#1f1621',metal=i===0?'#d3aa7f':'#b8885e';
   const glass=i===0?'16 29 19 26 26 26 29 29 29 32 26 35 19 35 16 32 16 29':'14 26 28 26 29 27 29 34 28 35 17 35 15 33 14 26';
   pairLine(rim,glass);pairLine(metal,'17 27 20 26 25 26 28 27');
   pairLine(rim,'11 27 15 29 16 29');pairLine(metal,'12 27 15 28');
   pairLine(pearl,'17 29 18 28 20 28');pairLine(metal,'20 35 25 35');
   if(i===3){pairLine('#2b1923','14 26 28 26 29 27');pairLine('#895d40','15 28 16 33 18 34 25 34');pairLine(K,'28 29 28 34 27 35 17 35');r(C,28,28,8)}
   else {pairLine(G,'16 29 16 32 19 35 25 35 28 33 29 31');pairLine('#fbe8cf','17 32 18 33');pairLine('#cfb390','14 28 16 29')}
   r(rim,29,28,6);r(metal,30,27,4);dot(W,17,28);dot(W,43,26);
   l(W,'17 31 19 29');l(pearl,'17 32 18 31');l(pearl,'43 34 45 32');
 }
 if(look.extra===1){
   duo(K,'11 27 18 26 28 27 31 28 29 34 26 36 19 36 15 33 14 29 11 29');
   duo('#312c63','16 28 29 28 27 34 19 34');duo('#7776d6','17 31 21 28 25 28 19 33');
   pairLine(W,'19 30 21 28');r(K,29,28,6,2)
 }
 if(look.extra===2){l('#ab3d39','44 21 42 26');l('#ab3d39','40 33 38 38');l(H,'41 33 39 38')}
 if(look.extra===3){
   r(K,11,36,5,4);r('#40baff',12,36,3,3);r(W,12,36,2,2);
   l(W,'11 36 14 36');l(W,'12 35 12 38')
 }
 if(look.extra===4){p('#a55730','37 38 45 34 46 37 38 41');p(pearl,'37 37 45 33 46 36 38 40');l('#e29359','41 36 42 38');dot('#b06d49',39,38);dot('#b06d49',44,35)}
 if(look.extra===5)r(F,19,36,2,2);
 // Tiny rim lights and tailoring details connect the sprites to the Club logo.
 faceLayer=false;
 if(i!==2 && i!==3) {
   l('#f3f4ff','18 53 21 51');
   l('#e6f4ff','19 53 20.5 53');
   if(i===1||i===5){
     p('#ffffff','49 57 49.5 58.5 51 59 49.5 59.5 49 61 48.5 59.5 47 59 48.5 58.5');
   }
 }
 // Two half-steps of white keyline keep the outline on dark felt.
 const paths=new Map();
 let previous=new Map();
 function rect(span){
   const {c,x,y,w,h}=span;
   paths.set(c,(paths.get(c)||'')+'M'+x+' '+y+'h'+w+'v'+h+'H'+x+'z');
 }
 for(let y=0;y < N;y++){
   const row=new Map();let last=null,start=0;
   for(let x=0;x<=N;x++){
     const n=y*N+x;
     let c=x===N?null:a[n];
     if(x < N&&!c&&(a[n+1]||a[n-1]||a[n+N]||a[n-N]||a[n+2]||a[n-2]||a[n+N*2]||a[n-N*2]||a[n-N-1]||a[n+N+1]||a[n-N+1]||a[n+N-1]))c=W;
     if(c!==last){
       if(last){
         const span=previous.get(start);
         if(span&&span.c===last&&span.w===x-start){span.h++;previous.delete(start);row.set(start,span)}
         else row.set(start,{c:last,x:start,y,w:x-start,h:1})
       }
       last=c;start=x
     }
   }
   previous.forEach(rect);previous=row
 }
 previous.forEach(rect);
 const svg='<svg class="avatar pixel" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" shape-rendering="crispEdges">'+Array.from(paths,([c,d])=>'<path fill="'+c+'" d="'+d+'"/>').join('')+'</svg>';
 if(portraitCache.size>=48)portraitCache.delete(portraitCache.keys().next().value);
 portraitCache.set(key,svg);return svg
}


;

// Les identifiants des personnages sont persistants, leur ordre d'affichage est libre.
const CAST=PIXEL_CAST,portraitCache=new Map();
const castById=new Map(CAST.map(entry=>[entry.look.face,entry]));
const defaultFace=11;
function castFace(id){
  // Correspondance visuelle des anciens profils, sans réécriture des comptes.
  if(Number.isInteger(id)&&id>=0&&id < 8)return [11,9,10,8,13,12,14,17][id];
  return castById.has(id)?id:defaultFace
}
function currentLook(look){
  const face=castFace(look?.face),result={...castById.get(face).look};
  if(face===look?.face){
    for(const [key,[,choices]] of Object.entries(PIXEL_OPTIONS)){
      const n=look[key];
      if(key!=='face'&&Number.isInteger(n)&&n>=0&&n < choices.length)result[key]=n;
    }
  }
  return result
}
function portrait(look){return pixelPortrait(currentLook(look))}


;

// Byte-mode QR, ISO/IEC 18004 version 7-L, mask 0. No data leaves this page.
function inviteMatrix(url) {
  const size=45, bytes=Array.from(new TextEncoder().encode(url));
  if(bytes.length>154)return null;
  let bits=[];
  function append(n,len){for(let i=len-1;i>=0;i--)bits.push((n>>>i)&1)}
  append(4,4);append(bytes.length,8);bytes.forEach(b=>append(b,8));append(0,4);
  const words=[];
  for(let i=0;i < bits.length;i+=8)words.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));
  for(let j=0;words.length<156;j++)words.push(j%2?17:236);
  const mul=(x,y)=>{let r=0;for(;y;y>>>=1){if(y&1)r^=x;x=(x*2)^((x&128)?285:0)}return r};
  let gen=[1],pow=1;
  for(let i=0;i < 20;i++){gen.push(0);for(let j=i+1;j>0;j--)gen[j]^=mul(gen[j-1],pow);pow=mul(pow,2)}
  function block(start){
    const data=words.slice(start,start+78),r=data.concat(Array(20).fill(0));
    for(let i=0;i < 78;i++){const f=r[i];for(let j=0;j<=20;j++)r[i+j]^=mul(f,gen[j])}
    return data.concat(r.slice(78))
  }
  bits=[];
  const a=block(0),b=block(78);
  for(let i=0;i < 98;i++){append(a[i],8);append(b[i],8)}
  const m=Array.from({length:size},()=>Array(size).fill(-1));
  function put(x,y,v){if(x>=0&&x < size&&y>=0&&y < size)m[y][x]=Number(v)}
  for(const [x,y] of [[3,3],[41,3],[3,41]])for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const d=Math.max(Math.abs(i),Math.abs(j));put(x+i,y+j,d!==4&&d!==2)
  }
  for(const x of [6,22,38])for(const y of [6,22,38])if(m[y][x]<0)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)put(x+i,y+j,Math.max(Math.abs(i),Math.abs(j))!==1);
  for(let i=8;i<37;i++){if(m[i][6]<0)put(6,i,1-i%2);if(m[6][i]<0)put(i,6,1-i%2)}
  for(let i=0;i<18;i++){
    const v=(0x7c94>>i)&1,x=34+i%3,y=Math.floor(i/3);put(x,y,v);put(y,x,v)
  }
  for(let i=0;i<15;i++){
    const v=(0x77c4>>i)&1;
    put(8,i<6?i:i<8?i+1:30+i,v);
    put(i<8?44-i:i===8?7:14-i,8,v)
  }
  put(8,37,1);
  let p=0,up=true;
  for(let right=size-1;right>0;right-=2){
    if(right===6)right--;
    for(let k=0;k < size;k++){
      const y=up?size-k-1:k;
      for(let x=right;x>right-2;x--)if(m[y][x]<0)put(x,y,bits[p++]^((x+y)%2===0?1:0))
    }
    up=!up
  }
  return m;
}
function qrGraphic(url){
  const matrix=inviteMatrix(url);
  if(!matrix)return '';
  let d='';
  matrix.forEach((row,y)=>row.forEach((bit,x)=>{if(bit)d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}));
  return '<svg class="qr" role="img" aria-label="QR code de la table" viewBox="0 0 53 53" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="53" height="53" fill="white"/><path fill="#111111" d="'+d+'"/></svg>';
}


;

// Jetons illustrés. Les montants exacts sont toujours indiqués en chiffres.
const palettes=[
  [1000,'#ffb438','#ab5111','#ffe69a'],[500,'#ae63ff','#5122a6','#e7c2ff'],
  [100,'#387efc','#153588','#90dcff'],[25,'#1ad3b1','#026a64','#a0ffe1'],
  [5,'#ff506f','#a71f4a','#ffb8be'],[1,'#e5e9fb','#515577','#fff']
];
// Lettrage du logo psc.svg, sans le pictogramme ni la ligne de base.
const chipLetters="M82 0H132L143 11V40L132 51H106V72H82ZM106 18V34H117L120 31V21L117 18ZM159 0H200L210 10V24H187V19L185 17H173L171 19V24L174 27L199 32L210 43V61L199 72H157L146 61V47H170V53L172 55H185L187 53V48L184 45L158 40L147 29V11ZM225 0H263L274 11V30H251V21L248 18H240L237 21V51L240 54H248L251 51V42H274V61L263 72H225L214 61V11Z";
// Les jetons circulent entre plusieurs calques. Chaque SVG est autonome,
// sans référence fragmentaire ni identifiant à réécrire lors d’une copie.
function pscCeramic([unit,base,deep,light],tilt,depth=12){
  const edge=unit===1?'#182040':'#fffaf2';
  const h=Math.round(depth/tilt*10)/10;
  return `<g transform="scale(1 ${tilt})">
    <path d="M-47 0v${h}a47 47 0 0 0 94 0V0Z" fill="${deep}" stroke="#080f24" stroke-width="2.8"/>
    <path d="M-46 9V${9+h}A47 47 0 0 0-40 ${25+h}V25ZM-25 39V${39+h}A47 47 0 0 0-11 ${46+h}V46ZM11 46V${46+h}A47 47 0 0 0 25 ${39+h}V39ZM40 25V${25+h}A47 47 0 0 0 46 ${9+h}V9Z" fill="${edge}" opacity=".72"/>
    <path d="M-47 0v${h}a47 47 0 0 0 94 0V0a47 47 0 0 1-94 0" fill="#060a23" opacity=".19"/>
    <path d="M-47 0v${h}q0 17 10 29V25ZM47 0v${h}q0 17-10 29V25Z" fill="#08101e" opacity=".26"/>
    <path d="M-32 ${34+h}Q-23 ${43+h}-6 ${46+h}V39L-32 19Z" fill="#fff" opacity=".18"/>
    <circle r="47.7" fill="${base}" stroke="#0a1125" stroke-width="1.7"/>
    <circle r="41.7" fill="none" stroke="${edge}" stroke-width="12" stroke-dasharray="14.7 18.052" stroke-dashoffset="-9.026"/>
    <circle r="41.7" fill="none" stroke="${deep}" stroke-width="12" stroke-dasharray="2.25 30.502" stroke-dashoffset="-5.5"/>
    <path d="M-47 0A47 47 0 0 0 47 0A50 50 0 0 1-47 0Z" fill="${deep}" opacity=".42"/>
    <path d="M-47 0A47 47 0 0 1 43-19Q-20-17-47 0" fill="#fff" opacity=".12"/>
    <circle r="47.1" fill="none" stroke="${light}" stroke-width="1.6"/>
    <circle r="35.6" fill="${deep}" stroke="${light}" stroke-width="2"/>
    <circle r="32.5" fill="#090f23" fill-opacity=".72" stroke="#ffe0a6" stroke-width="1.4"/>
    <path d="M-31 6A31.6 31.6 0 0 1 27-16Q0-8-31 6" fill="${light}" opacity=".14"/>
    <path d="M-30-10Q-4-29 26-18A31.6 31.6 0 0 0-30-10" fill="#fff" opacity=".09"/>
    <path d="M-38-25A45.4 45.4 0 0 1 12-44" fill="none" stroke="#fff" stroke-width="2.5" opacity=".74" stroke-linecap="round"/>
    <g transform="rotate(-5)">
      <path d="M-16-18Q0-27 16-18M-16 18Q0 27 16 18" fill="none" stroke="${light}" stroke-width="2" opacity=".83"/>
      <path d="${chipLetters}" transform="scale(.296 .34) translate(-170 -36) skewX(-12)" fill="#fff" fill-rule="evenodd"/>
    </g>
  </g>`
}
function disc(color,tilt=.84){
  const t=Math.max(.45,Math.min(.95,tilt)),h=Math.min(14,96-96*t);
  return `<svg class="jeton" aria-hidden="true" viewBox="0 0 100 100"><g transform="translate(50 ${50-h/2})">${pscCeramic(color,t,h)}</g></svg>`
}
const coin=n=>disc(palettes.find(c=>n>=c[0])||palettes[5]);
// La face supérieure est identique à celle du jeton animé. Les rangées
// inférieures n'affichent que la tranche, avec un décalage des inserts.
function stackArt(rows,x,y,scale){
  const n=rows.length;
  let art=`<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cy="23" cx="1" rx="48" ry="25" fill="#020315" opacity=".52"/>`;
  for(let i=0;i<n-1;i++){
    const [unit,base,deep,light]=rows[i],edge=unit===1?'#152046':'#f8f2ed';
    const rim=i%2?'M-42 14l9 8v14l-9-8zM-14 28l15 2v14l-15-2zM21 27l13-6v14l-13 6zM45 10l2-8v14l-2 8z':'M-47 4l4 9v14l-4-9zM-30 23l14 5v14l-14-5zM4 30l15-3v14l-15 3zM37 18l8-8v14l-8 8z';
    art+=`<g transform="translate(${i%2?1:-1} ${-14*i})">
      <path d="M-47 -4V14a47 30 0 0 0 94 0V-4Z" fill="${base}" stroke="#0a1125" stroke-width="2.5"/>
      <path d="${rim}" fill="${edge}"/>
      <path d="M-47 0q1 14 15 21v14q-15-8-15-21ZM25 25q22-9 22-25v14q0 17-22 25Z" fill="${deep}" opacity=".57"/>
      <path d="M-47 14a47 30 0 0 0 94 0" fill="none" stroke="#070921" stroke-width="2.5"/>
      <path d="M-30 25q10 5 18 5v11q-13-3-18-6Z" fill="${light}" opacity=".26"/>
      <path d="M-39 19Q-7 39 30 25" stroke="${light}" fill="none" stroke-width="1.7" opacity=".58"/>
    </g>`
  }
  return art+`<g transform="translate(0 ${-14*(n-1)})">${pscCeramic(rows[n-1],.66,14)}</g></g>`
}
function pile(n,compact=false){
  // Créer de la monnaie pour éviter un jeton isolé à 100, 500 ou 1 000.
  // Les piles sont condensées pour les gros pots. Le total écrit fait foi.
  const groups=[];
  let rest=Math.max(0,Math.floor(n));
  for(let i=0;i<palettes.length;i++){
    const color=palettes[i],unit=color[0];
    let qty=Math.floor(rest/unit);
    if(qty&&i<5){
      const scarce=groups.length===0?qty<4&&rest%unit<2*palettes[i+1][0]:qty===1&&groups[0].length<3;
      if(scarce)qty--
    }
    if(!qty)continue;
    groups.push(Array(Math.min(qty,6)).fill(color));
    rest-=qty*unit;
    if(groups.length===2||!rest)break
  }
  if(groups.length===1&&groups[0][0][0]>1&&groups[0].length>=4){
    const stack=groups[0],value=stack[0][0];
    const change=palettes[palettes.indexOf(stack[0])+1];
    stack.pop();
    groups.push(Array(value/change[0]).fill(change))
  }
  let out='';
  if(groups.length){
    const [a,b=[]]=groups;
    if((compact&&n<1000)||!b.length){
      const rows=b.slice(-3).concat(a.slice(b.length?-3:-4)).slice(-4);
      out=stackArt(rows,53,49,.73)
    }else{
      const primary=a.length>=b.length?a:b,secondary=primary===a?b:a;
      out=stackArt(primary.slice(-4),35,53,.69);
      out+=stackArt(secondary.slice(-3),78,58,.55)
    }
  }
  return `<svg class="pile" viewBox="0 0 106 84" aria-hidden="true">${out}</svg>`
}


;

// PSC · Les deux jetons de prestige. Aucun identifiant SVG partagé entre les copies.
function legendChip(tier){
  const boss=tier.at===1000;
  const [base,shade,rim,edge,bright,jewel,glow]=boss
    ?['#14111d','#4b1b10','#cc7924','#ffd45c','#fffaaf','#ec1244','#ff8294']
    :['#482093','#261546','#93ace2','#cfecff','#ffffff','#a341fb','#e2a8ff'];
  const name=tier.title||tier.name;
  const facet=(angle)=>`<g transform="rotate(${angle})">
    <path d="M-9-46L-6-35L0-33L6-35L9-46Z" fill="${rim}"/>
    <path d="M-9-46L0-43L9-46Q0-48-9-46M-9-46L-6-35L-4-40Z" fill="${bright}"/>
    <path d="M9-46L6-35L4-40Z" fill="${shade}"/>
    <path d="M-5-40L0-44L5-40L0-36Z" fill="${jewel}" stroke="${bright}" stroke-width=".8"/>
    <path d="M-5-40L0-44V-40L5-40L0-36V-40Z" fill="${glow}"/>
  </g>`;
  const logo=(dy,col)=>`<path fill="${col}" fill-rule="evenodd" d="${chipLetters}" transform="translate(2 ${dy}) scale(.28 .3) translate(-178 -36) skewX(-12)"/>`;
  return `<svg class="club-chip legend-chip ${boss?'parrain':'imperial'}" role="img" aria-label="${name}" viewBox="0 0 100 104" width="22" height="22" xmlns="http://www.w3.org/2000/svg"><title>${name}</title>
   <g transform="translate(50 48) scale(1 .96)">
    <path d="M-48 0V8a48 48 0 0 0 96 0V0Z" fill="${shade}" stroke="#060d23" stroke-width="2"/>
    <path d="M-47 7v9l3 11v-9zm12 26v9l10 8v-9zm27 12v10l16 0V45zm33-4v9l10-8v-9zm19-23v9l3-11V7Z" fill="${rim}"/>
    <circle r="48" fill="${base}" stroke="#090921" stroke-width="2"/>
    <circle r="47" fill="none" stroke="${edge}" stroke-width="2"/>
    <circle r="40.8" fill="none" stroke="${edge}" stroke-dasharray="1 3" stroke-width="6" opacity=".58"/>
    ${Array.from({length:8},(_,i)=>facet(45*i)).join('')}
    <circle r="34" fill="${shade}" stroke="${edge}" stroke-width="2.4"/>
    <circle r="31.6" fill="${boss?'#100e17':'#471989'}" stroke="${rim}"/>
    <path d="M-31 6A31.5 31.5 0 0 1 30-10Q-3-7-31 6" fill="${boss?'#77655a':'#d191ff'}" opacity=".29"/>
    <path d="M-44-13A46 46 0 0 1 10-45M15 44Q31 39 40 24" fill="none" stroke="${bright}" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M-17-23L-9-17L-8-22L-5-18L0-29L5-18L8-22L9-17L17-23L13-13H-13Z" fill="${edge}" stroke="${bright}"/>
    <path d="M-3-18L0-23L3-18L0-14Z" fill="${jewel}"/>
    ${logo(2.1,shade)}${logo(.2,boss?edge:bright)}
    <path d="M-25 13Q-18 25-7 24L-16 20L-12 20ZM25 13Q18 25 7 24L16 20L12 20Z" fill="${edge}"/>
    <path d="M-8 19L-4 15H4L8 19L0 28Z" fill="${jewel}" stroke="${bright}" stroke-width="1.2"/>
    <path d="M-8 19L-4 15H4L-3 19L0 28L3 19Z" fill="${glow}"/>
    ${boss?'<path d="M-24-11L-22-20L-20-15L-15-13L-20-10L-22-6ZM24-11L22-20L20-15L15-13L20-10L22-6Z" fill="#fcbb43"/>':''}
    <path class="legend-star" d="M24-35L29-34L31-43L33-34L41-32L33-30L31-22L29-30L21-32Z" fill="white"/>
   </g>
  </svg>`
}

// Les cinq écrins reprennent le jeton du profil, en augmentant l'éclat à chaque palier.
const chipScenes={
  5:   {style:'bronze',sparks:7},
  20:  {style:'silver',sparks:12},
  50:  {style:'gold',sparks:18},
  200: {style:'high',sparks:25},
  1000:{style:'boss',sparks:34}
};
function legendHalo(at){
  if(at<50)return '';
  const boss=at===1000;
  const jewel=at===50?'#f68d0f':boss?'#ff174f':'#a653ff';
  const count=at===50?8:boss?16:12;
  const gem=i=>`<g transform="rotate(${i*360/count})">
    <path d="M0-94L-4-86L0-78L4-86Z" fill="${jewel}" stroke="var(--ore)" stroke-width="1.2"/>
    <path d="M0-93L-3-86H0V-79L3-86H0Z" fill="white" opacity=".8"/>
  </g>`;
  return `<svg class="legend-gems" aria-hidden="true" viewBox="-100 -100 200 200">
    ${at>50?'<circle r="86" fill="none" stroke="var(--ore)" stroke-width=".8" opacity=".6"/>':''}
    ${Array.from({length:count},(_,i)=>gem(i)).join('')}
  </svg>${boss?`<svg aria-hidden="true" class="legend-crown" viewBox="0 0 84 44">
    <path d="M4 10L24 21L26 11L33 17L42 2L51 17L58 11L60 21L80 10L71 40H13Z" fill="#ffc346" stroke="#fff1bc" stroke-width="2"/>
    <path d="M5 11L20 30L23 22L33 27L42 4L51 27L61 21L64 30L79 11L69 36H15Z" fill="#a55313"/>
    <path d="M11 33H73L70 41H14Z" fill="var(--ore)"/>
    <path d="M42 13L50 22L42 31L34 22Z" fill="#e40639" stroke="white"/><path d="M42 15L36 22H42Z" fill="#ffb5c5"/>
  </svg>`:''}`
}
function celebrateLegend(tier,preview=false){
  if(!tier||typeof document==='undefined'||!document.createElement||document.querySelector('.legend-show'))return;
  const scene=chipScenes[tier.at];
  if(!scene)return;
  const prestige=tier.at>50;
  const threshold=(preview&&member&&!canWearChip(member,tier)?fmt(clubProgress(member))+' / ':'')+fmt(tier.at)+' points club'+(preview&&typeof winGate==='function'?' · '+winGate(tier)+' victoires minimum':'');
  const panel=document.createElement('dialog'),previous=document.activeElement;
  panel.className='legend-show legend-'+scene.style;
  panel.setAttribute('aria-label',(preview?'Aperçu du jeton ':'Jeton débloqué ')+tier.name);
  panel.setAttribute('aria-modal','true');
  panel.innerHTML=`<article>
    <div class="legend-caption">${preview?(prestige?'Jeton de prestige':'Jeton du club'):'Jeton débloqué'}</div>
    <div class="legend-stage">
      <div class="legend-orbit" aria-hidden="true"></div>
      ${legendHalo(tier.at)}
      <div class="legend-dust" aria-hidden="true">${Array.from({length:scene.sparks},(_,i)=>`<i style="--spin:${i*137}deg;--delay:${(i*41)%470}ms;--dist:${118+(i*29)%80}px"></i>`).join('')}</div>
      <div class="legend-face">${awardBadge(tier)}</div>
    </div>
    <h2>${tier.name}</h2>
    <p>${preview&&chipGift(member,tier)?'Offert par le club':threshold}</p>
    <button type="button" autofocus>${preview?'Retour':'Continuer'}</button>
  </article>`;
  const button=panel.querySelector('button');
  let timer;
  function dismissLegend(){
    clearTimeout(timer);
    document.removeEventListener('keydown',keys,true);
    if(panel.open&&panel.close)panel.close();
    panel.remove();
    if(previous?.isConnected)previous.focus?.({preventScroll:true})
  }
  function keys(e){
    if(e.key==='Escape'||e.key==='Tab'){
      e.preventDefault();e.stopPropagation();
      if(e.key==='Escape')dismissLegend();else button.focus()
    }
  }
  document.addEventListener('keydown',keys,true);
  panel.addEventListener('click',dismissLegend);
  panel.addEventListener('cancel',e=>{e.preventDefault();dismissLegend()});
  document.body.appendChild(panel);
  if(panel.showModal)panel.showModal();else panel.setAttribute('open','');
  button.focus({preventScroll:true});
  if(!preview){
    timer=setTimeout(dismissLegend,6800);
    if(typeof sound!=='undefined'&&sound&&typeof salonAudio!=='undefined')salonAudio.play('win')
  }
}


;

// Le palmarès est propre au compte. Aucun jeton de collection n'entre en jeu.
const clubTiers=[
  {at:5,title:'Jeton de bronze',name:'Bronze',metal:[5,'#dc8143','#853f23','#ffd3a0']},
  {at:20,title:'Jeton d’argent',name:'Argent',metal:[20,'#b9d1ef','#546587','#edfaff']},
  {at:50,title:'Jeton d’or',name:'Or',metal:[50,'#ffc237','#a45a0c','#fff0ad']}
];
const legendTiers=[
  {at:200,title:'Diamant',name:'Diamant'},
  {at:1000,title:'Le Parrain',name:'Le Parrain'}
];
const allTiers=clubTiers.concat(legendTiers);
const clubProgress=p=>(p?.stats?.wins||0)+(p?.arcPoints||0);
const winGate=t=>({5:3,20:10,50:25,200:100,1000:500})[t.at];
const earnedChip=(p,t)=>(p?.retained||0)>=t.at||(clubProgress(p)>=t.at&&(p?.stats?.wins||0)>=winGate(t));
const tierRatio=(p,t)=>Math.min(1,clubProgress(p)/t.at,(p?.stats?.wins||0)/winGate(t));
const tierRemaining=(p,t)=>{
  const pts=Math.max(0,t.at-clubProgress(p)),wins=Math.max(0,winGate(t)-(p?.stats?.wins||0));
  return 'Encore '+[pts&&countText(pts,'point')+' club',wins&&fmt(wins)+' vict.'].filter(Boolean).join(' + ')
};
const tierLabel=(p,t)=>chipGift(p,t)?'Offert par le club':(p?.retained||0)>=t.at?'Acquis':fmt(t.at)+' pts · '+fmt(winGate(t))+' vict.';
// Le club peut offrir un jeton sans modifier les paliers gagnés.
const chipGift=(p,t)=>(p?.gift===t.at||(t.at===1000&&p?.parrain===true))&&!earnedChip(p,t);
const canWearChip=(p,t)=>earnedChip(p,t)||chipGift(p,t);
function awardBadge(tier){
  if(tier.at>50)return legendChip(tier);
  return '<svg class="club-chip" width="22" height="22" aria-label="'+tier.title+'" role="img" viewBox="0 0 100 104"><title>'+tier.title+'</title><g transform="translate(50 48)">'+pscCeramic(tier.metal,.96,8)+'</g></svg>'
}
function tierFor(p){
  const choice=allTiers.find(t=>t.at===p?.chip&&canWearChip(p,t));
  // L'absence de choix inclut les cadeaux. Zéro demande le meilleur palier gagné.
  return choice||allTiers.filter(t=>p?.chip===0?earnedChip(p,t):canWearChip(p,t)).pop()
}
function clubChip(p){
  const tier=tierFor(p);
  return tier?awardBadge(tier):''
}
function chipTone(t){
  return t?.metal?.[1]||(t?.at===1000?'#ffbf57':t?'#c297ff':'#a7b6fc')
}
function profileMedal(p,friend=false){
  const t=tierFor(p);
  if(!t)return '<span class="profile-medal-slot"></span>';
  const badge=`<span class="medal-glint">${awardBadge(t)}</span>`;
  const content=friend?badge+'<b>'+t.name+'</b>':
    `<button type="button" aria-label="${t.title} · Voir mes jetons" data-cmd="club-awards">${badge}</button>`;
  return `<span class="profile-medal-slot" style="--alloy:${chipTone(t)}">${content}</span>`
}
function refreshMedal(){
  if(mode!=='profile'||!member)return;
  const shelf=$('.club-shelf');
  if(shelf)shelf.outerHTML=clubShelf()
}
function clubShelf(){
  const active=tierFor(member),next=allTiers.find(t=>!canWearChip(member,t));
  const gift=active&&chipGift(member,active);
  const tier=active||next,n=clubProgress(member);
  const caption=gift?'Offert par le club':active?'Jeton porté':'Prochain jeton';
  const progress=next?fmt(Math.min(n,next.at))+' / '+fmt(next.at)+' pts club · '+fmt(Math.min(member.stats.wins,winGate(next)))+' / '+winGate(next)+' vict.':'Collection complète';
  const locked=!active;
  return `<button type="button" class="club-shelf" data-cmd="club-awards" aria-haspopup="dialog" data-metal="${tier.at}" style="--alloy:${chipTone(tier)}">
    <span class="chip-jewel${locked?' is-locked':''}" aria-hidden="true">${awardBadge(tier)}</span>
    <span class="chip-info"><small class="chip-caption">${caption}</small>
      <strong>${tier.name}</strong><small>${progress}</small>
      <span class="chip-progress" aria-hidden="true"><i style="width:${next?100*tierRatio(member,next):100}%"></i></span>
    </span>${ico('right')}</button>`
}
function medalCases(shop=false){
  const active=tierFor(member);
  return '<div class="club-cases">'+(shop?allTiers:clubTiers).map(t=>{
    const locked=!canWearChip(member,t),selected=t===active;
    const label=tierLabel(member,t);
    const wear=shop?'':'<button type="button" class="prestige-wear" data-cmd="equip-'+t.at+'" aria-pressed="'+selected+'" '+(locked?'disabled':'')+' aria-label="'+
      (locked?'Verrouillé':selected?'Affiché':'Afficher')+' · '+t.title+'">'+(locked?ico('lock')+'Bloqué':selected?ico('check')+'Affiché':'Afficher')+'</button>';
    return '<div class="club-medal" style="--metal:'+(t.metal?.[3]||chipTone(t))+';--tone:'+(t.metal?.[1]||chipTone(t))+'">'+
      '<button type="button" class="medal-look" data-cmd="legend-'+t.at+'" aria-haspopup="dialog" aria-label="Aperçu · '+t.title+' · '+label+'">'+
      awardBadge(t)+'<strong>'+t.name+'</strong><small>'+label+'</small><span>Aperçu '+ico('right')+'</span></button>'+wear+'</div>'
  }).join('')+'</div>'
}
function prestigeCases(shop=false){
  const active=tierFor(member);
  return '<div class="psc-prestige">'+legendTiers.map(t=>{
    const locked=!canWearChip(member,t),selected=t===active;
    const label=tierLabel(member,t);
    const wear=shop||locked?'':'<button class="prestige-wear" data-cmd="equip-'+t.at+'" aria-pressed="'+selected+'">'+(selected?ico('check')+'Affiché':'Afficher')+'</button>';
    return '<div class="prestige-slot"><button type="button" class="prestige-look" aria-haspopup="dialog" data-cmd="legend-'+t.at+'" aria-label="Aperçu de '+t.name+' · '+label+'">'+
      legendChip(t)+'<strong>'+t.name+'</strong><small>'+label+'</small><span>'+(locked?ico('lock'):'')+'Aperçu '+ico('right')+'</span></button>'+wear+'</div>'
  }).join('')+'</div>'
}
function awardsDialog(){
  if(!member)return;
  const active=tierFor(member),next=allTiers.find(t=>!canWearChip(member,t));
  const n=clubProgress(member);
  const title=next?tierRemaining(member,next)+' pour '+(next.at>50?next.name:'le '+next.title.toLowerCase()):'Collection complète';
  show('<section class="club-awards"><h2 id="dialog-title">Jetons du club</h2>'+
    '<div class="club-meter"><strong>'+fmt(n)+'</strong> '+(next?'/ '+fmt(next.at)+' ':'')+'points club'+
    '<small>'+countText(member.stats.wins,'victoire')+' au poker + '+countText(member.arcPoints||0,'point')+' via l’arcade</small>'+
    (next?'<progress aria-label="Progression vers '+next.title+'" value="'+tierRatio(member,next)+'" max="1"></progress>':'<progress aria-label="Collection complète" value="1" max="1"></progress>')+'<p>'+title+'</p></div>'+
    medalCases()+prestigeCases()+
    (active?'<button class="club-auto" data-cmd="equip-0" aria-pressed="'+(member.chip===0||(!member.chip&&earnedChip(member,active)))+'">'+ico('check')+(earnedChip(member,clubTiers[0])?'Afficher mon plus haut palier':'Retirer le jeton')+'</button>':'')+
    '<p class="legend">Chaque tournoi gagné rapporte 1 point club. Dans la boutique, 1 000 points arcade valent 1 point club. Il faut aussi le minimum de victoires multijoueur indiqué sur chaque jeton.</p></section>','club-awards')
}
function awardAction(cmd){
  if(cmd==='club-awards'){awardsDialog();return true}
  if(cmd.startsWith('legend-')){
    const tier=allTiers.find(t=>t.at===Number(cmd.slice(7)));
    if(tier&&(sheet==='club-awards'||sheet==='rush'))celebrateLegend(tier,true);
    return true
  }
  if(!cmd.startsWith('equip-'))return false;
  const chip=Number(cmd.slice(6));
  if(!member||sheet!=='club-awards'||(chip!==0&&!allTiers.some(t=>t.at===chip&&canWearChip(member,t))))return true;
  account('chooseChip',{chip},r=>{
    if(!r.profile)return;
    accept(r.profile);
    refreshMedal();
    if(mode==='ranking'){
      const me=rankRows.find(v=>v.me);
      if(me){if(member.chip==null)delete me.chip;else me.chip=member.chip}
      leaders()
    }
    if(sheet==='club-awards')awardsDialog()
  });
  return true
}
// Une seule lecture du profil à la fin du tournoi, même si plusieurs
// réponses réseau annoncent la fin. L'annonce attend le retour hors du jeu.
let earnedTitle='';
function refreshCareer(){
  if(!member)return;
  const owner=token,old={stats:member.stats,arcPoints:member.arcPoints,retained:member.retained};
  request({op:'profile',token:owner}).then(r=>{
    if(token!==owner||!member||!r.profile)return;
    member.arcPoints=r.profile.arcPoints||0;
    member.stats=r.profile.stats;
    const unlocked=allTiers.filter(t=>!earnedChip(old,t)&&earnedChip(member,t));
    if(unlocked.length)earnedTitle=unlocked[unlocked.length-1].title;
    refreshMedal();
    if(mode==='home'&&$('.who .home-chip'))$('.who .home-chip').innerHTML=clubChip(member);
    announceAward()
  }).catch(()=>{})
}
function announceAward(){
  if(earnedTitle&&member&&mode!=='table'&&!sheet){
    const tier=allTiers.find(t=>t.title===earnedTitle);
    if(tier)celebrateLegend(tier);
    else toast(earnedTitle+' débloqué !');
    earnedTitle=''
  }
}


;

// Poker Social Club · interface commune et vestiaire
const mark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 102" fill="#fff" role="img" aria-label="Poker Social Club">
  <g transform="translate(16 1) skewX(-12)" fill-rule="evenodd">
    <path d="M37 0C31 9 0 27 0 44C0 61 19 70 33 55Q32 65 21 72H53Q42 65 41 55C55 70 74 61 74 44C74 27 43 9 37 0ZM37 18C36 33 32 37 19 39C32 41 36 45 37 58C38 45 42 41 55 39C42 37 38 33 37 18Z"/>
    <path d="M82 0H132L143 11V40L132 51H106V72H82ZM106 18V34H117L120 31V21L117 18Z"/>
    <path d="M159 0H200L210 10V24H187V19L185 17H173L171 19V24L174 27L199 32L210 43V61L199 72H157L146 61V47H170V53L172 55H185L187 53V48L184 45L158 40L147 29V11Z"/>
    <path d="M225 0H263L274 11V30H251V21L248 18H240L237 21V51L240 54H248L251 51V42H274V61L263 72H225L214 61V11Z"/>
  </g>
  <g transform="translate(4 85)" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="miter">
    <path d="M0 17V0H8Q12 0 12 4.2T8 8.5H0"/>
    <path d="M24 0H26Q31 0 31 5V10Q31 15 26 15H24Q19 15 19 10V5Q19 0 24 0Z"/>
    <path d="M38-2V17M50-1L38 10M44 5L51 16"/>
    <path d="M69 0H58V15H69M58 7.5H68"/>
    <path d="M76 17V0H84Q88 0 88 4T84 8H76M83 8L89 16"/>
    <path d="M116 4Q116 0 111 0H109Q104 0 104 3.5Q104 6.5 110 7.5T116 11.5Q116 15 111 15H109Q104 15 104 11"/>
    <path d="M128 0H130Q135 0 135 5V10Q135 15 130 15H128Q123 15 123 10V5Q123 0 128 0Z"/>
    <path d="M154 5Q154 0 149 0H147Q142 0 142 5V10Q142 15 147 15H149Q154 15 154 10"/>
    <path d="M161-2V17"/>
    <path d="M167 16.3L173 0H176L182 16.3M169 11H180"/>
    <path d="M188-2V15H199"/>
    <path d="M226 5Q226 0 221 0H219Q214 0 214 5V10Q214 15 219 15H221Q226 15 226 10"/>
    <path d="M233-2V15H244"/>
    <path d="M250-2V10Q250 15 255 15H257Q262 15 262 10V-2"/>
    <path d="M269 0H277Q281 0 281 3.75T277 7.5Q282 7.5 282 11.25T277 15H269ZM269 7.5H277"/>
  </g>
</svg>`;
const clubIcons={
  gear:'<path stroke-width="1.8" d="M19.8 10.1 22.4 10.4 22.4 13.6 19.8 13.9 18.9 16.1 20.5 18.2 18.2 20.5 16.1 18.9 13.9 19.8 13.6 22.4 10.4 22.4 10.1 19.8 7.9 18.9 5.8 20.5 3.5 18.2 5.1 16.1 4.2 13.9 1.6 13.6 1.6 10.4 4.2 10.1 5.1 7.9 3.5 5.8 5.8 3.5 7.9 5.1 10.1 4.2 10.4 1.6 13.6 1.6 13.9 4.2 16.1 5.1 18.2 3.5 20.5 5.8 18.9 7.9Z"/><circle cx="12" cy="12" r="3.4"/>',
  saved:'<path d="M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-4.5L5 21Z"/>',
  profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',
  cup:'<path d="M6 4h12v5c0 10-12 10-12 0V4ZM6 6H2q0 7 6 7m10-7h4q0 7-6 7m-4 3v5m-4 0h8"/>',
  cards:'<g transform="rotate(15 14 13)"><rect x="7" y="4" width="13" height="17" rx="2"/><path d="m13.5 9-2.5 3.5 2.5 3.5 2.5-3.5Z"/></g><path d="M8 3 3 4a1.5 1.5 0 0 0-1 2l1.5 9"/>',
  edit:'<path d="m4 15 12-12 5 5-12 12-6 1zM14 5l5 5"/>',
  key:'<circle cx="16" cy="8" r="5.5"/><path d="m12 12-9 9m2-2 3 3m0-6 2 2"/>',
  left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
  arrow:'<path d="M4 12h16M13 5l7 7-7 7"/>',
  stats:'<path d="M4 19v-5m6 5V9m6 10V4m5 15v-7"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3" d="M8 8h.1M16 8h.1M8 16h.1M16 16h.1M12 12h.1"/>'
};
let pendingSetup=null,member=null,preset=defaultFace,draft={},rankRows=[],sortBy='wins',unmount=null;
let guestStyle=null;
// Les flèches d’accueil changent seulement le personnage de la session invitée.
const savedFace=()=>castFace(Number(read('preset')||defaultFace));
const principalLook=()=>currentLook(member?.look||guestStyle||castById.get(savedFace()).look);
const myLook=()=>currentLook(member?.look||(guestStyle?.face===preset?guestStyle:castById.get(preset).look));
function rememberStyle(){
  guestStyle={...draft};preset=draft.face;
  save('preset',String(preset));save('appearance',JSON.stringify(guestStyle))
}
function initLook(){
  preset=savedFace();guestStyle=null;
  try{
    const g=JSON.parse(read('appearance'));
    if(g?.face===preset)guestStyle=currentLook(g);
  }catch{}
}
function avatar(i){return portrait(state?.looks?.[i]||CAST[i%CAST.length].look)}
function clearModel(){
  if(unmount)try{unmount()}catch{}
  unmount=null;
}
// Les deux portraits issus du studio conservent leurs détails en grand dans
// le profil. Le navigateur décode directement l’illustration d’origine quand
// il n’y a aucune couleur ou aucun accessoire à superposer.
function largePortrait(look){
  const ace=look.face===32&&typeof acePortrait==='string'&&acePortrait.length>100;
  const pupuce=look.face===31&&typeof pupuceHD==='string'&&pupuceHD.length>100;
  if((ace||pupuce)&&!(look.hair||look.eyes||look.extra||look.skin||look.fit)){
    return '<img class="avatar portrait-hd" alt="" draggable="false" src="'+(ace?acePortrait:pupuceHD)+'">'
  }
  return pupuce?pupucePortrait(look,true):portrait(look)
}
// Optional renderer provided by the art team. No player or table data is passed.
function dress(look){
  clearModel();
  const slot=$('[data-character]');if(!slot)return;
  const markup=largePortrait(look);
  slot.innerHTML=markup;
  slot.classList.remove('model');
  const api=window.PSC3D;if(!api?.mount)return;
  try{
    const mount=document.createElement('span');slot.appendChild(mount);
    unmount=api.mount(mount,{...look})||null;
    slot.classList.add('model');
  }catch{slot.classList.remove('model');slot.innerHTML=markup}
}
function clubHeader(){
  return `<header><div class="sig">${mark}</div><div class="controls">${socialBell()}${soundButton()}${ib('help','help','Règles du jeu')}${mode==='home'?'<button class="ib home-store" data-cmd="boutique" aria-label="Boutique"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h16l1 13H3zM8 11V7a4 4 0 0 1 8 0v4"/></svg><span>Boutique</span></button>':''}</div></header>`
}
function nav(){
  return `<nav aria-label="Club">${[['home','cards','Jouer'],['friends','people','Amis'],['ranking','cup','Classement'],['profile','profile','Profil']].map(([key,icon,label])=>`<button data-cmd="${key}" ${mode===key?'aria-current="page"':''}>${ico(icon)}${label}</button>`).join('')}</nav>`
}
function fromSetup(){
  const data=new FormData($('#setup'));
  pendingSetup={create:sheet==='create',code:String(data.get('code')||''),stack:+data.get('stack'),pace:data.get('pace')};
  if(!member)save('name',String(data.get('name')||'').trim());
  editProfile(myLook())
}
function resumeSetup(){
  if(!pendingSetup)return;
  const p=pendingSetup;pendingSetup=null;
  setup(p.create,p.code,p)
}
function dismiss(){
  if(sheet==='rush'){pscRush.back();return}
  const resume=mode==='home'&&['keys','backup'].includes(sheet);
  hide();if(resume)resumeSetup()
}
function home(){
  if(state?.solo)soloPoker.stop();
  chatStop();mode='home';
  if(typeof stopSalon==='function')stopSalon();
  hide();state=null;checking=0;epoch++;clearTimeout(refresh);unreachable=false;
  root.className='club home';
  root.innerHTML=`${clubHeader()}
  <div class="welcome">
    <div class="poster">
      <div class="art">
        <h1 aria-label="Poker Social Club"><span>POKER</span><em>SOCIAL CLUB</em></h1>
        <div class="orbit"></div><div class="orbit second"></div>
        <div class="ace black" aria-hidden="true">A<b>♠</b><i>♠</i></div><div class="ace white" aria-hidden="true">A<b>♥</b><i>♥</i></div>
        <button class="star" data-cmd="profile" aria-label="Personnaliser mon personnage"><span data-character></span></button>
        <div class="floating left">${disc(palettes[2],.70)}</div><div class="floating right">${disc(palettes[1],.78)}</div>
        <span aria-hidden="true" class="spark s1"></span><span aria-hidden="true" class="spark s2"></span><span aria-hidden="true" class="spark s3"></span>
      </div>
      <div class="selector">${member?'':ib('prev','left','Personnage précédent')}<button class="who" data-cmd="profile">${member?'<i class="home-chip">'+clubChip(member)+'</i>':''}<span>${esc(member?.name||castById.get(preset).name)}</span>${ico('edit')}</button>${member?'':ib('next','right','Personnage suivant')}</div>
    </div>
    <div class="home-actions">
      <div class="eyebrow edition">Texas Hold’em <i></i> 2 à 6 joueurs</div>
      <h2>À toi de jouer</h2>
      ${restore?`<button class="primary" data-cmd="resume">${ico('cards')}Reprendre · ${esc(restore)}</button>`:''}
      <button class="${restore?'secondary':'primary'}" data-cmd="create">${ico('plus')}Créer une table</button>
      <button class="secondary" data-cmd="join">${ico('people')}Rejoindre une table</button>
      ${typeof pscRush==='object'?pscRush.button():''}
      <div class="account-strip">${!member?`<button class="auth-link" data-cmd="login">${ico('profile')}Connexion</button>`:!member.handle?`<button class="auth-link" data-cmd="keys">${ico('key')}Choisir mon identifiant</button>`:'<p class="note">'+ico('lock')+' Tables privées <i></i> Jetons fictifs</p>'}<span class="install-zone">${typeof pscDevice==="object"?pscDevice.button():""}</span></div>
    </div>
  </div>${nav()}`;
  dress(myLook());announceAward();
  if(typeof pscSocial==='object')pscSocial.homeGifts?.();
}
function changeHero(delta){
  if(member)return;
  const index=CAST.indexOf(castById.get(preset));
  preset=CAST[(index+delta+CAST.length)%CAST.length].look.face;
  $('.who span').textContent=castById.get(preset).name;dress(myLook());
}
function statStrip(stats){
  return `<div class="stats">${[['wins','Tournois gagnés'],['won','Mains gagnées'],['pot','Pot record']].map(([k,label])=>`<span><b>${k==="pot"&&stats[k]?pile(stats[k]):""}${fmt(stats[k])}</b>${label}</span>`).join('')}</div>`;
}
function rosterControls(){
  return `<div class="cast-nav"><button type="button" aria-label="Personnages précédents" data-cmd="cast-back">${ico('left')}</button>
      <span id="cast-name"></span><button type="button" aria-label="Personnages suivants" data-cmd="cast-forward">${ico('right')}</button></div><div class="cast" role="group" aria-label="Personnages">${CAST.map(({name,look})=>
    `<button type="button" aria-label="${name}" title="${name}" data-cmd="cast-${look.face}">${portrait(look)}</button>`).join('')}</div>`
}
function appearanceControls(){
  return Object.entries(PIXEL_OPTIONS).map(([k,[label,choices]])=>{
    const options=k==='face'?CAST.map(({name,look})=>[name,look.face]):choices.map((name,i)=>[name,i]);
    return `<label>${label}<select name="${k}" aria-label="${label}">${options.map(([name,id])=>`<option value="${id}">${name}</option>`).join('')}</select>${ico('right')}</label>`
  }).join('')
}
function changeCast(id){
  const entry=castById.get(id);
  if(!entry)return;
  draft={...entry.look};paint()
}
// Six private favorites. Only the active portrait is visible to other seats.
const locker=(()=>{
  const pack=({face,hair,eyes,extra,skin,fit})=>[face,hair,eyes,extra,skin,fit];
  const unpack=([face,hair,eyes,extra,skin,fit])=>currentLook({face,hair,eyes,extra,skin,fit});
  const same=(a,b)=>a.every((v,i)=>v===b[i]);
  function readAll(){
    if(member)return member.wardrobe||[];
    try{
      const saved=JSON.parse(read('wardrobe')||'[]');
      if(Array.isArray(saved))return saved.slice(0,6).filter(a=>Array.isArray(a)&&a.length===6&&same(a,pack(unpack(a))));
    }catch{}
    return []
  }
  const name=t=>castById.get(t[0]).name;
  const label=()=>`${ico('saved')}<span>Mes avatars</span><b>${readAll().length}</b>`;
  function button(){
    return `<button type="button" class="vault-open" data-cmd="vault" aria-label="Mes avatars" aria-haspopup="dialog">${label()}</button>`
  }
  let list=[];
  function open(edit=false,message=''){
    list=readAll();
    const saved=list.some(t=>same(t,pack(draft))),full=list.length===6;
    const hint=!member?'Sur cet appareil. Crée un compte pour les retrouver ailleurs.':'Ta sélection est privée et liée à ton compte.';
    const cta=saved?ico('check')+'Déjà enregistré':full?ico('edit')+'Remplacer un avatar':ico('plus')+'Garder cet avatar';
    const tiles=list.map((t,i)=>`<button data-cmd="vault-${edit?'edit':'use'}-${i}" aria-label="${edit?'Gérer':'Choisir'} ${name(t)} · ${i+1}" class="vault-tile${same(t,pack(draft))?' chosen':''}">
        ${portrait(unpack(t))}<strong>${name(t)}</strong>${edit?ico('edit'):''}</button>`).join('');
    show(`<div class="vault"><h2 id="dialog-title">Mes avatars <span>${list.length}/6</span></h2>
      <div class="vault-current">${portrait(draft)}<div>
        <strong>${castById.get(draft.face).name}</strong>
        <button class="primary" data-cmd="${full?'vault-manage':'vault-add'}" ${saved||edit?'disabled':''}>${cta}</button>
      </div></div>
      ${message?`<p class="vault-info" role="status">${esc(message)}</p>`:''}
      ${list.length?`<div class="vault-bar"><span>${edit?'Sélectionne un avatar à modifier':'Choisis ton avatar'}</span>
        <button data-cmd="${edit?'vault':'vault-manage'}">${edit?'Retour':'Gérer'}</button></div>
        <div class="vault-grid">${tiles}</div>`:'<p>Personnalise un avatar, puis garde-le ici avec tous ses détails.</p>'}
      <small>${hint}</small>
    </div>`,'vault')
  }
  function manage(i){
    const target=list[i],other=list.some(t=>same(t,pack(draft)));
    if(!target)return;
    show(`<div class="vault"><h2 id="dialog-title">Modifier un avatar</h2>
      <div class="vault-compare">
        <div>${portrait(unpack(target))}${name(target)} · ${i+1}</div>
        ${other?'':ico('arrow')+`<div>${portrait(draft)}${castById.get(draft.face).name}</div>`}
      </div>
      <p>${other?'Pour le remplacer, crée une nouvelle apparence dans ton profil.':'Le remplacement écrasera cette sauvegarde avec l’apparence de ton éditeur.'}</p>
      ${other?'':`<button class="primary" data-cmd="vault-replace-${i}">Confirmer le remplacement</button>`}
      <button class="danger" data-cmd="vault-remove-${i}">Supprimer de mes avatars</button>
      <button class="secondary" data-cmd="vault">Annuler</button></div>`,'vault-edit')
  }
  function persist(next,status){
    function done(conflict=false){
      $('.vault-open').innerHTML=label();
      open(false,conflict?'Tes avatars ont changé ailleurs. Vérifie ta sélection et réessaie.':status)
    }
    if(member)return account('saveWardrobe',{before:list,wardrobe:next},r=>{
      accept(r.profile);done(r.conflict)
    });
    if(JSON.stringify(readAll())!==JSON.stringify(list))return done(true);
    const value=JSON.stringify(next);
    save('wardrobe',value);
    try{if(localStorage.getItem('rc.wardrobe')===value)return done()}catch{}
    status='Stockage indisponible. Crée un compte avant de fermer cette page.';done()
  }
  function command(cmd){
    if(mode!=='profile')return;
    if(cmd==='vault')return open();
    if(!['vault','vault-edit'].includes(sheet))return;
    if(cmd==='vault-manage')return open(true);
    const [,op,index]=cmd.split('-'),i=Number(index),t=pack(draft);
    if(op==='use'&&list[i]){
      draft=unpack(list[i]);hide();paint();
      $('.vault-open').focus({preventScroll:true});
      return toast('Aperçu de l’avatar. Confirme pour le choisir comme principal.')
    }
    if(op==='edit')return manage(i);
    if(op==='remove'&&list[i]&&sheet==='vault-edit')
      return persist(list.filter((_,k)=>k!==i),'Avatar retiré de ta sélection.');
    if(list.some(x=>same(x,t)))return;
    if(op==='replace'&&list[i]&&sheet==='vault-edit')
      return persist(list.map((x,k)=>k===i?t:x),'Avatar remplacé.');
    if(op==='add'&&list.length<6)return persist([...list,t],'Avatar enregistré.')
  }
  return {button,command,readAll}
})();
function profileAccount(){
  const label=member?'Mon compte':'Connexion';
  return `<button class="text-btn profile-account" type="button" data-cmd="${member?'keys':'login'}" aria-label="${label}" title="${label}">${ico('key')}<span>${label}</span></button>`
}
function profileView(){
  mode='profile';root.className='club profile vanity';hide();draft=principalLook();
  root.innerHTML=`${clubHeader()}<section class="editor" aria-label="Mon profil">
    <div class="visual">
      <div class="face-stage"><span data-character></span></div>
      ${member?clubShelf():''}
    </div>
    <div class="details">
      <div class="vanity-identity">
        <h2>${esc(member?.name||read('name')||'Invité')}</h2>
      </div>
      <div class="vanity-actions">
        <button type="button" class="vanity-gear" data-cmd="look-edit">${ico('gear')}Personnaliser</button>
        ${profileAccount()}
      </div>
      ${member?'':`<button class="primary" data-cmd="look-register">${ico('plus')}Créer mon compte</button>`}
    </div>
  </section>${nav()}`;
  dress(draft)
}
function editProfile(look=principalLook()){
  mode='profile';root.className='club profile';hide();draft=look;
  root.innerHTML=`${clubHeader()}<form class="editor" id="editor">
    <div class="visual">
    <div class="face-stage">
      <span data-character></span>${ib('mix','dice','Apparence aléatoire')}
      ${locker.button()}
    </div>
    <div class="roster-controls">${rosterControls()}</div>
    </div>
    <div class="details">
      <div class="line"><button type="button" class="vanity-back" data-cmd="look-back">${ico('left')}Mon profil</button>${profileAccount()}</div>
      ${member?clubShelf():''}
      <label class="field nick"><input ${member?'required':''} type="text" name="name" aria-label="Ton pseudo" value="${esc(member?.name||read('name')||'')}" maxlength="14" placeholder="Ton pseudo" autocomplete="nickname">${ico('edit')}</label>
      <div class="parts">${appearanceControls()}</div>
      <button class="primary" type="button" data-cmd="look-main">${ico('check')}Définir comme avatar principal</button>
      ${member?`<p class="note">Tes modifications s’appliquent à la prochaine table.</p>`:`<button class="text-btn vanity-register" type="submit">${ico('plus')}Créer mon compte</button>`}
    </div></form>${nav()}`;
  const form=$('#editor');form.querySelector('.face-stage button').type='button';
  form.onchange=e=>{
    const {name,value}=e.target;
    if(name==='face')changeCast(Number(value));
    else if(PIXEL_OPTIONS[name]){draft[name]=Number(value);paint()}
  };
  form.onsubmit=e=>{
    e.preventDefault();
    if(member)return choosePrincipal();
    const name=form.elements.namedItem('name').value.trim();
    return authForm('register',name,{...draft})
  };
  paint()
}
function choosePrincipal(){
  const name=$('#editor').elements.namedItem('name').value.trim();
  const done=()=>{
    if(pendingSetup){home();resumeSetup()}
    else profileView();
    toast('Avatar principal enregistré.')
  };
  if(!member){
    save('name',name);rememberStyle();return done()
  }
  if(!name)return toast('Choisis ton pseudo.');
  return account('saveProfile',{name,look:{...draft}},result=>{
    accept(result.profile);done()
  })
}
function paint(){
  dress(draft);
  for(const k of Object.keys(PIXEL_OPTIONS))$('#editor').elements.namedItem(k).value=draft[k];
  const scroll=$('.cast');
  const current=castById.get(draft.face);
  $('#cast-name').textContent=current.name+' · '+(CAST.indexOf(current)+1)+' / '+CAST.length;
  document.querySelectorAll('.cast button').forEach((b,i)=>{
    const selected=draft.face===CAST[i]?.look.face;
    b.setAttribute('aria-pressed',String(selected));
    if(selected&&scroll?.clientWidth){
      if(b.offsetLeft<scroll.scrollLeft||b.offsetLeft+b.offsetWidth>scroll.scrollLeft+scroll.clientWidth)
        scroll.scrollLeft=Math.max(0,b.offsetLeft-scroll.clientWidth/2+b.offsetWidth/2)
    }
  })
}
function accept(p){
  if(typeof clubGift143==='object')clubGift143.sync(p);
  member=p;save('member',p?'1':'');if(p)save('name',p.name)
}
async function account(op,args,success){
  if(busy)return;
  busy=true;document.body.classList.add('waiting');
  try{
    const result=await request({op,token,...args});
    if(result?.type==='expired'&&!args.token)expireDevice();else if(result?.error)toast(result.error);else success(result);
  }catch{toast('Connexion impossible. Réessaie.')}
  finally{busy=false;document.body.classList.remove('waiting')}
}
function backupKey(){
  return 'PSC-'+btoa(String.fromCharCode(...token.match(/../g).map(x=>parseInt(x,16)))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
}
function legacyKeys(first=false){
  show(`<h2 id="dialog-title">${first?'Bienvenue au club':'Mon compte'}</h2>
    <p>Ton compte est lié à ce navigateur. Garde ta clé personnelle dans ton gestionnaire de mots de passe pour te reconnecter sur un autre appareil.</p>
    <p><b>Ne la partage jamais.</b> Elle donne accès à ton compte. Seul le code de table est destiné à tes amis.</p>
    <button class="primary" data-cmd="backup">${ico('copy')}Copier ma clé</button>
    ${first?'<button class="secondary gap" data-cmd="close">Jouer</button>':'<button class="secondary gap" data-cmd="logout">Se déconnecter</button><button class="danger" data-cmd="delete">Supprimer mon compte</button>'}`,'keys')
}
function legacyLogin(){
  show(`<h2 id="dialog-title">Connexion</h2>
  <p>Utilise ta clé PSC une dernière fois pour choisir un identifiant et garder tes résultats.</p>
  <form id="login"><label class="field">Clé de compte<input type="password" name="key" autocomplete="current-password" required placeholder="PSC-…" autocapitalize="off" spellcheck="false"></label>
  <button class="primary" type="submit">Me connecter</button></form>`,'login');
  $('#login').onsubmit=e=>{
    e.preventDefault();const v=new FormData(e.target).get('key').trim();
    if(!/^PSC-[a-zA-Z0-9_-]{43}$/.test(v))return toast('Vérifie ta clé de compte.');
    const secret=hex(Array.from(atob(v.slice(4).replaceAll('-','+').replaceAll('_','/')+'='),c=>c.charCodeAt(0)));
    account('profile',{token:secret},r=>{
      if(!r.profile)return toast('Compte introuvable. Vérifie ta clé.');
      if(token!==secret){restore='';save('room','')}
      token=secret;save('seat',token);accept(r.profile);home();authOpen()
    })
  }
}
let rankTab='friends',rankHistory=[],rankLimit=10,rankDetails=false;
const rankSorts={wins:'Tournois gagnés',won:'Mains gagnées',pot:'Pot record'};
const rankTabs={friends:'Entre amis',history:'Historique',stats:'Mes stats'};
const rankRate=(w,n)=>n?Math.round(w/n*100)+' %':'—';
const netText=n=>(n>0?'+':n<0?'−':'')+fmt(Math.abs(n));
const netTag=n=>`<b class="rk-net ${n>0?'plus':n<0?'minus':''}">${netText(n)}</b>`;
const countText=(n,label)=>fmt(n)+' '+label+(n===1?'':'s');
let rankPeriod='all',rankSize='all';
const rankPeriodNames={all:'Depuis toujours',week:'Cette semaine'};
const rankSizeNames={all:'Toutes les tables',heads:'Duels',group:'3 à 6 joueurs'};
const rankEmpty={games:0,wins:0,hands:0,won:0,pot:0};
function rankSplit(){
  if(rankPeriod==='week')return {all:'week',heads:'weekHeads',group:'weekGroup'}[rankSize];
  return rankSize==='all'?'':rankSize
}
function rankNumbers(r){
  const key=rankSplit();
  return key?r.splits?.[key]||rankEmpty:r.stats
}
function rankFilters(){
  const controls=(prefix,active,labels,short)=>Object.entries(labels).map(([k,label])=>
    `<button data-cmd="${prefix}-${k}" aria-label="${label}" aria-pressed="${active===k}">${short[k]}</button>`
  ).join('');
  return `<div class="rk-filters">
    <div role="group" aria-label="Période">${controls('period',rankPeriod,rankPeriodNames,{all:'Toujours',week:'Semaine'})}</div>
    <div role="group" aria-label="Nombre de joueurs">${controls('size',rankSize,rankSizeNames,{all:'Tous',heads:'Duels',group:'3+'})}</div>
  </div>`
}
function rankTier(p){return typeof tierFor==='function'?tierFor(p):null}
function rankLabel(p){
  const t=rankTier(p);
  return t?`<span class="rk-metal" data-metal="${t.at}">${t.name}</span>`:''
}
function rankToken(p){
  const t=rankTier(p),chip=typeof clubChip==='function'?clubChip(p):'';
  return chip?`<span class="rk-chip" data-metal="${t?.at||0}" title="${t?.title||'Jeton du club'}">${chip}</span>`:''
}
function rankForm(r){
  const series=String(r?.form||'').replace(/[^VD]/g,'').slice(0,5).split('').reverse();
  if(!series.length)return '';
  const label=series.map(x=>x==='V'?'victoire':'défaite').join(', ');
  const streak=Math.abs(r.streak||0);
  const title=label+(streak>1?' · '+countText(streak,r.streak>0?'victoire':'défaite')+' de suite':'');
  return `<span class="rk-recent" role="img" aria-label="${title}" title="${title}">${series.map(x=>`<i class="${x}">${x}</i>`).join('')}${streak>1?`<span>${fmt(streak)} ${r.streak>0?'V':'D'}</span>`:''}</span>`
}
function rivalryName(p){
  const n=p?.rivalry?.games||0;
  return n>=10?'Le Classico':n>=5?'Rivaux':''
}
function rivalryCard(p){
  const r=p?.rivalry,title=rivalryName(p);
  if(!title)return '';
  const who=r.streak>0?'Tu':esc(p.name);
  const streak=Math.abs(r.streak||0);
  const note=streak>1?who+(r.streak>0?' restes':' reste')+' sur '+countText(streak,'victoire'):
    !streak?'':r.streak>0?'Tu as gagné le dernier duel':who+' a gagné le dernier duel';
  return `<section class="rk-series${r.games>=10?' classic':''}" aria-label="${title}">
    <div class="rk-series-title"><strong>${title}</strong><span>${countText(r.games,'duel')}</span></div>
    <div class="rk-vs"><span>Toi</span><strong>${fmt(r.me)} <i>–</i> ${fmt(r.them)}</strong><span>${esc(p.name)}</span></div>
    <div class="rk-trend"><span>${note}</span>${rankForm(r)}</div>
  </section>`
}
function ranking(){
  hide();clearModel();mode='ranking';root.className='club ranking';
  rankRows=[];rankHistory=[];rankDetails=false;rankTab='friends';rankLimit=10;sortBy='wins';rankPeriod='all';rankSize='all';
  root.innerHTML=`${clubHeader()}<div class="ranks"><div class="rk-head"><h2>Classement</h2>${member?`<button class="rk-refresh" data-cmd="ranking" aria-label="Actualiser le classement"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6v5h-5m-11 7v-5h5m11-2a8 8 0 0 0-14-4m-2 6a8 8 0 0 0 14 4"/></svg></button>`:''}</div><div id="leaders"></div></div>${nav()}`;
  if(!member){
    $('#leaders').innerHTML=`<div class="empty">${portrait(myLook())}<h3>Qui mène la partie ?</h3><p>Crée ton compte pour garder tes résultats, revoir tes tournois et te comparer aux amis que tu as affrontés.</p><button class="primary" data-cmd="profile">Créer mon compte</button><button class="text-btn" data-cmd="login">Me connecter</button></div>`;return
  }
  $('#leaders').innerHTML='<p class="legend" role="status">Chargement du classement…</p>';
  let loaded=false;
  account('ranking',{},r=>{
    const me=r.rows.find(v=>v.me);
    if(!me){accept(null);home();toast('Ce compte n’existe plus.');return}
    accept(me);
    rankRows=r.rows.map((v,i)=>({...v,duel:r.duels?.[i]}));
    rankHistory=r.history||[];
    if(!rankRows.some(r=>r.stats.wins))sortBy='won';
    leaders();loaded=true
  }).finally(()=>{
    if(!loaded&&mode==='ranking')$('#leaders').innerHTML='<button data-cmd="ranking" class="secondary">Réessayer</button>'
  })
}
function leaders(keepFocus){
  if(!member||mode!=='ranking')return;
  if(keepFocus&&/^(period|size|sort)-/.test(keepFocus))rankDetails=true;
  rankRows.sort((a,b)=>{
    const x=rankNumbers(a),y=rankNumbers(b);
    return y[sortBy]-x[sortBy]||y.wins-x.wins||y.won-x.won||y.pot-x.pot||a.name.localeCompare(b.name)
  });
  const buttons=Object.entries(rankTabs).map(([k,label])=>`<button aria-pressed="${rankTab===k}" data-cmd="tab-${k}">${label}</button>`).join('');
  $('#leaders').innerHTML=`<div class="rk-tabs" role="group" aria-label="Résultats">${buttons}</div>${rankTab==='friends'?friendsBoard():rankTab==='history'?historyBoard():statsBoard()}`;
  if(keepFocus)$('#leaders').querySelector(`[data-cmd="${keepFocus}"]`)?.focus({preventScroll:true})
}
function friendsBoard(){
  if(rankRows.length===1)return `<div class="empty">${portrait(member.look)}<h3>Qui vas-tu défier ?</h3><p>Tes amis qui ont un compte apparaîtront ici dès votre première main ensemble.</p><button class="primary" data-cmd="home">${ico('cards')}Jouer avec mes amis</button></div>`;
  const details=`<button class="rk-switch" data-cmd="rank-details" aria-expanded="${rankDetails}">${rankDetails?ico('left')+'Podium':`Détails ${ico('right')}`}</button>`;
  const split=rankSplit(),rows=split?rankRows.filter(r=>rankNumbers(r).games):rankRows;
  if(!rows.length)return details+rankFilters()+`<div class="rk-zero">${ico('cards')}<h3>Aucun tournoi terminé</h3><p>${rankPeriodNames[rankPeriod]} · ${rankSizeNames[rankSize]}</p><button class="secondary" data-cmd="friends">Défier un ami</button></div>`;
  const title=rankSorts[sortBy],score=r=>rankNumbers(r)[sortBy];
  const short={wins:'Tournois',won:'Mains',pot:'Pot record'};
  if(!rankDetails){
    const podium=rows.slice(0,3).map(r=>{
      const place=rows.findIndex(v=>score(v)===score(r))+1;
      const label=sortBy==='pot'?'jetons':sortBy==='wins'?'victoire':'main';
      return `<button class="rk-step" data-cmd="duel-${rankRows.indexOf(r)}" data-place="${place}" aria-label="${esc(r.name)} · ${title} · ${fmt(score(r))}${rankTier(r)?' · '+rankTier(r).title:''}">
        <span class="rk-bust">${place===1&&score(r)?crown:''}${portrait(r.look)}${rankToken(r)}</span>
        <span class="rk-block"><i>${place}</i><strong>${esc(r.name)}</strong>${rankLabel(r)}<b>${fmt(score(r))}</b><small>${label}${label!=='jetons'&&score(r)!==1?'s':''}</small></span></button>`
    }).join('');
    const tail=rows.slice(3,rankLimit),mine=rows.find(r=>r.me);
    if(mine&&rows.indexOf(mine)>=rankLimit)tail.push(mine);
    const rest=tail.map(r=>{
      const i=rows.indexOf(r),place=rows.findIndex(v=>score(v)===score(r))+1;
      return `<button class="rk-row rk-compact${r.me?' rk-me':''}${i>=rankLimit?' rk-pinned':''}" data-cmd="duel-${rankRows.indexOf(r)}">
        <span class="rk-person"><small>${place}</small>${portrait(r.look)}<span class="rk-identity"><strong>${esc(r.name)}${r.me?' · toi':''}</strong>${rankLabel(r)}</span>${rankToken(r)}</span>
        <b>${fmt(score(r))}</b>${ico('right')}</button>`
    }).join('');
    return `<div class="rk-friends">
      <div class="rk-tools"><strong>${ico(sortBy==='wins'?'cup':'cards')}${title}</strong>${details}</div>
      <section class="rk-stage" aria-label="Podium"><div class="rk-steps ${rows.length<=2?'two':''}">${podium}</div></section>
      ${rest}
      ${rows.length>rankLimit?'<button class="text-btn" data-cmd="rank-more">Voir la suite</button>':''}
      <p class="rk-help">Touche un ami pour voir votre face-à-face.</p></div>`
  }
  const head=Object.entries(short).map(([k,v])=>`<button data-cmd="sort-${k}" aria-label="${rankSorts[k]}" aria-pressed="${sortBy===k}">${v}${sortBy===k?ico('right'):''}</button>`).join('');
  let place=0;
  const list=rows.slice(0,rankLimit).map((r,i)=>{
    const stats=rankNumbers(r);
    const form=rankForm(split?stats:r);
    if(!i||score(r)!==score(rows[i-1]))place=i+1;
    return `<button class="rk-row rk-grid${r.me?' rk-me':''}" data-cmd="duel-${rankRows.indexOf(r)}">
      <span class="rk-person"><small>${place}</small><span class="rk-mini">${portrait(r.look)}${rankToken(r)}</span><span class="rk-name"><strong>${esc(r.name)}${r.me?' · toi':''}</strong>${form}</span></span>
      ${Object.keys(short).map(k=>`<span class="${sortBy===k?'rk-selected':''}">${fmt(stats[k])}</span>`).join('')}${ico('right')}</button>`
  }).join('');
  const caption=rankPeriod==='week'?'Depuis lundi · Heure de Paris':rankPeriodNames.all;
  return `<div class="rk-tools">${details}<strong>${countText(rows.length,'joueur')}</strong></div>`+rankFilters()+`<div class="rk-friends">
    <section class="rk-board" aria-label="Classement entre amis"><div class="rk-context">${caption} · ${rankSizeNames[rankSize]}</div><div class="rk-grid rk-sort"><span>${countText(rows.length,'joueur')}</span>${head}</div>${list}
    ${rows.length>rankLimit?'<button class="text-btn" data-cmd="rank-more">Voir la suite</button>':''}
    <p class="rk-help">Les cinq derniers résultats se lisent de gauche à droite. Touche un ami pour voir votre face-à-face.</p></section></div>`
}
const historyName=(t,i)=>esc(t.players[i]||'Joueur');
function historyBoard(){
  if(!rankHistory.length)return `<div class="rk-zero">${ico('clock')}<h3>Aucun tournoi récent</h3><p>L’historique commence avec ta prochaine main. Tes anciennes victoires restent dans tes stats.</p><button class="secondary" data-cmd="tab-stats">Mes stats</button></div>`;
  const date=new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  return `<div class="rk-sub"><h3>Tournois récents</h3><span>Bilan en jetons</span></div><div class="rk-log">${rankHistory.map((t,i)=>{
    const won=t.champion===t.me;
    const verdict=won?'Victoire':t.champion>=0?historyName(t,t.champion)+' a gagné':Date.now()-t.at>43200000?'Non terminé':'En cours';
    return `<button data-cmd="tournament-${i}" class="rk-game ${won?'rk-champ':''}"><span class="rk-medal">${ico(t.champion<0?'clock':won?'cup':'cards')}</span><span class="rk-event"><small>${date.format(t.at)} · ${t.express?'Express':'Classique'}</small><strong>${verdict}</strong><small>${countText(t.players.length,'joueur')} · ${countText(t.hands,'main')}</small></span>${netTag(t.net)}${ico('right')}</button>`
  }).join('')}</div><p class="rk-help">Touche un tournoi pour retrouver les dernières mains.</p>`
}
function roundWinners(t,r){
  const groups=new Map();
  r.winners.forEach((seat,j)=>{
    const label=r.combos?.[j]||r.combo||'Sans abattage';
    if(!groups.has(label))groups.set(label,[]);
    groups.get(label).push(historyName(t,seat))
  });
  return [...groups].map(([label,names])=>`<strong>${names.join(' &amp; ')}</strong><small>${esc(label)}</small>`).join('')
}
function tournament(i){
  const t=rankHistory[i];if(!t||mode!=='ranking')return;
  const recent=t.rounds||[];
  show(`<div class="rk-detail"><h2 id="dialog-title">${t.champion===t.me?'Victoire':t.express?'Tournoi express':'Tournoi classique'}</h2>
    <p>${new Date(t.at).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})} · ${fmt(t.stack)} jetons au départ</p>
    <div class="rk-cast">${t.players.map((name,j)=>`<span>${j===t.champion?ico('cup'):''}${historyName(t,j)}${j===t.me?' · toi':''}</span>`).join('')}</div>
    <div class="rk-summary"><div>Mains gagnées<b>${fmt(t.won)} / ${fmt(t.played)}</b></div><div>Ton pot record<b>${fmt(t.pot)}</b></div><div>Ton bilan${netTag(t.net)}</div></div>
    <div class="rk-sub"><h3>${recent.length<t.hands?'Dernières mains':'Mains du tournoi'}</h3><span>Tes jetons</span></div>
    ${recent.map(r=>`<div class="rk-round"><em>#${fmt(r.hand)}</em><div>${roundWinners(t,r)}<small>Pot ${fmt(r.pot)}</small></div>${r.played?netTag(r.net):'<small>Hors jeu</small>'}</div>`).join('')||'<p>Aucune main conservée pour ce tournoi.</p>'}
    </div>`,'tournament')
}
function statsBoard(){
  const s=member.stats;
  const last=rankHistory.filter(t=>t.champion>=0).slice(0,10),wins=last.filter(t=>t.champion===t.me).length;
  const form=last.length?`<div class="rk-sub"><h3>Forme récente</h3><span>${countText(wins,'victoire')} sur ${last.length}</span></div><div class="rk-form">${last.slice().reverse().map(t=>`<button data-cmd="tournament-${rankHistory.indexOf(t)}" aria-label="${t.champion===t.me?'Victoire':'Défaite'} le ${new Date(t.at).toLocaleDateString('fr-FR')}" class="${t.champion===t.me?'rk-good':''}">${t.champion===t.me?'V':'D'}</button>`).join('')}</div><div class="rk-caption"><span>Plus ancien</span><span>Plus récent</span></div>`:'';
  const ratios=[['Tournois remportés',s.wins,s.games],['Mains gagnées',s.won,s.hands]];
  const matches=rankRows.filter(r=>!r.me&&r.duel?.hands).sort((a,b)=>b.duel.hands-a.duel.hands);
  const partner=matches[0];
  return `<div class="mine"><span class="rk-photo">${portrait(member.look)}${rankToken(member)}</span><div><h3>${esc(member.name)}</h3>${rankLabel(member)}<p>${countText(s.games,'tournoi')} · ${countText(s.hands,'main')}</p></div></div>
    ${statStrip(s)}${ratios.map(([label,w,n])=>`<div class="rk-rate"><div>${label}<b>${rankRate(w,n)}</b></div><progress value="${w}" max="${n||1}" aria-label="${label}"></progress></div>`).join('')}
    ${form}
    ${partner?`<button class="rk-game rk-rival" data-cmd="duel-${rankRows.indexOf(partner)}">${portrait(partner.look)}<span class="rk-event"><small>Adversaire le plus fréquent</small><strong>${esc(partner.name)}</strong><small>${countText(partner.duel.hands,'main')} ensemble dans l’historique</small></span>${ico('right')}</button>`:''}
    <p class="rk-help">Chaque main partagée compte pour chaque gagnant. Le pot record est ton plus gros gain brut sur une main, hors mises rendues.</p>`
}
function duel(i,scope=''){
  const rival=rankRows[i];if(!rival||mode!=='ranking')return;
  if(rival.me){rankTab='stats';leaders();$('.rk-head')?.scrollIntoView?.({block:'nearest'});return}
  const d=rival.duel,filtered=rankTab==='friends'&&!!rankSplit();
  if(!scope)scope=filtered?'filter':d?'common':'total';
  const common=scope==='common'&&!!d,selected=scope==='filter'&&filtered;
  const a=common?{...d.me,games:d.games,hands:d.hands}:selected?rankNumbers(member):member.stats;
  const b=common?{...d.them,games:d.games,hands:d.hands}:selected?rankNumbers(rival):rival.stats;
  const mine=common?'':rankForm(selected?a:member);
  const theirs=common?'':rankForm(selected?b:rival);
  const challenge=rival.handle&&member.handle?`<button class="primary rk-rematch" data-cmd="fr:challenge:${esc(rival.handle)}">${ico('cards')}${rival.rivalry?.games?'Revanche':'Défier '+esc(rival.name)}</button>`:'';
  const by=a.wins||b.wins?'wins':'won',gap=a[by]-b[by];
  const headline=gap===0?'Égalité parfaite':gap>0?'Tu mènes':esc(rival.name)+' mène';
  const lines=[['Tournois joués','games'],['Tournois gagnés','wins'],['Taux de victoire','wins','games'],['Mains jouées','hands'],['Mains gagnées','won'],['Réussite par main','won','hands'],['Pot record','pot']];
  const compare=([title,key,den])=>{
    const num=s=>den?(s[den]?s[key]/s[den]:null):s[key];
    const label=s=>den?rankRate(s[key],s[den]):fmt(s[key]);
    const both=num(a)!=null&&num(b)!=null;
    const best=s=>both&&num(s)>num(s===a?b:a)?'up':'';
    return `<div class="rk-match"><b class="${best(a)}">${label(a)}</b>${title}<b class="${best(b)}">${label(b)}</b></div>`
  };
  show(`<div class="rk-detail"><h2 id="dialog-title">Face à face</h2>
    ${rivalryCard(rival)}${challenge}
    ${d||filtered?`<div class="rk-tabs" role="group" aria-label="Périmètre">
      ${filtered?`<button data-cmd="duel-filter-${i}" aria-pressed="${selected}">Sélection</button>`:''}
      ${d?`<button data-cmd="duel-common-${i}" aria-pressed="${common}">Parties communes</button>`:''}
      <button data-cmd="duel-total-${i}" aria-pressed="${!common&&!selected}">Toutes les tables</button></div>`:''}
    ${selected?`<div class="rk-context">${rankPeriodNames[rankPeriod]} · ${rankSizeNames[rankSize]}</div>`:''}
    <div class="rk-duo"><div><span class="rk-photo">${portrait(member.look)}${rankToken(member)}</span><strong>${esc(member.name)}</strong>${rankLabel(member)}${mine}</div><em>VS</em><div><span class="rk-photo">${portrait(rival.look)}${rankToken(rival)}</span><strong>${esc(rival.name)}</strong>${rankLabel(rival)}${theirs}</div></div>
    <div class="rk-score"><b>${fmt(a[by])}</b><span>${headline}<small>${rankSorts[by]}</small></span><b>${fmt(b[by])}</b></div>
    ${lines.map(compare).join('')}
    <p class="legend">${selected?'Chaque bilan porte sur les tournois terminés dans la sélection du classement.':common?'Jusqu’à 20 tournois communs récents. Seules les mains jouées ensemble comptent.':d?'Résultats cumulés de chacun, toutes tables confondues.':'Ces résultats couvrent toutes vos tables. Rejouez ensemble pour lancer le suivi de vos duels.'}</p></div>`,'duel')
}
function clubCommand(cmd){
  if(cmd==='vault'||cmd.startsWith('vault-'))return locker.command(cmd);
  switch(cmd){
    case 'profile':profileView();break;
    case 'look-edit':editProfile();$('.vanity-back').focus({preventScroll:true});break;
    case 'look-back':profileView();$('.vanity-gear').focus({preventScroll:true});break;
    case 'look-main':return choosePrincipal();
    case 'look-register':return authForm('register',read('name'),principalLook());
    case 'home':home();resumeSetup();break;
    case 'fromSetup':fromSetup();break;
    case 'prev':case 'next':changeHero(cmd==='next'?1:-1);break;
    case 'mix':
      for(const [k,[,choices]] of Object.entries(PIXEL_OPTIONS)){
        const index=parseInt(random(2),16)%choices.length;
        draft[k]=k==='face'?CAST[index].look.face:index
      }
      paint();break;
    case 'cast-back':case 'cast-forward':{
      const strip=$('.cast');strip.scrollBy({left:(cmd==='cast-forward'?1:-1)*strip.clientWidth*.91,behavior:'smooth'});break
    }
    case 'keys':keys();break;
    case 'backup':copy(backupKey(),'Clé copiée. Garde-la secrète.',true);break;
    case 'login':login();break;
    case 'logout':case 'delete':confirmAccount(cmd==='delete');break;
    case 'erase':account('deleteProfile',{},()=>{logout();toast('Compte supprimé.')});break;
    case 'signout':if(member?.handle)account('signout',{},logout);else logout();break;
    case 'ranking':pendingSetup=null;ranking();break;
    default:
      if(cmd.startsWith('cast-'))changeCast(Number(cmd.slice(5)))
      if(mode!=='ranking')break;
      if(cmd.startsWith('tab-')&&Object.keys(rankTabs).includes(cmd.slice(4))){rankTab=cmd.slice(4);leaders(cmd)}
      else if(cmd.startsWith('period-')&&Object.keys(rankPeriodNames).includes(cmd.slice(7))){rankPeriod=cmd.slice(7);rankLimit=10;leaders(cmd)}
      else if(cmd.startsWith('size-')&&Object.keys(rankSizeNames).includes(cmd.slice(5))){rankSize=cmd.slice(5);rankLimit=10;leaders(cmd)}
      else if(cmd.startsWith('sort-')&&Object.keys(rankSorts).includes(cmd.slice(5))){sortBy=cmd.slice(5);leaders(cmd)}
      else if(cmd==='rank-details'){
        rankDetails=!rankDetails;rankLimit=10;
        if(!rankDetails){rankPeriod=rankSize='all';sortBy=rankRows.some(r=>r.stats.wins)?'wins':'won'}
        leaders(cmd)
      }
      else if(cmd==='rank-more'){rankLimit+=10;leaders()}
      else if(cmd.startsWith('tournament-'))tournament(Number(cmd.slice(11)))
      else if(cmd.startsWith('duel-filter-'))duel(Number(cmd.slice(12)),'filter')
      else if(cmd.startsWith('duel-total-'))duel(Number(cmd.slice(11)),'total')
      else if(cmd.startsWith('duel-common-'))duel(Number(cmd.slice(12)),'common')
      else if(cmd.startsWith('duel-'))duel(Number(cmd.slice(5)))
  }
}
async function boot(){
  initLook();home();
  if(read('member')){
    await account('profile',{},r=>{accept(r.profile);home()});
  }
  if(sheet==='auth')return;
  if(typeof PSC_REMOTE==='string'&&location.hash==='#invitations'){
    history.replaceState(null,'',webURL);pscDevice.openInvites();return
  }
  if(invite&&invite!==restore)setup(false,invite);
  else if(restore)send('sync',{code:restore})
}


;

// PSC · Vol. 01 · départs en secondes dans le mix stéréo
const PSC_TRACKS=[
  {
    "artist": "Tate McRae",
    "title": "greedy",
    "start": 0.0
  },
  {
    "artist": "Drake",
    "title": "Janice STFU",
    "start": 128.3068
  },
  {
    "artist": "Fifth Harmony feat. Kid Ink",
    "title": "Worth It",
    "start": 362.9014
  },
  {
    "artist": "Kanye West",
    "title": "Father Stretch My Hands Pt. 1",
    "start": 583.8689
  },
  {
    "artist": "Drake",
    "title": "Headlines",
    "start": 718.2377
  },
  {
    "artist": "Kanye West",
    "title": "I Wonder",
    "start": 945.6173
  },
  {
    "artist": "Kanye West",
    "title": "Can't Tell Me Nothing",
    "start": 1187.1264
  },
  {
    "artist": "Trey Songz",
    "title": "Na Na",
    "start": 1454.7229
  },
  {
    "artist": "Bex",
    "title": "Suffer",
    "start": 1681.3247
  },
  {
    "artist": "Rihanna",
    "title": "Bitch Better Have My Money",
    "start": 1828.9437
  },
  {
    "artist": "Drake, Kanye West, Lil Wayne et Eminem",
    "title": "Forever",
    "start": 2042.8883
  },
  {
    "artist": "Kanye West feat. Syleena Johnson",
    "title": "All Falls Down",
    "start": 2396.9016
  },
  {
    "artist": "Twista, Kanye West et Jamie Foxx",
    "title": "Slow Jamz",
    "start": 2620.5682
  },
  {
    "artist": "Kanye West",
    "title": "Heartless",
    "start": 2930.2479
  }
];


;

// PSC · accès à la demande. Le lecteur appelle cette fonction au premier geste.
const pscMixSource=(()=>{
  const root='https://noframestudiopro.github.io/poker-social-club/musique/';
  const url=root+'psc-vol1.m4a',size=24796140,chunk=768000,n=Math.ceil(size/chunk);
  let pending;
  function probe(sw){
    if(!sw.controller||typeof MessageChannel==='undefined')return Promise.resolve(false);
    return new Promise(resolve=>{
      const current=sw.controller,{port1,port2}=new MessageChannel();
      const done=ok=>{clearTimeout(timer);port1.close();resolve(ok)};
      const timer=setTimeout(()=>done(false),600);
      port1.onmessage=e=>done(e.data==='psc-mix-ready'&&current===sw.controller);
      try{current.postMessage({kind:'psc-mix-probe'},[port2])}catch{done(false)}
    })
  }
  async function resolveURL(){
    const sw=typeof location!=='undefined'&&location.origin===new URL(root).origin&&navigator.serviceWorker;
    if(sw){
      if(await probe(sw))return url;
      // L'installation initiale et le renouvellement peuvent prendre la main ici.
      await new Promise(resolve=>{
        const done=()=>{clearTimeout(timer);sw.removeEventListener('controllerchange',done);resolve()};
        const timer=setTimeout(done,1000);
        sw.addEventListener('controllerchange',done)
      });
      if(await probe(sw))return url
    }
    const parts=new Array(n),abort=new AbortController();
    let cursor=0;
    async function readParts(){
      while(cursor<n&&!abort.signal.aborted){
        const i=cursor++,path='vol01/'+String(i).padStart(2,'0')+'.part';
        const r=await fetch(root+path,{signal:abort.signal,credentials:'omit',referrerPolicy:'no-referrer'});
        if(!r.ok)throw Error('Mix indisponible');
        const part=await r.arrayBuffer();
        if(part.byteLength!==Math.min(chunk,size-i*chunk))throw Error('Mix incomplet');
        parts[i]=part
      }
    }
    try{await Promise.all([readParts(),readParts(),readParts()])}
    catch(e){abort.abort();throw e}
    return URL.createObjectURL(new Blob(parts,{type:'audio/mp4'}))
  }
  return ()=>pending??=resolveURL().catch(e=>{pending=null;throw e})
})();


;

// PSC · le fondu entre titres est déjà dans le master. Un seul flux pour
// les menus et la table, sans décoder la session entière en mémoire.
const pscMusic=(()=>{
  let url='',preparing=false;
  const tracks=typeof PSC_TRACKS!=='undefined'?PSC_TRACKS:[];
  if(!tracks.length||typeof window==='undefined'||typeof window.Audio!=='function')
    return {sync:()=>false,panel:()=>''};

  const key='pscVol1',total=tracks.length;
  let media,bus,source,refresh,watchdog,position,seek,saveAt=0;
  let wanted=false,failed=false,playing=false,attempt=0;

  function restore(){
    if(position!==undefined)return;
    const saved=Number(read(key));
    position=Number.isFinite(saved)&&saved>0?saved:0;
    seek=position
  }
  function remember(){
    saveAt=Date.now();
    save(key,String(Math.floor(position)))
  }
  function index(){
    let i=0;
    while(i+1<total&&position>=tracks[i+1].start)i++;
    return i
  }
  function applySeek(){
    if(seek==null||!media?.readyState)return;
    if(seek>=media.duration)position=seek=0;
    try{
      if(media.currentTime!==seek)media.currentTime=seek;
      seek=null
    }catch{seek=null;position=media.currentTime||0}
  }
  function stop(){
    ++attempt;playing=false;clearTimeout(watchdog);
    if(media&&!media.paused)media.pause();
    remember()
  }
  function unavailable(){
    if(failed)return;
    failed=true;
    stop();
    const old=media;
    media=null;
    source?.disconnect();bus?.disconnect();source=bus=null;
    if(old){old.removeAttribute('src');old.load()}
    seek=position;
    refresh()
  }
  function watch(){
    clearTimeout(watchdog);
    watchdog=setTimeout(()=>{if(wanted&&!playing)unavailable()},14000)
  }
  function connect(ctx){
    const player=media=new window.Audio();
    player.crossOrigin='anonymous';player.preload='none';
    player.loop=true;player.playsInline=true;
    source=ctx.createMediaElementSource(player);
    bus=ctx.createGain();bus.gain.value=0;
    source.connect(bus);bus.connect(ctx.destination);
    const listen=(name,fn)=>player.addEventListener(name,()=>{
      if(media===player)fn()
    });
    listen('error',unavailable);
    listen('loadedmetadata',applySeek);
    listen('playing',()=>{
      if(!wanted){player.pause();return}
      clearTimeout(watchdog);playing=true;paint()
    });
    listen('pause',()=>{
      if(!player.paused)return;
      playing=false;clearTimeout(watchdog);paint()
    });
    listen('waiting',()=>{if(wanted){playing=false;watch();paint()}});
    listen('timeupdate',()=>{
      if(seek!=null||!wanted)return;
      const previous=index();
      position=player.currentTime;
      if(Date.now()-saveAt>8000||index()!==previous)remember();
      if(index()!==previous)paint()
    });
    player.src=url
  }
  function sync(ctx,active,volume,update){
    restore();
    refresh=update;
    const before=wanted;wanted=active;
    if(!active){
      if(before)stop();
      paint();return false
    }
    if(failed){paint();return false}
    try{
      if(!url){
        if(!preparing){
          preparing=true;
          pscMixSource().then(link=>{
            url=link;preparing=false;
            if(wanted)refresh()
          },()=>{preparing=false;unavailable()})
        }
        paint();return true
      }
      if(!media)connect(ctx);
      // Un gain séparé permet de conserver le volume des jetons sur iOS.
      bus.gain.setTargetAtTime(.19*volume,ctx.currentTime,.028);
      if(media.paused){
        const id=++attempt;
        watch();
        media.play()?.catch(e=>{
          if(id!==attempt||!wanted)return;
          if(e.name==='NotAllowedError'||e.name==='AbortError'){
            // Reprendre au prochain geste de l'utilisateur.
            clearTimeout(watchdog);playing=false;paint()
          }else unavailable()
        })
      }
    }catch{unavailable();return false}
    paint();
    return true
  }
  function choose(action){
    if(!sound)return;
    const i=index();
    if(action==='play'&&!failed&&(preparing||media&&!media.paused)&&music)music=false;
    else{
      if(action!=='play'){
        const choice=action==='prev'?(i+total-1)%total:action==='next'?(i+1)%total:Number(action);
        if(!tracks[choice])return;
        position=seek=tracks[choice].start;
        remember();applySeek()
      }
      failed=false;music=true
    }
    saveMix();refreshMixer();
    // L'écouteur de clic commun de PSC déverrouille ensuite le contexte audio.
  }

  const symbols={
    prev:'M5 5h2.5v14H5zM19 5 8 12l11 7z',
    next:'M19 5h-2.5v14H19zM5 5l11 7-11 7z',
    pause:'M5.5 4h4.8v16H5.5zm8.2 0h4.8v16h-4.8z',
    play:'M7 3.5v17l13-8.5z'
  };
  const glyph=k=>'<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+symbols[k]+'"/></svg>';
  function status(){
    const i=index(),t=tracks[i],pause=music&&!failed&&(preparing||media&&!media.paused);
    return {
      i,title:failed?'Ambiance du club':t.title,
      artist:failed?'Mix indisponible · Réessayer':t.artist,
      info:!sound||!music?'En pause':failed?'Piano':playing?'En écoute':pause||preparing?'Chargement…':'Prêt',
      label:failed?'Réessayer la playlist':pause?'Mettre la musique en pause':'Écouter la playlist',
      icon:pause?'pause':'play'
    }
  }
  function paint(){
    const widget=document.querySelector('#psc-player');
    if(!widget)return;
    const s=status();
    const stamp=[s.i,s.info,s.icon,sound].join('-');
    if(widget.dataset.stamp===stamp)return;
    widget.dataset.stamp=stamp;
    widget.querySelector('.mix-title').textContent=s.title;
    widget.querySelector('.mix-artist').textContent=s.artist;
    widget.querySelector('.mix-status').textContent=s.info;
    const play=widget.querySelector('[data-mixpick=play]');
    play.innerHTML=glyph(s.icon);
    play.setAttribute('aria-label',s.label);
    widget.querySelectorAll('button').forEach(button=>button.disabled=!sound);
    widget.querySelectorAll('.mix-list button').forEach((button,i)=>button.setAttribute('aria-current',String(!failed&&s.i===i)))
  }
  function panel(){
    restore();
    const s=status(),disabled=sound?'':' disabled';
    const button=(k,label,icon=k)=>'<button type="button" aria-label="'+label+'" data-mixpick="'+k+'"'+disabled+'>'+glyph(icon)+'</button>';
    return `<section id="psc-player" aria-label="Playlist officielle">
      <div class="mix-head"><span>PSC • VOL. 01</span><span class="mix-status">${s.info}</span></div>
      <div class="mix-now">
        <span class="mix-vinyl" aria-hidden="true">${mark}</span>
        <span class="mix-copy" aria-live="polite"><strong class="mix-title">${esc(s.title)}</strong><small class="mix-artist">${esc(s.artist)}</small></span>
      </div>
      <div class="mix-controls">${button('prev','Titre précédent')}${button('play',s.label,s.icon)}${button('next','Titre suivant')}</div>
      <details>
        <summary>Playlist officielle · ${total} titres${ico('right')}</summary>
        <div class="mix-list">${tracks.map((t,i)=>`<button type="button" data-mixpick="${i}" aria-current="${!failed&&s.i===i}"${disabled}>
          <span>${pad(i+1)}</span><span class="mix-copy"><strong>${esc(t.title)}</strong><small>${esc(t.artist)}</small></span>
        </button>`).join('')}</div>
      </details>
    </section>`
  }

  document.addEventListener('click',e=>{
    const button=e.target.closest('#psc-player [data-mixpick]');
    if(button&&!button.disabled&&!busy)choose(button.dataset.mixpick)
  });
  window.addEventListener('pagehide',()=>{if(media)stop()});
  window.addEventListener('pageshow',()=>refresh?.());
  window.addEventListener('online',()=>{if(failed){failed=false;refresh?.()}});
  return {sync,panel}
})();


;

// PSC · Les effets restent locaux. Le piano prend le relais hors connexion.
const salonAudio=(()=>{
  let ctx,on=true,music=true,table=false,fx,band,timer,step=0,next=0,level=1;
  let inArcade=false;
  const rate=24000,tau=2*Math.PI,cache=new Map(),rand=Math.random;
  const hidden=()=>typeof document!=='undefined'&&document.hidden;
  function sample(key,length,draw){
    if(cache.has(key))return cache.get(key);
    const b=ctx.createBuffer(1,Math.ceil(length*rate),rate),x=b.getChannelData(0);
    // Damped modes. A slightly sharp initial impact relaxes in the first 10 ms.
    function mode(t,hz,vol,decay,bend=0,attack=.0003){
      const start=Math.floor(t*rate),stop=Math.min(x.length,start+Math.ceil(6*decay*rate));
      const w=tau*hz/rate,k=Math.exp(-1/(rate*decay)),rise=1/(rate*attack);
      let phase=0;
      for(let i=start;i < stop;i++){
        x[i]+=Math.sin(phase)*vol*Math.min(1,(i-start)*rise);
        phase+=w*(1+bend);bend*=.996;vol*=k;
      }
    }
    // Friction on felt or paper, with evolving pitch and uneven grain.
    function rustle(t,d,hz,vol,sweep=0,q=.42,peak=.22){
      const n=Math.floor(d*rate),start=Math.floor(t*rate);
      let low=0,mid=0,grain=1;
      for(let i=0;i < n&&start+i < x.length;i++){
        const f=i/n,k=2*Math.sin(Math.PI*hz*(1+sweep*f)/rate);
        if(i%84===0)grain=.6+.7*rand();
        low+=k*mid;
        mid+=k*(rand()*2-1-low-q*mid);
        x[start+i]+=mid*vol*grain*Math.min(1,f/peak,(1-f)/(1-peak))**1.5;
      }
    }
    draw(mode,rustle);
    // Three soft early reflections, baked once into each cue.
    for(let i=x.length-1;i>=rate*.01;i--){
      x[i]+=.087*x[i-240]+.049*(x[i-564]||0)+.03*(x[i-1010]||0);
    }
    cache.set(key,b);return b;
  }
  function fire(bus,b,t,vol,pitch=1,pan=0){
    const src=ctx.createBufferSource(),g=ctx.createGain();
    src.buffer=b;src.playbackRate.value=pitch;g.gain.value=vol;
    src.connect(g);
    if(pan&&ctx.createStereoPanner){
      const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(bus);
    }else g.connect(bus);
    src.start(t);
  }
  function hit(name,t,v=1,pan=0){
    const b=sample(name+(rand()<.5?'a':'b'),name==='brush'?.36:.25,(m,h)=>{
      if(name==='knock'){
        m(0,164,.22,.025,.22);m(0,313,.29,.017,.19);
        m(.001,465,.15,.014,.1);m(0,838,.073,.009);
        h(0,.026,1020,.14,-.4,.74,.038);h(.002,.049,430,.092,-.44);
      }else if(name==='slip'){
        h(0,.102,1290,.08,1.12,.84,.42);h(.018,.075,3090,.019,-.3);
        m(.065,625,.134,.009,-.15);m(.065,298,.13,.013,.21);
        h(.065,.017,1980,.145,-.43,.68,.045);h(.076,.021,3800,.028,-.33);
      }else if(name==='fold'){
        h(0,.196,2420,.077,-.76,.85,.25);
        h(.032,.118,1670,.06,-.66,.48,.22);
        for(const t of [.165,.181]){
          h(t,.027,1420,.116,-.42,.84,.04);m(t,344,.11,.013,.27);
        }
      }else h(0,.32,3800,.095,-.45,.81,.19);
    });
    fire(fxOrBand(name),b,t,v,.936+.128*rand(),pan);
  }
  function fxOrBand(name){return name==='brush'?band:fx}
  // Un seul clic mat et court, distinct des jetons et du double toc du check.
  function buttonTap(t){
    const b=sample('button',.078,(m,h)=>{
      m(0,528,.26,.009,.08,.0007);
      m(.0006,978,.13,.006,.04);
      h(0,.012,2040,.07,-.35,.86,.06);
    });
    fire(fx,b,t,.34,.98+rand()*.04)
  }
  function note(bus,midi,t,v,bass=false,pan=0){
    // Transpose a small bank of piano tines and muted bass strings.
    const base=3*Math.round(midi/3),f=440*2**((base-69)/12);
    const b=sample((bass?'b':'p')+base,bass?1.2:1.9,m=>{
      m(0,f,.47,bass?.2:.355,0,bass?.003:.012);
      m(.001,f*2.002,bass?.31:.087,.153,.008,.003);
      m(0,f*3.01,bass?.11:.056,.067,0,.001);
      if(!bass)m(.005,f*1.003,.17,.285,0,.018);
    });
    fire(bus,b,t,v,2**((midi-base)/12),pan);
  }
  // 76 bpm, a sixteen-bar form, alternating sparse comping and fills.
  const bars=[
    [38,53,60,64,69],[43,53,59,64,69],[36,52,59,62,67],[41,52,57,60,67],
    [35,53,57,62,65],[40,50,56,60,65],[33,48,55,59,64],[45,49,55,58,64],
    [38,53,60,64,69],[43,53,59,62,67],[36,52,55,59,62],[37,52,55,58,64],
    [38,53,57,60,64],[43,53,59,63,68],[36,52,55,59,64],[45,49,55,60,65]
  ];
  function beat(){
    if(!band)return;
    const now=ctx.currentTime,dt=60/76;
    if(next < now)next=now+.018;
    while(next < now+.24){
      const t=next,bar=Math.floor(step/4)%16,j=step%4,[root,...ch]=bars[bar];
      if(!j||j===2){
        note(band,j?root+7:root,t,j?.027:.041,true);
        if(!j||bar%3===1)ch.forEach((v,i)=>note(band,v,t+.027+i*.013+(j?.48:0),j?.01:.016,false,(i-1.5)*.12));
      }else{
        hit('brush',t,.079,.26);
        if(j===3&&bar%2&&rand()>.21){
          const n=bar%4===1?2:3;
          note(band,ch[n]+12,t+.01,.013,false,-.18);
          note(band,ch[n-1]+12,t+dt*.66,.011,false,-.15);
        }
      }
      step++;next+=dt;
    }
  }
  function bus(gain=1){
    const a=ctx.createGain();a.gain.value=gain;a.connect(ctx.destination);return a;
  }
  function stop(a){
    if(a){a.gain.setTargetAtTime(0,ctx.currentTime,.009);setTimeout(()=>a.disconnect(),96)}
    return null;
  }
  function sync(){
    if(!ctx)return;
    const live=on&&!hidden();
    if(live)fx=fx||bus();else fx=stop(fx);
    // Garder le même lecteur et sa position en entrant dans un mini-jeu.
    // Le niveau du mix baisse uniquement en jeu, jamais celui des bruitages.
    const lounge=live&&music&&!inArcade;
    const mix=live&&music&&(!inArcade||level>0);
    const stream=typeof pscMusic==='object'&&pscMusic.sync(ctx,mix,inArcade?.82*level:level,sync);
    // Hors connexion, les jeux conservent uniquement leurs bruitages.
    if(lounge&&!stream){
      if(!band){band=bus(level);next=0;beat();timer=setInterval(beat,115)}
    }else if(band){clearInterval(timer);band=stop(band);step-=step%4}
  }
  function unlock(){
    try{
      if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state!=='running')ctx.resume()?.catch(()=>{});
      sync();
    }catch{}
  }
  function set(enabled,soundtrack,inTable,volume=70){
    if(table&&!inTable&&fx)fx=stop(fx);
    // 70 % correspond au mix d’origine. Le curseur ne touche jamais aux effets.
    const value=volume/70;
    if(band&&value!==level)band.gain.setTargetAtTime(value,ctx.currentTime,.018);
    level=value;
    on=enabled;music=soundtrack;table=inTable;sync();
  }

  // Clarisse · BigSoundBank 0944, 0945, 0942 (CC0). Mono, 24 kHz, μ-law.
  // Une seule décompression en mémoire par prise, sans requête sur téléphone.
  const recordings=[
    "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qkI+19AebcbQRCbYvTszzM8pUMG9vyTCyz3HLsPWJchDucUlWdSqXTmyzzBftjXPN6HbJMa2yDM5umzAjCvTjzvMLNo6P7tMOsCmqrBKSdc6MMKfVcQ7zk4ywWG1Zj/DPq/DKseapLM10kqom1JDsMFKSVjJQURG0j1huXiscEVKzppzNbmbUkjJWjeku8Mpx5k6xKl4oWO8QqHNNUaW000r0GbKKJewVdkpTsa3QTnCuj1e1jYwatXDKmGpt7UuxLhrwymx1j1IO7vbK15Qbcs8q704yTfAoUyMMM2/QkJAzJ9JSK/HN9JCRq5e2R65xcpELct7TEe+XJadU7mUrTefzlheOK63qzJQybxKLNe3NGmktXxDYcmwOD3JzDoywsFDrFe8ST7UUjSyrrNLh1Zsrr09tUCrxi7MMr25RcE10UCpSz7JMtGoVn5jsGM8prZDuLlEpapaZ0yvU1vITzvQSkI6zMouZ7fKNkHJrXE4r4+tvirEqMg+L826li3HpIFGwrc3rUjGWkpVqc4+LMXHSG1OzTtDy06nRkLIj2BDsrunPF+yulU6xapBVsCydTRptIzHKsPKPrM+x1w1sLzJJ8i9lzs5xtEwX76lvi69R0bNN8g8sZ9JrsREK8vKvixQy1XFL6TNVUZHrKhRTNE7WbitgSnKvW1SN8jNMLhLwHo9wE5RaLZ1qzpI0EDEN1Oxhskwu5ihr7NIQsxBwzpXz05INs2jSCyj0s8uLdTWLzKrwMk2QH/OyyU/aL3VLj/Axr8od8q6xiWm00QrNtvKNDDc2Sco0c6wJi3d20YcO9msQiqU1MpYKWrUVVhn0bwqLrvLzEIjxuBSKCncxz22L87DXi9AzcQ/QErGzTc9QcytNMa/eEA4y7c5q0S9xEa3NrK5cFNCz0tBVkrRtEFJTcelNMhqOK9bwFVXyTmukk+nT8ZDjbSllj5qrXC0T6A9q71AYF/JQVS6uVtHSr/JOE+vyEozj67ORTeprL5MYGNrkLVJsYZjmTzEkldJaLmorWlAVsdYrjm+qjuxn7NBbo+zp8BCM9CdejO11i9SRbm+OqyoULe/LrvAeloxzWNYi7eoNMBipX5wUqi6VGCOoKg9u5BAtKG2QXuopE6yXVTCTopfXbE3y7MwtrG7O7dWujbBvTmnU7s8qsGfRFK2uGBFTcVxaalIonRIxlpTWJqawi60vrBYObHISDyaurI/b7e3UDW0yVNvPMq0OT+7wD5dxVpRbb5pZji7xIg5Vb3DbCfSuFQ4Utg0PazFVj27sHafSVS/rD9C0LMxnbm2P0y8qUB7v2tsR6uri6tAtZqnNra1UGevr1icRlLBWWNTwWNMVb6pSkiKwlK3UE1Kx7g7Wbu0NbK8OKlTynY+t0e4obI0osCdXznJSXC9XFU5zbk1qaSiVMJdO7qbYFxEzzhrr1y5PsFSSLyja1OgaIxfvFZjale3TIisSsZMiVZHwUy4WXuNX1eliVqNnI9tb3LCP5pQtbZUW1ObtmF/W1q1aJJaV1PGpUZHwlOob06jmHdjiqtgSLu5TjPGxkI4o8WUVFGisptCs1SdrTvMUEuYhcc4WLSvX0dutqNOp2iSUqmMScNFdJaitzbCulM+qrpOVqqwUFaurFueRJ2rXLdPgK9fS5y3T1WyWZenaky7UmhjsalApLilVU2vqUx/m69VU6CtZ06OsVaQW7lZVqxIvZekPUrKkFtFoL1NfKtHqp6IrEVVw1xVb1i9V1a6Q2C8WqNRtaBMVqK0WUilsH1enbBEWrSdZF+bW27BUkKztE9MsLtEU7qvSk68fFKlT62ZWWxLzGg5s2KzSmjGP0i7pWxeTrObZKFMhLSaUlS3oUivXX2EnGhZirpMh5OhUYWhlVapflC3V5RLsLlFjVC6kk6uQ8CqQJ5ltIhFnb1bVEm+sklXYb5lVHOXqUukuEB0tpVfTaS0VHViqKVPi3armzy5rINMdrhTdY2aTL2mP3K2ujWHxlRXVrphTLOYXGWJq0qvqU2Aha9SeLdDebGOp0K1qXJQTqu5WVpar69FT7qpYFdiuF9crlN5lqieSGahraJLYp1qwEldXqO4RamaWm5nuHxKXriiWj27vUpuVK+zSVSWtKREVMKdQ1Sxv1ZDXbulaUyetUuDooODQ72gW1pjuGhfV7KbUG2QtlxHk7aXX1ikmlR2qXNkdrFjbmVOu4pXXp2rZmZqqn1JqqGgTaiJanVlj61sVHxutYdRZK6gUVykslNVpbVOT6+qmUxwdpK0TpdnobBAs59UY6quR164sENqr6JLp2ZmsHRLqLldQpq7bEK1r3NDprKAi0yPhbNaVJe0g0SmuldHnreUUkm3pn1iVa9/XW9cu3NGrW6nk2J7UJSurE9Ye7OAXZBdq2OXTrdfVZe0lUhPu7VFWK6scU1aupljUYitZF2UqH1Znmlxl5Z4ZGOxcFSlZ5F/kp9Joq6QTJCqg29Zm5yQU5eQslRMtaRWSLG6XUSSu2haTLa2SU9swYFHYbGuSnaXo2dRq6VuWV+4h1FcqZ5Uc6ykTIGuY21gn6JlaGGXqqhGWbWgVmGwXFx5t3xUXJywWXBkhKKGoEqsnl5rYrlTWqFnppZVbKGZWo+apU5is4ZfWq2gYVKJs4BTY6WolESyo1OeXK1ign2Gh3h+Wa6Ig06irlObZ51jjapWX4ayVpdgmKFel1qLo3iCY3moZJBmUraYWGx8m3addF50o4pjcHayT5VsiLBRdWero0x5q5RWWLafTYGJoZ1XZJC0X0+dqpZJbrmHUmGmnFmhmmBah7CCUIOgp11pl1+rWnyhbW9St65GULKzij+Lu5RVWZG2XVZ4o6tNXLGiUmqppFRdop1/YnScYaSTamFwoJCaU2Svg4hSrJJZmnmjT4yocqNVYa2BZl2mi3JwkXtohq1vUXWnk21doY2NbWiTnH9MrZ5+VouyaEmmr2VWfqpqZniqdGJmarBpYGyNp31njGJrpJ+ATm2msmpMZbCnXFSdmYZqio+KWqikUWZ4s2lTnZOQkmpakK5pWZWLlGt/nFqanF+oVm6cmZ5XZ5isXl93mJttkGVzpGpjgaVvfFubqVKRm5NuVKqfXGuXl3B/fIV3jYVoinmYZ5l3ZJ6JlVOJpqBZU6WnpE1op5huXJqcY2umbWuGk6BXgJRoonddl5CHhHCSY4WdcGluoaRYaYqnj06QpKRcVaGpj1VjpqFlWJqiilWHrWZwXKtsbHhnr119YpqrV1uZslxLqqiZUGSzc1tumqheUqykaV9jqKNZXpuakF58pmxmXa6kTlqvpmZaaauZWF+nm21alp18cG+YlG1VoK9QjnCmkVGgmWWGlnZljJ5+YJ9rZ6Jwklapi2WKgnKYdJBbc61keGmTpFWbj2d+fp93Wp6aa4dudpZxl1+Sn2Fwj6hmV5ueZ22FoH5flI59fGl+pWNndKKfV3Sik1tzmn2IfnaDiJBieKthWaCYkluOm2aEmGeaZWakkn1WlK1lZFuqlmtoZK1uaHR+pWFti51pY6KWbGRxpZtSc5+kW3OgbGOcoFxyfJubZmdoqJ1Xa56WaWiKo2RygIyhWnSBon5ckaSLUI6pm1ZasoVZdpmnXlWtj2dpZqmIZnBsq2RgonuGXJOghmZdqJtbZZ+kXV2ZpXdhZZ+jZluehXKIepSFXI2rZ2VpoZZWo3uNZIOfaYhsko1zX52mX2phrp5TYZyqYWJtrWlbn5KdU2WujWNWpqtbVpqnfGxUq3V7hGqiZYB9ipVpX6CjXWZ5qnJhkGumYXGBh55iiJFrcaKBYmiWp15uk4CNdWuNl3FwcpqcWnWfjHJaoKZbZ46Zn2BfmpmTWnWkbHdzooBZk4+Vd1uglHBxcKCIXoSYlmpcoJmHXoqXgnZpmW2MhHGYZZpyc46Hb4OFdKBhiH5zn2yDa3GclWSAgJB1e492bX+gemNwoIRui2eRiYp0ZaBumnJhnHWNhW1xm22PjmadW5ehXphhhJ99cGeWlnZucJCWcWqUkW5wkox0Y5agbGF0q2pobp6EZpZmnYVocoinXm+Xgm9vooRjYqeQZnGKj2udbWqagWtwoY1aiZyKcXaDhHaKeH6YamiEpHldhqNvYJCag2N7jJeRXn6Xk29hn5RnZJ+YYXaEmI1naZyaYmKZql1dhaqCVZuRn1pcrZNvXXSkl1pqpYhoZKGcWW6Zn2xekpeNamyWnGJll6NnW56RjmGFoWxvdoGZdmyNfIWJd4GBc46IenR3jZJwfH98lWaMknR/boqXbpJoeJeKb2ubdnaJfZBlkI9/aIyYZ5Fyj2uRlWJ3nI1nco6ShWl7ipR7aHqXkm1rlY9klJF3ZXekfXFgkqByemSWkG2Qapt0YKGSaWaOpWZhjJyLZW+WlWp8cpiMZXGgjWJloplnaXSigGtzfqFqa3+OlGiBjoJse6BsdWqTnHJpbJ2SZ4aAfod+inttj4KIgG6BkY5ob5OdaGiajGxzm39qen6afWmHfIuTaoh8e5VokntqmXCWc2qBn3Vpc5WeW4OSfo9lko9uhn2Li2t4kX+CbJKRZIiUhHB+jHh+hX2IbJV3cJh0eIOBjXNxlnGCjW6Ak4JsdpWNf2GOmXp1aZaLdHR7mX9lfZmSY3GVlG9rlIV3f3uVb3CKlJNcb6GeXGSbn2lpgpaKaHeUlGlgo5xjYoCqbWB4nJFofHqSgXOHfop1dZCSZ3CZhXxpiZR2d4h4hop6c4eHfX55kW+Bi3yBeJFxeY13km96hnyTbYh4gY15fH15lW9zlnGOY5WZbml9n4Vei5WNcGuMlHmAaJCZaH2Di39sj4eDdnCSjnR0f5Nye4x8eHCUmWRuipuLZHCSlHV6bZJ5hol7eWuYlWtseZyIaHKKkZFvZJqKjWp5kXONeolzeIaPiW55epGLc3R4lIR1f3l3l4JtdomPiHJthpOMc2uHlXtyi3l9eIuWZ3h6mH91dXyKj4hmf5OJdnWMc4iPfW92kouBboF1l4xndoqabGqVjm1wlo9ua5aLeHN5knx+cIOadGeCmo9ic5mTaXGPjINxc5ORbmqRlItidZ2EdWqQjm6OfYZxfImQg2aDlJFpcpSIcnKZfWl9lZVjgX2PlGh2gpWEaYSPfXuCgYZ2f4KKi2eGkX6BdX+KfH+DfodtjpBvg3mMhm6Ij3pyfpGFb398kH55gm+Pkm93eJV8bpF+d3aHmmxmkZaJaHaMiYeBbYd/ioZ5e3KOjoJvb5h7hnF/i3aPeXiDeI2DfXx0fZl3bHaLnG9of5SVaHOBlIxqfX2Wem2Lh4lsgZeBZXiegW5sjZtucH6Ve3F8lXxoiZCPa2qaj3BxfpZ6d3GIlXlpgJeKZneYiG52jod1fY15fnmEjXtyeo+Pb22TlGttlJNwaZCYcmmDlYhvdIeOiG53kIZ1eY6HbniSkWxrkpZ2a36SiXF9gYmAfneKf3h+i4prfZOCf2mNkIJ0dI2CiXV7hn6HfIR5fICQenKAh4x9cn2HjIBwfoyDe3yFgHuAh4dzeYOTgmiBko5wbpGMdHt8k3F1jYSDcIKLindwhZGLZn6WhnFuk45vdoiRd3CGkHl2eY+Ednx6kYFugY2Gc3STg3F9iY5zcIyReW5/k4JzdoWMiHNyiZJ4cH+Nh3Z6h4F5h4p1c4qOhW11kol+b32Nhn52goSDfIZ+enqFkHlxfZCFeHx8foOVdWeGmI5lcpOOeXV5go98fXGKjXOBfoSDeYh4gIx1fn6JiG9+j4R3co2OcXyHiHd8iX58f4ODeIt2eZB/c3mPj2t2lX56c46IcIaCiXp0iYeGdnaKi3Z+e4mHcYiChnlzj4h4dYCOgXd4hImEd3eFj3hxiY55bY2TcW+Hk3xwgoaBi3hzg46EcHqTdniIhXx0iYt6eH6AjYNvfo2HdXaPf3Z+jYBzgoKKgXV6iI16cIiPdneBioR0f4aIf3J/joludpGNcnCNjnV2in9+eomEdIJ/h4Z2eYGSe26FjI1vcpGLe3B8lXtvhYmLb3uSe3h4iIx2eX+Hh3l3hYd/fneKf32AgIZ4fYWJdHuJhIJxh411gHqJhnSEfoSCfX+Ag36Bg4F4foqEd3iJh3p/eoaDgXl/inx5g4h6douGdn6Fhnl/h3iCiHl9hYJ5f4mBcoSNfXt4hYp8f3SGj3Z5gIWFe4KBdoWLe3l3i4t4eHqNhXx1gYmAhHZ8hoeBdX2HiXd8gYWAeIiAgHWGjXl4eI+GdHmGiX13gYh+fH6Dhnt5g4t7d3+LiG+Ci4V3do2DeHuHhXt5hIp9d3uMhnZ5hI16doWDhnh8hoCAe4KFfH99h394goSGdnyJg3x4g4l+enyFiHx3gIx/dX+LgnV/iIJ4gYOAgH2Cfod9d4eDgXaEiHx7goWAe3+He4N7gIZ+gHmGhXt8goV8fYSEeYCFgH97hn2DgHqCg4R5f4OFfH6De4WDfHyCh316hIKAf4B/gYOAeoKFfX2BhHx+hoB7gYOCfX6EfoGBfIKCgX59g4CAgH5/gYJ+foCBgICCfX+Dgn57goR9gH9/hH6Bf3uGgH+Ae4aBfYB/g4B7g4J9gH6FgXqBgYSBeoGDgn57hIN9f4CCgH2Cg35+fYSGeXyEhIF4g4d7f4KCf3uFg3x/gIODfH2ChIF6f4aAfX6DgnyBgX+Af4F/gIF/f4J/fYKCgH2BhH19g4J+f4GBgH6Efn6DfoGAf4F+hH98g4CBfn+CfoGCfX6EgH98g4R7gYGCgHyDgICBfn+Dgn1+gYV+e4KDf36Ag39+gn+Bf36CgYF9f4V/fX+Cg31+g4GAfn+CgH5/gYKAfYGCgX59g4N+fYGDgHyBg39+f4OAfYCAgn9+gYCBgH6AgoB/f4GBf4B/goB/gIGBfn+CgX5/goJ9f4KAf36CgICBfoGAgX9+g4F/f4GCfn+BgX9/gIGAf3+AgYB+gIGAf4CBgH+AgIGAf4GAgX9/gYCAf4GBf4CAgYB/gIGBf3+BgX9+gYKAfoCCgH+AgYCAgICAgYCAgIGAf4GBf3+BgYB/gIGAgICAgYB/gIGAf4CBgX+AgYCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA",
    "gICBgYGAf398fICBgX99hIaAgHyCgHt7fn2Gh4mGgouDdnd4dHx6hYmFhoOCfXiEe3h/hYmHiIeHfnV4dHZ9foqJhoKEfHV1eIB/iIyMjoN1fHZ6hoN7g4aIh357fHRzeHt6hIyJhoZ/eHh8iYiBhYqAiYR9dnV9enx7g4F/hoV5fXp6hISHhoN+f4B5iYuFfnt6fHt9fYOIen52eHeAhIOJiIqIgYWAfHt6hpCBfnl0dHR6doqGiIiGi4OAfoF8e4R9enmCen98eH18h32JioiLf3t6e3yDiIeLhoJ8dXWAhH58foB4hXp3fnl8hYOAf4SCiomLiYaIeXd2dXyFiIaGhnd1dHZ1eoGJjImHf4aAeHSEhouLj4x9d3V2dHZ5hIaDgoN+enx2e4SHiI+Kg4h6eHd2dX2AeYWIiIOGhYSIgYeEfHVydXuBh4aHiIJ6dnZ2hIaIiISEfXh2d3Z1eoiIjouFgXt9hYZ9i4iGioiAen12dXmAhYuGhYeDenp0cG5wc35/goWGeX55eouLj46Qj5CIhYaDgHt7fHx7dXmEdnh/fXuAfH56fHp2f4OEgn19gIGDh32AjIyOfn9zem94fouQh5GAfXtyeXSNho+Qjn1re29wb46RjJOHfniJbXd/boR5jGp9iYKRZ5ptomlxgnyWYJ9tlYxwoGidXJF2g5ZcmHiZWn+caniWmmCEo15unXFYnKZRc7GRWJmoVI+kXFqvk1KXsFBbsINXkrFRoadaVrCnRo2wZ2mhkU6qo05lnoFTp6BMpYumTpuParJTq2CwYXKfUallbGukqUG3oKdHn6lasU2YW7pbTZGYmWRNbpepUVq1ZJ+MnFOudVxVwlFUtbFTUsBOYpy5QK+0Tk+WtUKUolGIsWdTkqOIS7hFsWJOsVyyPbmeTqONpUjEVz6gruAqvyPpySAoMegn2DIlq+m4DyPwvydD2zs22ko3wsonQNtlSTPKPeREHDbnvhrS1DAh7VMYUeWWGOHOI4TdhxnT4SYtyMtBYsUwt9RCNKypOafWOzTJrjTJwDMl4swlOdCsL9jHJD/eliiwzy5m2kokzNI3PNFILdfCKD7bTizOxiZS4DQssd0lYdk9LbHdLDrTYDiq1zA4xb9DSdAuxU7KLLXJNaRQzDG+p0Y8zcEuQbPBQadlQ77MW4hIlbTDqiHQ0EI20L8er+QpINrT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JNDEcDtJ1cAsMsTYVi2opcxAti3B2iU/w9A9Qs86NcyIwj+5W1TSH77UWTo803w6wTm4qz5S0ZwytrBanUevqkikrVSrRsVaZrYxuknSNFPAmb44qDbJtcImxMGiakikWVnBwC5jsIPMQSm018Uir8VTpayJNcC9WTO3zjNu2EIly9JELsSuOsesXDHMu0JGwF9HzjBan8g+WtEuwq1gST/YMFa9mEs+0UxEwEe8SrCuKtSpOrw9zzmtvDPCiFliPdJhNrC9UFddqme5XTa3vKEzvNAtvr4zxki3X1GxXlG3WFOnXLikbkitwTeqn16qSmaxZlhZS8ayMp2eykZBtr7NPTG8z1czM9nNJnK6UGc/UZrPPjnQyTapPL/GUDVC07o1PtG0MY3LTGw/TrTTQTBl0cwqQK++rj+lo1OgoHq4LmXOzCo71lyhRLBrS9I1M85tkU2KbKfBOVHAxTBIyq4+QMumSrc4u7c4rk++gz2+UMJXO8ejUq5kWZq2TpdJrWVtlq1Fu0iWvkCqO81VPL5VwTO2wj+tOMeQqmw3vNBaK07aaS2xxlZqUIiaUrBWVqiWX71DScG/M5e2v0RKvp1QU7JZtlJCuq5lPqvFUUBoxL0zZ8NYplhgQM6NNqbBTTu+w0NKtJGslkw8wcdFNrbBV0hWxlCOSr5yYUK3wVFCncJAuja8q0+7QsBLbKlRuTXQaDa+kotGWsZEsKFIXai6N67JOYO4eWxbqEy4sT5JyKg0pcNPQsVsQshZR0zEqjPFoEyPj6ttaJZrsUhUn13AOL5XuG5CoKq6O2fBwy+0xU5Dk7xPmINNmLxJQ7u/VT6ayT58pE1iv5JBhbxfScFUQrW/Q0y9ZEC6t01QubNBX7dWZbhOS7e2Qk7LRUK4vEZFykWAtVxVX8BPS7lPZ2DISza8uVxMrJGjelVgs4Nob6pVZKt+XFqzolOUa3HAVENayEpRq06ssJNCWMGST1Siwza9UozERUaox6UotdCgL47HQ8NQMsjHRTjAwz5QvKdCQ81tR2BmxE1bipV3cEfHRkS/pp5BnbWlW1NinLSSNbDPPzvCfVa2ZnZDx2I9tZy/PUHKZExItrxaUULIn0xCxaY8uFaLd7BeXahvTpjBRlKho7xEQ7m6VEK+VXmic1ikm22RS6W0rDmptGGTSqmOpFidWoyyYFSicp+SWki+pYBPSrywVkiCv2tIlZyvQq2nXqpErmi6Qm/AZGI+vbdLmjfKtj1eachNQ79aY1uttDu4XqKnVFetnpxBuKJHsVy8QpSQUcROQ8FkUYmnrUROyp84Xbi6UlRBxa5OQqfDfjmsvUdrob0+XLlOwkVWm7CvNb24T0qvuEeYiFqFt3lEoLdLlqxQYLCwR0XMXDuTxZs2tKijYk2inKxhSqKytzOjx09PWb9SVKinXlyqfG5gtFBdqp+bRLBiqq9DY5S9qDxQv7pCVKKSu0dSobhiQq6yYlCorVBbsJtZiH5WsKtIW5vBR0qus5pIXqe6UlFJx6RGSbPAQlO3pkxjoJ2aXFupsFJFwJhYS6TASHhIv6ZPSa69TUmeumhNnXe1QrZpT7tNnlK8Sol4rZFFoqqoR6hqmaRnU1e7sEZOvJ1LWrqVUFe4e19vWrBtrESRuFJwZ7dbWYGdqVlUqaNZhmWsXZxmql1NtZORTlm5o1RJrr5JR7GxXFOXrVSySomtfHNSuUmal6hTXKezS2KkjK9Lblm+kEVutopNroZiapyZYp9OpXq1UU6xcK1ZXWm0bl9eladgn1CtnlN0cL9ITai0pkFeuaVTgViqY6pXkKFVlKSoUE6ttWtSSMClR2Wqm1GunVdUn7RiVYxwm65RT7GuVlmrl02tnVONrk9ktpxCj7GyRFG9W5SZU2OvqUpiuV1Rr4B4T6WyXHhOsnuXWVa6nkN3um1Kh7tVXX2Yn4xYbKOmYE2wkHCKWqNnsUiRr25UZbtmRaS4XGJQrqeBT1m8l1JLsrZUSne9n0hLubFiS1q/dFhMs7ZHX4W9T0usoqhMZKeccWhYrqxKWrWaWVC0oFhxaqRnmXByg2m0SpuGoV57nXNxW7NuW2iqdJRgVrSMVlyvkmhWrZZSrEq5lkx0jL5FVqe0bEmhp2uLV224VF5ju3xAp7iHSV6xqlljU7eyP5KcuUtGxGFPZLKpRaKIiLo+iqy6SUK+qlRTpqBhm2OMbrRLVbmjT0fCY5FTYbOMhEuUs2pZZKWsU2Kcnq1ClqmrZD+9p2dFr6JroEyUsYtFsaRoTqm2RZCbm5VTmmS3VU6ksYJCpb5XSZmjsFFXjK+MaU2gulNYabN7WGiaqmRaaLWDTXion19cmJ58kWFio6CCS52zVZVVr25omlyoW6N1YJOhbmWUfWOfo1Fvqoh7UqmcVaxPsmBfiKasR1e2r1pJY72rSUiyullMdKC1Wk6KsKNKaKyrTVuxiXRZe6WgXFyWo5xXW62VWYWeiVqXnntRrpVSp26SaXSXZ6lVjY+gclGrlYtXmGapl1B4oK1YVKGsW2qHnIdbm4GjWXCNoJtUaqCsWlWbpJZhXZaoflCboYhgi3aVnFl7kqxYU6+VY2qahGqSjWOkVZOtYV9kqqRSe42aemeZYqCFYI2ZhVmZpXhVhq5mXZCcZahUfaGOhVOkoWVbn59+UqWTjGVol5idTqiCZZx4aXOuVmWog2teqGyHbJJrlaVMpJ+KT6CrXIdwYqqYZE6nslZalqCgUJajX4+Fa5SWblqsk1aOip1idKNSroxSmp2OWJySeWlvqGJ2kGeQpGBkcq1qZG1uslh8c4upUXKuXYdomZOUVXKubnhXnZ+PW4qCkJVvYZCLnJVWaqigWXtcr41bYqOdZG99mnFyc55tfH15nXpdk4ehZlemj5lVkpt1iGaXaJ9qeoeRdG2FloNweXaNn15rm5thZqiFUaSiY2ePmmKSnVech49pcaNnZqNvaoqbamqKpmxea614Xo1slp50VY+uY16TmndbqnZZpWmNlmGLdqBvXpmcY4KKj2x7ml+edIRocq9XXaKnWV+tY2ydllCjqVtenapTgZ9xbJGQYJ+WVZKrek2drnBTj52hXHB9mZJkdJeUYW6pcF1wrHpXmoeNcZ1ah6RnhV6pfViem25oa6OZXmaWonJYooKOd2GchZ5cWbGeWFOktFZah6KfXGSAqohUbK6PWWWjm2xjZ6icV2efrFJhpaVgWJypZWN2onhmjIyVV56bj1WHqG96W6CXgHBbp55WeJuhWWapcG6CaaZlbot2o112mYtwY6ZuaoOahlyYlHKAg2KhlGdapKhUaJylW26beZdhgpaNYnqhdHVfm6dcZoKoblyeaKByY5qHc2+MnWN/bZybV5GMnGxfoIx/YpWNjmp0ipCZWJKYlGFlppVgYp6haWF1m6RpU5italWemmx3iINwm2KYbp9clH6HmVmibY2FbpZllI1uhYJ0j4CPYoSjYICGk21+iH6SYpxweJlndJWNcWmUnF+IiouManGIp15hnZp4YZN4mXdyb3qmYmWdjXljkp9hhm6ecIVweI2Sh2CPmHZ9dIOEj3VtmIRhlaBgbpKZdF+igmqNdJJ2i2iBomplf56UW3mgj2deo5tnXouqcViDoqJSaaqZWGSlnGlfcKWmVFuirWtNm6iKZlqepG9fc6GSYnSFmn9hl3KacGWbhZJamptuaIWajmB7mpNjbpx5e4JshpxxZYqdcWSVlGp0koOEeGyUjohicaSDYJN9dZWSXnSmbmWSkm9loo5pXqGfZ2Z0o2yPaWqfkmlgpX1tZ6VxY5hxl3KGZZSjXGOlmV1moplfeo54mIJfeqZ3YIuPjGiWjGCZfIuDZo+Kinxuhm2hg16FnIVrc5KKbY9ylmtxmY9pb5OMdoR6bpOPcHZ+kXaEjGmMdJx1aHuKomNtcaCbWH6Wk3RxeXmeemlkoptjYpeedGl8homXa2qOm25loXtfjqJ2YXuQlplXepajbVmNooJlfI2Lb5JxhoZuj4iQYXKlhl14npNidJWDhHtsgJuOW5CXh2x8eIiZeGB3p31cdqJ7dW98ko2BZnahdWpxoXRnhpaNYYuLlHlji5uCZImTcneVdnJ4kpVleI6PeHZ2hphniIKGdI99apl4dXOYe22Gj310fIeIf35whZlubIWbbXGNi3ZyjYePZXmbkWZrlJtsaZCHhYRxfomSZYebaHh4nHNokIKNdn1ulZNnb5qOZIeUcIaEen2Cind9hYNzhZRyaY6abHKCgJSHZX2OnmhcpZdnYZmiYm2CkZ5kYJmgeVt5p3NqaJyWaGuPlJJbhKCIZ2SfkoBfgKKFYmuijmZqmpVtZY2cempon5VmeHOXjXVtdJ14cn98hYt9eHx/j3R8i4RsgpxxaYOYe3J8gJFvjnWBiHWHgI5ubpyIbHCNlXB4f4SOcXmOgnR0ko9oeIiYcGuRg4R4j2iImXJpj5dqb5x3bIiMhW6Rd3GWhmp1lpJikH96kXl1bp2AaH6RkGp5joh6c4SNiG56ipVua42ZcmqQhX6CimqHk3lzgIxziI51Z5aYaWqWjXNxlHSHhm2LknpkkZp1YY+bd2p4lo1udnWchmN9lpVnaZmQbXWOfXyJfXaHiXCLinR2jYpwf5JybZqDaYOPhHGOemuWkWhumYtqfZR1bZtzdX6LiG6SboWRdXaCjXZ+h4NzfpN6boWQgXKCfoePaoGJk2xtnIBsc5mIZoWNjXlrjImQbm6Uj3JvkIV6eoKPdHR2n3VjiZWUZHWLkY9obJyLbXCWi2aRgI1veo53knRqi51yYZWYcm+EjnyEenaMinpujZBvh3SKh4NydpOObGyXlWdrnnpwin14iJJmg5lvc4iTbXKViGuAjYZzfY5wjoNujImAbI6Va3ONj3tzc5SHem2BmW54hIqDa5OJcoB3j4N1hHKSg3V+epJtjoZtgpCIa4aDh4F7dY1+foJzk3CAh4Z8bZZ6dop0jXaFiHSCgYaFenKGlXdrgph0dX17kn55bZGVb2qUkHJvjpJweX6MjG90ipdyZ5WLd3iChHyMd3aOfIZwiJNphY2CcYmQa4OTenKFhIh3iHhwmH1ydY2Mcop2eI+Jbn+NhGyQkmWIj4Nvi4holpFocJaUZnyPfIGAgnaGh3x9g3t7kndxhJN7aJd6e32DiHGRcnuPg3F2lIhudY+Le3B9koN2cZCNcHeNinF9iYZzh4h0eo6La3uRhX5xe42QdWiRknhugJN5d3uJjXF1iZN5aYSYfmp+j4p0gXOMj3F1ipFud5GEdHaQhHV/god7gnp/iYB2gox3e4iCeICLd3uMe3WGjXdvk4dvg4iDc4iKcX6OfXd8jXp5jHaAhYR3fY17doaKdX2MeXeLiXB6koRwfouDe4B6gI16dIWNeHWJiHt1hYl+fneDi4R0dJGIdHeGiXqBgXeEi3p0g492eYeAg3uAfoiEcn+Pf3N9jIJ2h3l8jYBye5J/bYqOeHKKjHN9iIF5h4F2hod6eot7domIenGMjHd6fYl+hHx0j4V1fIuCc4aKenqBgoh6en2JiHKBiIV2fIx7fX2EhH59eYiHeHmDint5g4R/fYF/hXx9gYSCd4SAg4B9fICJgHZ7jYJ3fISJeH+BgoJ7g36Efn2AhYB7gYCHfHuAh4B6g4F/gIV7fYOFgXeDhoJ5fod/fnqHgn18goZ7f3+Bg4F8foOEfXuDgYB/f4J9hH98gYOAfoCCf3+BfoR9fIOHfnSGi35zgoqCeXqGg4V4e4aHfXWHiHt6g4Z9fIKAhIB6gIaBeX6GgnuAf4OAf39+hn98foWCeoGAg3+AfIOFe32BiHl/gYSAeYWAhHt/g4CBfIKBg35+gYKAfoCAgn6BgIF/fYR/f32Dg3yBgIJ+gYF+gIGBfoGAf3+EgHyAgoR7gICCg3qAgoR9e4WCf36Ag39/f3+EgH58hYV6fISGe3yCg4B9foGDgHuAhYB8foV/foCCgX2Cf4GCfn+Bgn5+hIB9gYKBfIGCfoB/gYCAgH6CgX9/gYF+gYF/gIF/f4OBfX+DgH2AgoB/gX9/goF+f4OBfYCCgH9/gYCAf3+Df36AgoB9gYF/gICAgIGAfoCCf36Agn9/gYF/f4GAf4CAgICAf4GBgH+BgH+BgIB/gYF/gIGAf4GBf4CBgICAgH+AgX+AgIGAgICAgICAgICAgIGAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA",
    "gICAgIKDg4SDg4J+fYGHhHt2e3h5gYeHhISAeHJweX+FiYSBfHp8gXZ7h4aChoqJgoSFgXx1e4KEgIWCfXl5e3V0e3aBjImMg3p3dHN3hIqPkYmKgYGCeX2AjoN+gHFydXWEiI2MjIJ2fG92fYGGh4h+dXd3cHeChouSkIeFfX+Ejo2HiYV8fHNwcW5zfH6EiY2OioZ9c3BubnN9gouOkZONi4V4dnx4gIyHiIZ+eXZxbnR3goqSkJKTg318d3x0c3NwdXl4h4uKh4R7enx4hoOCh4GCeYN0doOBkpGShnxwdnR+iYmSj42CeHRycW5ug4mPioaCfW53eHp7coqCj4SMf5R4jH9ugIWIg4RzcoCVcIF/lY2Sd51xfHB/bm5rb4l3eYORa5V1jnyGf49mgoGFc4pzjHqXcmmRa5uPi4idfpZ8bXlyi392kW1sj3h5enKLf5p3hY59iW9ncnCMdWJ0nnaXZ22LY511mGuWi3+WiZRkoGqkgpl6cmhxn3qOWomEXaRVkItooHaPmml5lZqMXmCKcoF8XWebWpeSn2ZpsJSXjJJZm6JamnphmWGkp1+eVJSqTKdyZGGId0+qiWmlh4lSp4CZY5J5baxSaWetkF6RoGSde15VPm/U1dQlIcfYMiFIotsv1KHEMEPL1zgwOCfX3eFGMb4gK7DQrC/lwC8f1NgesdvGGCzd1CWx5TIhmcnOOTDnPjXNjkQevd+pJEXiPyuxzcsxWr0rMGTXxLNjJb7TK1rM1EonydBSMNm+LzVJ0W8pd9VPOErWwR5Q3b8mPdTHQja9VW7CPmtn0K8n0sdAMaDNvy1UzcKtJEDgyCcn2NckKODYICPj2h0i4d0tKbHLOcLSLEPOyDIn19guLsnTPC6p0bw5VLCqULBJZqOOxXcvUbDCsjBU1EA+t0jHLNbDMDaZ4UpCMcTPcCQo4s8hKuHjKhTwqRog5OcWUOHmECrjyjci3tRZJEa4vitB1t8iL9bXGRPy3VgS6OwPJMPwIR/orSwg5NgZueBZFy3pzyJAvK9EpmM/x+c4Gjrg6R0nP97gETcy78oWNbHkax8u3NnPG5LR1tAnQDba0h8i4dKjGUO2JO0YGtX3ywJN/dQFHfniCc3q6Arc7xoZ6tkOKcTpC+TtJBM79R8Sz/LPIhnz4yYO3/AbFCD6HQrp9BkR8+EMBvDyCTrv8xkS7y3iEvcYFvDw5ATqODgX0l+d5RAWV+z0FxfvP+kM5CTwHCDVEvkPzyYe9HIXDOn8uQMr/UAOwOLrFGrK6BHX1scYD/vUHQrf9hUV6LBBS98tD/DpeAnt9BQKmfwTIB/l3h7kFarf0zwnvNwxJTrk4CIe17bhXkrxBM3kLR0O89eLJunGBx/7ZA8m/eEqDr/wEiIU79cozD8d9kJByDjuEd9DDzf7u97JDQ4n6T4m1PYdNDcX3bKBLR/u7hcY6OPHKCPXDvZmJSzf9ArT7ToeDOvtJRMl+zUMzfZJCGHjMhof9N0aCu7wEDC++OQlFBjyGyTP3ijeLDA0NfLaNrQc7lFMGL/zFBTX8xIcLfTdBDDy2w0Z8u8NKuBBziTjzho55OMNJu2kvybZzCbcThflNuokFvXBXAjm7igONvMtCd/wJQ/n9RYQ6/EVDO3zFA3d9Rwe3NsxH+jJRiDh0RjOosYxLOI1HMPO3TRqxr4sIeE0JtLezCs00kImmsY8ONjkOTc9zzAW1ernGxTjIFzZ5TwlSt4YIu3hJRbm3iQP2t4sJdvwH6rPxhwf6s4gK+rIFTHixBc39hNQu+gYEfTuFBzp26wO6tEPYdfrJiXdxS4S1OPQG5+9tkGv3ClW08YXxNwr2SbSQDLZNFBZ07If0eY+Fovk3RNc5Ck4PeLOJKc3QMvMricvU9rCUDpD2HVLLNfUHCzd17JBMJw500NjZVnHN8A13jc2jC3frK82K8+3NEXeu8AYwcF3sUvgJUlpyXso1MQ8QzfWMb9o09EgxjDD1i+ttCvFmdXCHLO4vDNhyy1C27w/J9wxXk3VqCHRwtUwX0M4Jt7ZNs8oyi85ztLPIV/PVp4sOLbIvrJUK8tytCap1WlSqb+xny7TcCLVO9c3P94qrD/LvTItzcdeMzTlUiKW3N0XNNTPJzfM07wj1b0fQtXJMz3Qvi83z9woKrrTyzW7xp46Kdu4ryJS03amMtUnP8zKPFG9uzgu0qadLsLKtzA+zECYu8swTbXLQqdDoaUo24nRLCjD2kkwy1NRObbWQ7VFWZTAyi8n2s8wQ8VWRjTUR7BU0ClU1a1VJ9eTOTnUyzgmzMsjpNbNQzaguLCYSULDO1KQlbdOy0eqMrXSNTyvzC5VzqRVPJm1MNbCM7SXRqQ3ccel1SlV00ZVZkO6mlSqjLk8wUpPU8ijL6dvyDNd0sUySYVzQmvMmq1Duzwt1cZDu0BayjTBqz/EN5SPvD/BxERPR1u6nivQSHPEr04uy3pDU7nVQi+rvFdXy7hGSK5NLMXFrzK52DU/qZ6VQcttP4DSPTi+sTidacRK0jQws6dNs8fHNSTauDlwr8QtvNMmu8mzRkHUUDA+zMwuWsxSNMS+NlPRXiyh0qAuqtQ1TT/NYjjIsFdIo3W2NMDCTFNC0kxIlmRkaXaSXZGzP8BPWb7GcjZBx6AtycqROoilNaLQdz5dxj4wqdmfMFK+yje9pS6gxL6lNslXoTdByEu2qlbCP741UrPPM0OlwMoodsy7MEfXzSc+0qMsYc5YLa7YXzRA12EprtVNOLvPKjTNzDRN2bIpK9q1JsXYvCJkx3JBtM40RVDTmS7Ftb80MrnTTTLF0jQtztI6L67OVDLKxj4rwM9NZLmrMKmyWK45yrk2ubRKTEnRWz+dvTuat7VHQ71vf3CbTLy/LbVszUE5zoo3pcJuN8k6uj2a1DLFV0Q9uMlCT8WrNUPSTExjwj2mwj2rtqVGOb7EVzW3xUtGsrpGQ7Jsuq8/uD66T2G7alWSoYl9T84vTca1jCvByZWbMctQO7rHSEKxqUxIxKtQMMXKVUSuVUa6vq9JTY40wL2oezbPXTOKwbhFYrywNYTHfjaE0TmlQsisNY2ivDu0nYmmWmqGZI5Ey1M0uMGjRV7NQDHAy7A1QspWMdS2Qj5mzkQ9wrNrM7zKTz9ww0hemaKwTo1RlkXDxT1gRrqsOre2lkxNt7Q3uK2vQlK6okq3xTZVnJFmccRLULVDemDBrkNOjr5WWrqtPpBVkn+5nliiRp+0Q8GgQlWdnFJmfNJJRHCoQHq1vls/zDpPorWxP5mzmkqKWbCvSJ9mtKw4pVuoxjuYcr5KRZ+4tjO8XsNUVaZFWL26OruzTUCOv6NVoVGnZGCkYIZfq2WjXFi7aUBtwqpFRdB6PD7Kuj1HwaY2wb9IRW2+Tmi6tThWtsY+TLiApmVmaVGYwUVJrcShUTS7w0BBrcZFSMq1MWS8pj/DsUR+QstHTcJ3THZCvLNwdkKZv0tKup1ORs2UQU+twD9WwnNEnp61N7zAUT5Iz1BMoaGCNsuyTFVTxziRxXA/n7tgXEbNQzXDrLU4uMc2UqHHNUvAtrA3ucU/OqfCqESpnEdUy19VSL66NUTAsHa3WVdKubg6Ur+3Qj7KY1Ceoos+s8ZYO6LFTT+Qxpw6n7GvXkGZv2BFtm23PaOwW6pEp7lUUI60dz95xbc4rLBsRFrCXEKuxlU+bsViQ1fAsEVJra+UWV+6TJWtSmqukFRejrOZR7uiTlhku0pJw8A/SbafSEi+xUFLrbdOSrBrqkXCTk+1X69IVLuZWXKjsUhSbbqasVBHpWGvWnWbgbhZR7txRUy/rEChwao6Z7OlQZK7kE9gw0VOk8FrOraisUqlpEtDuMdIPsKwO2mwvEpXn6hbYrVHt3BsXVm5T71bVlJMwVFsw3FXR1ixTZ7DfUaHm6RgUW2gprByWWRZo1uzX6Jnn2FhoY5GpLxUgUW+oEama7dMR8GQZU+to1Beq64/p7ecSlLBaqU+o6VbqYW9SEWYpbs/taFHd6CnWJWpZ2Bdr2Fdrq9aRq6xTFGsu1VIkMSNOmW/dEOXvqM9ZLmFeVS4rkJIt52IbKW3QkS3w0NGtKRVSsS9RkCxsUZkvLQ5UcW0PVW6n0ebvFg/q8xWOXmxU1apvKJBg6lnkqSwXEOIrJNbo7xERa65WT+7vXFGnJ5PmHe5RlK9XnlIvLNNT7SbP6yjpkuovpNAW7OKVES/saVPS79caGFanqukaT2wuFVVYblrTLhvX1O4qU9KqLNJm3rBSE6jq6JFs6WoSVC+Y2ZNoouZYF+2VKCOTmGVr6dbskVJvqJdSsG+RUKjvGY+rK+wVl2lSolmsVZTw2RSQq6/TU2pv1lMXGekqrZYYFGxXl6umqNKpmZOraSwRXmmdWxByJhgSTm4wqlEfL2FQUu9qYWRVbFXW2NRwq1HorRRTE64uUqMXqRLWrRtfKKapGNHo4+osEOiwz5EpsOvO6S2XECwy0I8v6dKQLjBWkiponhRSrTCUkZYw3ZJb7a3OW24W16mu2JEW7WlS6WwSmSXdViUupdGfbBxVYemWJW2pzpovalVXbhrR2afpGierm1ZW2tyrI9XnGxtdoFctWmnVFaoY6ZRs61XW6eeVFZquYlQomu0d0Ojm4+XTW+0U36hWbdPWKmJplCZrqpHVKmvWm+ubVmcXnGzm3NNaqKSUbSIUWGhq1RcsqRTTlq/rHFGl6xwUVy9k3JbsndDXLmeVGC7o0NGvLVXUGG1TmOjsahPWJ+tRompr61VVlGdmptup6xRXaFZV3G7rkpMtrFLTpu0VG6zjkuPq3Zra5N/Xa2XU6lSiK+MX0uxuERSu69LUrSvSFG5j0ZpuK5KZaelUmCsYKlnjVaolVGpiqNgYmpcorGSWl2hlF1RlLB3kVGTpqFeY7FxTmqrnWWPimWAhmSgYKOfWpVVlq1deWSJpFtlorJrU3WbkFuTq1plhpGYc5V2W3OVqnFYop5cVKWyUGygomJJt65PZqePYV+pVWiynldRt6pDTr+1RVyioXVtmqdMWq+BhVaprHJMgappmWGhj1dXqLJUbnetY1ScjrNWXZp1goWbfWRZpZ99TqKvk0xmsoRTf6mlTVekqJpQtXdaYpObWamUn1NXqaCHW2ymbFyefX2OiY91dGlmZqioZHNfe5KVpFuLd3qPY6eDi2Z5kndbcqOfelmRmVqnmlltZqxrco5yamerj1d4qo1edaGMZH10cnibdXuinWNQmZt+h2upY3xid5xujFqnjpBcgKZpY2+fkHhqpWeTWJSicJZnmHVah6eaVWONsGZMq5xuWaabYWlgsFxgraRUWKqzTVK2qk9UtolRY7GdTmmloVtfrJhYh5J7WJamcpZXpXhgo5h2WXuxclWEqnpPjq9yV2yuaUygq59Pl7BWWZupZmh7n2VdqqWGWmWUkV+ZqnZxX22TaG+VmJRZmXePdGuJcqePYVqsk1mGnJprcJ5kWaaTYpeibmZlpFZmo5FomX6Ec4x7UKetiVKMqJhYZ5SMlXiZcW2YZW54iJ53hIaDXnWUbmeMqoxcf5x4VWysm5BwlmJad56ifJqGWmKgb3p4lotvdYaOiJxZaW6co2eVY6VYe5+JiG6BiG9fp4KEeFuYo29bYKSyWlGltVtPlK19R661Xk5nsItOprRSTma3p1BknpmYVWKooW1mlaFUkaiLaVqcXGWbrnBYlm6SYp2AlGptbXGxe2NepYhchpmpYmuIfJJukmxcnI+LcIiiaFRxoYemZZF0Wpdpn5xoenekg1hop6lcW5SjZVilpG9ad6FyZWOUnqVfY299ioGmlFRkrZ5Tb7GSYF2mcFuad5KkmlRNo7VNSLPAaEBou4tBYsGxTFCmqWJRsaJfXI6iX22mmVRxkKFefKZmZGqbm2WemlRdmbRhS6azjUp2sndSgbNkU6ahXFaYrF5vopdfZaFjao+jpF5eV56mZJSZqWRQc4WioZeHWmRyZ5ahnGWGhmp1XqymWmh2pHFQoKKIVKWeYlWfsl1fk55ga6WIWnivWVKMq6dWlKBkYZyWZnCXnVdvpWZ8XaGgZJVpgX+fh1mYh4pqbKB3W26unWNjnqVcVaWhan5yoVF1qF13aKl0YZWmelZ0qqRfXm+bZmyirWtdgo6gS2GwtXVBe7CeTWyxYU+zp2RKtLpHUKO9WkiHtGNQbKOzYFGLpHtiaq5tWp6ljWBXmVmXs211W6GBXm6ZoZxbdG5di5yukllsnF5lsIBejZegR56xY1Jnsm1UcbCcZWaMnHRqa5mVem6hYGGhlGlRoLNnVGqikW1vqmplf153o56TZ2GakY9aj46Pglqem3KQZXOXb5hjfpt3inaGYpiScm1drJJcbJSheHZkm5JwbmqRlo5we5pzaWeQj2+Neol1k4xah6GXX2GnmViCqXhjcJ2FWImhhGiVlG1maqVra5uRk11wloJ+jXSYa4ByhnGQo2l9bXSJYJaZkYSMXXiCnYdckpqXZZBulW5diZ6MbIieY2GRrG5YnYZ+Xoyli16JlHZidpuUboiHeJBvb4WJoG5ekXaYi2CCpZ1YU7KTY1Oxmk+TqI9JqamWSouxZ1lyr3BnfapZU6SabVaqrmJidIh8bJ2WbZdhYpKNkpSVZ1ONr1VXsLJoS4CyaE2dqZVVkKxraGlwdJGmm1xdhJ2JZXGann1ib5NddaOjimNjlJZtiWJwlKaDan9kk4ZvhIiYkmhtj2mChJSJenWZW3GrbWNhqqBiaG6eZnOTk2WWp29UWausa1yekGBTkrOVZmRshnCCon1jf4yVe3KYZ3psi6RogW5ui2iArJ5XZGmjboKclIVVhpFxkp2jYllsnnZ3j6ORWW6ImXBjnYuDcpORYYOQjWRxo4pseXKGa5WgbmlskHlokqCXX3CfjVtpnn90cKaHXpKIeGKDpHtcmKVmYm2fkWeBmnBtdp19X4iekV6JnYVfY6CaZnGXlH51fWdumIF3g5yPcGtrlG9+i5KPeGd9mIVybZV+b42Lcn6Se2yFhpdybo9okoiLh4V8Z4OMfX6FkGyNjHFqjZt6aG+Zf4aJjW5jkoqYZ42VbGWFmoZwjYhsd5CUa3OPbYmMiI92f2SLlohrcJuHYoudcnJ3km91mI1ud5B6aoWQj3F8jGqDiIeIfopshJ5yXXeemWdslJdik4hobJOjY2uOn21im5ByZ4CiZGmanHRigppzZZGQg22WimhwlJN5bouGbnyJmo1naZiCcm2PnGtni5WLhXGGa32Vfo1zcI2CjXF5nXVjbZOZhmqKjXd7cYGOlG9vkYtwepaEZ36ThmiPmW5hjKF9aICSbmx2nJB4coyFanuPn2Rmk46OZoeSi3VrhpKKaG6RlHGHmnVqdX18iZCQZXeXimx1lI1sd4Z4iIiSe3Nsj5B9anSbf3NvnI5yaoiAa5GHk22EgXCPkIJxdJJngJuCb22di2NwnoJmeZiSaYKSe2yRemyJh4+Agn11g49vb5CXbWmNm4FjgJeRZnmBhIGBkoJ0c4yCd3eKjHl9gYV1f32PhnhtdZmIdH2HgXh6jWx6jZZ4apKPbmuJkn+Ih2h+kZRoapqTam+QkHB2lXR8h4lpfJiLaXCVj3Z1eoORcHiIkHtojJV0dYmQb26Tkm9pkplxa4+QeGiHlIFviJR/cmyRgnOLiohteY+PcHmPfXB0lJBve4mDeHaSfnF/hYyDd3uFjHZzhYt7eoWJhW2CjIlwc5WFcnKTjGl7lY9od5h+a3eZkGZ2ko9ubJSQcnKQjHJ1h4t2dY97fYaIdX6Ld3eEi4Vwgo6BdXmTgWx0lYVxfJCQZoWJimx2nHh2bo6Rcn94ioh0b4uVeXN4kXpvk4R7b4iNcYWFjnJ5fYp6g4t3eICJgnWLhnh9fI5rhZKFdXGVe3GAkHhxj4V3b5eNZ3iWjmN9nIBnd5yAaIaUg2d+kIlyhYx5eHGSiXZ3iYlydouOgW6BkXd4gYl6foWEeIGHgYBzhoSDgIF8g3uAgYWIeHh/hoZ/dIyGfHV7knh1gYyEc4CGhXl9jHd+eouGc4GCiXeFg3p7gYp9eYKDgXqGgXeFiX5ziI5weY6NcHaOh3R0lINxd5CNaYaNhnF1lYN0dImMeXqGfoB2jId0doyOb3yLiW2DlHd0eJZ3bJOJb3SViWmBln5oipdwbo6WaWuZlGpqlZRwa5GNd3KJkm1zjZN2aY6Se22Fkn5xfot+foKAfoOAeX6IhXeDgXuCfYl4fId+gnl+jIV5cYGShHB/kHtvhZR6bYOUe2uDk4Rtf495dImQeGyPi3lviZRueYeLenOPfHuDhXx2jYZ1dIuPeXCEi4Z5dot5gYODg3GHjYJxepGLbHOVjGxxmI5ocZWQaneVhmt6mHpqipR3ao6RdnOGi3V5joJ2goJ/gIJ/eYeFdol7f3yLhHKDg4pxhI90e32OenONgnt7gYl6fYZ8fn+Gf3mGgnuBgoN5goWCeH2JfX17i4Fzf4mJd3SLjHR4h4l7dYqIdH2Gi3V1joV2d4mJe3l/hn9/gYF/gIF8gISAgXt9hoV9eIeDfHuHgnt/goZ3foqBeHqIiXV6iYd4dYyGdnmMiHB8jopxdJCIc3mKi3R5iYR5e4qCeIGCf3+Fg3WBiYF4fouAdYOHfXqDiXp6goWCeoJ/gIOAfX+Dg3x+hH2BgoJ8fYOBfoCEfnyDgYB9goJ8g4B7gIaDeXuHgnx9hIJ5g4SAeX+If3p+hYN8foR/fICGgXmChIF9foZ+fYKDgHqDhH59gYOBfn+BgYB/gICDfn6AhH99gYJ/foGCgH2Bg4F8goN/fH+Gf3uAh394goiAd4GIf3mAiH54hIZ8e4SGenyGgnx8hYN7gIGAf4GBfYCDgX5+goKAfn+CgIB/gYCAgYF/foOCfX6Dg3x+g4J9fYOCfoCCf36BhH19goGBfYKCf39/goCAf4GBf39/goB/gYB/f4KBfn6Cgn5+goJ+f4GBf4CBf4CAgX9/gYCAf4GAgH+AgX9/gIF/f4CCgH6AgoB+gIKAfoCCf36Bgn99g4J+fYKDfn2Cg35+gYF+f4OAfn+CgX2AgYF/foKBgH+BgICAgIF/f4CBgH+AgoB+gIKBfX+DgX5/goF+gIGAfoCCf3+AgYB/gIF/f4CAgICBgH+AgYB/gIGAgICAgICAf4CAgYB/gYCAf4CBf4CAgICAgH+AgYB/gIGAf4CBgH+BgX+AgYB/gIGAf4CBgH+AgX9/gYF/gIGAgICBgICAgIB/gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA"
  ];
  function jetons(kind,t,amount){
    function take(id,delay,gain,pan=0,speed=1){
      const key='felt'+id;
      if(!cache.has(key)){
        const raw=atob(recordings[id]),b=ctx.createBuffer(1,raw.length,rate),out=b.getChannelData(0);
        for(let i=0;i<raw.length;i++){
          const x=(raw.charCodeAt(i)-128)/127;
          out[i]=Math.sign(x)*Math.expm1(Math.abs(x)*Math.log(256))/255;
        }
        cache.set(key,b)
      }
      fire(fx,cache.get(key),t+delay,gain,speed*(.983+.034*rand()),pan)
    }
    switch(kind){
      case 'blind':
        take(0,0,.31,-.13);take(1,.119,.37,.11);break;
      case 'call':
        take(amount>=1000?1:0,.16,.48,.06);break;
      case 'raise':
        take(1,.075,.36,-.09);take(2,.287,.54,.11,.96);
        if(amount>=1000)take(0,.387,.255,.17,.97);
        break;
      case 'collect':
        take(0,0,.25,.16);take(1,.046,.38,-.16,.94);take(2,.14,.395,0,.985);break;
      case 'pot':
        take(2,.01,.295,-.11,.94);take(1,.236,.34,.1);take(2,.352,.54,.04,.925);
        take(0,.477,.22,.11,.95);break;
    }
  }
  function play(kind,delaySeconds=0,amount=0){
    if(!ctx||!fx||hidden())return;
    const t=ctx.currentTime+Math.max(0,delaySeconds);
    if(kind==='slotLock'){
      const clack=sample('slot-lock',.2,(m,h)=>{
        m(0,193,.47,.031,.18);m(.002,655,.33,.017);m(.004,1680,.19,.012);
        h(0,.026,2300,.17,-.55,.65,.07);m(.037,435,.22,.023);m(.039,2540,.11,.015)
      });
      fire(fx,clack,t,.89,1+amount*.055,(amount-1)*.52);
      note(fx,[67,71,74][amount],t+.038,.16)
    }else if(kind==='slotTick'){
      const tick=sample('slot-ratchet',.06,(m,h)=>{m(0,745,.18,.009);h(0,.017,2070,.085,-.2,.5,.1)});
      fire(fx,tick,t,.54,1.3-.58*amount)
    }else if(kind==='wheelStart'){
      hit('slip',t,.55,-.36);hit('knock',t+.08,.45,.2)
    }else if(kind==='wheelRoll'){
      const rail=sample('roulette-rail',.24,(m,h)=>{
        h(0,.225,1650,.067,-.12,.89,.41);h(.005,.21,380,.088,-.3,.76,.35);
        for(let i=0;i<11;i++)m(i*.017,725+i*9,.023,.005)
      });
      fire(fx,rail,t,.85-.57*amount,1.26-.6*amount,.52*Math.sin(32*amount))
    }else if(kind==='wheelTick'){
      const tick=sample('roulette-fret',.11,(m,h)=>{
        m(0,1280,.21,.012,.07);m(0,2440,.132,.007);m(0,560,.15,.016);
        h(0,.015,3400,.1,-.28,.72,.07)
      });
      fire(fx,tick,t,.54,.91+.16*rand(),.55*amount)
    }else if(kind==='wheelWin'){
      jetons('collect',t,100);
      [67,71,74,79,83].forEach((n,i)=>note(fx,n,t+.08*i,.2))
    }else if(kind==='wheelLoss'){
      hit('knock',t,.49);[60,55,50].forEach((n,i)=>note(fx,n,t+.12*i,.15))
    }
    else if(kind==='tap')buttonTap(t);
    else if(kind==='check'){
      hit('knock',t,.83);hit('knock',t+.145,.67);
    }else if(kind==='fold')hit('fold',t);
    else if(['blind','call','raise','collect','pot'].includes(kind))jetons(kind,t,amount);
    else if(['deal','flop','card'].includes(kind)){
      const n=kind==='deal'?2:kind==='flop'?3:1;
      for(let i=0;i < n;i++)hit('slip',t+i*(n===2?.115:.088),.99,(i-(n-1)/2)*.24);
    }else if(kind==='win'){
      [67,72,76,81].forEach((n,i)=>note(fx,n,t+[0,.09,.18,.29][i],.17));
    }else if(kind==='turn'||kind==='ui')note(fx,kind==='turn'?76:72,t,kind==='turn'?.12:.067);
  }
  if(typeof document!=='undefined')document.addEventListener?.('visibilitychange',sync);
  // L'arcade partage le volume général et le cycle de veille des bruitages.
  function arcade(){
    return ctx&&fx&&on&&!hidden()?{ctx,fx,fire,stop}:null
  }
  function arcadeMode(active){if(active!==inArcade){inArcade=active;sync()}}
  return {unlock,set,play,arcade,arcadeMode};
})();


;

// Rendu de la table. Aucune carte adverse n'est demandée avant l'abattage.
const suits={s:'♠',c:'♣',d:'♦',h:'♥'};
const stageLabels={preflop:'Préflop',flop:'Flop',turn:'Turn',river:'River',end:'Résultat',finished:'Tournoi fini'};
const crown='<svg class="crown" viewBox="0 0 32 26" aria-hidden="true"><path fill="currentColor" d="M1 4l9 7 6-10 6 10 9-7-4 16H5zm4.5 18h21v3h-21z"/><path fill="#fdf2d9" d="M16 8l3 5-3 4-3-4z"/></svg>';
let focusSeat=0,sweepTimer=null,pendingMove=null,creditTimer=null;
// Les gains sont déjà enregistrés côté serveur. Seul leur affichage attend les jetons.
function visibleStack(g,i){
  return fmt(g.players[i].stack-(g.showdown?g.payouts[i]:0))
}
function arrival(g,me,at){
  clearTimeout(creditTimer);
  creditTimer=setTimeout(()=>{
    if(mode!=='table'||state?.game!==g)return;
    for(const i of g.winners){
      const amount=$(`[data-balance="${i}"]`);
      if(amount)amount.textContent=fmt(g.players[i].stack)+(i===me?' jetons':'')
    }
    $('.play')?.classList.add('collected')
  },at)
}
function card(c,cls=''){
  if(!c)return '<span class="card slot" aria-hidden="true"></span>';
  const rank=c[0]==='T'?'10':c[0],s=suits[c[1]];
  return `<span data-card="${c}" class="card ${'hd'.includes(c[1])?'red':''} ${cls}"><b>${rank}</b><i>${s}</i></span>`
}
function pair(cards,cls='',best=null){
  return `<div class="pair ${cls}">${cards.length?cards.map(c=>card(c,lit(c,best))).join(''):'<span class="back"></span><span class="back"></span>'}</div>`
}
function lit(c,five){return !five?'':five.includes(c)?'lit':'dim'}
function status(p,i,g){
  if(g.winners.includes(i))return '+'+fmt(g.payouts[i]);
  if(p.out&&!p.cards.length)return 'Éliminé';
  if(p.folded)return p.out?'Éliminé':'Couché';
  if(g.actor<0)return '';
  if(p.allIn)return 'Tapis'+(p.bet?' · '+fmt(p.bet):'');
  return p.bet?fmt(p.bet):p.last||''
}
function dealer(i,g){return i===g.dealer?'<span class="dealer">D</span>':''}
// Le serveur ne donne que le palier porté, dans le même ordre que les sièges.
// Les anciennes tables et la démo solo sans palmarès restent compatibles.
function seatTier(i){
  const at=state?.ranks?.[i];
  return at&&typeof allTiers!=='undefined'?allTiers.find(t=>t.at===at):null
}
function seatRank(i,lobby=false){
  const t=seatTier(i);
  if(!t)return '';
  const player=state.names?.[i]??state.game?.players[i]?.name;
  return `<button type="button" class="seat-rank" data-cmd="seat-rank-${i}" data-metal="${t.at}" style="--alloy:${chipTone(t)}" aria-label="Voir le rang de ${esc(player)} · ${t.title}">
    ${awardBadge(t)}${lobby?'<span>'+t.name+'</span>':''}</button>`
}
function winnerText(g,i){
  const q=g.players[i],multi=g.winners.length>1;
  return `${crown}<b>${esc(q.name)}</b><strong>+${fmt(g.payouts[i])}</strong>${multi?ico('right'):''}`
}
function focusText(g,i){
  return g.showdown?esc(g.players[i].combo):'Tous les autres se couchent'
}
function nextSpotlight(manual=false){
  clearTimeout(sweepTimer);
  const g=state?.game;
  if(mode!=='table'||!g||!g.showdown||g.winners.length<2)return;
  focusSeat=(focusSeat+1)%g.winners.length;
  const i=g.winners[focusSeat],five=g.bestFive[i];
  for(const node of document.querySelectorAll('.play [data-card]')){
    const yes=five.includes(node.dataset.card);
    node.classList.toggle('dim',!yes);node.classList.toggle('lit',yes)
  }
  for(const seat of document.querySelectorAll('.play [data-seat]'))seat.classList.toggle('spot',Number(seat.dataset.seat)===i);
  $('.prize').innerHTML=winnerText(g,i);$('.combo-win').textContent=g.players[i].combo;
  if(!manual&&focusSeat<g.winners.length-1)cycleWinners(g)
}
function cycleWinners(g){
  const remaining=state.deadline-Date.now()-offset;
  if(g.stage!=='finished'&&remaining<400)return;
  sweepTimer=setTimeout(()=>nextSpotlight(),g.stage==='finished'?2600:Math.max(800,Math.min(2600,(remaining-100)/(g.winners.length-focusSeat))))
}
function handLine(g,me){
  const p=g.players[me];
  if(g.actor<0){
    const multi=g.winners.length>1;
    return `<div class="outcome"><strong class="combo-win">${focusText(g,g.winners[0])}</strong>${multi?'<small>Plusieurs gagnants</small>':''}</div>`
  }
  if(p.folded||p.out)return `<div class="outcome muted">${p.out?'Spectateur':'Main couchée'}</div>`;
  return `<div class="outcome made"><strong>${esc(p.combo||'Carte haute')}</strong></div>`
}
// Une zone de mise par siège. Seules les mises ramassées vont au pot central.
const bankTotal=g=>g.bank??Math.max(0,g.pot-g.players.reduce((n,p)=>n+p.bet,0));
const dockFor=i=>$('[data-bet="'+i+'"]');
function potFace(n){
  return `${pile(n)}<div><span>Pot</span><strong>${fmt(n)}</strong></div>`
}
function wagerView(g,i,own=false){
  const p=g.players[i],tag=status(p,i,g);
  if(!tag||g.actor>=0&&p.bet&&!p.folded)return '';
  return `<div class="${own?'mybet':'wager'}">${esc(tag)}</div>`
}
function feltBet(p,own=false){
  if(!p.bet)return '';
  const raised=p.last==='Relance'||p.last==='Mise';
  const label=p.folded?'Couché':p.allIn?'Tapis':raised?p.last:p.last==='Suit'?'Suit':p.last==='Petite blinde'?'SB':p.last==='Grosse blinde'?'BB':p.last==='Check'?'Check':'Mise';
  return `<div class="${own?'mybet':'wager'} stake${(raised||p.allIn)&&!p.folded?' push':''}${p.folded?' dead':''}" aria-label="${label} · ${fmt(p.bet)}">
    ${pile(p.bet,true)}<div class="stake-text"><small>${label}</small><b>${fmt(p.bet)}</b></div></div>`
}
function feltBets(g,me){
  const n=g.players.length;
  return `<div class="commitments count${n}">${g.players.map((p,i)=>`<div class="drop pos${(i-me+n)%n}" data-bet="${i}">${feltBet(p,me===i)}</div>`).join('')}</div>`
}
function previewBet(g,i,n,label){
  const site=dockFor(i),p=g.players[i];
  if(!site)return;
  site.innerHTML=feltBet({...p,bet:n,last:label,allIn:n>=p.stack+p.bet},i===state.me);
  const el=site.querySelector('.stake');
  if(el&&moveOK())el.animate([{scale:'.84',opacity:.68},{scale:'1.1',filter:'brightness(1.34)',offset:.48},{scale:'1',opacity:1}],{duration:380,easing:'ease-out'})
}
function cancelLocal(){
  if(pendingMove&&state?.game?.hand===pendingMove.hand&&mode==='table'){
    const i=pendingMove.seat,node=dockFor(i);
    if(node)node.innerHTML=feltBet(state.game.players[i],true)
  }
  pendingMove=null
}
let collecting=false,collectTimer=null,runoutTimer=null;
function stopSweep(){
  clearTimeout(collectTimer);clearTimeout(runoutTimer);collecting=false;
}
function collectWagers(old,g){
  const c=g.collection;
  if(!c||!old||old.hand!==g.hand||c.street!==old.board.length||old.actor<0||
    (c.seq===0?!old.blindsOnly:c.seq<=(old.events?.at(-1)?.seq||0))||document.hidden||!document.querySelectorAll('.drop').length)return false;
  const existing=old.events?.at(-1)?.seq||0;
  const actions=g.events.filter(e=>e.seq>existing&&e.seq<=c.seq);
  const pot=$('.pot'),moves=moveOK(),me=state.me;
  if(!pot)return false;
  collecting=true;
  const fold=g.actor<0&&!g.showdown;
  const hold=fold?405:690,travel=moves?(fold?310:410):70;
  const movesToPlay=[];
  for(const [i,n] of c.wagers.entries()){
    const p=old.players[i],el=dockFor(i);
    if(!el)continue;
    const e=actions.filter(e=>e.seat===i).at(-1);
    const label=e?.action==='call'?'Suit':e?.action==='raise'?'Relance':e?.action==='fold'?'Couché':p.last;
    const shown={...p,bet:n,last:label,folded:p.folded||e?.action==='fold',allIn:n>=p.stack+p.bet};
    el.innerHTML=feltBet(shown,i===me);
    const amount=$('[data-balance="'+i+'"]');
    if(amount)amount.textContent=fmt(p.stack+p.bet-n)+(i===me?' jetons':'');
    if(n)movesToPlay.push(el);
  }
  for(const button of document.querySelectorAll('.actions button'))button.disabled=true;
  const speech=$('.speech');
  if(speech){speech.classList.remove('marked');speech.textContent='Fin des mises'}
  let delta=0;
  for(const e of actions){
    if(!(e.seq===pendingMove?.seq&&pendingMove.hand===g.hand&&pendingMove.seat===e.seat&&pendingMove.action===e.action)){
      gesture(e,delta);delta+=50
    }
  }
  pendingMove=null;
  const anchor=pot.classList?.contains?.('empty')?pot:pot.querySelector('.pile')||pot;
  if(moves){
    const dest=anchor.getBoundingClientRect();
    for(const node of movesToPlay){
      const where=node.getBoundingClientRect(),x=dest.left+dest.width/2-where.left-where.width/2,y=dest.top+dest.height/2-where.top-where.height/2;
      const label=node.querySelector('.stake-text');
      label?.animate([{opacity:1},{opacity:0}],{delay:hold,duration:108,fill:'forwards'});
      const chip=node.querySelector('.pile');
      if(!chip)continue;
      const r=chip.getBoundingClientRect(),dx=x+where.left+where.width/2-r.left-r.width/2,dy=y+where.top+where.height/2-r.top-r.height/2;
      chip.animate([{transform:'scale(1)'},{transform:'translate('+(dx*.2)+'px,'+(dy*.19-8)+'px) scale(1.09)',offset:.29},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.71)',opacity:1,offset:.94},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.56)',opacity:0}],{delay:hold,duration:travel,fill:'forwards',easing:'cubic-bezier(.36,.03,.24,.98)'});
      node.querySelector('.stake')?.animate([{background:'transparent',boxShadow:'none',borderColor:'transparent'},{background:'transparent',boxShadow:'none',borderColor:'transparent'}],{delay:hold,duration:travel,fill:'forwards'})
    }
  }
  salonAudio.play('collect',(hold+travel*.65)/1000,g.bank);
  collectTimer=setTimeout(()=>{
    collecting=false;
    if(state?.game!==g||mode!=='table')return;
    afterBets({...old,events:[{seq:c.seq}]});
    if(moveOK())$('.pot')?.animate([{scale:'.96'},{scale:'1.13',filter:'brightness(1.5)',offset:.34},{scale:'1'}],{duration:340});
  },hold+travel);
  return true
}
function table(old){
  stopSweep();
  const g=state.game;
  // Quand les deux blindes suffisent à déclencher l’abattage, poser les deux
  // piles d’abord. Ne pas montrer le tableau, le gagnant ou la main adverse.
  if(g.collection?.seq===0&&g.showdown&&old&&old.hand!==g.hand&&!document.hidden){
    const players=g.players.map((p,i)=>{
      const bet=g.collection.wagers[i],stack=p.stack-g.payouts[i];
      return {...p,stack,bet,cards:i===state.me?p.cards:[],out:!bet,allIn:!!bet&&!stack,combo:'Tapis préflop'}
    });
    old={...g,blindsOnly:true,actor:g.bb,legal:null,showdown:false,stage:'preflop',players,
      board:[],bestFive:{},bank:0,winners:[],collection:null,payouts:players.map(()=>0)};
    drawTable(null,old)
  }
  if(!collectWagers(old,g))afterBets(old)
}
// Le moteur a déjà terminé la main. Le tapis ne reçoit que les cartes
// dévoilées, sans les gains ni les cinq cartes gagnantes avant la river.
function afterBets(old){
  const g=state.game,steps=g.runout;
  if(!g.showdown||!steps?.length||document.hidden||(!old&&g.stage==='finished'))return drawTable(old);
  const start=g.board.length-steps.length,last=steps[steps.length-1].at;
  // Ne pas retarder la prochaine décision d’un joueur qui se reconnecte.
  const left=g.stage==='finished'?Infinity:state.deadline-Date.now()-offset;
  // Rattraper une réponse lente tout en gardant un intervalle visible
  // entre les cartes et une pause pour lire le résultat avant le paiement.
  const pace=Math.min(1,(left-2850)/(last+940));
  if(pace<.56)return drawTable(g);
  const players=g.players.map((p,i)=>({...p,stack:p.stack-g.payouts[i],
    out:!p.cards.length&&p.out,combo:i===state.me?steps[0].combo:''}));
  const partial={...g,players,board:g.board.slice(0,start),stage:'runout',showdown:false,
    bestFive:{},winners:[],result:'',payouts:players.map(()=>0)};
  drawTable(old,partial);
  const motion=moveOK();
  if(motion)tableFX.hands(0);
  salonAudio.play('card');
  const began=Date.now();
  function schedule(i){
    const at=(i<steps.length?steps[i].at:last+940)*pace;
    runoutTimer=setTimeout(()=>{
      if(mode!=='table'||state?.game!==g)return;
      if(i===steps.length||document.hidden||(g.stage!=='finished'&&state.deadline-Date.now()-offset<2800)){
        drawTable(g,null,true);
        return
      }
      const n=start+i,box=$('.commons');
      const next=box?.children?.[n];
      if(next){
        next.outerHTML=card(g.board[n]);
        if(motion)tableFX.pitch(box.children[n],tableFX.dealerPoint(g),0,0,true,true)
      }
      salonAudio.play('card',motion?.136:0);
      const update=()=>{
        if(mode!=='table'||state?.game!==g)return;
        const label=$('.runout-street'),combo=$('.runout-combo');
        if(label)label.textContent=n<3?'Flop · '+(n+1)+'/3':n===3?'Turn':'River';
        if(combo)combo.textContent=steps[i+1]?.combo||g.players[state.me].combo;
        schedule(i+1)
      };
      if(motion)runoutTimer=setTimeout(update,230);else update()
    },Math.max(0,at-(Date.now()-began)))
  }
  schedule(0)
}
function drawTable(old,opening=null,alreadyOpen=false){
  clearTimeout(creditTimer);clearModel();mode='table';root.className=mode;syncAudio();clearTimeout(sweepTimer);
  const s=opening?{...state,game:opening}:state,{me,game:g}=s,p=g.players[me],n=g.players.length,turn=!opening&&g.actor===me,l=g.legal,done=g.actor<0;
  const fresh=!old||old.hand!==g.hand,runout=g.stage==='runout';
  const seats=Array.from({length:n-1},(_,j)=>(me+j+1)%n);
  const bet=!g.players.some(p=>p.bet);
  focusSeat=0;
  const first=g.winners[0],multi=g.winners.length>1,best=g.showdown?g.bestFive[first]:null;
  const who=i=>`${g.actor===i?'turn':''} ${g.players[i].folded?'folded':''} ${g.winners.includes(i)?'win':''} ${first===i?'spot':''}`;
  const speech=turn?'À toi de jouer':!done?`${esc(g.players[g.actor].name)} joue`:'';
  const other=seats.map((i,j)=>{
    const q=g.players[i];
    return `<div data-seat="${i}" class="op pos${j+1} ${who(i)}">
      <div class="portrait">${q.cards.length?pair(q.cards,'revealed',best):avatar(i)+(!q.folded?pair([]):'')}${dealer(i,g)}${q.cards.length?'':seatRank(i)}</div>
      <div class="seat">${q.cards.length?seatRank(i):''}<strong>${esc(q.name)}</strong><span data-balance="${i}">${visibleStack(g,i)}</span></div>
      ${wagerView(g,i)}</div>`
  }).join('');
  root.innerHTML=`<header>${ib('menu','menu','Menu de la table')}<div class="hand-caption">${s.solo?'<strong class="solo-caption">Solo · '+g.hand+'</strong>':'<strong>Main '+g.hand+'</strong>'}<span>${runout?'À tapis':stageLabels[g.stage]}</span></div>
    <div class="sig" aria-hidden="true">${mark}</div>
    <div class="levels"><strong>${fmt(g.small)} / ${fmt(g.big)}</strong><span>${ico(g.handsPerLevel?'cards':'clock')}<span id="level-time"></span></span></div>${soundButton()}</header>
    <div class="play ${runout?'runout':done?'paid':''} ${best?'shown':''}">
    <div class="rail" aria-hidden="true"><div class="felt"></div></div>
    <div class="psc-crest ${g.board.length||runout?'dealt':'opening'}" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 298 112" fill="none" aria-hidden="true">
<defs>
 <linearGradient id="pscYarn" x1="0" x2=".28" y1="0" y2="1">
 <stop stop-color="#fff5d6"/><stop offset=".22" stop-color="#e7c889"/><stop offset=".55" stop-color="#ffebbc"/><stop offset=".8" stop-color="#f8dca0"/><stop offset="1" stop-color="#d5aa64"/>
 </linearGradient>
 <pattern id="pscSilk" patternUnits="userSpaceOnUse" width="5.05" height="10" patternTransform="rotate(32)">
 <path d="M.6 0v10m2.6-10v10" stroke="#815527" opacity=".64" stroke-width="1.02"/>
 <path d="M1.8 0v10m2.5-10v10" stroke="#fffce1" opacity=".85" stroke-width="1.1"/>
 <path d="M1.6 2v3M3.7 6v3" stroke="#fffef0" stroke-width=".8"/>
 </pattern>
 <g id="pscEmb">  <g transform="translate(16 1) skewX(-12)" fill-rule="evenodd">
    <path d="M37 0C31 9 0 27 0 44C0 61 19 70 33 55Q32 65 21 72H53Q42 65 41 55C55 70 74 61 74 44C74 27 43 9 37 0ZM37 18C36 33 32 37 19 39C32 41 36 45 37 58C38 45 42 41 55 39C42 37 38 33 37 18Z"/>
    <path d="M82 0H132L143 11V40L132 51H106V72H82ZM106 18V34H117L120 31V21L117 18Z"/>
    <path d="M159 0H200L210 10V24H187V19L185 17H173L171 19V24L174 27L199 32L210 43V61L199 72H157L146 61V47H170V53L172 55H185L187 53V48L184 45L158 40L147 29V11Z"/>
    <path d="M225 0H263L274 11V30H251V21L248 18H240L237 21V51L240 54H248L251 51V42H274V61L263 72H225L214 61V11Z"/>
  </g>
</g>
 <g id="pscWord"><g transform="translate(4 85)" fill="none" stroke-width="4" stroke-linejoin="miter">
    <path d="M0 17V0H8Q12 0 12 4.2T8 8.5H0"/>
    <path d="M24 0H26Q31 0 31 5V10Q31 15 26 15H24Q19 15 19 10V5Q19 0 24 0Z"/>
    <path d="M38-2V17M50-1L38 10M44 5L51 16"/>
    <path d="M69 0H58V15H69M58 7.5H68"/>
    <path d="M76 17V0H84Q88 0 88 4T84 8H76M83 8L89 16"/>
    <path d="M116 4Q116 0 111 0H109Q104 0 104 3.5Q104 6.5 110 7.5T116 11.5Q116 15 111 15H109Q104 15 104 11"/>
    <path d="M128 0H130Q135 0 135 5V10Q135 15 130 15H128Q123 15 123 10V5Q123 0 128 0Z"/>
    <path d="M154 5Q154 0 149 0H147Q142 0 142 5V10Q142 15 147 15H149Q154 15 154 10"/>
    <path d="M161-2V17"/>
    <path d="M167 16.3L173 0H176L182 16.3M169 11H180"/>
    <path d="M188-2V15H199"/>
    <path d="M226 5Q226 0 221 0H219Q214 0 214 5V10Q214 15 219 15H221Q226 15 226 10"/>
    <path d="M233-2V15H244"/>
    <path d="M250-2V10Q250 15 255 15H257Q262 15 262 10V-2"/>
    <path d="M269 0H277Q281 0 281 3.75T277 7.5Q282 7.5 282 11.25T277 15H269ZM269 7.5H277"/>
  </g></g>
</defs>
<g stroke-linejoin="round">
 <use href="#pscEmb" transform="translate(0 1.8)" fill="#11213a" stroke="#0a1429" stroke-width="3.3"/>
 <use href="#pscWord" transform="translate(0 1.25)" stroke="#0a1429"/>
 <use href="#pscEmb" fill="url(#pscYarn)" stroke="#bd9159" stroke-width="1.8"/>
 <use href="#pscEmb" fill="url(#pscSilk)" stroke="#ffe8b5" stroke-width=".88"/>
 <use href="#pscEmb" stroke="#ffeac1" stroke-dasharray="1.3 1.9" stroke-width="1.55"/>
 <use href="#pscWord" stroke="#f1d9a4"/>
 <use href="#pscWord" stroke="#fff4cc" stroke-dasharray="1 1.45" opacity=".63"/>
</g></svg></div>
    <div class="pot${bankTotal(g)?'':' empty'}" aria-live="polite" aria-atomic="true">${potFace(bankTotal(g))}</div>
    <div class="players count${n}">${other}</div>
    <div class="board">
      <div class="commons">${Array.from({length:5},(_,i)=>card(g.board[i],lit(g.board[i],best))).join('')}</div>
      ${runout?`<div class="outcome made">${p.out?'<small>Spectateur</small>':p.folded?'<small>Main couchée</small>':'<strong class="runout-combo">'+esc(p.combo)+'</strong>'}</div>`:handLine(g,me)}
    </div>
    <div class="hero ${who(me)}" data-seat="${me}">
    <div class="own">${p.cards.length?pair(p.cards,'',best):''}${dealer(me,g)}</div>
    <div class="myseat">${avatar(me)}${seatRank(me)}<div><strong>${esc(p.name)}</strong><span data-balance="${me}">${visibleStack(g,me)} jetons</span></div>
    ${wagerView(g,me,true)}</div></div>
    ${feltBets(g,me)}
    ${!s.solo&&typeof chatButton==='function'?chatButton():''}
    </div>
    <div class="dock" aria-live="polite">
    ${!s.solo&&typeof quickReactions==='function'?quickReactions():''}
    ${runout?`<div class="ribbon all-in"><strong>À tapis</strong><span class="runout-street">${g.board.length===4?'Avant la river':g.board.length===3?'Avant le turn':'Préflop'}</span></div>`:
    done?`<div class="ribbon">${multi?`<button class="prize" data-cmd="spotlight" aria-label="Voir le gagnant suivant">${winnerText(g,first)}</button>`:`<div class="prize">${winnerText(g,first)}</div>`}
    ${g.stage==='finished'?`<button class="primary" data-cmd="${me===0?'reset':'finished'}">${s.solo?'Rejouer':me===0?'Retour au salon':'Quitter la table'}</button>`:`<div class="countdown">Prochaine main dans <b id="turn-time"></b></div>`}</div>`:
    `<div class="speech ${turn?'marked':''}"><span class="speech-who">${speech}</span><span id="turn-time"></span></div>
      <div class="actions">
        <button class="fold" data-cmd="fold" ${turn?'':'disabled'}>Fold</button>
        <button class="call" data-cmd="${l?.call?'call':'check'}" ${turn?'':'disabled'}>${l?.call?`Call <small>${fmt(l.call)}${l.call===p.stack?' · Tapis':''}</small>`:turn?'Check':'Check / Call'}</button>
        <button class="raise" data-cmd="raise" ${l?.canRaise?'':'disabled'}>${bet?'Miser':'Relancer'}</button>
      </div>`}
    </div>`;
  if(!opening){tick();if(!s.solo)verify(s);}
  if(multi&&g.showdown)cycleWinners(g);
  scene(s,old,fresh,alreadyOpen);
}
// Les événements numérotés distinguent deux checks consécutifs et évitent
// de rejouer le geste local quand sa confirmation revient du serveur.
const moveOK=()=>!document.hidden&&typeof root.animate==='function'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const tableFX=(()=>{
  const ease='cubic-bezier(.18,.72,.26,1)';
  function point(el){
    const r=el.getBoundingClientRect();
    return [r.left+r.width/2,r.top+r.height/2]
  }
  // Les dos dépendent du rendu courant. Les mises et défausses locales
  // peuvent, elles, finir leur course après le remplacement du plateau.
  function fly(parent,[x,y],size,html,frames,duration,delay){
    const el=document.createElement('span');
    el.className='flight';el.setAttribute('aria-hidden','true');
    el.style.cssText=`left:${x}px;top:${y}px;width:${size}px`;
    el.innerHTML=html||`<span class="back" style="--cardw:${size}px"></span>`;
    parent.appendChild(el);
    const run=el.animate(frames,{duration,delay,fill:'both'});
    run.onfinish=run.oncancel=()=>el.remove()
  }
  function frame(offset,x,y,z,scale,tilt=0,flip=0,opacity=1){
    return {offset,opacity,transform:`translate(-50%,-50%) translate(${x}px,${y}px) perspective(480px) rotateZ(${z}deg) rotateX(${tilt}deg) rotateY(${flip}deg) scale(${scale})`}
  }
  function pulse(el,delay,peak=1.11){
    el?.animate([{scale:'1'},{scale:String(peak),offset:.36,filter:'brightness(1.3)'},{scale:'1'}],{duration:222,delay})
  }
  function bet(from,to,delay,amount,payout=false,limit=7,raised=false){
    if(!from||!to||!amount)return;
    const origin=point(from),[x,y]=point(to),dx=x-origin[0],dy=y-origin[1];
    const chip=coin(amount),qty=payout?limit:raised?6:amount>=1000?5:3;
    const scale=Math.min(window.innerWidth/390,window.innerHeight/735);
    const size=Math.round(Math.max(32,Math.min(raised?66:57,scale*(raised?52:42))));
    const duration=payout?506:raised?535:442;
    for(let k=0;k<qty;k++){
      const side=k-(qty-1)/2,drift=side*(raised?10:8),spin=side*21;
      const lift=(payout?43:raised?47:32)+k%3*6;
      // Le jeton prend de la hauteur, touche le tapis puis rebondit une fois.
      const arc=(t,p,scale,tilt,opacity)=>frame(t,p*dx+drift*(.42+3*p*(1-p)),p*dy-lift*4*p*(1-p),spin*(p-.71),scale,tilt,0,opacity);
      const frames=[arc(0,0,.54,39,0),arc(.1,.093,.88,27),arc(.24,.29,1.04,9),
        arc(.37,.51,1.09,-7),arc(.52,.75,.98,8),arc(.65,.94,.87,20),
        frame(.71,dx+drift*.36,dy+2,spin*.3,.82,35),
        frame(.81,dx+drift*.31,dy-5,spin*.34,.86,13),
        frame(.91,dx+drift*.23,dy,spin*.37,.74,26),
        frame(1,dx,dy,spin*.4,.53,28,0,0)];
      fly(document.body,origin,size,chip,frames,duration,delay+k*(raised?46:37))
    }
    pulse(to,delay+duration*.67+(qty-1)*21,payout?1.12:raised?1.28:1.16)
  }
  function discard(seat,delay){
    const home=seat.querySelector('.own,.portrait'),end=$('.psc-crest');
    if(!home||!end)return;
    const [x,y]=point(end);
    for(const k of [0,1]){
      const source=home.querySelector('.pair')?.children[k]||home;
      const origin=point(source),dx=x-origin[0],dy=y-origin[1],side=k?1:-1;
      const width=Math.max(26,Math.min(60,source.offsetWidth||36));
      fly(document.body,origin,width,'',[
        frame(0,side*3,0,side*9,.87,0,0,0),
        frame(.12,dx*.08,dy*.09,side*15,1),
        frame(.42,dx*.51+side*9,dy*.5-7,side*31,.91,12),
        frame(.75,dx*.88+side*6,dy*.9-4,side*49,.74,24),
        frame(1,dx,dy,side*54,.6,36,0,0)
      ],296,delay+k*26)
    }
    home.querySelector('.pair')?.animate([{opacity:1},{opacity:.19,translate:'0 -6px'},{opacity:1}],{duration:370,delay})
  }
  // La carte transitoire ne contient qu'un dos. La face réelle, déjà
  // autorisée et présente dans la table, prend le relais sur la tranche.
  function pitch(node,origin,delay,angle,face,board=false){
    if(!node)return;
    const [x,y]=point(node),dx=x-origin[0],dy=y-origin[1];
    const width=node.offsetWidth||36,travel=board?216:298;
    const direction=dx<0?-1:1,bend=Math.max(-48,Math.min(48,dy*.14));
    const airborne=Math.max(35,Math.min(64,width*.95))/width;
    const frames=[
      frame(0,0,0,-direction*43,airborne*.68,23,0,0),
      frame(.1,dx*.1-bend*.38,dy*.1-10,-direction*32,airborne*.94,18),
      frame(.25,dx*.32-bend*.87,dy*.32-22,-direction*12,airborne*1.08,4),
      frame(.42,dx*.61-bend,dy*.61-25,direction*10,airborne,-8),
      frame(.59,dx*.86-bend*.52,dy*.86-12,angle+direction*9,(airborne+1)/2,4),
      frame(.74,dx,dy,angle,1)
    ];
    if(face)frames.push(frame(.87,dx,dy-3,angle,1.03,0,28),frame(1,dx,dy-5,angle,1.05,0,90,0));
    else frames.push(frame(1,dx,dy,angle,1,0,0,0));
    fly(root,origin,width,'',frames,travel,delay);
    if(face)openCard(node,delay+travel);
    else node.animate([{opacity:0},{opacity:1}],{duration:travel*.26,delay:delay+travel*.74,fill:'backwards'})
  }
  function openCard(node,delay){
    const base=getComputedStyle(node).transform;
    const face=(flip,dy,scale)=>(base==='none'?'':base)+` perspective(480px) translateY(${dy}px) rotateY(${flip}deg) scale(${scale})`;
    node.animate([
      {transform:face(-90,-5,1.05),opacity:0},
      {transform:face(-62,-5,1.05),opacity:1,offset:.12},
      {transform:face(4,1,.985),offset:.68},
      {transform:face(0,0,1)}
    ],{delay,duration:150,fill:'backwards',easing:'ease-out'})
  }
  function dealerPoint(g){return point($(`[data-seat="${g.dealer}"] .dealer`)||$('.pot'))}
  function deal(g){
    const origin=dealerPoint(g),n=g.players.length,order=[];
    for(let j=1;j<=n;j++){
      const i=(g.dealer+j)%n;
      if(g.players[i].out||g.players[i].folded)continue;
      const cards=$(`[data-seat="${i}"] .pair`);
      if(cards)order.push(cards.children)
    }
    // Même ordre circulaire que le moteur, y compris en tête-à-tête.
    const step=Math.min(88,Math.round(325/Math.max(1,order.length)));
    let delay=0;
    for(const k of [0,1]){
      for(const pair of order){
        const node=pair[k];
        pitch(node,origin,delay,k?8:-8,node?.classList.contains('card'));
        delay+=step
      }
    }
    for(let t=230;t<delay;t+=115)salonAudio.play('card',t/1000);
    if(!g.events?.length){
      [g.sb,g.bb].forEach((i,j)=>{
        const seat=$(`[data-seat="${i}"]`);
        bet(seat?.querySelector('.seat,.myseat'),dockFor(i),60+j*90,g.players[i]?.bet)
      });
    }
    return delay-step+448
  }
  function hands(delay){
    for(const node of document.querySelectorAll('.revealed .card')){
      const second=node===node.parentElement.lastElementChild,at=delay+(second?48:0);
      const angle=second?8:-8;
      fly(root,point(node),node.offsetWidth,'',[
        frame(0,0,0,angle,1),frame(.55,0,-2,angle,1.03,0,26),frame(1,0,-5,angle,1.05,0,90,0)
      ],115,at);
      openCard(node,at+115)
    }
  }
  function reveal(g,delay,payAt,alreadyOpen){
    if(!alreadyOpen)hands(delay);
    const show=delay+(g.showdown&&!alreadyOpen?180:0);
    for(const node of document.querySelectorAll('.play .card.lit')){
      node.style.animationDelay=show+'ms';
      node.addEventListener('animationend',()=>node.style.removeProperty('animation-delay'),{once:true})
    }
    const pot=$('.pot .pile'),limit=Math.min(7,Math.floor(14/g.winners.length));
    for(const i of g.winners){
      bet(pot,$(`[data-seat="${i}"] .seat,[data-seat="${i}"] .myseat`),payAt,g.payouts[i],true,limit)
    }
    for(const el of document.querySelectorAll('.ribbon,.outcome')){
      el.animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],{delay:show,duration:240,fill:'backwards',easing:ease})
    }
  }
  return {bet,discard,deal,pitch,dealerPoint,hands,reveal}
})();
function gesture(e,delay){
  salonAudio.play(e.action,delay/1000,e.amount);
  if(!moveOK())return;
  const seat=$(`[data-seat="${e.seat}"]`),box=seat?.querySelector('.seat,.myseat');
  if(!box)return;
  if(e.action==='check'){
    box.animate([{translate:'0 0'},{translate:'0 3px',filter:'brightness(1.38)'},{translate:'0 0'},{translate:'0 3px',filter:'brightness(1.25)'},{translate:'0 0'}],{duration:290,delay})
  }else if(e.action==='fold')tableFX.discard(seat,delay);
  else tableFX.bet(box,dockFor(e.seat),delay,e.amount,false,7,e.action==='raise')
}
function localMove(action,extra){
  const {game:g,me}=state;if(g.actor!==me)return;
  const amount=action==='raise'?extra.amount-g.players[me].bet:action==='call'?g.legal.call:0;
  pendingMove={seat:me,action,amount,hand:g.hand,seq:(g.events?.at(-1)?.seq||0)+1};
  if(amount)previewBet(g,me,g.players[me].bet+amount,action==='raise'?(g.players.some(p=>p.bet)?'Relance':'Mise'):'Suit');
  gesture(pendingMove,0)
}
function scene(s,old,fresh,alreadyOpen=false){
  const g=s.game,done=g.actor<0,draw=moveOK();
  const events=(g.events||[]).filter(e=>!fresh&&e.seq>(old.events?.at(-1)?.seq||0));
  let delay=0;
  // Mettre en avant la dernière mise du joueur, y compris au retour du serveur.
  if(draw&&!done){
    for(const i of new Set(events.filter(e=>e.amount>0).map(e=>e.seat))){
      const tag=dockFor(i)?.querySelector('.stake');
      if(!tag)continue;
      const push=tag.classList.contains('push');
      tag.animate([{scale:'.84',opacity:.68},{scale:push?'1.16':'1.08',filter:'brightness(1.34)',offset:.38},{scale:'1',opacity:1}],{duration:push?480:325,easing:'ease-out'})
    }
  }
  for(const e of events){
    const echoed=pendingMove?.seq===e.seq&&pendingMove.hand===g.hand&&pendingMove.action===e.action&&pendingMove.seat===e.seat;
    if(!echoed){gesture(e,delay);delay+=events.length>3?72:128}
  }
  pendingMove=null;
  if(g.stage==='runout')return;
  if(fresh&&!done&&!g.board.length){
    salonAudio.play('deal');
    if(!g.events?.length)salonAudio.play('blind',.32,g.big);
    if(draw)delay=tableFX.deal(g)
  }
  const start=fresh?0:old.board.length,extra=g.board.length-start;
  if(extra>0){
    const cards=draw&&document.querySelectorAll('.commons .card'),origin=draw&&tableFX.dealerPoint(g);
    for(let i=start;i<g.board.length;i++){
      const d=delay+(i-start)*88;
      if(draw)tableFX.pitch(cards[i],origin,d,0,true,true);
      if(i===0||i>2)salonAudio.play(i===0?'flop':'card',(d+(draw?136:0))/1000)
    }
    delay+=(extra-1)*88+(draw?304:140)
  }
  if(done){
    // La dernière carte s'ouvre en 48 + 115 + 150 ms. Deux secondes pour lire les cinq cartes.
    const payAt=delay+(g.showdown?2000+(draw&&!alreadyOpen?313:0):(draw?95:260));
    if(draw)tableFX.reveal(g,delay,payAt,alreadyOpen);
    if(g.stage==='finished'||g.stage==='end')pokerFarewell(g,s.me,payAt+650);
    if(g.showdown)arrival(g,s.me,payAt+(draw?580:0));
    if(!fresh||g.stage!=='finished'){
      if(g.showdown&&!alreadyOpen)salonAudio.play('card',delay/1000);
      salonAudio.play('pot',payAt/1000);
      if(g.winners.includes(s.me))salonAudio.play('win',(payAt+(g.showdown?(draw?580:0):270))/1000)
    }
  }else if(g.actor===s.me)salonAudio.play('turn',Math.max(250,delay)/1000)
}

// A tournament ends for the local seat when its final stack is awarded or lost.
const pokerFarewell=(()=>{
  const lines=[
    ['Tu t’es fait éteindre.','Duuuur, la défaite…','T’étais là pour le buffet ?','Le bluff, c’était le plan A. Et le B ?','Merci pour les dons !','Ta chaise est encore chaude.'],
    ['T’as éteint toute la table !','Le patron, c’est toi.','Même le tapis t’applaudit.','Les jetons ont choisi leur camp.','Tu leur as laissé les chaises !','Leçon terminée. Qui paie le prof ?']
  ];
  const previous=[-1,-1],seen=new WeakSet();
  return (g,me,delay)=>{
    const hero=g.players[me],win=Number(g.stage==='finished'&&hero.stack>0);
    if(!win&&!(hero.out&&hero.cards.length)||seen.has(g))return;
    if(typeof document.createElement!=='function'||!root.append)return;
    seen.add(g);
    const list=lines[win],index=(previous[win]+1+Math.floor(Math.random()*(previous[win]<0?list.length:list.length-1)))%list.length;
    previous[win]=index;
    const node=document.createElement('div');
    node.className='poker-finale '+(win?'champ':'ko');
    node.hidden=true;node.setAttribute('role','status');
    root.append(node);
    setTimeout(()=>{
      if(!node.isConnected||mode!=='table'||state?.game!==g)return;
      node.hidden=false;
      node.innerHTML='<i aria-hidden="true">'+(win?crown:'<b>♠</b>')+'</i><small>'+(win?'Victoire':'Élimination')+'</small><strong>'+list[index]+'</strong>'+
        Array.from({length:12},(_,i)=>'<em style="--ray:'+i*30+'deg"></em>').join('');
      setTimeout(()=>node.remove(),3350)
    },delay)
  }
})();


;

// Connexion PSC • le champ mot de passe n'est jamais sérialisé vers le serveur.
const devicePattern=/^S1\.[a-f0-9]{64}\.[a-f0-9]{64}$/;
async function deriveSecret(pass,salt){
  if(!crypto.subtle||!/^[a-f0-9]{32}$/.test(salt))throw Error('Chiffrement indisponible');
  const enc=new TextEncoder();
  const key=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveBits']);
  return hex(new Uint8Array(await crypto.subtle.deriveBits({
    name:'PBKDF2',hash:'SHA-256',salt:enc.encode('PSC/account/1/'+salt),iterations:600000
  },key,256)));
}
function authOpen(){
  if(member)return member.handle?keys():authForm('register',member.name,member.look);
  if(mode==='profile'){
    const value=$('#editor')?.elements?.namedItem('name')?.value?.trim();
    return authForm('register',value,{...draft})
  }
  authForm('register',read('name'),myLook());
}
function authForm(action,nickname='',style=myLook()){
  const login=action==='login',change=action==='password',migrate=!login&&!change&&!!member;
  const h=login?'Connexion':change?'Mot de passe':migrate?'Ton identifiant':'Créer mon compte';
  const passwd=(key,label,existing)=>`<label class="field">${label}<span class="auth-pass">
    <input required type="password" name="${key}" maxlength="128" ${existing?'':'minlength="8"'} autocomplete="${existing?'current-password':'new-password'}" placeholder="${existing?'Mot de passe':'8 caractères minimum'}">
    <button type="button" class="auth-eye" aria-label="Afficher le mot de passe" aria-pressed="false" data-cmd="see-${key}"><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></span></label>`;
  show(`<div class="auth-block"><h2 id="dialog-title">${h}</h2>
    ${login?'':`<div class="auth-card">${portrait(style)}<div><strong>${esc(nickname||'Poker Social Club')}</strong><span>${change?'Autres appareils déconnectés après modification.':migrate?'Tu gardes ton personnage, tes amis et tes résultats.':'Tes amis te retrouveront par ton identifiant.'}</span></div></div>`}
    <form id="auth" autocomplete="on">
    ${login||change||nickname?'':'<label class="field">Pseudo à la table<input required name="nickname" autocomplete="nickname" maxlength="14" placeholder="Ton pseudo"></label>'}
    <label class="field">Identifiant<span class="auth-id"><span aria-hidden="true">@</span>
      <input type="text" name="handle" value="${esc(change?member.handle:login?read('handle'):'')}" required maxlength="21" minlength="3" placeholder="ton_identifiant" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" ${change?'readonly':''}></span></label>
    ${change?passwd('current','Mot de passe actuel',true):''}
    ${passwd('password',change?'Nouveau mot de passe':'Mot de passe',login)}
    ${!login?'<p class="auth-note">Garde ce mot de passe dans ton gestionnaire. Il n’y a pas de réinitialisation par e-mail.</p>':''}
    <p role="status" id="auth-error" hidden></p>
    <button class="primary" type="submit" id="auth-submit">${ico(login?'arrow':'check')}${login?'Me connecter':change?'Mettre à jour':migrate?'Activer la connexion':'Créer mon compte'}</button>
    </form>
    ${login?'<button class="text-btn" data-cmd="old-key">Récupérer un ancien compte avec sa clé</button>':!member?'<button class="text-btn" data-cmd="login">J’ai déjà un compte</button>':migrate?'<button class="text-btn" data-cmd="legacy-options">Options de mon ancien compte</button>':''}
    </div>`,'auth');
  const form=$('#auth'),btn=$('#auth-submit'),out=$('#auth-error');
  form.onsubmit=async e=>{
    e.preventDefault();if(busy)return;
    const data=new FormData(form),handle=String(data.get('handle')||'').trim().toLowerCase().replace(/^@/,'');
    const password=String(data.get('password')||''),current=String(data.get('current')||'');
    const issue=msg=>{out.textContent=msg;out.hidden=false};
    if(!/^[a-z0-9][a-z0-9_.-]{2,19}$/.test(handle))return issue('De 3 à 20 caractères. Lettres sans accents, chiffres, point, tiret ou tiret bas.');
    if(!login&&(password.trim().length<8))return issue('Choisis un mot de passe d’au moins 8 caractères.');
    if(!password||change&&!current)return issue('Indique ton mot de passe.');
    if(change&&password===current)return issue('Choisis un mot de passe différent.');
    if(!crypto.subtle)return issue('Ouvre le jeu en HTTPS dans Safari ou Chrome.');
    const name=nickname||String(data.get('nickname')||'').trim();
    if(action==='register'&&!name)return issue('Choisis un pseudo pour la table.');
    const previous=btn.innerHTML;
    busy=true;btn.disabled=true;btn.textContent=login?'Connexion…':'Enregistrement…';out.hidden=true;
    document.body.classList.add('waiting');
    try{
      let currentSalt;
      if(login||change){
        const r=await request({op:'authSalt',token,handle});
        if(r.error)return issue(r.error);
        currentSalt=r.salt
      }
      const salt=login?currentSalt:random(16);
      const verifier=await deriveSecret(password,salt);
      const payload={op:action,token,handle,salt,verifier};
      if(change)payload.current=await deriveSecret(current,currentSalt);
      if(action==='register'){
        payload.name=name;payload.look=currentLook(style);
        if(!migrate&&locker.readAll().length)payload.wardrobe=locker.readAll()
      }
      const r=await request(payload);
      if(r?.error)return issue(r.error);
      if(!devicePattern.test(r?.token)||r?.profile?.handle!==handle)throw Error('Session');
      if(payload.wardrobe&&JSON.stringify(payload.wardrobe)===JSON.stringify(r.profile.wardrobe))
        save('wardrobe','');
      if(login){restore='';save('room','')}
      socialReset();
      token=r.token;save('seat',token);save('handle',handle);accept(r.profile);
      const fromFriends=mode==='friends';
      home();
      if(pendingSetup)resumeSetup();
      else if(fromFriends)socialCommand('friends');
      toast(login?'Connexion réussie.':change?'Mot de passe modifié.':migrate?'Ton profil et tes résultats sont conservés.':'Bienvenue au club, @'+handle+' !');
    }catch{issue('Connexion interrompue. Réessaie ou reconnecte-toi si le compte a été créé.')}
    finally{busy=false;document.body.classList.remove('waiting');btn.disabled=false;btn.innerHTML=previous}
  }
}
function keys(){
  if(!member?.handle)return authOpen();
  show(`<div class="auth-block"><h2 id="dialog-title">Mon compte</h2>
    <div class="auth-card">${portrait(member.look)}<div><strong>@${esc(member.handle)}</strong><span>${esc(member.name)}</span></div></div>
    <button class="secondary" data-cmd="change-pass">Modifier mon mot de passe</button>
    <button class="secondary" data-cmd="logout">Se déconnecter</button>
    <button class="danger" data-cmd="delete">Supprimer mon compte</button></div>`,'keys')
}
function login(){authForm('login')}
function logout(){
  if(typeof dropPhoneInvites==='function')dropPhoneInvites();
  earnedTitle='';
  socialReset();pendingSetup=null;guestStyle=null;save('appearance','');
  token=random(32);save('seat',token);save('name','');save('handle','');save('room','');restore='';rankRows=[];rankHistory=[];accept(null);home()
}
function expireDevice(){
  const h=member?.handle||read('handle');logout();if(h)save('handle',h);
  login();toast('Reconnecte-toi pour retrouver ton compte.')
}
function confirmAccount(remove){
  const legacy=!member?.handle;
  show(`<h2 id="dialog-title">${remove?'Supprimer mon compte ?':'Se déconnecter ?'}</h2>
  <p>${remove?'Ton profil, tes amitiés et tes statistiques seront définitivement supprimés. Les tables déjà ouvertes gardent ton pseudo jusqu’à leur expiration.':legacy?'Sans identifiant, il te faudra ta clé personnelle pour revenir.':('Sur cet appareil, il faudra te reconnecter avec @'+esc(member.handle)+' et ton mot de passe.')}</p>
  ${remove||!legacy?'':'<button class="secondary" data-cmd="backup">Copier ma clé</button>'}
  <button class="primary" data-cmd="${remove?'erase':'signout'}">${remove?'Supprimer définitivement':'Se déconnecter'}</button>`,'confirm-account')
}
function accessCommand(cmd){
  if(cmd==='old-key')legacyLogin();
  else if(cmd==='legacy-options'&&member&&!member.handle)legacyKeys();
  else if(cmd==='change-pass'&&member?.handle)authForm('password',member.name,member.look);
  else if(cmd.startsWith('see-')&&sheet==='auth'){
    const k=cmd.slice(4),field=$('#auth').elements.namedItem(k),show=field.type==='password';
    field.type=show?'text':'password';
    const b=$('[data-cmd="'+cmd+'"]');
    b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',(show?'Masquer':'Afficher')+' le mot de passe')
  }else return false;
  return true
}
function challengeFriend(handle){
  pendingSetup=null;setup(true,'',{opponent:handle})
}


;

// Relations explicites, distinctes des adversaires rencontrés au classement.
const pscSocial=(()=>{
  let owner='',data=null,timer,serial=0,writing=false,failed=0,selected=new Set();
  let query=null,visitor=null,lastList='',displayed='',popup=null,seen=new Set(),waiting=false;
  const ids={bell:'M18 9a6 6 0 0 0-12 0c0 5-2.8 6.1-2.8 8.6h17.6C20.8 15 18 14 18 9ZM10 21h4',
    search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.3 5.4 5.8 5.8',
    add:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21v-1a8 6 0 0 1 15 0v1m2-15v6m-3-3h6'};
  const glyph=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ids[k]}"/></svg>`;
  const contacts=()=>data?.friends||[], notices=()=>data?.inbox||[];
  const contact=h=>contacts().find(p=>p.handle===h);
  const unread=()=>data?.unread||0;
  const known=()=>member?.handle&&owner===member.handle;
  const clearPopup=()=>{popup?.remove();popup=null};
  const availability={online:'En ligne',playing:'En partie',offline:'Hors ligne'};
  const presence=p=>p.status?`<span class="fr-pres ${p.status==='online'?'live':p.status==='playing'?'playing':''}">${availability[p.status]||'Hors ligne'}</span>`:'';
  const face=p=>`<span class="fr-av">${portrait(p.look)}${p.stats?rankToken(p):''}</span>`;
  const person=(p,relation=false)=>`${face(p)}<span class="fr-id"><strong>${esc(p.name)}</strong><small>@${esc(p.handle)}</small>${relation&&rivalryName(p)?`<small class="fr-rival">${rivalryName(p)} · ${fmt(p.rivalry.me)}–${fmt(p.rivalry.them)}</small>`:''}</span>`;
  const bellText=()=>unread()?'Notifications · '+countText(unread(),'nouvelle'):'Notifications';
  const badge=()=>unread()?`<span class="fr-badge" aria-hidden="true">${unread()}</span>`:'';
  function reset(){
    clearTimeout(giftTimer);played.clear();clearTimeout(timer);clearPopup();serial++;owner='';data=query=visitor=null;
    failed=0;displayed='';writing=waiting=false;seen.clear();selected.clear()
  }
  function schedule(ms){
    clearTimeout(timer);
    timer=setTimeout(()=>{
      if(!known())return;
      if(document.hidden||mode==='table'||writing||waiting||busy)return schedule(5000);
      fetchState()
    },ms)
  }
  function bell(){
    if(!member?.handle)return '';
    if(!known()){reset();owner=member.handle;schedule(50)}
    return `<button type="button" class="ib fr-bell" data-cmd="fr:inbox" aria-label="${bellText()}">${glyph('bell')}${badge()}</button>`
  }
  function inviteButton(){
    return !member?.handle||!state||state.names.length>=6?'':`<button class="fr-open" data-cmd="fr:pick">${ico('people')}Inviter mes amis${ico('right')}</button>`
  }
  function alertUser(n){
    if(mode==='table'||sheet==='rush'||document.hidden)return;
    if(sound){salonAudio.play('ui');salonAudio.play('turn',.135)}
    if(sheet||busy)return;
    clearPopup();
    const el=popup=document.createElement('button');
    el.className='fr-pop';el.setAttribute('data-cmd','fr:inbox');
    el.innerHTML=`${face(n.from)}<span class="fr-id"><strong>${esc(n.from.name)}</strong><small>${noticeTitle(n)}</small></span>${ico('right')}`;
    document.body.appendChild(el);
    setTimeout(()=>{if(el===popup)clearPopup()},6000)
  }
  function apply(r){
    if(r.clubGift143&&typeof clubGift143==='object')clubGift143.sync(r);
    const fresh=r.inbox.find(n=>n.unread&&!seen.has(n.id)&&(n.active||n.kind==='accepted'||n.kind==='thanks'));
    if(data&&fresh)alertUser(fresh);
    seen=new Set(r.inbox.map(n=>n.id));
    data={bank:r.bank,friends:r.friends,inbox:r.inbox,unread:r.unread,rush:r.rush,shop:r.shop};
    queueGift();
    if(r.bank&&mode==='home'&&!sheet&&!document.hidden&&known()){
      const loan=r.shop?.loan,day=r.bank.today,key='don-'+owner;
      if(loan&&day>loan.since&&read(key)!==String(day)){
        const reminders=['Mon rhey, tu fais le mort ou t’as plus de réseau ?',
          'Eh gros, t’attends quoi pour rembourser ? Le dégel ?',
          'La mif, je passe en bas ou tu passes à la banque ?',
          'Mon reuf, les gars ont déjà mis leurs baskets.',
          'Même mes poissons demandent où est la thune.',
          'T’as changé de 06 depuis le crédit ou quoi ?'];
        save(key,String(day));toast(reminders[day%reminders.length]+' · '+fmt(loan.left)+' pts à rendre')
      }else if(r.daily)toast('The Bank Club · +'+fmt(r.daily)+' points arcade')
    }
    if(member&&r.shop&&member.arcPoints!==r.shop.points){
      member.arcPoints=r.shop.points;
      if(mode==='profile')refreshMedal();
      if(mode==='home'&&$('.who .home-chip'))$('.who .home-chip').innerHTML=clubChip(member)
    }
    if(typeof pscRush==='object')pscRush.update();
    const b=$('.fr-bell');
    if(b){b.innerHTML=glyph('bell')+badge();b.setAttribute('aria-label',bellText())}
    if(mode==='friends'){
      if(query&&contact(query.handle)&&query.relation!=='friend'){query=contact(query.handle);drawResult()}
      else if(query&&query.relation==='friend'&&!contact(query.handle)){query=null;$('#fr-result').innerHTML=''}
      drawList()
    }
    if(sheet==='psc-inbox'){drawInbox();if(unread())scheduleRead()}
    if(sheet==='psc-picker')drawPicker()
  }
  function scheduleRead(){
    const actor=owner;
    setTimeout(()=>{if(known()&&actor===owner&&sheet==='psc-inbox'&&unread()&&!writing&&!waiting&&!document.hidden)fetchState('readInbox')},750)
  }
  // Old responses cannot repopulate another account or overtake a new action.
  async function fetchState(op='social',args={}){
    if(!known()||writing)return null;
    const nt=++serial,identity=token,watch=op==='social'||op==='readInbox';
    waiting=true;writing=!watch&&op!=='findFriend';
    clearTimeout(timer);
    try{
      const r=await request({op,token,code:state?.code||'',...args});
      if(nt!==serial||!known()||identity!==token)return null;
      if(r?.error)throw Error(r.error);
      if(!Array.isArray(r?.friends)||!Array.isArray(r?.inbox))throw Error('Connexion au club indisponible.');
      failed=0;apply(r);return r
    }catch(err){
      if(nt!==serial||!known()||identity!==token)return null;
      failed=Math.min(3,failed+1);
      if(!watch)toast(err.message||'Réessaie dans un instant.');
      if(!data){
        for(const [active,slot] of [[mode==='friends','#fr-list'],[sheet==='psc-inbox','#fr-notices'],[sheet==='psc-picker','#fr-choices']]){
          if(active&&$(slot))$(slot).innerHTML='<button data-cmd="fr:retry" class="secondary">Réessayer</button>'
        }
      }
      return null
    }finally{
      if(nt===serial){
        waiting=writing=false;
        if(known())schedule(12500*(1<<failed))
      }
    }
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&known()&&mode!=='table'&&!waiting)schedule(75)});
  function emptyFriends(guest=false){
    return `<div class="fr-zero">
      <div class="fr-splash" aria-hidden="true">${portrait(myLook())}${ico('plus')}${portrait(CAST.find(c=>c.look.face!==myLook().face).look)}</div>
      <h3>${guest?'Retrouve tes amis':'Qui rejoint ta table ?'}</h3>
      <p>${guest?'Choisis un identifiant pour ajouter tes amis et recevoir leurs invitations.':'Cherche un ami avec son identifiant ou envoie-lui le tien.'}</p>
      ${guest?'<button class="primary" data-cmd="fr:auth">'+(member?'Choisir mon identifiant':'Créer mon compte')+'</button>'+(member?'':'<button class="text-btn" data-cmd="login">J’ai déjà un compte</button>'):'<button class="fr-mini" data-cmd="fr:copy">'+ico('copy')+'Copier mon identifiant</button>'}
    </div>`
  }
  function friends(){
    hide();clearModel();pendingSetup=null;mode='friends';query=null;visitor=null;
    root.className='club friends';lastList='';
    root.innerHTML=`${clubHeader()}<section class="fr-page"><div class="fr-head"><h2>Amis</h2>
      ${member?.handle?`<button class="fr-copy" data-cmd="fr:copy" aria-label="Copier mon identifiant @${esc(member.handle)}"><span>@${esc(member.handle)}</span>${ico('copy')}</button>`:''}</div>
      ${member?.handle?`<form id="fr-search" role="search">
        <label><span aria-hidden="true">@</span><input id="fr-q" name="handle" aria-label="Identifiant exact de ton ami" type="search" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="21" placeholder="Identifiant d’un ami" required enterkeyhint="search"></label>
        <button type="submit" aria-label="Rechercher un ami">${glyph('search')}</button>
      </form><div id="fr-result" aria-live="polite"></div><div id="fr-list"></div>`:emptyFriends(true)}</section>${nav()}`;
    if(!member?.handle)return;
    const f=$('#fr-search'),q=$('#fr-q');
    f.onsubmit=e=>{e.preventDefault();search(q.value)};
    q.oninput=()=>{query=null;$('#fr-result').innerHTML=''};
    drawList();if(!waiting)fetchState()
  }
  const msg=s=>`<p class="fr-msg" role="status">${esc(s)}</p>`;
  function drawList(){
    const el=$('#fr-list');if(!el)return;
    if(!data){el.innerHTML=msg('Chargement des amis…');return}
    const requests=notices().filter(n=>n.active&&n.kind==='request');
    const fingerprint=JSON.stringify([requests.length,contacts().map(p=>[p.handle,p.name,p.status,p.look,p.chip,p.gift,p.parrain,p.arcPoints,p.stats?.wins,p.rivalry?.games])]);
    if(fingerprint===lastList)return;
    lastList=fingerprint;
    const active=contacts().filter(p=>p.status!=='offline').length;
    const list=contacts().map(p=>`<div class="fr-row"><button type="button" class="fr-view" data-cmd="fr:view:${esc(p.handle)}">${person(p,true)}${presence(p)}${ico('right')}</button></div>`).join('');
    el.innerHTML=`${requests.length?`<button class="fr-requests" data-cmd="fr:inbox">${glyph('add')}${countText(requests.length,'demande')} en attente${ico('right')}</button>`:''}
      ${list?`<div class="fr-sub"><h3>${countText(contacts().length,'ami')}</h3><span>${active} en ligne</span></div>${list}
      <button class="fr-create secondary" data-cmd="create">${ico('plus')}Créer une table</button>`:emptyFriends()}`
  }
  async function search(value){
    const handle=value.trim().replace(/^@/,'').toLowerCase(),el=$('#fr-result');
    if(!handle){el.innerHTML='';return}
    if(writing)return;
    query=null;el.innerHTML=msg('Recherche…');
    const r=await fetchState('findFriend',{handle});
    if(mode!=='friends'||$('#fr-result')!==el||$('#fr-q').value.trim().replace(/^@/,'').toLowerCase()!==handle)return;
    if(!r){el.innerHTML='';return}
    query=r.found;
    if(!query){el.innerHTML=msg('Aucun joueur avec cet identifiant.');return}
    $('#fr-q').blur?.();drawResult()
  }
  function drawResult(){
    const p=query;if(!p||mode!=='friends')return;
    const [label,action]=({friend:['Voir le profil','view'],pending:['Demande envoyée'],incoming:['Répondre','inbox'],self:['C’est toi'],none:['Ajouter','add']})[p.relation]||['Ajouter','add'];
    $('#fr-result').innerHTML=`<div class="fr-found">${person(p)}<button class="fr-mini" ${action?'data-cmd="fr:'+action+':'+esc(p.handle)+'"':'disabled'}>${action==='add'?glyph('add'):''}${label}</button></div>`
  }
  function profile(handle){
    const p=contact(handle);if(!p)return toast('Actualise ta liste d’amis.');
    visitor=handle;
    show(`<div class="fr-detail"><h2 id="dialog-title">Profil</h2>
      <div class="fr-hero"><span class="fr-av">${portrait(p.look)}</span><div><strong>${esc(p.name)}</strong><small>@${esc(handle)}</small>${presence(p)}</div>${profileMedal(p,true)}</div>
      ${statStrip(p.stats)}${rivalryCard(p)}
      <button class="primary" data-cmd="fr:challenge:${esc(handle)}">${ico('cards')}${p.rivalry?.games?'Revanche':'Défier '+esc(p.name)}</button>
      <button class="secondary fr-give" data-cmd="fr:gift:${esc(handle)}">🎁 Faire un cadeau</button>
      <section id="fr-duel"><h3>Face à face</h3>${msg('Recherche de vos tournois…')}</section>
      <button class="danger" data-cmd="fr:remove:${esc(handle)}">Retirer de mes amis</button></div>`,'psc-friend');
    fetchState('findFriend',{handle}).then(r=>{
      if(sheet!=='psc-friend'||visitor!==handle)return;
      const d=r?.found?.duel;
      const pairs=d?[['Tournois gagnés',d.me.wins,d.them.wins],['Mains gagnées',d.me.won,d.them.won],['Pot record',d.me.pot,d.them.pot]]:[];
      $('#fr-duel').innerHTML=`<h3>Face à face</h3>${!d?msg(!r?'Comparaison indisponible.':'Votre premier tournoi lancera le duel.'):`<div class="fr-duo"><span>Toi</span><small>${countText(d.games,'tournoi')} ensemble</small><span>${esc(p.name)}</span></div>
      ${pairs.map(([label,a,b])=>`<div class="fr-duo"><strong class="${a>b?'leader':''}">${fmt(a)}</strong>${label}<strong class="${b>a?'leader':''}">${fmt(b)}</strong></div>`).join('')}`}`
    })
  }
  const pointsText=n=>Number(n).toLocaleString('fr-FR')+(n<2?' point':' points');
  function gift(handle,value=''){
    const friend=contact(handle),shop=data?.shop;
    if(!friend||!shop)return toast('Actualise ta liste d’amis.');
    const {balance,revision}=shop,identity=token;
    const who='<div class="fr-author">'+person(friend)+'</div>';
    show(`<h2 id="dialog-title">Faire un cadeau</h2><form id="fr-gift" class="fr-present">
      ${who}<div>Solde disponible <b>${pointsText(balance)}</b></div>
      <label>Points arcade à offrir<input id="fr-sum" inputmode="decimal" autocomplete="off" maxlength="18" placeholder="0"></label>
      <div class="fr-presets">${[100,500,1000,balance].map((n,i)=>`<button type="button" class="fr-mini" value="${n}" ${n>balance||!n?'disabled':''}>${i===3?'Max':fmt(n)}</button>`).join('')}</div>
      <small aria-live="polite" id="fr-left"></small><button class="primary" disabled>Continuer</button></form>`,'psc-gift');
    const form=$('#fr-gift'),input=$('#fr-sum'),next=form.querySelector('.primary');
    const update=()=>{
      const raw=input.value.trim().replace(',','.');
      const n=/^\d+(?:\.[05])?$/.test(raw)?Number(raw):0;
      next.disabled=!(n>0&&n<=balance&&Number.isSafeInteger(n*2));
      $('#fr-left').textContent=!balance?'Ton solde est vide.':n>balance?'Solde insuffisant.':next.disabled?'Choisis un montant par pas de 0,5 point.':'Après envoi, il te restera '+pointsText(balance-n)+'.';
      return n
    };
    input.oninput=update;input.value=String(value).replace('.',',');update();
    form.querySelectorAll('.fr-mini').forEach(b=>b.onclick=()=>{input.value=b.value.replace('.',',');update()});
    form.onsubmit=e=>{
      e.preventDefault();
      const amount=update();
      if(next.disabled||writing||identity!==token)return;
      if(data.shop.revision!==revision){toast('Ton solde a changé.');return gift(handle,amount)}
      const giftId=random(12);
      show(`<h2 id="dialog-title">Confirmer le cadeau</h2><div class="fr-present">${who}
        <strong>${pointsText(amount)} arcade</strong><small>Solde après envoi · ${pointsText(balance-amount)}<br>L’envoi est définitif.</small>
        <button class="primary" id="fr-send-gift">Confirmer et envoyer</button><button class="secondary" id="fr-edit-gift">Modifier</button></div>`,'psc-gift');
      const send=$('#fr-send-gift'),edit=$('#fr-edit-gift');
      edit.onclick=()=>gift(handle,amount);
      send.onclick=async()=>{
        if(send.disabled||writing||identity!==token||!send.isConnected)return;
        send.disabled=edit.disabled=true;send.textContent='Envoi…';
        let r=await fetchState('rushGift',{handle,amount,revision,giftId});
        if(identity!==token)return;
        if(!r)r=await fetchState();
        if(identity!==token)return;
        const success=r?.shop?.lastGift?.id===giftId;
        if(!send.isConnected)return toast(success?'Cadeau envoyé !':'Vérifie ton solde avant tout nouvel envoi.');
        if(!success){
          if(r&&r.shop.revision!==revision&&contact(handle))return gift(handle,amount);
          send.textContent='Réessayer le même envoi';
          send.disabled=false;
          if(!contact(handle))hide();
          return
        }
        show(`<h2 id="dialog-title">Cadeau envoyé !</h2><div class="fr-present">${who}<strong>+${pointsText(amount)} arcade</strong><small>Ton solde · ${pointsText(r.shop.balance)}</small><button class="primary" data-cmd="close">Terminé</button></div>`,'psc-gift')
      }
    }
  }
  function homeGifts(){
    if(!known()||mode!=='home'||sheet)return;
    played.clear();queueGift();
    if(!waiting&&!writing&&!document.hidden){if(busy)schedule(400);else fetchState()}
  }
  const played=new Set();
  let giftTimer,lastLine=-1;
  function queueGift(){
    clearTimeout(giftTimer);
    const n=notices().slice().reverse().find(x=>x.kind==='gift'&&!x.opened&&!played.has(x.id));
    if(!known()||!n)return;
    giftTimer=setTimeout(()=>{
      if(!known()||!notices().includes(n))return;
      if(sheet||busy||writing||document.hidden||mode!=='home'||state)return queueGift();
      revealGift(n)
    },700)
  }
  async function thank(n,btn){
    if(!btn||btn.disabled||writing||!n||n.thanked)return;
    btn.disabled=true;btn.textContent='Envoi…';
    const result=await fetchState('giftThanks',{noticeId:n.id});
    if(!result){btn.disabled=false;btn.textContent='Réessayer';return}
    if(btn.isConnected&&sheet==='gift-slot')hide();
    toast('Merci envoyé à @'+n.from.handle+' !')
  }
  function revealGift(n){
    if(mode!=='home'||state||document.hidden)return;
    clearPopup();played.add(n.id);
    const lines=[
      't’a régalé. Ton solde vient de sortir du coma.',
      't’a redonné un peu d’espoir. Pour le talent, on attend encore.',
      'a cru en toi. On lui dit pour ta dernière partie ?',
      't’a renfloué. Évite de tout lui rendre à la prochaine main.',
      'a vu ton solde et a lancé une cagnotte.',
      't’a sauvé la mise. Maintenant, sauve les apparences.'
    ];
    lastLine=(lastLine+1+Math.floor(Math.random()*(lines.length-(lastLine<0?0:1))))%lines.length;
    const reels=['♠9♦4♣6♥3♠8♦5','♥2♣8♦9♠6♥3♣4♦9','♦4♥5♠9♣3♦8♠2♥6♣5'].map((seq,i)=>
      `<div class="gs-window"><div style="--stop:${950+445*i}ms">${[...seq,'7'].map(s=>`<b>${s}</b>`).join('')}</div></div>`).join('');
    const stars=Array.from({length:22},(_,i)=>`<i style="--a:${i*137}deg;--r:${85+i*37%92}px;--d:${i*31%210}ms">✦</i>`).join('');
    show(`<div class="gs" id="gift-reveal">
      <h2 id="dialog-title">Cadeau reçu</h2>
      <div class="gs-machine" aria-hidden="true">${reels}<div class="gs-stars">${stars}</div></div>
      <div id="gs-result" aria-live="polite"></div>
      <button class="primary" id="gs-go">Ouvrir mon cadeau</button>
    </div>`,'gift-slot');
    const card=$('#gift-reveal'),go=$('#gs-go'),result=$('#gs-result'),identity=token;
    const live=()=>card.isConnected&&identity===token&&mode==='home'&&!state&&sheet==='gift-slot';
    const cue=(kind,v=0)=>{if(sound&&live())salonAudio.play(kind,0,v)};
    function start(){
      go.onclick=null;go.disabled=true;go.textContent='Ça tourne…';
      const quiet=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.classList.add('rolling');
      if(!quiet){
        cue('wheelStart');
        for(let i=0;i<20;i++)setTimeout(()=>cue('slotTick',i/20),50+i*54+i*i*1.6);
        for(let i=0;i<3;i++)setTimeout(()=>cue('slotLock',i),950+i*445)
      }
      setTimeout(reveal,quiet?0:2020)
    }
    function reveal(){
      if(!live())return;
      if(document.hidden){setTimeout(reveal,450);return}
      card.classList.add('won');cue('wheelWin');
      const sum=Number(n.amount).toLocaleString('fr-FR');
      result.innerHTML=`<strong style="--digits:${sum.length+1}">+${sum}</strong><small>points arcade</small><p><b>@${esc(n.from.handle)}</b> ${lines[lastLine]}</p>`;
      go.textContent='Mise à jour du solde…';
      // Allow the amount to paint before requesting the one-time credit.
      requestAnimationFrame(()=>requestAnimationFrame(credit))
    }
    async function credit(){
      if(!live())return;
      if(document.hidden||writing){setTimeout(credit,350);return}
      go.disabled=true;
      const r=await fetchState('giftReveal',{noticeId:n.id});
      if(!live())return;
      go.disabled=false;
      if(!r){
        go.textContent='Réessayer le crédit';
        go.onclick=credit;
        return
      }
      result.querySelector('small').textContent='Points arcade · Solde '+Number(r.shop.balance).toLocaleString('fr-FR');
      go.textContent=n.canThank===false?'Terminé':'Lui dire merci ♥';
      go.onclick=n.canThank===false?hide:()=>thank(n,go)
    }
    go.onclick=()=>{unlock();start()};
    if(!sound||salonAudio.arcade()?.ctx.state==='running')start();
    queueGift()
  }
  function noticeTitle(n){
    if(n.kind==='thanks')return '♥ Te remercie pour ton cadeau !';
    if(n.kind==='gift'&&!n.opened)return '🎁 Cadeau en attente';
    if(n.kind==='gift')return '🎁 +'+pointsText(n.amount)+' arcade';
    if(n.kind==='request')return n.active?'Demande d’amitié':'Demande traitée';
    if(n.kind==='accepted')return 'A accepté ta demande';
    return n.active?'T’invite à sa table':'Invitation terminée'
  }
  function inbox(){
    clearPopup();displayed='';
    show(`<h2 id="dialog-title">Notifications</h2>${member?.handle&&typeof phoneInvites==='function'?phoneInvites():''}<div id="fr-notices"></div>`,'psc-inbox');
    drawInbox();
    if(!waiting)fetchState(unread()?'readInbox':'social')
  }
  function drawInbox(){
    if(!data){$('#fr-notices').innerHTML=msg('Chargement…');return}
    const items=notices(),fingerprint=JSON.stringify(items);
    if(fingerprint===displayed)return;
    displayed=fingerprint;
    $('#fr-notices').innerHTML=items.map(n=>{
      const from=n.from,isInvite=n.kind==='invite',handle=esc(from.handle);
      const when=new Date(n.at).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
      const meta=isInvite&&n.active?`<div class="fr-meta">${n.express?'Express':'Classique'} · ${fmt(n.stack)} jetons · ${n.count}/6</div>`:'';
      const id=isInvite?'invite:'+esc(n.id):'answer:'+handle+':'+esc(n.id);
      const blocked=isInvite&&!!state;
      const actions=n.kind==='gift'?(n.thanked?'<small>Merci envoyé ♥</small>':n.opened&&n.canThank===false?'':`<button class="fr-mini yes" data-cmd="fr:thanks:${esc(n.id)}">${n.opened?'Lui dire merci ♥':'À ouvrir sur l’accueil'}</button>`):n.active?`${blocked?'<small class="fr-warning">Quitte ton salon pour rejoindre cette table.</small>':''}
        <div class="fr-pair"><button class="fr-mini" data-cmd="fr:${id}:no">Refuser</button><button class="fr-mini yes" data-cmd="fr:${id}:yes" ${blocked?'disabled':''}>${isInvite?'Rejoindre':'Accepter'}</button></div>`:'';
      return `<article class="fr-notice"><div class="fr-author">${person(from)}<time>${when}</time></div><div class="fr-event">${noticeTitle(n)}</div>${meta}${actions}</article>`
    }).join('')||`<div class="fr-no-news">${glyph('bell')}${msg('Aucune notification pour le moment.')}</div>`
  }
  function picker(){
    selected.clear();
    show('<h2 id="dialog-title">Inviter mes amis</h2><div id="fr-choices"></div>','psc-picker');
    drawPicker();if(!writing)fetchState()
  }
  function drawPicker(){
    if(!state||mode!=='lobby')return;
    const el=$('#fr-choices'),free=6-state.names.length;
    if(!data){el.innerHTML=msg('Chargement…');return}
    if(!contacts().length){el.innerHTML=msg('Ajoute des joueurs dans Amis ou partage le lien de la table.')+'<button class="primary" data-cmd="share">Partager le lien</button>';return}
    for(const h of selected){
      const p=contact(h);if(!p||p.here||p.invited||selected.size>free)selected.delete(h)
    }
    const choices=contacts().map(p=>{
      const checked=selected.has(p.handle),locked=p.here||p.invited||!checked&&selected.size>=free;
      return `<button class="fr-choice" data-cmd="fr:select:${esc(p.handle)}" aria-pressed="${checked}" ${locked?'disabled':''}>${person(p)}
      ${p.here||p.invited?`<small>${p.here?'À table':'Invité'}</small>`:`${presence(p)}<i>${checked?ico('check'):''}</i>`}</button>`
    }).join('');
    const scroll=$('#fr-picks')?.scrollTop||0;
    el.innerHTML=`<div class="fr-sub"><span>${countText(free,'place')} libre${free===1?'':'s'}</span><b>${selected.size} / ${free}</b></div><div id="fr-picks">${choices}</div><button class="primary" data-cmd="fr:send" ${selected.size?'':'disabled'}>Inviter${selected.size?' · '+selected.size:''}${ico('arrow')}</button>`;
    if(scroll)$('#fr-picks').scrollTop=scroll
  }
  async function invite(handles){
    if(!known()||mode!=='lobby'||!state?.code||!handles.length)return;
    const code=state.code,r=await fetchState('inviteFriends',{code,handles});
    if(!r||state?.code!==code)return;
    if(sheet==='psc-picker')hide();
    toast(!r.sent?'Aucune nouvelle invitation.':r.sent===1?'Invitation envoyée.':r.sent+' invitations envoyées.')
  }
  async function respond(action,id,accept,noticeId){
    const join=action==='invite';
    if(join&&accept&&state)return;
    const r=await fetchState(join?'answerInvite':'answerFriend',join?{noticeId:id,accept}:{handle:id,noticeId,accept});
    if(!r){if(sheet==='psc-inbox'&&!writing)fetchState();return}
    if(!join&&query?.handle===id){query.relation=accept?'friend':'none';drawResult()}
    if(join&&r.code&&accept&&sheet==='psc-inbox'&&!state){
      hide();pendingSetup=null;
      send('join',{name:member.name,look:myLook(),code:r.code})
    }else if(!join&&accept)toast('Ami ajouté.')
  }
  async function handleCopy(){
    const h='@'+member.handle;
    try{await navigator.clipboard.writeText(h);toast('Identifiant copié.')}catch{
      show(`<h2 id="dialog-title">Mon identifiant</h2><p>Copie ce nom pour le partager avec tes amis.</p><textarea id="sharetext" readonly>${esc(h)}</textarea>`,'fr-copy');
      $('#sharetext').select()
    }
  }
  function command(cmd){
    if(cmd==='friends'){friends();return true}
    if(!cmd.startsWith('fr:'))return false;
    const [,action,id,answer,choice]=cmd.split(':');
    if(action==='auth'){authOpen();return true}
    if(!known()||writing)return true;
    switch(action){
      case 'copy':handleCopy();break;
      case 'retry':fetchState();break;
      case 'inbox':inbox();break;
      case 'thanks':{
        const n=notices().find(x=>x.id===id&&x.kind==='gift');
        if(n&&!n.thanked){
          if(n.opened)thank(n,document.querySelector('[data-cmd="fr:thanks:'+id+'"]'));
          else if(mode==='home'&&!state)revealGift(n)
          else if(!state){hide();home()}
          else toast('Ton cadeau t’attend sur l’accueil.')
        }
        break
      }
      case 'gift':gift(id);break;
      case 'view':profile(id);break;
      case 'challenge':hide();challengeFriend(id);break;
      case 'add':fetchState('requestFriend',{handle:id}).then(r=>{
        if(!r)return;
        if(query?.handle===id){query.relation=contact(id)?'friend':'pending';drawResult()}
        toast(contact(id)?'Ami ajouté.':'Demande envoyée.')
      });break;
      case 'remove':if(contact(id))show(`<h2 id="dialog-title">Retirer cet ami ?</h2>
        <p>${esc(contact(id).name)} ne pourra plus t’inviter via ta liste d’amis.</p>
        <button data-cmd="fr:forget:${esc(id)}" class="primary">Retirer de mes amis</button>
        <button data-cmd="fr:view:${esc(id)}" class="secondary gap">Annuler</button>`,'psc-remove');break;
      case 'forget':fetchState('removeFriend',{handle:id}).then(r=>{
        if(!r)return;
        if(sheet==='psc-remove')hide();
        if(query?.handle===id){query.relation='none';drawResult()}
        toast('Ami retiré.')
      });break;
      case 'invite':respond(action,id,answer==='yes');break;
      case 'answer':respond(action,id,choice==='yes',answer);break;
      case 'pick':picker();break;
      case 'select':if(selected.has(id))selected.delete(id);else if(selected.size<6-state.names.length)selected.add(id);drawPicker();break;
      case 'send':invite(Array.from(selected));break
    }
    return true
  }
  return {homeGifts,bell,inviteButton,invite,command,reset,arcade:()=>known()?data:null,rushRequest:fetchState}
})();
function socialBell(){return pscSocial.bell()}
function socialCommand(cmd){return pscSocial.command(cmd)}
function socialInviteButton(){return pscSocial.inviteButton()}
function socialInvite(handles){return pscSocial.invite(handles)}
function socialReset(){pscSocial.reset()}


;

// Un point visible vaut dix unités dans les records. Le reliquat d'un
// bonus impair passe au bonus suivant, jamais à une autre manche.
function arcGain(s,base){
  const total=base+(s.carry||0);
  s.carry=total%20;
  const gain=Math.floor(total/20)*10;
  s.score+=gain;
  return gain
}


;

// PSC · ALL-IN. Coordonnées du plateau en pixels, durées en secondes.
// Aucun accès aux tables, aux jetons de poker ou aux comptes.
const rushEngine=(()=>{
  const hz=60, end=45*hz, bossAt=35*hz;
  // 11 alertes synchronisées entre les deux joueurs d'un défi.
  // Les intervalles passent de 5 s à 2,45 s dans le duel final.
  const marks=[300,600,894,1170,1422,1668,1902,2136,2328,2493,2640];
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  const touch=(a,b,r=a.r+b.r)=>(a.x-b.x)**2+(a.y-b.y)**2<=r*r;

  // Chaque rangée a sa propre graine. Les actions, les portraits disponibles
  // et la cadence d'affichage n'influencent jamais les vagues suivantes.
  function random(seed,index){
    let x=seed^Math.imul(index+1,0x9e3779b9);
    x=Math.imul(x^(x>>>16),0x7feb352d);
    x=Math.imul(x^(x>>>15),0x846ca68b);
    return ((x^(x>>>16))>>>0)/4294967296;
  }
  function create(seed,friendCount=1){
    const s={
      seed:Number.isInteger(seed)?seed>>>0:String(seed).split('').reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261),
      friendCount:Math.max(1,Math.floor(friendCount)||1),
      t:0,left:45,done:false,score:0,combo:0,mult:1,hits:0,kills:0,collected:0,
      level:1,rage:false,bossDefeated:false,player:{x:180,y:462,r:21,invuln:0,tier:0,boost:0},
      enemies:[],shots:[],drops:[],events:[],
      frame:0,credit:0,wave:0,nextWave:0,nextFire:1,started:false,
      warn:null,nextMark:0,dodges:0
    };
    wave(s);
    return s
  }
  function emit(s,type,at,value=0){
    s.events.push({type,x:at.x,y:at.y,value})
  }
  function award(s,type,at,points){
    const value=arcGain(s,Math.min(2*(99990-s.score),points));
    emit(s,type,at,value)
  }
  function breakChain(s){
    s.combo=0;s.mult=1
  }
  // Une seule nouvelle cible, dans un couloir différent du précédent.
  function wave(s){
    const w=s.wave++, k=w*4, i=s.level-1;
    const lane=w?(s.lane+1+Math.floor(random(s.seed,k)*4))%5:(random(s.seed,0)<.5?1:3);
    const x=52+lane*64, hp=3*[3,4,5][i];
    s.enemies.push({x,y:w?-20:65,r:19,home:x,vy:[132,158,186][i],
      amp:[12,18,24][i],phase:random(s.seed,k+1)*Math.PI*2,
      friend:Math.floor(random(s.seed,k+2)*s.friendCount),hp,maxHp:hp,flash:0});
    s.lane=lane;
    s.nextWave=s.frame+[81,67,55][i]
  }
  function boss(s){
    const hp=126;
    s.enemies.push({x:180,y:-37,r:33,friend:0,boss:true,hp,maxHp:hp,flash:0});
    emit(s,'boss',{x:180,y:94})
  }
  // Le centre de la bande rouge est verrouillé dès l'alerte. Le joueur
  // peut choisir librement de quel côté s'écarter, même en fin de manche.
  function danger(s){
    const f=s.frame,p=s.player;
    if(f===marks[s.nextMark]){
      const delay=s.rage?34:f>=bossAt?39:[56,48,42][s.level-1];
      s.nextMark++;
      s.warn={x:p.x,half:51,start:f,at:f+delay,until:f+delay+14,failed:false};
      emit(s,'warning',p,delay/hz)
    }
    const w=s.warn;
    if(!w||f<w.at)return;
    if(f===w.at)emit(s,'strike',{x:w.x,y:p.y});
    if(f>=w.until){
      if(!w.failed){s.dodges++;emit(s,'dodge',p)}
      s.warn=null;
      return
    }
    if(w.failed||Math.abs(p.x-w.x)>w.half)return;
    w.failed=true;
    breakChain(s);
    s.hits++;
    p.boost=0;p.invuln=.45;
    const loss=Math.min(s.score,30+s.level*30);
    if(loss===s.score)s.carry=0;
    s.score-=loss;
    s.nextFire=Math.max(s.nextFire,f+23);
    emit(s,'hurt',p,-loss)
  }
  function destroy(s,e){
    s.kills++;s.combo++;
    s.mult=Math.min(3,1+Math.floor(s.combo/5));
    if(e.boss){
      s.bossDefeated=true;s.rage=false;
      award(s,'jackpot',e,2000);
      s.nextWave=s.frame+18
    }else{
      award(s,'kill',e,50*(e.maxHp/3)*s.mult)
    }
    s.drops.push({x:e.x,y:e.y,r:12,vy:215})
  }
  function moveEnemies(s){
    for(const e of s.enemies){
      e.flash=Math.max(0,e.flash-1/hz);
      if(e.boss){
        const age=s.t-35;
        const sign=random(s.seed,9000)<.5?1:-1;
        e.x=180+sign*118*Math.sin(age*1.18+Math.max(0,age-5)*.29);
        e.y=Math.min(104+11*Math.sin(age*2.7),-37+180*age)
      }else{
        e.y+=e.vy/hz;
        e.x=e.home+e.amp*Math.sin(e.phase+e.y*.018)
      }
    }
  }
  function fire(s){
    const p=s.player;
    if(s.started&&s.frame>=s.nextFire){
      // Deux projectiles élargissent la visée, mais la salve complète
      // n'inflige qu'un tiers de dégâts de plus qu'un tir simple.
      const power=p.boost>0?3:p.tier;
      for(const dx of power>=2?[-8,8]:[0]){
        s.shots.push({x:p.x+dx,y:p.y-20,r:4,power})
      }
      emit(s,'fire',p,power+1);
      s.nextFire=s.frame+[10,8,9,6][power]
    }
    for(const a of s.shots){
      a.y-=780/hz;
      for(const e of s.enemies){
        if(!e.hp||e.y<e.r||!touch(e,a))continue;
        e.hp=Math.max(0,e.hp-(a.power>=2?2:3));e.flash=.1;a.y=-20;
        if(!e.hp)destroy(s,e);
        else emit(s,'hit',e);
        break
      }
    }
    s.shots=s.shots.filter(a=>a.y>=-5)
  }
  function moveDrops(s){
    const p=s.player;
    for(const d of s.drops){
      d.vy=Math.min(335,d.vy+160/hz);
      d.y+=d.vy/hz;
      if(!touch(p,d))continue;
      s.collected++;
      award(s,'collect',d,40);
      if(s.collected%5===0){
        // Les deux premiers paliers durent toute la manche.
        // Seule la rafale ultime doit se recharger après trois secondes.
        if(p.tier<2)p.tier++;
        else p.boost=3;
        emit(s,'boost',p,p.boost>0?3:p.tier)
      }
      d.y=600
    }
    s.drops=s.drops.filter(d=>d.y<540)
  }
  function tick(s,target){
    s.frame++;
    s.t=s.frame/hz;s.left=(end-s.frame)/hz;
    const p=s.player;
    p.x+=clamp(target-p.x,-640/hz,640/hz);
    // Le premier geste lance le tir automatique pour toute la partie.
    if(p.x!==180)s.started=true;
    p.boost=p.boost<=1/hz+1e-8?0:p.boost-1/hz;
    p.invuln=Math.max(0,p.invuln-1/hz);
    if(s.frame===10*hz||s.frame===23*hz){
      s.level++;
      emit(s,'level',p,s.level)
    }
    if(s.frame===bossAt)boss(s);
    if(s.frame===40*hz&&!s.bossDefeated){
      s.rage=true;emit(s,'rage',s.enemies.find(e=>e.boss))
    }
    if(s.frame===s.nextWave&&(s.t<32.6||s.bossDefeated&&s.left>1.3))wave(s);
    danger(s);
    moveEnemies(s);
    fire(s);
    for(const e of s.enemies)if(e.hp&&e.y>=395)breakChain(s);
    s.enemies=s.enemies.filter(e=>e.hp&&e.y<395);
    moveDrops(s);
    if(s.frame===end){
      s.done=true;emit(s,'finish',p,s.score)
    }
  }
  function step(s,dtSeconds,targetX){
    s.events.length=0;
    if(s.done||!Number.isFinite(dtSeconds)||dtSeconds<=0)return s;
    const target=Number.isFinite(targetX)?clamp(targetX,24,336):s.player.x;
    const budget=s.credit+Math.min(45,dtSeconds)*hz;
    const frames=Math.floor(budget+1e-8);
    s.credit=Math.max(0,budget-frames);
    for(let i=0;i<frames&&!s.done;i++)tick(s,target);
    return s
  }
  return {create,step}
})();


;

// ALL-IN · les coordonnées visibles et les collisions partagent la piste 360 × 540.
const rushArt=(()=>{
  const gold='#ffd668',cyan='#51ecff',ink='#090922',white='#fffcee';
  const tiers=[cyan,'#8effb4','#ed9bff',gold];
  const mark=['####   ####  ####','#   # #     #    ','####   ###  #    ','#         # #    ','#     ####   ####'];
  function rect(g,c,x,y,w,h){
    g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)
  }
  function disk(g,c,x,y,r){
    g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
  }
  function label(g,str,x,y,px,color=white,width=130){
    g.font='900 '+px+'px system-ui, sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    g.lineJoin='round';g.lineWidth=4;g.strokeStyle=ink;
    g.strokeText(str,x,y,width);g.fillStyle=color;g.fillText(str,x,y,width)
  }
  // Tapis fixe. Rien derrière les portraits ne clignote ou ne se déplace.
  function table(){
    const c=document.createElement('canvas');
    c.width=720;c.height=1080;
    const g=c.getContext('2d');g.scale(2,2);
    const felt=g.createRadialGradient(180,204,28,180,210,346);
    felt.addColorStop(0,'#262058');felt.addColorStop(.6,'#15173e');felt.addColorStop(1,'#0a0a23');
    rect(g,felt,0,0,360,540);
    for(const x of [6,353]){
      rect(g,'#6f5c59',x,0,1,540);
      for(let y=5;y<540;y+=10)rect(g,'#393653',x<180?11:348,y,1,5)
    }
    for(const r of [62,67]){
      g.beginPath();g.arc(180,239,r,0,Math.PI*2);
      g.strokeStyle='#342e61';g.stroke()
    }
    mark.forEach((row,j)=>[...row].forEach((ch,i)=>{
      if(ch==='#')rect(g,'#3a3266',138+i*5,227+j*5,5,5)
    }));
    rect(g,'#0c0a2666',7,413,346,127);
    rect(g,'#443768',7,412,346,1);
    return c
  }
  function hazard(g,s){
    const w=s.warn;
    if(!w)return;
    const x=Math.round(w.x),left=x-w.half,width=w.half*2;
    const active=s.frame>=w.at;
    rect(g,active?'#ff143ca0':'#ff16402b',left,0,width,540);
    for(const edge of [left,x+w.half]){
      rect(g,active?'#fff5ee':'#ff4e6d',edge-1,0,2,540)
    }
    // Le trait descend vers la ligne du joueur et la bande devient pleine.
    if(!active){
      const y=412*(s.frame-w.start)/(w.at-w.start);
      rect(g,'#ff4964',left,y,width,4);
      rect(g,'#ffdadd',left,y,width,1)
    }
    disk(g,active?'#ab002c':'#ea1747',x,515,13);
    label(g,'!',x,515,17)
  }
  function chip(g,d){
    const x=Math.round(d.x),y=Math.round(d.y);
    disk(g,ink,x,y+1,14);disk(g,'#af5a0e',x,y+1,12);
    disk(g,gold,x,y-1,12);disk(g,'#ec8e13',x,y-1,9);
    disk(g,gold,x,y-1,7);
    for(let i=0;i<8;i++){
      rect(g,white,x+10*Math.cos(i*Math.PI/4)-1.5,y+10*Math.sin(i*Math.PI/4)-2.5,3,3)
    }
    rect(g,'#a55612',x-1,y-6,2,10);rect(g,'#a55612',x-3,y-4,6,6)
  }
  function avatar(g,e,person,hero=false){
    const x=Math.round(e.x),y=Math.round(e.y),r=e.r;
    const color=hero?tiers[e.boost>0?3:e.tier]:e.boss?gold:'#b696fa';
    const name=String(person?.name||(hero?'Moi':'PSC'));
    disk(g,ink,x,y+1,r+5);
    disk(g,e.flash>0?white:color,x,y,r+3);
    disk(g,hero?'#104069':e.boss?'#563153':'#3e2e68',x,y,r+1);
    const size=2*r+4;
    if(person?.image?.width&&person.image.complete!==false){
      g.drawImage(person.image,x-size/2,y-size/2-2,size,size)
    }else{
      label(g,Array.from(name)[0]||'?',x,y,18)
    }
    if(hero){
      if(e.invuln>0)disk(g,'#ff29536b',x,y,r+3);
      // Le repère reprend la couleur et le nombre de lignes de tir.
      if(e.tier===2){
        for(const dx of [-1,1]){
          rect(g,color,x+dx*18-4,y+r-2,8,4);
          rect(g,color,x+dx*14-4,y+r+2,8,4)
        }
      }else{
        rect(g,color,x-16,y+r+5,32,3);
        rect(g,color,x-10,y+r+8,20,2)
      }
      if(e.boost>0){
        rect(g,ink,x-21,y+r+8,42,5);
        rect(g,gold,x-20,y+r+9,Math.ceil(40*e.boost/3),3)
      }
      return
    }
    if(e.boss){
      const crown=['    #    ','#  ###  #','#########',' ####### ',' ####### '];
      crown.forEach((row,j)=>[...row].forEach((ch,i)=>{
        if(ch==='#')rect(g,j===4?'#df8b1e':gold,x-13+i*3,y-r-15+j*3,3,3)
      }))
    }
    const bar=e.boss?68:42;
    rect(g,ink,x-bar/2-2,y+r+4,bar+4,7);
    rect(g,color,x-bar/2,y+r+6,Math.ceil(bar*e.hp/e.maxHp),3);
    const short=Array.from(name);
    label(g,short.length>11?short.slice(0,10).join('')+'…':name,Math.max(46,Math.min(314,x)),y+r+20,12,white,84)
  }
  function create(canvas,hero,friends){
    const g=canvas.getContext('2d'),felt=table();
    let notices=[],lastFrame=-1;
    function draw(s){
      g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
      g.drawImage(felt,0,0,360,540);
      hazard(g,s);
      for(const a of s.shots){
        const x=Math.round(a.x),y=Math.round(a.y);
        const h=[13,18,12,17][a.power],w=a.power===2?4:6;
        rect(g,tiers[a.power],x-w/2,y-5,w,h);
        rect(g,white,x-1,y-6,2,h-4)
      }
      for(const e of s.enemies)avatar(g,e,friends[e.friend]||friends[0]);
      for(const d of s.drops)chip(g,d);
      avatar(g,s.player,hero,true);
      // Un seul retour chiffré par cible ou par choc, sans pluie de particules.
      if(s.frame!==lastFrame){
        for(const e of s.events){
          if(e.type==='kill'||e.type==='jackpot'||e.type==='hurt'){
            const v=Math.floor(e.value/10);
            if(v)notices.push({x:Math.min(323,Math.max(37,e.x)),y:e.y-22,v,t:s.t})
          }
        }
        lastFrame=s.frame
      }
      notices=notices.filter(n=>s.t-n.t<.55);
      for(const n of notices){
        const age=s.t-n.t;
        g.globalAlpha=Math.min(1,(.55-age)*5);
        label(g,n.v>0?'+'+n.v:String(n.v),n.x,Math.max(15,n.y-age*45),15,n.v>0?gold:'#ff6e84')
      }
      g.globalAlpha=1
    }
    return {draw,destroy(){felt.width=0;felt.height=0;notices=[]}}
  }
  return {create}
})();


;

// PSC · ALL-IN. Sons originaux, synthétisés une fois, sans ressources réseau.
const rushSfx=(()=>{
  const hz=24000,tau=2*Math.PI,bank=new Map(),scale=[0,3,5,7,10,12,15,17];
  let route,bus,second=46,volley=0,last={},chain=1;
  function reset(){
    if(bus)route.stop(bus);
    bus=route=null;second=46;volley=0;last={};chain=1
  }
  function sound(ctx,key){
    if(bank.has(key))return bank.get(key);
    const length={shot:.146,twin:.17,triple:.19,ultra:.215,hit:.112,burst:.202,
      coin:.29,glass:.454,bounce:.32,pluck:.30,bass:.40,loss:.34,alert:.47,tick:.08,
      lock:.136,beam:.32,ball:.27,net:.24,disc:.20,bank:.33};
    const b=ctx.createBuffer(1,Math.ceil(hz*length[key]),hz),wave=b.getChannelData(0);
    // Chaque partiel a sa propre chute de hauteur, enveloppe et attaque.
    function tone(ms,from,to,bend,life,level,grit=0,attack=1.1){
      let phase=0,env=level,slope=1;
      const start=Math.round(ms*24),rise=24*attack,decay=Math.exp(-1/(24*life)),fall=Math.exp(-1/(24*bend));
      for(let j=start;j<wave.length;j++){
        phase+=tau*(to+(from-to)*slope)/hz;
        const v=Math.sin(phase)+grit*(.6*Math.sin(phase*2.01)+.32*Math.sin(phase*3));
        wave[j]+=v*env*Math.min(1,(j-start)/rise);
        env*=decay;slope*=fall
      }
    }
    function grit(ms,life,level,cut){
      let x=0,y=0,seed=13974;
      const start=Math.round(ms*24),decay=Math.exp(-1/(24*life));
      for(let j=start;j<wave.length;j++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        x+=(seed/2147483648-1-x)*cut;y+=(x-y)*.06;
        wave[j]+=(x-y)*level*Math.min(1,(j-start)/9);
        level*=decay
      }
    }
    // Une seule voix par salve, même au niveau maximal.
    const n=['shot','twin','triple','ultra'].indexOf(key);
    if(n>=0){
      tone(0,370,102,12,23+n*2,.75,.66);
      tone(1,1530+115*n,300+38*n,13+n*3,23,.32,.21);
      grit(0,6,.98,.85);grit(11,11,.27,.39);
      if(n>0){tone(14,880,152,15,20,.46,.54);grit(14,7,.6,.81)}
      if(n>1){tone(25,510,118,16,36,.48,.75);grit(28,16,.47,.54)}
      if(n>2){tone(41,1060,174,21,32,.43,.44);grit(41,9,.73,.77)}
    }else if(key==='lock'){
      tone(0,785,932,17,46,.46,.39);tone(0,1568,1864,16,28,.2)
    }else if(key==='beam'){
      tone(0,1700,78,27,64,.61,.8);tone(10,278,56,20,77,.61,.53);
      grit(0,19,.76,.88);grit(21,46,1,.46);grit(62,55,.73,.22)
    }else if(key==='ball'){
      tone(0,229,84,12,33,.82,.39);tone(1,502,193,10,39,.32);
      tone(4,388,312,17,61,.19);grit(0,16,.63,.74)
    }else if(key==='net'){
      for(let i=0;i<6;i++)grit(i*i*4,24,.34+i*.09,.85-i*.095)
    }else if(key==='disc'){
      grit(0,7,.61,.89);grit(24,5,.54,.88);
      [489,1269,2230,3720].forEach((f,i)=>tone(i,f*1.03,f,3,13+i*5,.4-i*.063))
    }else if(key==='bank'){
      tone(0,220,218,23,54,.36,.48);grit(0,8,.35,.81);
      [721,1356,2150].forEach((f,i)=>tone(i,f*1.01,f,7,54-i*11,.38-i*.1))
    }else if(key==='hit'){
      tone(0,940,380,7,13,.44,.55);tone(0,1920,850,3,9,.20);grit(0,10,.88,.68)
    }else if(key==='burst'){
      tone(0,278,70,26,38,.78,.62);grit(0,28,1.3,.51);grit(19,24,.64,.34);
      tone(8,760,201,15,22,.32,.4);tone(34,404,120,14,24,.20)
    }else if(key==='coin'){
      tone(0,830,784,4,50,.48);tone(2,1590,1570,5,32,.23);
      tone(12,2400,2358,6,27,.089);grit(0,5,.44,.7)
    }else if(key==='glass'){
      tone(0,670,659,8,90,.63);tone(2,1312,1319,4,68,.25);tone(7,1980,1978,9,92,.14);
      tone(38,991,990,4,73,.18)
    }else if(key==='bounce'){
      tone(0,218,1010,38,53,.42,.51);tone(12,412,1510,44,55,.15);grit(0,33,.52,.36)
    }else if(key==='pluck'){
      tone(0,462,440,4,57,.56,.63);tone(0,881,880,4,37,.11);tone(15,437,440,32,58,.17)
    }else if(key==='bass'){
      tone(0,228,110,15,82,.61,.8);tone(0,440,220,16,52,.20);grit(0,11,.32,.39)
    }else if(key==='loss'){
      tone(0,386,94,105,66,.59,.9);tone(73,245,65,57,79,.48,.85);grit(4,61,.64,.4)
    }else if(key==='alert'){
      tone(0,110,148,70,155,.53,.9,14);tone(0,168,222,70,156,.37,.93,21);
      tone(10,331,445,62,136,.17,.75,12);grit(0,97,.27,.39)
    }else if(key==='tick'){
      tone(0,1430,1050,5,12,.49);tone(0,534,524,5,15,.41,.42)
    }
    let peak=.01;
    for(let i=wave.length-1;i>=0;i--){
      if(i>=670)wave[i]+=wave[i-670]*.09;
      wave[i]*=Math.min(1,(wave.length-1-i)/480);
      peak=Math.max(peak,Math.abs(wave[i]))
    }
    for(let i=0;i<wave.length;i++)wave[i]/=peak;
    bank.set(key,b);return b
  }
  function play(s){
    const sec=Math.ceil(s.left);
    if(!s.events.length&&second===sec)return;
    const link=typeof salonAudio==='object'&&salonAudio.arcade?.();
    if(!link){if(bus)reset();return}
    const {ctx,fx,fire}=link;
    if(route?.fx!==fx){
      reset();route=link;bus=ctx.createGain();bus.connect(fx)
    }
    const now=ctx.currentTime;
    function cue(key,gain,pan=0,semitones=0,delay=0,dest=bus){
      fire(dest,sound(ctx,key),now+delay,gain,2**(semitones/12),pan)
    }
    function allow(key,seconds){
      if(now-(last[key]??-10)<seconds)return false;
      last[key]=now;return true
    }
    function arpeggio(key,notes,step,vol,pan,dest=bus){
      notes.forEach((v,i)=>cue(key,vol,pan+(i%2?.13:-.13),v,step*i,dest))
    }
    if(second!==sec&&sec>0&&sec<=3)cue('tick',.12,0,3-sec);
    second=sec;
    for(const e of s.events){
      const pan=Math.max(-.55,Math.min(.55,((e.x??180)-180)/320));
      switch(e.type){
        case 'count':cue('tick',.093);break;
        case 'start':arpeggio('pluck',[-5,0,7],.053,.14,0);break;
        case 'fire':{
          if(!allow('fire',.06))break;
          const n=Math.max(1,Math.min(e.value||1,4));
          const bend=[-.6,.2,.9,-.15,-.85,.54][volley++%6];
          cue(['shot','twin','triple','ultra'][n-1],.071+.006*n,pan,bend);
          break
        }
        case 'hit':if(allow('hit',.049))cue('hit',.079,pan,volley%3-2);break;
        case 'kill':
          if(allow('kill',.064))cue('burst',.145,pan,Math.min(4,s.mult-1));
          if(s.mult>chain)arpeggio('pluck',[scale[s.mult-1],scale[s.mult+1]],.053,.097,pan);
          chain=s.mult;break;
        case 'warning':cue('lock',.102,pan);cue('lock',.118,pan,4,.124);break;
        case 'strike':cue('beam',.149,pan);break;
        case 'dodge':if(allow('dodge',.24))arpeggio('glass',[0,5],.045,.075,pan);break;
        case 'hurt':chain=1;cue('loss',.16,pan);break;
        case 'block':cue('bounce',.15,pan,-6);cue('hit',.11,pan);break;
        case 'collect':
          if(allow('coin',.075))cue('coin',.102,pan,scale[(s.collected-1)%5]-5);
          break;
        case 'card':cue('bounce',.13,pan);arpeggio('pluck',[0,7],.084,.115,pan);break;
        case 'diamond':arpeggio('glass',[0,3,7],.056,.10,pan);break;
        case 'slot':arpeggio('coin',[-5,0,7,0,7],.07,.113,pan);cue('bass',.15,pan);break;
        case 'boost':cue('bounce',.12,pan);arpeggio('pluck',[0,3,7,12],.049,.091,pan);break;
        case 'level':
          cue('bass',.145);arpeggio('pluck',e.value===2?[-5,0,3,7]:[0,3,7,12,15],.064,.125,0);break;
        case 'boss':case 'rage':
          cue('alert',.16,0,e.type==='boss'?0:5);
          cue('bass',.17,0,-3,.03);cue('bass',.15,0,0,.24);break;
        case 'jackpot':cue('burst',.22,pan,-4);arpeggio('glass',[-5,0,4,7,12],.078,.14,0);break;
        case 'finish':
          // Le dernier accord peut résonner sur l’écran des résultats.
          cue('bass',.15,0,0,0,fx);
          arpeggio('pluck',s.bossDefeated?[0,4,7,12,16,19]:[0,3,7,12],.074,.12,0,fx);
          cue('glass',.11,0,0,.28,fx);break
      }
    }
  }
  return {play,reset,sound}
})();


;

// PSC · Effets de l’arcade. La playlist du club continue via salonAudio.
const arcAudio=(()=>{
  const keys={rush:-2,dunk:1,jack:1,run:-1,break:0};
  let id='',last={},paused=true,impact=0;
  // La hauteur des impacts suit la vitesse de la bille de Royal Break.
  function tick(t,level,mult,speed=1){
    if(id==='break'&&!paused)impact=Math.min(2,Math.max(0,speed-1)*1.25)
  }
  function fx(name,strength=1){
    if(paused||!id)return;
    const link=salonAudio.arcade();
    if(!link)return;
    const {ctx,fire,fx:effects}=link,t=ctx.currentTime;
    const n=Math.min(5,Math.max(1,Math.floor(strength)||1))-1;
    if(t-(last[name]??-10)<(name==='perfect'||name==='combo'?.15:.049))return;
    last[name]=t;
    const p=keys[id]||0,v=[0,3,5,7,12][n];
    const play=(key,vol,semi=0,delay=0,pan=0)=>fire(effects,rushSfx.sound(ctx,key),t+delay,vol,2**(semi/12),pan);
    const notes=(ns,g=.085,d=.058)=>ns.forEach((note,i)=>play('pluck',g,note+p,d*i,i%2?.29:-.29));
    const dunk=id==='dunk';
    if(id==='run'){
      if(name==='jump'){play('net',.092,-2+n*3);play('ball',.107,3+n*5,.006);return}
      if(name==='bounce'){play('disc',.095,-6);play('ball',.075,-3,.03);return}
      if(name==='hit'){play('burst',.115,-1);play('glass',.076,p-7,.045);return}
      if(name==='coin'){play('disc',.07,-5);play('coin',.087,p+v-9,.01);return}
    }
    switch(name){
      case 'tap':play(dunk?'ball':'disc',.109,3);break;
      case 'bounce':play(dunk?'bank':'ball',.132,n*1.2-1+impact);break;
      case 'jump':play(dunk?'net':'bounce',dunk?.08:.118,dunk?-7:n*2-3);break;
      case 'hit':
        play(dunk?'net':id==='break'?'bank':'burst',.14,n-1+impact);
        if(dunk)play('ball',.086,-5,.026);break;
      case 'miss':play('loss',.139,-3);break;
      case 'coin':
        play('coin',.105,p+v-7);break;
      case 'combo':notes([v-5,v,v+7]);break;
      case 'power':play('bounce',.132,-2);notes([0,3,7,10,12]);break;
      case 'perfect':
        play(dunk?'net':'glass',.111,p);notes([0,7,12,15],.099,.044);break;
      case 'count':play('tick',.101,-n);break;
      case 'start':notes([-5,0,7],.116);break;
      case 'out':
        // La dernière bille tombe. L'accord continue sur l'écran des résultats.
        play('bank',.084,-5,.042);play('bass',.15,p-12,.31);
        [12,7,3,0].forEach((v,i)=>play('pluck',.1,p+v,.063+.082*i,i%2?.18:-.18));
        play('glass',.084,p-12,.36);break;
      case 'finish':play('bass',.15,p);notes([0,4,7,12,16,19],.105,.075);play('glass',.1,p,.33);break
    }
  }
  function pause(){paused=true}
  function resume(){if(id){paused=false;last={}}}
  function stop(){pause();id='';salonAudio.arcadeMode(false)}
  function start(game){
    id=game;impact=0;resume();salonAudio.arcadeMode(true)
  }
  return {start,tick,fx,pause,resume,stop}
})();


;

// Cash Dunk · le cercle et le point de chute utilisent le même repère 360 × 540.
const arcDunk=({c,hero,rand,fx,face,motion})=>{
  const tau=Math.PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs;
  const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
  const white='#fffbe7',gold='#ffd25d',ink='#110d28',orange='#ff772b';
  const levels=[
    ['#251250','#ff685a','#fa4792','#462055','#ffb973','Échauffement'],
    ['#151852','#bf53ff','#37dfff','#1b2754','#70efff','En mouvement'],
    ['#072343','#28abb0','#4cffbb','#0c3544','#f4e166','Double tempo'],
    ['#480d40','#ff7625','#ff4e70','#501c3a','#ffe470','Money time']
  ];
  let shot=null,aim=null,attempts=0,hits=0,streak=0,clean=0,high=0,offset=0;
  let pop=null,pulse=0,wave=0,cool=0,trail=[],particles=[];
  const phase=rand()*tau;
  // L'ouverture correspond au rayon intérieur, moins le rayon de la balle.
  const opening=t=>25-10*clamp((t-3)/37,0,1);
  const hoop=t=>{
    if(t<3)return {x:180+offset,y:202};
    const u=t-3,a=phase+.96*u+.013*u*u+.13*sin(1.7*u+phase);
    const blend=Math.min(1,u/1.4);
    return {x:180+offset*(1-blend)+blend*103*sin(a),
      y:202+clamp((u-7)/3,0,1)*24*sin(1.44*u)}
  };
  function target(s,x,y){
    // L'axe horizontal est entièrement piloté par le doigt. Seule la hauteur
    // de l'arceau est synchronisée pour que le ballon traverse le bon plan.
    const dest=y>310&&aim.y-y>12?180+(x-aim.x)*1.32:x;
    return {x:clamp(dest,16,344),y:hoop(Math.min(s.t+.72,45)).y}
  }
  function input(s,kind,x,y){
    if(kind==='cancel'){aim=null;return}
    if(shot||cool>0)return;
    if(kind==='down'){aim={x,y};fx('tap',1)}
    if(!aim)return;
    aim.px=x;aim.py=y;
    if(kind!=='up')return;
    if(y>aim.y+70&&y>380){aim=null;return}
    const dest=target(s,x,y);attempts++;
    shot={...dest,age:0,special:attempts%5===0};
    aim=null;trail=[];fx('jump',s.mult)
  }
  function flight(dest,u){
    return {x:180+(dest.x-180)*u,y:431+(dest.y-431)*u-625*u*(1-u),r:28-12*u}
  }
  function ballAt(basket){
    const a=shot;
    if(!a)return {x:180,y:431,r:28};
    if(!a.outcome)return flight(a,a.age/.72);
    const q=(a.age-.72)/.4,d=a.graze?Math.max(0,q-.3)*1.43:q;
    if(a.miss)return {x:a.x+a.dir*85*q,y:a.y-116*q+260*q*q,r:16+q};
    return {x:a.x+(basket.x-a.x)*Math.min(1,4*q),y:basket.y+(a.graze&&q<.3?-14*sin(q/.3*Math.PI):d*(68+74*d)),r:16-8*d}
  }
  function resolve(s){
    const a=shot,h=hoop(s.t),dist=abs(a.x-h.x);
    a.dir=a.x>=h.x?1:-1;a.outcome=true;
    const tolerance=opening(s.t);
    a.miss=dist>tolerance;a.graze=!a.miss&&dist>tolerance*.73;
    if(a.miss){
      streak=0;s.mult=1;
      fx(dist<tolerance+17?'bounce':'miss',1);
      pop={age:0,x:clamp(a.x,60,300),y:a.y,title:dist<tolerance+17?'Presque !':'Raté',color:'#ff93af'};
      return
    }
    const swish=dist<=tolerance*.28;
    hits++;streak++;high=Math.max(high,streak);
    if(swish)clean++;
    s.mult=Math.min(5,1+Math.floor(streak/2));
    const pts=arcGain(s,100+60*s.mult+(swish?100:0)+(a.special?200:0));
    pop={age:0,x:h.x,y:h.y,title:'+'+Math.floor(pts/10),sub:a.special?'Balle en or':swish?'Filet parfait':a.graze?'Au rebond':streak>=2?'Série de '+streak:'Panier !',color:a.special||swish?gold:white};
    wave=.46;pulse=.35;
    fx(a.special?'power':swish?'perfect':a.graze?'bounce':streak%2===0?'combo':'hit',s.mult);
    for(let i=0;motion&&i<(a.special?36:20);i++){
      const r=sin(i*8.6+hits)*130;
      particles.push({x:h.x+r*.15,y:h.y,dx:r,dy:-60-abs(cos(i*3.1+hits))*158,color:[white,gold,orange,'#ff6794'][i%4],life:.7})
    }
  }
  function step(s,dt){
    s.level=s.t<3?1:s.t<17?2:s.t<32?3:4;
    s.mode=levels[s.level-1][5];
    if(shot){
      // Un lancer relâché avant le buzzer reste valable.
      const left=Math.max(dt,45-s.t+dt);
      shot.age+=dt*(!shot.outcome?Math.max(1,(.72-shot.age)/left):1);
      if(motion&&shot.age<.72){trail.unshift(ballAt());trail.length=Math.min(7,trail.length)}
      if(!shot.outcome&&(shot.age>=.72||s.t>44.999))resolve(s);
      if(shot.age>=1.12){
        if(s.t<3)offset=(attempts%2?1:-1)*(26+rand()*65);
        cool=shot.miss?.25:.06;shot=null;trail=[]
      }
    }
    if(pop&&(pop.age+=dt)>.84)pop=null;
    for(const p of particles){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=635*dt;p.life-=dt}
    if(particles.length)particles=particles.filter(p=>p.life>0);
    wave=Math.max(0,wave-dt);pulse=Math.max(0,pulse-dt);cool=Math.max(0,cool-dt);
    s.tip=aim?'Relâche pour tirer':!attempts?'Touche le panier pour tirer':attempts%5===4&&!shot?'Balle en or · +10 points':s.t>=3?'Vise devant le panier':'Glisse pour viser, puis relâche';
    s.summary=hits+' / '+attempts+' paniers · Série max '+high+' · '+clean+' parfait'+(clean>1?'s':'')
  }

  // Terrain en perspective, pixels et néons.
  const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const line=(col,x,y,X,Y,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
  const oval=(col,x,y,w,h,stroke=0)=>{
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
    if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.stroke()}else{c.fillStyle=col;c.fill()}
  };
  function label(msg,x,y,n,col=white,max=150){
    c.font='900 '+n+'px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=ink;c.fillText(msg,x+1,y+2,max);c.fillStyle=col;c.fillText(msg,x,y,max)
  }
  function grad(y,Y,a,b){
    const v=c.createLinearGradient(0,y,0,Y);v.addColorStop(0,a);v.addColorStop(1,b);return v
  }
  function court(t,theme){
    const [sky,dusk,neon,floor,light]=theme;
    rect(grad(0,227,sky,dusk),0,0,360,540);
    oval(grad(18,158,light,dusk),180,104,75,75);
    for(let i=0;i<8;i++)rect(sky+'5e',97,85+i*9,166,1+i*.7);
    for(let i=0;i<31;i++){
      const x=i*12,h=76+Math.round(73*abs(sin(i*22.2)));
      rect(i%3?sky:ink,x,h,14,230-h);
      for(let j=0;j<8;j++)if((i*3+j)%5<3)rect((j+i)%2?neon+'99':light+'bb',x+2,h+6+j*8,6,3)
    }
    // Bandeau lumineux et tribunes.
    rect(ink,0,212,360,82);
    for(let i=0;i<30;i++){
      const x=i*12,y=252-3*(i%3);
      rect(i%2?neon+'47':sky,x,y,10,20);
      rect(floor,x+2,y-8,6,9);
      rect((i+Math.floor(t*4))%6===0?white:neon,x,219,7,3)
    }
    rect(floor,0,268,360,18);
    rect(neon,0,268,360,2);rect(light,0,285,360,3);
    for(let i=0;i<5;i++)label(i%2?'777':'PSC',36+i*72,278,11,i%2?light:white);
    rect(grad(288,520,floor,'#0e0b26'),0,288,360,252);
    for(let i=-12;i<=12;i++){
      const x=180+i*15;
      line(i%2?ink+'80':white+'12',x,288,180+i*39,540,2)
    }
    for(let i=0;i<10;i++)rect(ink+'54',0,295+i*11+i*i*2,360,1);
    for(const d of [-1,1]){
      line(neon+'99',180+d*61,288,180+d*103,397,2);
      line(light,180+d*134,288,180+d*206,491,3);
      for(let i=0;i<11;i++)rect(neon+'3c',180+d*(139+4*i)-9,293+i*11,16,3)
    }
    oval(neon+'94',180,397,102,35,2);
    c.save();c.beginPath();c.rect(0,288,360,252);c.clip();
    oval(light+'80',180,313,221,166,3);c.restore();
    line(neon+'88',77,397,283,397,2);
    for(let i=0;i<14;i++){
      const x=(i*89)%357,y=(i*53)%65,sz=motion?2+sin(t*3+i):2;
      rect(white+'ad',x,y,sz,sz)
    }
    // Marquise au centre et écrans latéraux.
    rect(ink,108,10,144,36);rect(light,110,12,140,32);rect(ink,112,14,136,28);
    label('CASH',151,28,18,white);label('DUNK',208,28,18,light);
    for(let j=0;j<2;j++)for(let i=0;i<5;i++)rect((i+Math.floor(t*5))%3?white:orange,115+127*j,17+i*5,3,3)
  }
  const badge=[
    '####   ####  ####',
    '##  # ##    ##   ',
    '##  # ##    ##   ',
    '####   ###  ##   ',
    '##       ## ##   ',
    '##       ## ##   ',
    '##    ####   ####'
  ];
  function board(s,x,y){
    const color=pulse>0?gold:levels[s.level-1][2];
    rect(ink,x-69,y-91,138,101);rect(color,x-67,y-89,134,97);
    rect('#221b49',x-64,y-86,128,92);
    rect(grad(y-85,y,'#523c87','#20173c'),x-61,y-83,122,87);
    for(let i=0;i<2;i++){
      const k=x-54+i*102;
      for(let j=0;j<6;j++)rect(j===Math.floor(s.t*7)%6?white:color+'88',k,y-77+j*11,6,5)
    }
    // Marquage du panneau. L'axe et le carré restent dégagés pour viser.
    for(let i=0;i<badge.length;i++)for(let j=0;j<badge[i].length;j++){
      if(badge[i][j]!=='#')continue;
      const u=x-22+j*3-i,v=y-74+i*3;
      rect(ink,u,v+3,3,3);rect(i<5?white:color,u,v,3,3)
    }
    for(const d of [-1,1]){
      line(color,x+32*d,y-65,x+44*d,y-65,3);
      line(color,x+32*d,y-60,x+40*d,y-60,2)
    }
    rect(white,x-37,y-41,74,45);rect(ink,x-34,y-38,68,42);
    const rim=opening(s.t)+18;
    oval('#351129',x,y,rim+2,11);oval(orange,x,y,rim,9,5);oval(ink,x,y,rim-4,7);
    const vx=(hoop(s.t+.03).x-hoop(s.t-.03).x)/.06;
    if(abs(vx)>18){
      const dir=Math.sign(vx),end=x+dir*56,w=clamp(abs(vx)*.11,7,23);
      line(color,end-dir*w,y-16,end,y-16,3);
      for(const d of [-1,1])line(color,end-dir*6,y-16+5*d,end,y-16,3)
    }
  }
  function net(x,y,t){
    const scale=(opening(t)+18)/43;
    c.save();c.translate(x,0);c.scale(scale,1);x=0;
    const pull=wave>0?sin((.46-wave)*17)*wave*20:0;
    for(let j=-4;j<=4;j++){
      const at=x+j*10,dx=x+j*6+pull;
      line('#c4b8ff',at,y+6,dx,y+45+pull,1.8);
      if(j<4){
        line(white,at,y+6,dx+6,y+45+pull,1.5);
        line(white,at+10,y+6,dx,y+45+pull,1.5)
      }
    }
    line(white,x-24+pull,y+45+pull,x+24+pull,y+45+pull,2);
    c.beginPath();c.ellipse(x,y,43,9,0,0,Math.PI);c.strokeStyle='#ff5a14';c.lineWidth=7;c.stroke();
    c.strokeStyle='#ffb43c';c.lineWidth=3;c.stroke();c.restore()
  }
  function ball(p,angle,special){
    c.save();c.translate(p.x,p.y);c.rotate(angle);
    const r=p.r,edge=special?'#964807':'#6d1610';
    oval(ink,0,0,r+2,r+2);oval(special?gold:orange,0,0,r,r);
    oval(special?'#ffe87a':'#ffa235',-r*.1,-r*.15,r*.83,r*.82);
    for(let i=0;i<8;i++){
      rect(i%2?white:edge,-r*.10,-r,r*.20,r*.19);
      c.rotate(tau/8)
    }
    oval(edge,0,0,r*.78,r*.78,1.6);
    c.scale(r/28,r/28);
    line(edge,-22,0,22,0,2.7);line(edge,0,-22,0,22,2.7);
    for(const d of [-1,1]){
      c.beginPath();c.moveTo(14*d,-17);c.quadraticCurveTo(3*d,0,14*d,17);c.stroke()
    }
    rect(white,-14,-13,5,4);c.restore()
  }
  function draw(s){
    c.save();
    const t=s.t,h=hoop(t),theme=levels[s.level-1];
    const p=ballAt(h),special=shot?shot.special:attempts%5===4;
    court(motion?t:0,theme);
    board(s,h.x,h.y);
    if(aim||!attempts){
      const dest=aim?target(s,aim.px,aim.py):h;
      for(let i=1;i<17;i++){
        const a=flight(dest,(i+(motion?t*3%1:0))/18);
        if(a.y>h.y+10||abs(a.x-h.x)>68)oval(i%3?white+'bd':gold,a.x,a.y,2.4,2.4)
      }
      if(aim)oval(gold,dest.x,dest.y,12,4,2)
    }
    if(motion&&shot&&!shot.outcome){
      trail.forEach((v,i)=>{c.globalAlpha=.35-.045*i;oval(special?gold:orange,v.x,v.y,v.r-i*2,v.r-i*2)});
      c.globalAlpha=1
    }
    if(!shot){
      oval(ink,180,467,39,6);
      if(special){
        const r=motion?sin(t*8)*3:0;
        oval(gold+'9a',180,431,34+r,34+r,2);oval(gold+'56',180,431,39+r,39+r,1)
      }
    }
    const front=shot&&shot.outcome&&!shot.miss;
    if(!front)net(h.x,h.y,s.t);
    if(shot&&shot.age>.98)c.globalAlpha=clamp((1.12-shot.age)/.14,0,1);
    ball(p,shot?shot.age*6:0,special);c.globalAlpha=1;
    if(front)net(h.x,h.y,s.t);
    for(const v of particles){rect(v.color,v.x,v.y,4,5)}
    if(pop){
      const y=pop.y+88-(motion?pop.age*24:0);
      c.globalAlpha=Math.min(1,(.84-pop.age)*5);
      const height=pop.sub?48:32;
      rect(ink+'ef',pop.x-55,y-16,110,height);
      rect(pop.color,pop.x-55,y-16,3,height);
      rect(pop.color,pop.x+52,y-16,3,height);
      label(pop.title,pop.x,y,22,pop.color,100);
      if(pop.sub)label(pop.sub,pop.x,y+19,13);
      c.globalAlpha=1
    }
    // Les cinq voyants annoncent le prochain ballon doré.
    oval(theme[2],38,496,28,28);oval(ink,38,496,26,26);face(hero,38,494,46);
    label(hits+' / '+attempts,316,495,20,white,75);
    label('PANIERS',316,515,10,gold);
    for(let i=0;i<5;i++){
      const x=136+i*22,lit=i===(attempts+(shot?4:0))%5;
      oval(lit?white:ink,x,508,lit?9:7,lit?9:7);
      oval(i===4?gold:lit?orange:'#63577d',x,508,lit?7:5,lit?7:5)
    }
    c.restore()
  }
  return {step,draw,input}
};


;

// Neon Run · Course sur les toits du Strip. Les roues et les machines sont des obstacles.
const arcRun=({c,hero,friends,rand,fx,face,motion})=>{
  const X=84,Y=427,pi=Math.PI,cyan='#55f6ff',gold='#ffd457',white='#ffffed',ink='#0b0925',rose='#ff4978';
  const rooms=[
    ['#180d49','#e44795','#ffc469','#53215e','#242055','#aa6cff','Sunset'],
    ['#091e4c','#2578af','#73ffdb','#1c4868','#163259','#55e6ef','Azur'],
    ['#260c47','#b43158','#ff974c','#62244a','#331943','#ff8360','Rouge'],
    ['#130837','#752baf','#f565ab','#462362','#211b57','#f153fc','Minuit']
  ];
  let y=Y,vy=0,jumps=0,buffer=0,combo=0,guard=0,hurt=0,land=0,dist=0;
  let coins=0,crossed=0,rescues=0,notice='',expiry=0;
  let sparks=[],labels=[];
  const hurdles=[],loot=[];
  // Tout le parcours est fixé avant le départ, y compris les bonus.
  const travel=t=>175*t+1.3*t*t;
  for(let i=0,t=1.38,ally=0;t<44.85;i++,t+=1.38-t*.008+rand()*.22){
    const x=X+travel(t),high=i>4&&rand()<.34,bonus=i%4===2;
    hurdles.push({x,w:high?20:22,h:high?84:47,high});
    for(let n=-1;n<=1;n++){
      loot.push({x:x+n*39,y:Y-147+27*n*n-(high?17:0)});
    }
    if(bonus)loot.push({x:x-16,y:Y-229,friend:friends[ally++%friends.length]});
  }
  function burst(x,y,color,n=8){
    if(!motion)return;
    for(let j=0;j<n;j++){
      const a=j*2.4,r=40+j*5;
      sparks.push({x,y,vx:r*Math.cos(a)-35,vy:r*Math.sin(a)-65,color,life:.27+j%3*.045})
    }
  }
  function announce(s,text){notice=text;expiry=s.t+.96}
  function jump(){
    jumps++;vy=jumps===1?-615:-550;buffer=0;land=0;
    burst(X,y,jumps===1?white:cyan);fx('jump',jumps)
  }
  function input(s,kind){
    if(kind!=='down')return;
    if(jumps<2)jump();
    else if(vy>0&&y>Y-50)buffer=.1
  }
  function step(s,dt){
    dist=travel(s.t);
    const level=1+(s.t>=12)+(s.t>=24)+(s.t>=36);
    if(level!==s.level){s.level=level;fx('power',level);announce(s,'La piste accélère !')}
    guard=Math.max(0,guard-dt);hurt=Math.max(0,hurt-dt);land=Math.max(0,land-dt);
    sparks=sparks.filter(p=>(p.life-=dt)>0);
    for(const p of sparks){p.x+=p.vx*dt;p.y+=(p.vy+=380*dt)*dt}
    labels=labels.filter(p=>(p.life-=dt)>0);
    if(jumps){
      vy+=1580*dt;
      y+=vy*dt;
      if(y>=Y){
        y=Y;vy=jumps=0;land=.1;burst(X,Y-2,white,5);
        if(buffer>0)jump()
      }
    }
    buffer-=dt;
    for(const q of loot){
      const x=q.x-dist,d=x-X;
      if(q.gone||Math.abs(d)>43)continue;
      if(q.friend){
        if(d*d+(y-38-q.y)**2>42**2)continue;
        q.gone=true;guard=2.6;rescues++;const bonus=arcGain(s,510);s.mult=Math.min(5,s.mult+1);
        fx('power',s.mult);burst(x,q.y,cyan,18);announce(s,'Bouclier activé !');
        labels.push({text:'+'+bonus/10,y:q.y-38,color:cyan,life:.55})
      }else if(d*d+Math.max(0,y-57-q.y,q.y-y+8)**2<27**2||guard&&Math.abs(d)<20){
        q.gone=true;coins++;arcGain(s,30*s.mult);fx('coin',s.mult);burst(x,q.y,gold,6)
      }
    }
    for(const h of hurdles){
      const x=h.x-dist,d=x-X;
      if(h.passed||d>h.w+10)continue;
      if(Math.abs(d)<h.w+8&&y>Y-h.h+9){
        if(guard){
          h.broken=true;fx('hit',s.mult);burst(x,Y-h.h/2,cyan,18)
        }else{
          h.passed=true;combo=0;hurt=.42;s.mult=1;
          burst(x,Y-h.h/2,rose,15);fx('miss',1);announce(s,'Touché ! Enchaîne un saut.');continue
        }
      }
      if(d<-(h.w+8)||h.broken){
        crossed++;h.passed=true;combo++;
        const pts=arcGain(s,(h.high?100:80)*s.mult);
        labels.push({text:'+'+Math.floor(pts/10),y:Math.max(142,y-77),color:white,life:.45});
        if(combo%3===0&&s.mult<5){
          s.mult++;fx('combo',s.mult);announce(s,'Série ×'+s.mult+' !')
        }else if(!h.broken)fx(h.high?'perfect':'bounce',s.mult)
      }
    }
    s.mode=guard?'Bouclier '+Math.ceil(guard)+' s':rooms[level-1][6];
    s.summary=crossed+' obstacles · '+coins+' jetons · '+rescues+' bonus';
    s.tip=s.t<expiry?notice:guard?'Traverse les obstacles !':s.t<3?'Touche pour sauter':'Double saut pour le bouclier'
  }
  const box=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)};
  const disc=(col,x,y,r)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()};
  function word(text,x,y,color,size){
    c.font='900 '+size+'px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=ink;c.fillText(text,x+1,y+2);
    c.fillStyle=color;c.fillText(text,x,y)
  }
  function sparkle(x,y,col){
    box(col,x-4,y-1,9,2);box(col,x-1,y-4,2,9);box(white,x-1,y-1,3,3)
  }
  function halo(x,y,col,r){
    const light=c.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,col+'90');light.addColorStop(1,col+'00');box(light,x-r,y-r,2*r,2*r)
  }
  function city(t,lv){
    const [sky,dusk,sun,far,mid,lamp]=rooms[lv-1],d=motion?dist:0;
    const g=c.createLinearGradient(0,0,0,210);
    g.addColorStop(0,sky);g.addColorStop(.7,dusk);g.addColorStop(1,sun);
    box(g,0,0,360,540);
    for(let i=0;i<38;i++)box('#fff7ee99',(i*157)%360,(i*i*13)%103,i%3?1:2,2);
    const mx=266-1.6*t;
    halo(mx,102,sun,117);
    for(let i=-54;i<55;i+=3){
      if(i>2&&i%9===0)continue;
      const r=Math.round(Math.sqrt(54**2-i*i));box(i<-18?white:sun,mx-r,101+i,2*r,3)
    }
    // Trois plans défilants, puis la coursive sous les pieds.
    for(let k=0;k<2;k++){
      const w=k?44:23,pos=d*(k ? .16 : .06),i0=Math.floor(pos/w);
      for(let i=i0;i<i0+360/w+2;i++){
        const x=i*w-pos,y=(k?152:93)+(i*47+i*i*3)%79,col=k?mid:far;
        box(col,x,y,w+1,Y-y);box(col,x+5,y-7,w-10,8);
        if(i%3===2){box(col,x+10,y-31,3,31);box(lamp,x+9,y-32,5,3)}
        if(k){box(lamp,x+1,y,w-2,2);box('#0b0b27a9',x+1,y+5,4,125)}
        for(let j=0;j<7;j++){
          box((i+j)%3?'#f8cb7744':'#fcdd9fb3',x+7,y+6+9*j,w-11,3);
          if(k)box(mid,x+10+(i*29+7*j)%20,y+6+9*j,8,4)
        }
      }
    }
    for(let i=0;i<2;i++){
      const x=58-d*.21%586+586*i;
      if(x<-100||x>460)continue;
      box(ink,x-54,96,108,55);box(ink,x-48,91,96,64);
      box(lamp,x-51,99,102,49);box(lamp,x-45,94,90,58);
      box(ink,x-47,102,94,42);box(ink,x-43,98,86,50);
      for(let j=-4;j<=4;j++){
        const col=(j+Math.floor(t*4))%2?gold:white;
        box(col,x+j*9-1,101,3,3);box(col,x+j*9-1,141,3,3)
      }
      word('P S C',x,117,white,21);word('C A S I N O',x,133,lamp,10)
    }
    const shade=c.createLinearGradient(0,120,0,Y);
    shade.addColorStop(0,'#0e0a3100');shade.addColorStop(1,'#08071deb');
    box(shade,0,120,360,Y);
    for(let i=-1;i<2;i++){
      const x=334-d*.31%396+396*i;
      box(ink,x-3,188,7,231);
      for(let j=0;j<12;j++){
        const a=j*pi/6+t*.075;
        for(let n=0;n<11;n++){
          box(ink,x+5*n*Math.cos(a)-4,187+3.3*n*Math.sin(a)+.21*n*n,10,9-n*.5)
        }
      }
    }
    box(ink,0,Y-21,360,140);box(mid,0,Y-19,360,3);
    for(let x=-d*.78%43;x<365;x+=43)box(mid,x,Y-16,4,16);
    box(lamp,0,Y,360,11);box(white,0,Y,360,3);box(mid,0,Y+10,360,7);
    for(let x=-d%60;x<366;x+=60){
      box(ink,x,Y+4,58,5);box(lamp,x+3,Y+5,13,2);
      box(mid,x,Y+19,57,14);box('#12102e',x+2,Y+20,50,5)
    }
    for(let i=0;i<7;i++){
      const x=28+73*i-d*1.1%73;
      box(mid,x,Y+38,12,74);
      box(ink,x+16,Y+38,55,26);
      for(let j=0;j<3;j++)for(let k=-2;k<=2;k++)
        box(lamp+'77',x+31+13*j-3*Math.abs(k),Y+50+k*3,6,3);
      box(lamp+'66',x+2,Y+38,3,44)
    }
    box('#10102a',0,Y+68,360,6);box(lamp+'55',0,Y+69,360,2)
  }
  function obstacle(h,x,t){
    const a=Y-h.h;
    halo(x,a+21,rose,44);
    if(h.high){
      box(ink,x-23,a+4,46,80);box(rose,x-20,a+2,40,82);box('#87183c',x-17,a+8,34,72);
      box(rose,x-15,a,30,7);box(ink,x-20,a+18,40,27);
      for(let i=0;i<3;i++){
        box(white,x-17+i*12,a+21,10,21);
        word('7',x-13+i*12,a+32,'#f5315d',14)
      }
      for(let j=-2;j<3;j++)box(gold,x+j*7-1,a+10,3,3);
      box(ink,x-11,a+55,22,10);box(rose,x-6,a+58,12,2)
    }else{
      const yy=Y-24;
      disc(ink,x,yy,26);disc(rose,x,yy,23);disc('#771532',x,yy,20);
      for(let j=0;j<12;j++){
        const angle=j*pi/6-t*5;
        box(j%2?white:ink,x+18*Math.cos(angle)-2,yy+18*Math.sin(angle)-2,5,5)
      }
      disc(ink,x,yy,14);word('×',x,yy,rose,23)
    }
    for(let j=0;j<3;j++){
      const yy=a-10-2*j-Math.round(Math.sin(t*8)*2);
      box(white,x-9+3*j,yy,6,3);box(white,x+4-3*j,yy,6,3)
    }
  }
  function player(t){
    const run=jumps?1:Math.sin(t*18),bounce=jumps?0:Math.round(Math.abs(run)*3)-land*45;
    box('#000016aa',X-19,Y+3,38,4);
    c.save();c.translate(X,y);
    if(motion)for(let j=0;j<4;j++){
      box(guard?'#49edff87':'#be6cff77',-17-(j*27+t*148)%46,-42+j*10,12+j*4,2)
    }
    if(guard){
      halo(0,-35,cyan,62);c.strokeStyle=cyan;c.lineWidth=2;
      c.beginPath();c.arc(0,-35,41+Math.sin(7*t),0,2*pi);c.stroke()
    }
    c.globalAlpha=hurt&&motion ? .57 : 1;
    for(const dir of [-1,1]){
      const x=dir*run*12,b=dir*run<0?5:0;
      box('#251b55',x/2-5,-17-bounce,11,11);box('#5543a3',x-4,-12-b,9,9);
      box(dir===1?'#977bff':'#6752d2',x/2-2,-15-bounce,5,8);
      box(dir===1?white:cyan,x-5,-6-b,15,6);box(ink,x-5,-2-b,15,2)
    }
    c.translate(0,-bounce);box(ink,-10,-33,22,20);box('#705aff',-7,-31,17,15);
    box('#ecdcff',-6,-30,3,11);box('#bb98ff',-3,-28,3,9);
    box(cyan,5,-29,3,12);box(white,-7,-19,16,2);
    box(rose,-30,-33,28,5);box(rose,-39,-31+2*Math.cos(t*22),12,5);
    box('#4c358d',-5+run*8,-29,11,10);
    box(ink,-6+run*14,-27,10,11);box(cyan,-4+run*14,-26,7,7);
    face(hero,2,-50,48);c.restore()
  }
  function draw(s){
    const t=motion?s.t:0;
    c.save();c.imageSmoothingEnabled=false;
    city(t,s.level);
    for(const h of hurdles){
      const x=h.x-dist;
      if(x>=-30&&x<392&&!h.broken)obstacle(h,x,t)
    }
    for(const q of loot){
      const x=q.x-dist,a=q.y+Math.sin(t*6+x/35)*3;
      if(q.gone||x<-45||x>405)continue;
      if(q.friend){
        halo(x,a,cyan,51);box(ink,x-24,a+12,48,13);
        box(cyan,x-21,a+12,42,10);box(white,x-16,a+13,32,3);
        face(q.friend,x,a-7,44);
        const tag=Array.from(q.friend.name||'').slice(0,11).join('');
        box(ink,x-40,a-49,80,17);word(tag,x,a-40,cyan,11);
        sparkle(x+25,a,white)
      }else{
        halo(x,a,gold,22);
        c.save();c.translate(x,a);c.scale(.79+.21*Math.cos(8*t+x*.02),1);
        disc('#753a29',0,1,13);disc(gold,0,0,12);disc('#b86521',0,0,8);disc(gold,0,0,6);
        for(let i=0;i<6;i++){box(white,-1,-11,3,3);c.rotate(pi/3)}
        c.restore();if(Math.sin(5*t+x*.03)>.65)sparkle(x+8,a-9,white)
      }
    }
    player(t);
    for(const p of sparks)box(p.color,p.x,p.y,4,4);
    for(const p of labels)word(p.text,X+12,p.y-(.5-p.life)*64,p.color,19);
    c.restore()
  }
  return {step,draw,input}
};


;

// PSC · Blackjack. The server alone supplies randomness and owns live hands.
// The client uses value() for the visible cards. Never send a raw hand.
const jackRules=(()=>{
  function deck(randomBelow){
    const cards=Array.from({length:52},(_,i)=>i);
    for(let i=cards.length-1;i>0;i--){
      const j=randomBelow(i+1);
      const tmp=cards[i];cards[i]=cards[j];cards[j]=tmp
    }
    return cards
  }
  function value(cards){
    let score=0,ace=false;
    for(const c of cards){
      if(c%13===0)ace=true;
      score+=Math.min(c%13+1,10)
    }
    return ace&&score<=11?score+10:score
  }
  function deal(cards,bet,id){
    const player=[cards[0],cards[2]],dealer=[cards[1],cards[3]];
    const natural=value(player)===21,other=value(dealer)===21;
    const result=natural?(other?'tie':'win'):other?'loss':'play';
    const h={id,bet,player,dealer,result};
    if(result==='play')h.deck=cards.slice(4);
    return h
  }
  function turn(h,action){
    const double=action==='double'&&h.player.length===2;
    if(h.result!=='play'||(!double&&action!=='hit'&&action!=='stand'))throw new RangeError('Action invalide.');
    if(double)h.bet*=2;
    if(double||action==='hit')h.player.push(h.deck.shift());
    const total=value(h.player);
    if(action==='hit'&&total<21)return h;
    if(total>21)h.result='loss';
    else{
      while(value(h.dealer)<17)h.dealer.push(h.deck.shift());
      const dealer=value(h.dealer);
      h.result=total===dealer?'tie':dealer>21||dealer<total?'win':'loss'
    }
    delete h.deck;
    return h
  }
  // The stake is already debited. A tie returns it, a natural pays 3:2, including half points.
  function payout(h){
    return h.result==='win'?h.bet*(h.player.length===2&&value(h.player)===21?2.5:2):h.result==='tie'?h.bet:0
  }
  function view(h){
    if(!h)return null;
    return {id:h.id,bet:h.bet,result:h.result,player:h.player.slice(),
      dealer:h.result==='play'?h.dealer.slice(0,1):h.dealer.slice()}
  }
  return {value,deck,deal,turn,payout,view}
})();


;

// PSC · Le compte conserve la main tant qu'elle n'est pas terminée.
const jackPortrait='./croupier.webp';
const pscJack=(()=>{
  let live=null;
  const rank=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],suits=['♠','♥','♦','♣'];
  const amount=v=>fmt(v)+' pt'+(v>1?'s':'');
  function card(c,i,wait){
    const delay=' style="--delay:'+Math.max(0,wait)+'ms"';
    const extra=wait>=0?' bj-new':'';
    if(c==null)return '<span aria-label="Carte cachée" class="bj-card bj-back'+extra+'"'+delay+'><i>PSC</i></span>';
    const color=Math.floor(c/13),s=suits[color],n=rank[c%13];
    return '<span class="bj-card'+(color===1||color===2?' bj-red':'')+extra+'"'+delay+' aria-label="'+n+' '+s+'"><b>'+n+'<small>'+s+'</small></b><i>'+s+'</i><em>'+n+'</em></span>'
  }
  function stop(){
    if(!live)return;
    clearTimeout(live.timer);live=null;arcAudio.stop()
  }
  function start({onExit,onLogin}){
    stop();
    const host=$('#rush-root'),logged=!!member?.handle,readWallet=()=>pscSocial.arcade()?.shop;
    const instance=live={timer:0},alive=()=>live===instance&&sheet==='rush'&&host.isConnected;
    let wallet=readWallet(),hand=wallet?.jack?.result==='play'?wallet.jack:null,bet=0,busy=false,failed=false;
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    host.setAttribute('aria-label','Blackjack');
    host.innerHTML=`<div class="bj-screen"><div class="bj-wrap">
      <header class="bj-header"><button class="ib" data-cmd="jr:back" aria-label="Retour">${ico('left')}</button>
      <h2>Black<em>jack</em></h2><button class="ib" data-bj="help" aria-label="Règles du blackjack">${ico('help')}</button></header>
      <section class="bj-felt">
        <div class="bj-salon"><div class="bj-lights"></div><img alt="" src="${jackPortrait}"></div>
        <div class="bj-table"><i></i></div><div class="bj-name">CROUPIER</div>
        <div class="bj-play"></div>
      </section>
      <div class="bj-wallet"></div>
      <div class="bj-panel"></div>
      <div hidden class="bj-cover"><div role="dialog" aria-modal="true" aria-label="Règles du blackjack">
        <h2>Blackjack</h2><p>Bats le croupier en t’approchant de 21. <b>Au-dessus de 21, tu perds immédiatement.</b></p>
        <p>Un as vaut 1 ou 11. Les figures valent 10. À 21, tu t’arrêtes automatiquement. Le croupier tire jusqu’à 17 et reste à 17 ou plus.</p>
        <p><b>Blackjack naturel gagnant ×2,5</b> (as + carte de valeur 10). Victoire classique ×2. Mise comprise. Égalité, même entre deux blackjacks, mise rendue. Défaite, mise perdue.</p>
        <p><b>Doubler</b> sur tes deux premières cartes ajoute ta mise, tire une dernière carte et termine ton tour. <b>×2</b> prépare le double de la dernière mise pour la prochaine main.</p>
        <p>Ta mise est prise sur ton solde arcade. Gagne des points dans les quatre autres jeux. Aucun argent réel.</p>
        <button class="bj-primary" data-bj="close">Compris</button>
      </div></div>
    </div></div>`;
    const screen=host.querySelector('.bj-screen'),q=s=>screen.querySelector(s),panel=q('.bj-panel'),cover=q('.bj-cover');
    const balance=()=>Math.floor(wallet?.balance||0);
    function header(){
      const playing=hand?.result==='play';
      q('.bj-wallet').innerHTML=`<div><span class="bj-token" aria-hidden="true"></span><span>Solde arcade<strong>${logged&&wallet?amount(wallet.balance):'—'}</strong></span></div>
        <div class="bj-round">${playing?'Mise en jeu':hand?'Main suivante':'Mise libre'}<strong>${playing?amount(hand.bet):'Blackjack ×2,5'}</strong></div>`
    }
    // Build the two visible hands incrementally. Never put an upcoming total,
    // a future card or the outcome in the DOM (including the live region).
    function table(prev,action,done=()=>{}){
      const felt=q('.bj-felt'),area=q('.bj-play'),h=hand;
      felt.dataset.outcome='ready';
      if(!h){
        area.innerHTML=`<div class="bj-idle"><div class="bj-fan" aria-hidden="true">${card(0,0,-1)+card(23,1,-1)}</div><div class="bj-slogan">Poker Social Club</div><div class="bj-odds">Le plus près de 21 gagne</div><div class="bj-rule">Le croupier reste à 17</div></div>`;
        done();return
      }
      const hit=action==='hit'||action==='double',deal=action==='deal',active=h.result==='play';
      const p=jackRules.value(h.player),bust=p>21,hole=active||bust;
      const row=(mine)=>`<div class="bj-row ${mine?'bj-me':'bj-dealer'}"><div></div><b>${mine?'Toi':'Banque'} <strong aria-live="polite" aria-atomic="true">–</strong></b></div>`;
      area.innerHTML=row(false)+'<div class="bj-status" role="status" aria-atomic="true"></div>'+row(true);
      const status=q('.bj-status');
      const trays=[q('.bj-dealer'),q('.bj-me')],cards=[[],[]];
      function tally(which){
        const visible=cards[which].filter(c=>c!=null),total=jackRules.value(visible);
        const label=trays[which].lastElementChild;
        label.querySelector('strong').textContent=visible.length?String(total):'–';
        label.classList.toggle('over',total>21)
      }
      function paint(which,showing,arrive=false,flip=false){
        const tray=trays[which];
        cards[which]=showing;
        tray.style.setProperty('--n',String(Math.max(2,showing.length)));
        const box=tray.firstElementChild;
        box.innerHTML=showing.map((c,i)=>card(c,i,arrive&&i===showing.length-1?0:-1)).join('');
        if(flip)box.lastElementChild.classList.add('bj-flip');
        if(!arrive)tally(which);
        return box.lastElementChild
      }
      const finish=()=>{
        if(!alive())return;
        const d=jackRules.value(h.dealer);
        const title=active?'À toi de jouer':bust?'Bust !':h.result==='tie'?'Égalité':h.result==='win'?(p===21&&h.player.length===2?'Blackjack !':d>21?'Bust du croupier !':'Gagné !'):d===21&&h.dealer.length===2?'Blackjack du croupier':'Perdu';
        const line=active?'Objectif 21':h.result==='tie'?'Mise rendue':(h.result==='win'?'+':'−')+amount(h.result==='win'?jackRules.payout(h)-h.bet-(h.collected||0):h.bet);
        felt.dataset.outcome=h.result;
        status.innerHTML='<b>'+title+'</b><span>'+line+(h.collected?' · Banque −'+amount(h.collected):'')+'</span>';
        status.classList.add('bj-verdict');
        if(action&&!active)salonAudio.play(h.result==='win'?'win':h.result==='tie'?'ui':'fold');
        done()
      };
      if(!action){
        paint(0,hole?[h.dealer[0],null]:h.dealer);paint(1,h.player);finish();return
      }
      // Sequence each deal from the end of the last animation, so even a slow
      // phone cannot show a later score before the corresponding card lands.
      const beats=[];
      if(deal){
        beats.push([1,h.player[0]],[0,h.dealer[0]],[1,h.player[1]],[0,null])
      }else{
        paint(0,[h.dealer[0],null]);paint(1,prev.player);
        if(hit)beats.push([1,h.player[h.player.length-1]])
      }
      if(!hole)for(let i=1;i<h.dealer.length;i++)beats.push([0,h.dealer[i],i===1]);
      const later=(ms,fn)=>{instance.timer=setTimeout(()=>{if(alive())fn()},ms)};
      const step=()=>{
        if(!beats.length){finish();return}
        const [which,c,flip]=beats.shift();
        const handCards=cards[which].slice();
        if(flip)handCards.pop();
        handCards.push(c);
        const node=paint(which,handCards,true,flip);
        salonAudio.play('card');
        let settled=false;
        const settle=()=>{
          if(settled||!alive())return;
          settled=true;clearTimeout(instance.timer);
          tally(which);
          const houseNext=beats[0]?.[0]===0&&beats[0][1]!=null&&cards[0].length>=2;
          const pause=beats.length?(houseNext?310:hit?200:25):active?40:265;
          later(reduced?Math.min(pause,110):pause,step)
        };
        if(reduced){later(65,settle);return}
        node.addEventListener('animationend',settle,{once:true});
        // Fallback when animations are suppressed or interrupted by the OS.
        later(flip?405:315,settle)
      };
      if(!active&&!bust&&!deal&&!hit)later(reduced?80:210,step);else step()
    }
    function choose(v,typing=false){
      const field=q('.bj-amount input'),slider=q('.bj-range');
      if(!field||busy)return;
      bet=Math.min(balance(),Math.max(0,Math.floor(Number(v)||0)));
      field.value=typing&&!v?'':String(bet);slider.value=String(bet);
      slider.style.setProperty('--pos',(bet<=1||balance()<=1?0:100*(bet-1)/(balance()-1))+'%');
      slider.setAttribute('aria-valuetext',amount(bet)+' sur '+amount(wallet.balance));
      const launch=q('[data-bj="deal"]');
      launch.disabled=!bet;
      launch.textContent=bet?'Miser '+amount(bet):'Choisis ta mise';
      const buttons=[...screen.querySelectorAll('[data-bj="quick"]')];
      const selected=buttons.find(b=>+b.dataset.amount===bet&&b.dataset.kind==='fixed')||buttons.find(b=>+b.dataset.amount===bet);
      for(const b of buttons)b.setAttribute('aria-pressed',String(b===selected))
    }
    function controls(){
      const btn=(cmd,label)=>`<button data-bj="${cmd}" class="bj-primary">${label}</button>`;
      const info=(str,cmd,label)=>`<p>${str}</p>${btn(cmd,label)}`;
      const pts=balance();
      if(failed)panel.innerHTML=info('Connexion interrompue. Vérifie ta main avant de continuer.','reload','Actualiser mon solde');
      else if(!logged)panel.innerHTML=info('Connecte-toi pour jouer avec tes points d’arcade.','login','Se connecter');
      else if(!wallet)panel.innerHTML=info('Récupération du solde…','reload','Actualiser');
      else if(hand?.result==='play'){
        panel.innerHTML=`<div class="bj-turn">Ta main vaut <b>${jackRules.value(hand.player)}</b></div>
          <div class="bj-actions">${btn('hit','Tirer '+ico('plus'))}<button data-bj="stand">Rester</button>${hand.player.length===2?'<button data-bj="double" '+(pts<hand.bet?'disabled':'')+'>Doubler</button>':''}</div>`
      }else if(!pts){
        panel.innerHTML=info('Gagne des points dans les autres jeux pour les miser ici.','exit','Retour à l’arcade '+ico('arrow'))
      }else{
        const half=Math.max(1,Math.floor(pts/2));
        const presets=[[1,'Min','Minimum'],[100,fmt(100)],[500,fmt(500)],[1000,fmt(1000)],[half,'½','Moitié'],[pts,'Tapis','Tapis']];
        const lastBet=wallet.jack?.bet;
        if(lastBet)presets.splice(4,0,[lastBet*2,'×2','Double de la mise précédente']);
        panel.innerHTML=`<div class="bj-choose">
          <label class="bj-amount"><span>Mise</span><input aria-label="Montant de la mise" type="text" inputmode="numeric" pattern="[0-9]*" enterkeyhint="done" maxlength="16" autocomplete="off"></label>
          <input class="bj-range" type="range" min="1" step="1" max="${pts}" aria-label="Choisir la mise"></div>
          <div class="bj-bets" role="group" aria-label="Mises rapides">${presets.map(([n,label,kind])=>`<button type="button" data-bj="quick" data-kind="${kind?'relative':'fixed'}" aria-label="${kind?kind+' · ':''}${amount(n)}${n>pts?' · Solde insuffisant':''}" data-amount="${n}" ${n>pts?'disabled':''}>${label}</button>`).join('')}</div>
          ${btn('deal','Miser')}`;
        const field=q('.bj-amount input'),slider=q('.bj-range');
        field.onfocus=()=>field.select();
        field.oninput=()=>choose(field.value.replace(/[^0-9]/g,''),true);
        field.onblur=()=>field.value=String(bet);
        field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();field.blur()}};
        slider.oninput=()=>choose(slider.value);slider.onchange=()=>salonAudio.play('call');
        choose(bet>pts?Math.min(pts,1):bet||Math.min(100,Math.max(1,Math.floor(pts/10))))
      }
    }
    function sync(data){
      if(!alive()||busy||!data||wallet?.revision===data.revision&&!failed)return;
      failed=false;wallet=data;hand=wallet.jack?.result==='play'||hand?wallet.jack||null:null;
      table();header();controls()
    }
    async function act(action){
      if(!alive()||busy)return;
      const prev=hand,restore=action==='reload',deal=action==='deal';
      if(!restore&&(!wallet||failed||(deal?bet<1||bet>balance()||prev?.result==='play':prev?.result!=='play')))return;
      busy=true;
      if(deal)salonAudio.play('call');
      panel.innerHTML='<div class="bj-await" role="status">'+(restore?'Actualisation':deal?'Distribution':'Un instant')+'<i></i></div>';
      let data=await pscSocial.rushRequest(restore?'social':'rushJack',restore?{}:{
        action,revision:wallet.revision,...(deal?{bet}:{handId:prev.id})
      });
      if(!alive())return;
      const bounced=!data?.shop;
      if(bounced&&!restore)data=await pscSocial.rushRequest('social');
      if(!alive())return;
      if(!data?.shop||data.shop.balance==null){
        failed=true;busy=false;controls();return
      }
      failed=false;wallet=data.shop;hand=wallet.jack||null;

      const done=()=>{
        if(!alive())return;
        busy=false;header();controls();sync(readWallet())
      };
      // Also reveal a completed turn if the first response was lost.
      const continued=prev?.result==='play'&&hand?.id===prev.id&&
        (hand.result!=='play'||hand.player.length>prev.player.length);
      const recovered=continued?(hand.player.length>prev.player.length?'hit':'stand'):
        (hand&&hand.id!==prev?.id&&deal?'deal':null);
      table(prev,bounced||restore?recovered:action,done)
    }
    function help(show){
      cover.hidden=!show;
      for(const el of q('.bj-wrap').children)if(el!==cover)el.inert=show;
      q(show?'[data-bj="close"]':'[data-bj="help"]').focus({preventScroll:true})
    }
    instance.back=()=>{if(!cover.hidden){help(false);return}stop();onExit()};
    instance.sync=()=>sync(readWallet());
    screen.onclick=e=>{
      const b=e.target.closest('button[data-bj]');if(!b||b.disabled||!alive())return;
      const a=b.dataset.bj;
      if(a==='help'||a==='close')return help(a==='help');
      if(a==='exit')return instance.back();
      if(busy)return;
      if(a==='login'){stop();onLogin();return}
      if(a==='quick'){
        choose(b.dataset.amount);
        for(const pin of screen.querySelectorAll('[data-bj="quick"]'))pin.setAttribute('aria-pressed',String(pin===b));
        salonAudio.play('call');return
      }
      if(['deal','hit','stand','double','reload'].includes(a))act(a)
    };
    q('[data-cmd="jr:back"]').focus({preventScroll:true});
    arcAudio.start('jack');table();header();controls();
    if(logged&&wallet?.balance==null)act('reload')
  }
  return {start,stop,back:()=>live?.back(),sync:()=>live?.sync()}
})();


;

// European single-zero wheel. The server accepts only canonical spot keys.
const euroWheel=(()=>{
  const order=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
  const color=n=>n===0?'green':order.indexOf(n)%2?'red':'black';
  const spots=Object.create(null),numbers=Array.from({length:36},(_,i)=>i+1);
  function add(id,label,nums,group=''){
    spots[id]={id,label,nums,group,mult:36/nums.length}
  }
  for(const n of [0,...numbers])add(String(n),String(n),[n]);
  for(const [id,label,match] of [
    ['low','1–18',n=>n<=18],['even','Pair',n=>n%2===0],['red','Rouge',n=>color(n)==='red'],
    ['black','Noir',n=>color(n)==='black'],['odd','Impair',n=>n%2],['high','19–36',n=>n>18]
  ])add(id,label,numbers.filter(match));
  for(let i=0;i<3;i++){
    add('d'+i,(12*i+1)+'–'+(12*i+12),numbers.slice(i*12,i*12+12));
    add('c'+i,'Col. '+(i+1),numbers.filter(n=>(n-1)%3===i))
  }
  const combo=(...nums)=>add(nums.join('-'),nums.join(' · '),nums,nums.length);
  combo(0,1);combo(0,2);combo(0,3);combo(0,1,2);combo(0,2,3);combo(0,1,2,3);
  for(const n of numbers){
    if(n%3)combo(n,n+1);
    if(n<=33)combo(n,n+3);
    if(n%3&&n<=33)combo(n,n+1,n+3,n+4);
    if(n%3===1){
      combo(n,n+1,n+2);
      if(n<=31)combo(n,n+1,n+2,n+3,n+4,n+5)
    }
  }
  function spin(bets,balance,rng){
    if(!Array.isArray(bets)||!bets.length||bets.length>Object.keys(spots).length)return null;
    const seen=new Set();let stake=0;
    for(const entry of bets){
      if(!Array.isArray(entry)||entry.length!==2)return null;
      const [id,amount]=entry;
      if(typeof id!=='string'||!spots[id]||seen.has(id)||!Number.isSafeInteger(amount)||amount<10)return null;
      seen.add(id);stake+=amount
    }
    if(stake>balance||!Number.isSafeInteger(stake*36))return null;
    const n=rng(37);
    const paid=bets.reduce((v,[id,amount])=>v+(spots[id].nums.includes(n)?amount*spots[id].mult:0),0);
    return {n,stake,paid}
  }
  return {order,color,spots,spin}
})();


;

const pscWheel=(()=>{
  let live;
  const {order,color,spots}=euroWheel,step=360/37;
  const names={green:'Vert',red:'Rouge',black:'Noir'};
  function art(){
    const a=step*Math.PI/360,x=Math.sin(a),y=Math.cos(a);
    return `<div class="rw-art" aria-hidden="true"><svg viewBox="-110 -110 220 220">
    <circle r="102" fill="#331b27" stroke="#dc9859" stroke-width="2"/>
    <circle r="97" fill="#170f21" stroke="#f8d68e"/>
    <g class="rw-rotor">${order.map((n,i)=>`<g transform="rotate(${i*step})">
    <path d="M${-x*88} ${-y*88} h${2*x*88} L${x*52} ${-y*52} H${-x*52}Z" fill="${n===0?'#089e73':color(n)==='red'?'#d82e4c':'#16172a'}" stroke="#fada98" stroke-width=".58"/>
    <text text-anchor="middle" y="-75" font-size="9.3" font-family="Arial" font-weight="bold" fill="white">${n}</text></g>`).join('')}
    <circle r="70" fill="none" stroke="#f3c078" stroke-width="1.5"/><circle r="52" fill="#512535" stroke="#fab65c" stroke-width="2"/>
    <circle r="46" fill="#20132b" stroke="#b2724e"/><circle r="40" fill="none" stroke="#fab65c" stroke-dasharray="1 3"/>
    <path d="M-32 0H32 M0 -32V32" stroke="#ebb768" stroke-width="5" stroke-linecap="round"/>
    <circle r="16" fill="#794427" stroke="#ffd98b" stroke-width="2"/><circle r="11" fill="#e1a452"/><circle r="6" cy="-3" fill="#ffe5ab"/>
    </g><g class="rw-ball" transform="translate(0 -61)"><circle r="5.6" fill="#120914" cy="1.5"/><circle r="4.8" fill="#d2d7ee"/><circle r="3" cx="-1" cy="-1" fill="white"/></g></svg></div>`
  }
  function start({onExit,onLogin}){
    const host=$('#rush-root'),get=()=>pscSocial.arcade()?.shop,logged=!!member?.handle;
    let wallet=get(),chip=10,stack=[],last=[],busy=false,angle=0,ball=0,frame,offline=false;
    const instance=live={},alive=()=>live===instance&&sheet==='rush'&&host.isConnected;
    const total=()=>stack.reduce((sum,b)=>sum+b[1],0),balance=()=>wallet?.balance||0;
    const button=(id,label)=>`<button data-rw="${id}">${label}</button>`;
    const short=v=>v<10000?fmt(v):new Intl.NumberFormat('fr-FR',{notation:'compact',maximumFractionDigits:1}).format(v);
    function spot(id){
      const s=spots[id],number=/^\d+$/.test(id),col=id.startsWith('c');
      const tone=number?color(+id):id==='red'||id==='black'?id:'';
      const label=col?'2 pour 1':s.label;
      const styles=number&&+id?`--r:${2+Math.floor((id-1)/3)};--c:${1+(id-1)%3}`:
        col?`--r:14;--c:${+id[1]+1}`:id.startsWith('d')?`--r:${2+4*id[1]};--c:4;--span:4`:
        id==='0'?'--r:1;--c:1':`--r:${2+2*['low','even','red','black','odd','high'].indexOf(id)};--c:5;--span:2`;
      return `<button style="${styles}" data-spot="${id}" class="${tone} ${number?'single':'group'}"><span>${label}</span><b></b><small></small></button>`
    }
    const mat=spot('0')+Array.from({length:36},(_,i)=>spot(String(i+1))).join('')+
      ['c0','c1','c2','d0','d1','d2','low','even','red','black','odd','high'].map(spot).join('');
    host.setAttribute('aria-label','Roulette européenne');
    host.innerHTML=`<div class="rw"><div class="rw-inner">
    <div class="rw-head"><button class="ib" data-cmd="jr:back" aria-label="Retour">${ico('left')}</button>
    <h2>Roulette</h2><strong></strong><button class="ib" data-rw="help" aria-label="Règles de la roulette">${ico('help')}</button></div>
    <div class="rw-trail"><small>DERNIERS</small><div class="rw-history"></div></div>
    <div class="rw-mat">${mat}</div>
    <div class="rw-status" role="status"></div>
    <div class="rw-purse">${[10,50,100,200].map(n=>button(n,n)).join('')}${button('plus','+')}</div>
    <div class="rw-tools">${button('more','Autres paris')}${button('list','Mes mises')}${button('undo','↶ Annuler')}</div>
    <div class="rw-end"><div>Mise totale<strong></strong></div>${button('clear','Effacer')}${button('go','GO')}</div>
    </div><div class="rw-show" hidden role="dialog" aria-modal="true" aria-label="Tirage">
    <div class="rw-theatre"><div class="rw-spin-title">Les jeux sont faits</div>
    <div class="rw-stage">${art()}</div>
    <div class="rw-verdict" role="status"></div>
    <button data-rw="return">Retour au tapis</button></div></div>
    <div class="rw-cover" hidden><div class="rw-dialog" role="dialog" aria-modal="true"></div></div></div>`;
    const el=host.firstElementChild,q=s=>el.querySelector(s),all=s=>el.querySelectorAll(s);
    const status=q('.rw-status'),dialog=q('.rw-dialog'),cover=q('.rw-cover'),go=q('[data-rw="go"]');
    const rotor=q('.rw-rotor'),marble=q('.rw-ball');
    const show=q('.rw-show'),verdict=q('.rw-verdict'),title=q('.rw-spin-title');
    function stage(open){
      show.hidden=!open;q('.rw-inner').inert=open;
      show.className='rw-show';verdict.innerHTML='';title.textContent='Les jeux sont faits';
      if(open){pose(angle,ball,92);el.scrollTop=0;show.tabIndex=-1;show.focus({preventScroll:true})}
      else q('[data-rw="10"]').focus({preventScroll:true})
    }
    function pose(r,b,d){
      rotor.setAttribute('transform','rotate('+r+')');
      marble.setAttribute('transform','rotate('+b+') translate(0 '+(-d)+')')
    }
    pose(0,0,92);
    function totals(){
      const bets=new Map();
      for(const [id,n] of stack)bets.set(id,(bets.get(id)||0)+n);
      return bets
    }
    function render(){
      const bets=totals(),sum=total();
      q('.rw-head strong').textContent=wallet?fmt(balance())+' pts':'—';
      q('.rw-end strong').textContent=fmt(sum)+' pts';
      q('.rw-history').innerHTML=wallet?.wheel?.slice(0,8).map(n=>'<i class="'+color(n)+'">'+n+'</i>').join('')||'Aucun tirage';
      for(const b of all('[data-spot]')){
        const id=b.dataset.spot,v=bets.get(id);
        const gain=(v||0)*(spots[id].mult-1);
        b.querySelector('b').textContent=v?short(v):'';
        b.querySelector('small').textContent=v?'+'+short(gain):'';
        b.classList.toggle('placed',!!v);
        b.setAttribute('aria-label',spots[id].label+(v?' · Mise '+fmt(v)+' · Gain potentiel +'+fmt(gain)+' pts':''));
        b.title=b.getAttribute('aria-label');
        b.disabled=busy
      }
      for(const b of all('.rw-purse button')){
        const plus=b.dataset.rw==='plus',custom=![10,50,100,200].includes(chip);
        if(plus){b.textContent=custom?short(chip):'+';b.setAttribute('aria-label','Jeton personnalisé · '+fmt(chip))}
        b.setAttribute('aria-pressed',String(plus?custom:chip===+b.dataset.rw))
      }
      for(const b of all('[data-rw]'))b.disabled=busy;
      q('[data-rw="undo"]').disabled=q('[data-rw="clear"]').disabled=busy||!stack.length;
      go.disabled=busy||!!(logged&&wallet&&!offline&&(!sum||sum>balance()));
      go.textContent=busy?'…':!logged?'Connexion':!wallet||offline?'Actualiser':'GO';
      q('.rw-inner').classList.toggle('rolling',busy)
    }
    function modal(title,html){
      dialog.innerHTML='<h3>'+title+'</h3>'+html+button('close','Fermer');
      cover.hidden=false;q('.rw-inner').inert=true;dialog.scrollTop=0;dialog.querySelector('button').focus({preventScroll:true})
    }
    function close(){cover.hidden=true;dialog.innerHTML='';q('.rw-inner').inert=false}
    function details(){
      const rows=[...totals()].map(([id,n])=>button('remove/'+id,spots[id].label+' · '+fmt(n)+' → +'+fmt(n*(spots[id].mult-1))+' pts ×')).join('');
      modal('Mes mises',rows?'<p>Touche une ligne pour retirer la mise.</p>'+rows:last.length?button('repeat','Reprendre les mises précédentes'):'<p>Choisis un jeton et touche le tapis.</p>')
    }
    function hint(){
      if(!stack.length){status.textContent='Jeton de '+fmt(chip)+' pts · Touche une case pour miser';return}
      const bets=totals(),[id]=stack[stack.length-1],s=spots[id],v=bets.get(id);
      const net=order.map(n=>[...bets].reduce((t,[key,nStake])=>t+(spots[key].nums.includes(n)?nStake*spots[key].mult:0),-total()));
      const best=Math.max(...net);
      status.innerHTML='<span>'+s.label+' · '+fmt(v)+' → <b>+'+fmt(v*(s.mult-1))+'</b></span><span>Net max. <b>'+(best>0?'+':'')+fmt(best)+' pts</b></span>'
    }
    function sync(){
      if(!alive()||busy||!get())return;
      wallet=get();offline=false;render();
      if(total()>balance())status.textContent='Solde insuffisant.'
    }
    function result(shop){
      wallet=shop;const {n,paid,stake}=shop.spin,net=paid-stake-(shop.spin.collected||0);
      last=stack;stack=[];busy=false;render();
      const label=n+' · '+names[color(n)],amount=(net>0?'+':net<0?'−':'')+fmt(Math.abs(net))+' pts';
      status.innerHTML='<strong>'+label+'</strong><b>'+amount+' net</b>';
      q('[data-spot="'+n+'"]').classList.add('landed');
      title.textContent=label;
      show.classList.add('settled',net>0?'plus':net<0?'minus':'equal');
      verdict.innerHTML='<small>'+(net>0?'Gagné !':net<0?'Perdu !':'Mise récupérée')+'</small><strong>'+amount+'</strong><span>Mise '+fmt(stake)+' · Retour '+fmt(paid)+' pts'+(shop.spin.collected?' · Banque −'+fmt(shop.spin.collected):'')+'</span>'+
        (net>0?Array.from({length:22},(_,i)=>'<i style="--x:'+((i*37)%100)+'%;--lag:'+(i%7)*.07+'s"></i>').join(''):'');
      q('[data-rw="return"]').focus({preventScroll:true});
      salonAudio.play(net>0?'wheelWin':net<0?'wheelLoss':'ui');sync()
    }
    async function launch(){
      if(!logged){live=null;salonAudio.arcadeMode(false);onLogin();return}
      const spinId=random(12),reload=!wallet||offline,revision=wallet?.revision;
      if(!reload&&(!stack.length||total()>balance()))return;
      busy=true;render();q('.landed')?.classList.remove('landed');
      status.textContent=reload?'Actualisation…':'Les jeux sont faits…';
      if(!reload){stage(true);salonAudio.play('wheelStart')}
      const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start=performance.now(),initial=angle,initialBall=ball;
      function waiting(t){
        if(!alive())return;
        angle=initial+(t-start)*.16;ball=initialBall-(t-start)*.48;pose(angle,ball,92);
        frame=requestAnimationFrame(waiting)
      }
      if(!reduce&&!reload)frame=requestAnimationFrame(waiting);
      let reply=await pscSocial.rushRequest(reload?'social':'rushWheel',reload?{}:{revision,spinId,bets:[...totals()]});
      if(!reply?.shop&&!reload&&alive())reply=await pscSocial.rushRequest('social');
      cancelAnimationFrame(frame);
      if(!alive())return;
      const shop=reply?.shop;
      if(reload||!shop?.spin||shop.spin.rev!==revision||shop.spin.spinId!==spinId){
        busy=false;offline=!shop;stage(false);
        if(shop){wallet=shop;if(shop.revision!==revision)stack=[]}
        render();status.textContent=!shop?'Connexion perdue. Actualise ton solde.':reload?'Solde actualisé.':'Solde actualisé. Vérifie tes mises.';return
      }
      const offset=order.indexOf(shop.spin.n)*step,from=angle%360,origin=ball%360;
      const end=from+360+((720-offset-from)%360),stop=origin-900-((origin+180+360)%360),t0=performance.now();
      title.textContent='Rien ne va plus…';
      let previousPocket=-1,previousTick=0,grain=0;
      function roll(t){
        if(!alive())return;
        const u=Math.min(1,Math.max(0,t-t0)/(reduce?300:4700)),drop=Math.max(0,Math.min(1,(u-.57)/.32));
        angle=from+(end-from)*(1-(1-u)**2);
        const travel=Math.min(1,u/.88);
        ball=origin+(stop-origin)*(1-(1-travel)**2.4)+(angle-end)*drop;
        const pocket=Math.round((ball-angle)/step);
        if(!reduce&&u<.79&&t-grain>110){salonAudio.play('wheelRoll',0,u);grain=t}
        if(!reduce&&u>.5&&pocket!==previousPocket&&t-previousTick>56){salonAudio.play('wheelTick',0,Math.sin(ball*Math.PI/180));previousTick=t;previousPocket=pocket}
        const bounce=Math.sin(drop*Math.PI*5)*(1-drop);
        if(!reduce||u===1)pose(angle,ball+6*bounce,92-31*drop+9*bounce);
        if(u<1)frame=requestAnimationFrame(roll);else result(shop)
      }
      frame=requestAnimationFrame(roll)
    }
    instance.sync=sync;
    instance.back=()=>{if(!cover.hidden)return close();if(!show.hidden&&!busy)return stage(false);cancelAnimationFrame(frame);live=null;salonAudio.arcadeMode(false);onExit()};
    el.onclick=e=>{
      const b=e.target.closest('button');
      if(!b||busy||b.disabled||!alive())return;
      const id=b.dataset.spot,a=b.dataset.rw;
      if(id!=null){
        if(!logged){live=null;salonAudio.arcadeMode(false);onLogin();return}
        if(total()+chip>balance()){status.textContent='Solde insuffisant.';close();return}
        stack.push([id,chip]);salonAudio.play('call');close();q('.landed')?.classList.remove('landed')
      }else if(a==='go')return launch();
      else if(a==='return')return stage(false);
      else if(a==='close')return close();
      else if(a==='help')return modal('Roulette européenne',`<p>Un zéro, 37 cases équiprobables. Choisis un jeton puis touche une ou plusieurs cases. Chaque touche ajoute la valeur sélectionnée. GO valide tout le tapis. Sur chaque case, le jeton indique la mise et le + indique le bénéfice potentiel de cette case seule. Le net maximal tient compte de toutes tes mises. Le retour inclut les mises gagnantes.</p><p>Gains nets pour 1 point, en plus de la mise gagnante</p><p>Plein 35 · Cheval 17 · Transversale 11 · Carré 8 · Sixain 5 · Douzaine ou colonne 2 · Couleur, pair, impair ou moitié 1.</p><p>Le 0 est vert. Seuls les paris qui le contiennent gagnent. Les colonnes commencent à 1, 2 et 3, puis avancent de trois en trois. Points fictifs uniquement.</p><h4>20 derniers tirages</h4>${(wallet?.wheel||[]).join(' · ')||'—'}`);
      else if(a==='more'){
        modal('Autres paris','<div class="rw-extra">'+['c0','c1','c2'].map(spot).join('')+'</div>'+[[2,'Cheval'],[3,'Transversale'],[4,'Carré'],[6,'Sixain']].map(([n,name])=>'<details><summary>'+name+' · '+(36/n-1)+' contre 1</summary><div class="rw-extra">'+Object.values(spots).filter(s=>s.group===n).map(s=>spot(s.id)).join('')+'</div></details>').join(''));return render()
      }else if(a==='plus'){
        const max=Math.floor(balance());
        if(max<=200){status.textContent='Il faut plus de 200 points.';return}
        modal('Jeton sur mesure','<output></output><input aria-label="Valeur du jeton" type="range" min="201" max="'+max+'" value="'+Math.min(max,chip>200?chip:500)+'">'+button('custom','Choisir'));
        const range=q('.rw-dialog input');range.oninput=()=>q('.rw-dialog output').textContent=fmt(range.value)+' pts';range.oninput();return
      }else if(a==='custom'){chip=+q('.rw-dialog input').value;close()}
      else if(a==='list')return details();
      else if(a==='repeat'){
        close();if(last.reduce((s,v)=>s+v[1],0)>balance()){status.textContent='Solde insuffisant.';return}
        stack=last.slice()
      }else if(a?.startsWith('remove/')){stack=stack.filter(v=>v[0]!==a.slice(7));close()}
      else if(a==='undo')stack.pop();
      else if(a==='clear')stack=[];
      else if(+a)chip=+a;
      else return;
      hint();render()
    };
    salonAudio.arcadeMode(true);hint();render();if(logged&&!wallet)launch()
  }
  return {start,art,back:()=>live?.back(),sync:()=>live?.sync()}
})();


;

// PSC · Royal Break. Une seule bille, une vie, des donnes sans limite de temps.
const arcBreak=({c,hero,rand,fx,face,motion})=>{
  const clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),sin=Math.sin,cos=Math.cos,pi=Math.PI;
  const ink='#071125',gold='#ffd259',ivory='#fffae5',mint='#55ffca',flash='#f1abff';
  const levels=['Ouverture','Double jeu','Haute mise','Quinte royale'];
  const suits=[
    ['  # #  ',' ##### ','#######','#######',' ##### ','  ###  ','   #   '],
    ['   #   ','  ###  ',' ##### ','#######','#######','## # ##','  ###  '],
    ['   #   ','  ###  ','  ###  ','## # ##','#######','## # ##','  ###  '],
    ['   #   ','  ###  ',' ##### ','#######',' ##### ','  ###  ','   #   ']
  ];
  let paddle=180,target=180,stage=0,start=0,broken=0,returns=0,pulse=0,pierce=0;
  let cards=[],parts=[],words=[],note='',noteTill=0,deal=0;
  const wall=12,bar=457,r=7;
  // L'accélération s'atténue à haute vitesse pour garder des renvois jouables.
  const pace=()=>1+1.6*returns/(returns+17);
  const width=()=>Math.round(54+34*12/(12+returns));
  const angle=(rand()<.5?-1:1)*(.25+rand()*.21);
  const ball={x:180,y:bar-r-1,vx:sin(angle),vy:-cos(angle),trail:[]};
  // Une donne ne change qu'au contact de la raquette. La nouvelle ligne
  // ne peut jamais apparaître sur la bille ni en changer la trajectoire.
  function rack(t){
    start=t;cards=[];
    const rows=4+Number(stage>1);
    const triple=Math.floor(rand()*7),light=(triple+2+Math.floor(rand()*4))%7;
    const tag=Math.floor(rand()*8);
    for(let j=0;j<rows;j++)for(let i=0;i<7;i++){
      const n=j*7+i;
      const bonus=j===rows-1&&i===triple?1:j===rows-2&&i===light?2:
        j===1&&i===(triple+3)%7?1:j===0&&i===(light+3)%7?2:0;
      cards.push({x:42+46*i,y:88+32*j,bonus,suit:(j+i+deal)%4,
        rank:['A','K','Q','J','10','9','8','7'][(n+j*3+tag)%8],alive:true})
    }
  }
  rack(0);
  const input=(s,kind,x)=>{
    if((kind==='move'||kind==='down')&&Number.isFinite(x))target=x
  };
  function spark(x,y,color,n=7){
    if(!motion)return;
    for(let i=0;i<n;i++){
      const a=i*2.4+x,v=35+(i*49)%100;
      parts.push({x,y,vx:cos(a)*v,vy:sin(a)*v-36,color,life:.36})
    }
  }
  function word(x,y,text,color){
    words.push({x:clamp(x,36,324),y,text,color,life:.62});
    if(words.length>4)words.shift()
  }
  function say(s,text){note=text;noteTill=s.t+1.4}
  function smash(s,k){
    k.alive=false;broken++;
    const points=arcGain(s,(k.bonus===1?90:30)*s.mult);
    const color=k.bonus===1?gold:k.bonus?flash:ivory;
    word(k.x,k.y,'+'+Math.floor(points/10),color);
    spark(k.x,k.y,color,k.bonus?18:8);
    if(k.bonus===1){
      fx('power',s.mult);say(s,'Carte en or · Points ×3 !')
    }else if(k.bonus===2){
      pierce=.64;fx('power',s.mult);say(s,'Éclair · Cartes transpercées !')
    }else fx('hit',s.mult)
  }
  function volley(s,b){
    const offset=clamp((b.x-paddle)/(width()/2),-1,1);
    // Frapper au bord accentue l'angle, sans trajet horizontal bloqué.
    let a=offset*.92+b.vx*.19;
    if(Math.abs(a)<.14)a=b.x<180?.14:-.14;
    b.vx=sin(a);b.vy=-cos(a);b.y=bar-r-.05;
    pulse=.18;returns++;spark(b.x,bar,mint,10);
    const perfect=Math.abs(offset)<.16,points=arcGain(s,perfect?100:60);
    word(b.x,bar-18,(perfect?'NET ':'')+'+'+Math.floor(points/10),mint);
    fx(perfect?'perfect':'bounce',s.mult);
    const next=returns>=16?3:returns>=10?2:returns>=5?1:0;
    const clear=!cards.some(k=>k.alive);
    if(next!==stage||returns%8===0&&stage===3||clear){
      stage=next;deal++;rack(s.t);
      if(clear){say(s,'Table vidée · +'+arcGain(s,300)/10+' !')}
      else say(s,'Donne n° '+(deal+1)+' · '+levels[stage]);
      fx('power',stage+1)
    }
    const combo=Math.min(5,1+Math.floor(returns/5));
    if(combo>s.mult){s.mult=combo;fx('combo',s.mult)}
  }
  function advance(s,b,distance){
    const lastX=b.x,lastY=b.y;
    b.x+=distance*b.vx;b.y+=distance*b.vy;
    if(b.x<wall+r||b.x>360-wall-r){
      const edge=clamp(b.x,wall+r,360-wall-r);
      b.x=2*edge-b.x;b.vx=-b.vx;spark(b.x,b.y,gold,3)
    }
    if(b.y<61+r){b.y=2*(61+r)-b.y;b.vy=Math.abs(b.vy)}
    if(b.vy>0&&lastY<=bar-r&&b.y>=bar-r&&Math.abs(b.x-paddle)<=width()/2+r*.7)volley(s,b);
    if(b.y>bar+18){
      s.done=true;fx('miss',1);say(s,'Bille perdue');return
    }
    for(const k of cards){
      if(!k.alive)continue;
      if(Math.abs(b.x-k.x)>=21+r||Math.abs(b.y-k.y)>=13+r)continue;
      const crossX=Math.abs(lastX-k.x)>=21+r;
      smash(s,k);
      if(pierce>0)continue;
      if(crossX){
        b.vx=-b.vx;b.x=k.x+Math.sign(lastX-k.x)*(21+r)
      }else{
        b.vy=-b.vy;b.y=k.y+Math.sign(lastY-k.y)*(13+r)
      }
      break
    }
  }
  function step(s,dt){
    if(s.done)return;
    pulse=Math.max(0,pulse-dt);pierce=Math.max(0,pierce-dt);
    if(motion){
      ball.trail.unshift({x:ball.x,y:ball.y});
      if(ball.trail.length>9)ball.trail.pop()
    }
    // Trois pixels au plus par sous-pas, même à la vitesse maximale.
    const distance=350*pace()*dt,steps=Math.max(1,Math.ceil(distance/3));
    const travel=dt*1350/steps;
    for(let i=0;i<steps&&!s.done;i++){
      const half=width()/2;
      paddle=clamp(paddle+clamp(target-paddle,-travel,travel),wall+half,360-wall-half);
      advance(s,ball,distance/steps)
    }
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=380*dt;p.life-=dt}
    for(const w of words){w.y-=dt*45;w.life-=dt}
    parts=parts.filter(p=>p.life>0);words=words.filter(w=>w.life>0);
    s.speed=pace();s.returns=returns;s.level=stage+1;s.mode=levels[stage];
    s.tip=s.t<noteTill?note:pierce>0?'Éclair !':returns?'Vise le centre · +5':'Une seule bille · Glisse pour viser';
    s.summary=broken+' carte'+(broken===1?'':'s')+' · '+returns+' renvoi'+(returns===1?'':'s')
  }
  function box(color,x,y,w,h){
    c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)
  }
  function round(color,x,y,w,h){
    box(color,x+2,y,w-4,h);box(color,x,y+2,w,h-4)
  }
  function disk(color,x,y,r){
    c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=color;c.fill()
  }
  function text(title,x,y,color,size,max=300){
    c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';
    c.font='900 '+size+'px Arial, sans-serif';c.fillText(title,x,y,max)
  }
  function pixels(pattern,x,y,u,color){
    for(let i=0;i<pattern.length;i++){
      const row=pattern[i];
      for(let j=0;j<row.length;j++)if(row[j]==='#')box(color,x+j*u,y+i*u,u,u)
    }
  }
  function light(x,y,r,color){
    const glow=c.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,color+'c0');glow.addColorStop(1,color+'00');
    box(glow,x-r,y-r,r*2,r*2)
  }
  const crown=['      #      ',' #   ###   # ','##  #####  ##','### ##### ###',' ########### ',' ###  #  ### ','  #########  ','             ','  #########  '];
  const bolt=['   ###','  ### ',' #### ','######','  ### ','  ##  ',' ##   ',' #    '];
  let felt;
  function table(t){
    if(!felt){
      felt=c.createRadialGradient(180,252,4,180,252,380);
      felt.addColorStop(0,'#136355');felt.addColorStop(.52,'#063d3c');felt.addColorStop(1,'#040f22')
    }
    box(felt,0,0,360,540);
    c.save();c.strokeStyle='#4cf7cb0b';c.lineWidth=1;c.beginPath();
    for(let i=-500;i<850;i+=32){
      c.moveTo(i,59);c.lineTo(i+480,539);c.moveTo(i,59);c.lineTo(i-480,539)
    }
    c.stroke();c.restore();
    // Sceau central métallisé sous le feutre.
    c.save();c.translate(180,312);c.globalAlpha=.13;
    for(const rad of [78,74,60]){
      c.strokeStyle='#a5ffce';c.lineWidth=rad===74?2:1;
      c.beginPath();c.arc(0,0,rad,0,2*pi);c.stroke()
    }
    for(let i=0;i<48;i++){
      c.rotate(pi/24);box(ivory,i%3?-1:-2,64,i%3?2:4,i%3?3:6)
    }
    pixels(crown,-20,-39,3,ivory);
    c.transform(1,0,-.18,1,0,0);text('PSC',0,10,ivory,40);
    c.restore();
    for(const side of [0,1]){
      c.save();if(side){c.translate(360,0);c.scale(-1,1)}
      box(ink,0,0,12,540);box('#391f31',0,0,6,540);
      box('#bb6d45',0,0,1,540);box('#986546',6,0,2,540);
      box(pierce?flash:mint,10,0,2,540);box('#1becb328',12,0,2,540);
      for(let j=0;j<32;j++){
        const y=70+j*15;
        box((j+Math.floor(t*9))%5===0?ivory:'#bf8050',2,y,3,6)
      }
      for(let j=0;j<3;j++){
        const len=65-j*10;
        box('#ffd67952',95-len+(j===0?0:-6),298+j*7,len-10*j,2)
      }
      c.restore()
    }
    box('#040e21',0,0,360,61);
    for(const v of [3,56]){
      box('#8d503d',0,v,360,3);box(gold,0,v,360,1);
      for(let j=0;j<26;j++)box((j+Math.floor(t*6))%3===0?ivory:'#f6ae57',5+14*j,v,3,2)
    }
    for(let j=0;j<4;j++){
      const x=[15,51,288,324][j];
      pixels(suits[j],x,20,3,j%3?mint:'#ff6a8c')
    }
    light(180,30,25,'#985319');
    pixels(crown,167,23,2,'#9b4a1f');pixels(crown,167,21,2,gold);
    box(ivory,179,21,2,4);box(mint,179,31,2,2);
    text('ROYAL',123,32,ivory,20,71);text('BREAK',237,32,gold,20,71)
  }
  function drawCard(k,t){
    const x=k.x-21,y=k.y-13-(motion?Math.max(0,1-(t-start+.05)/.2)*12:0);
    const extra=k.bonus,triple=extra===1;
    const shade=triple?'#ab5107':'#6d2fb2',tint=triple?gold:flash;
    round('#031629',x,y+3,42,27);
    if(extra){
      light(k.x,k.y,32,tint);
      round(shade,x,y,42,28);round(tint,x,y,42,25);
      round(triple?'#ffe989':'#8041ce',x+2,y+2,38,21);
      if(triple){
        text('×3',k.x,k.y+1,'#7c3e1d',18);
        for(let i=-1;i<=1;i+=2){box('#d98419',k.x+i*15-2,k.y-2,4,4)}
      }else pixels(bolt,x+15,y+5,2,ivory);
      const glint=(t*25+k.x)%84;
      if(glint<36){
        box(ivory,x+glint,y,6,2);box(ivory,x+2+glint,y-2,2,6)
      }
    }else{
      const red=k.suit%3===0;
      const suit=red?'#cf2047':'#18223f';
      round(red?'#a4596a':'#517992',x,y,42,28);
      round(red?'#ffe8df':'#d6f1f8',x,y,42,25);
      box(ivory,x+2,y,38,2);box(ivory,x,y+2,2,21);
      text(k.rank,x+11,y+13,suit,15,16);
      pixels(suits[k.suit],x+23,y+6,2,suit)
    }
  }
  function draw(s){
    const t=motion?s.t:0,w=width(),x=paddle-w/2;
    c.save();table(t);
    for(const k of cards)if(k.alive)drawCard(k,s.t);
    const colour=pierce?flash:stage===3?'#ff8e57':mint;
    // Le nombre de renvois reste lisible de chaque côté du joueur.
    const side=paddle>180?69:291;
    text('RENVOIS',side,495,'#aed6df',10);text(String(returns),side,514,colour,17);
    const y=bar+Math.round(pulse*16);
    c.globalAlpha=.34;box(colour,18,bar+6,324,1);c.globalAlpha=1;
    round(ink,x-2,y-2,w+4,20);round(pierce?'#8442cc':'#087b86',x,y,w,16);
    round(colour,x,y,w,12);round('#0e2943',x+12,y+2,w-24,10);
    for(let i=0;i<4;i++){
      box(gold,x+16+i*4,y+4,2,6);box(gold,x+w-18-i*4,y+4,2,6)
    }
    box(ivory,x+2,y,w-4,2);
    round(colour,paddle-12,y+4,24,5);
    light(paddle,502,40,colour);face(hero,paddle,499,47);
    if(pulse>0)light(paddle,y,190*pulse,ivory);
    for(const p of parts){
      c.globalAlpha=Math.min(1,p.life*6);box(p.color,p.x,p.y,3,3)
    }
    c.globalAlpha=1;
    {
      const b=ball;
      for(let j=b.trail.length-1;j>=0;j--){
        const v=b.trail[j];c.globalAlpha=(10-j)/16;
        disk(pierce?flash:'#ffae33',v.x,v.y,7-.6*j)
      }
      c.globalAlpha=1;light(b.x,b.y,26,pierce?flash:gold);
      disk(ink,b.x,b.y,r+1.5);disk(ivory,b.x,b.y,r+.5);
      disk(pierce?'#8f36cf':'#f77a11',b.x,b.y,r-1);
      disk(pierce?flash:gold,b.x-1,b.y-1,r-2);
      box('#fff',b.x-4,b.y-4,4,4)
    }
    for(const w of words){
      c.globalAlpha=clamp(w.life*4,0,1);
      const size=w.text.length>4?54:39;
      round('#071125c9',w.x-size/2,w.y-9,size,18);
      text(w.text,w.x,w.y+1,w.color,13,56)
    }
    c.restore()
  }
  return {step,draw,input}
};


;

// PSC · Arcade. Les jaquettes reprennent les éléments du terrain de chaque jeu.
const arcGames=[
  {id:'jack',name:'Blackjack',kind:'Mise libre',color:'#ffe5a0',base:'#23445f',tip:'Le plus près de 21',
    help:'Joue tes points d’arcade contre le croupier. Victoire ×2, blackjack naturel ×2,5. Si tu dépasses 21, tu perds immédiatement.'},
  {id:'wheel',name:'Roulette',kind:'Mise libre'},
  {id:'rush',friends:true,name:'ALL-IN',kind:'Tir automatique',color:'#c299ff',base:'#321261',tip:'Glisse pour commencer',
    help:'Glisse pour viser. Évite la bande rouge. 5 jetons pour le tir rapide, 10 pour le double tir et 15 pour l’Ultime.'},
  {id:'dunk',name:'Cash Dunk',kind:'Basket',engine:arcDunk,color:'#ff9842',base:'#791842',tip:'Vise devant le panier',
    help:'Glisse pour viser et relâche pour tirer. Anticipe le mouvement du panier. La balle en or vaut 10 points de plus.'},
  {id:'run',friends:true,name:'Neon Run',kind:'Course',engine:arcRun,color:'#ff9feb',base:'#66279f',tip:'Touche pour sauter',
    help:'Touche une fois pour sauter, deux fois pour sauter plus haut. Rejoins tes amis sur leur jeton bleu pour obtenir un bouclier.'},
  {id:'break',wire:'royal',name:'Royal Break',kind:'Survie',engine:arcBreak,color:'#68ffd1',base:'#056456',tip:'Glisse pour renvoyer la bille',
    help:'Une vie, sans chrono. Glisse pour renvoyer la bille, qui accélère à chaque rebond sur la raquette. Les cartes en or valent le triple et les éclairs transpercent les rangées.'}
];
const arcStyles=[
  {id:'bolt',name:'Éclair néon',cost:2,color:'#ff67cc',path:'M6 1h5L8 6h4l-9 9 2-6H2z'},
  {id:'diamond',name:'Diamant polaire',cost:6,color:'#62edff',path:'M1 6l3-4h8l3 4-7 8zM1 6h14M5 6l3 8 3-8-3-4z'},
  {id:'crown',name:'Couronne royale',cost:10,color:'#ffd258',path:'M1 3l4 4 3-6 3 6 4-4-2 9H3zM3 14h10'}
];
function arcEmblem(id){
  const item=arcStyles.find(x=>x.id===id);
  if(!item)return '';
  return '<path fill="'+item.color+'" stroke="#110e28" stroke-width="2.6" stroke-linejoin="round" d="'+item.path+'"/><path fill="'+item.color+'" stroke="#fffacc" stroke-width=".58" d="'+item.path+'"/>'
}
function arcPortrait(p){
  const svg=portrait(p.look),stamp=arcEmblem(p.style);
  if(!stamp)return svg;
  const n=Number(svg.match(/viewBox="0 0 (\d+)/)?.[1])||128;
  return svg.replace('</svg>','<g transform="scale('+(n/48)+') translate(31 31)">'+stamp+'</g></svg>')
}
const arcPoint='<svg viewBox="0 0 24 24" aria-hidden="true" class="arc-point"><circle cx="12" cy="13" r="10.5" fill="#ad541b"/><circle cx="12" cy="11.5" r="10" fill="#ffb331" stroke="#ffe492" stroke-width="1.2"/><circle cx="12" cy="11.5" r="7.5" fill="#ed8824" stroke="#b46020" stroke-width=".8"/><path d="M12 5l1.8 4.3L18 11.5l-4.2 2-1.8 4.4-1.9-4.4L6 11.5l4.1-2.2Z" fill="#fff4b3"/><path d="M3.3 9A9 9 0 0 1 11 2.6" fill="none" stroke="#fff9cd" stroke-width="1.5" stroke-linecap="round"/></svg>';
function arcCover(game,person){
  const id=game.id;
  const svg=inner=>'<svg class="arc-pic" aria-hidden="true" viewBox="0 0 128 72" fill="none" shape-rendering="crispEdges">'+inner+'</svg>';
  const trail='<path stroke="#fefbaf" stroke-width="2" d="M15 29h21M21 34h12M9 38h21"/>';
  const spark='<path fill="#fff9cd" d="M19 11h2v5h4v2h-4v4h-2v-4h-4v-2h4zm91 35h2v4h4v2h-4v4h-2v-4h-4v-2h4zM35 54h3v3h-3zm57-49h2v2h-2z"/>';
  const chip=(x,y,k,h)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><ellipse rx="23" ry="9" cy="5" fill="#180e32"/><path d="M-23 0v5a23 9 0 0 0 46 0v-5z" fill="'+h[1]+'"/><path d="M-19 4v6m8-3v6M0 9v5M11 7v6m8-9v6" stroke="#ffe8cb" stroke-width="3"/><ellipse rx="23" ry="9" fill="'+h[0]+'" stroke="#fff3c9" stroke-width="1"/><ellipse rx="17" ry="6.5" stroke="white" stroke-width="2" stroke-dasharray="4 3"/><path d="M-7 0l7-4 7 4-7 4z" fill="#fff9e4"/></g>';
  const gold=['#ffc33d','#bb5920'],purple=['#bb7bff','#713ad6'];
  if(id==='rush')return '<div class="arc-hero-face">'+arcPortrait(person)+'</div>'+svg(spark+chip(28,52,.73,gold)+chip(107,23,.68,purple)+'<path stroke="#fffbd0" stroke-width="3" d="M55 9V2m19 7V2M39 27v-8m51 8v-8"/>');
  if(id==='dunk')return svg(spark+'<rect x="66" y="6" width="48" height="32" fill="#30164d" stroke="#ffa4cd" stroke-width="3"/><rect x="78" y="19" width="24" height="15" stroke="#ffa352" stroke-width="3"/><path d="M62 33l8 28h23l6-28M64 37l29 22M74 35l21 16M66 51l14 10m18-25L70 60m16-25L67 51m29-2L81 61" stroke="#fff2df" stroke-width="2"/><path fill="#ff5c34" stroke="#35133b" stroke-width="2" d="M57 30h47v6H57z"/>'+trail+'<g transform="rotate(22 47 29)"><circle cx="47" cy="29" r="20" fill="#eb5217" stroke="#1b0d2f" stroke-width="3"/><circle cx="44" cy="26" r="16.5" fill="#ff982b"/><path stroke="#301131" stroke-width="2.6" d="M27 29h40M47 9v40M35 13q18 16 0 32m24-32q-18 16 0 32"/><path stroke="#fff19c" stroke-width="3" d="M33 21l5-5"/></g>');
  if(id==='run')return svg(spark+trail+'<path stroke="#c5eeff" stroke-width="3" d="M36 63h54m-71-5h23"/><path stroke="#0a1128" stroke-linejoin="bevel" stroke-width="11" d="M53 39l-8 12H31m23-12 9 5-6 15"/><path stroke="#21ddfd" stroke-width="5" d="M53 39l-8 12H31m23-12 9 5-6 15"/><path fill="#f3f5ff" d="M25 42h6v13h-6zm29 14h14v6H54z"/>'+chip(91,34,.68,gold)+chip(113,21,.48,gold))+'<div class="arc-runner">'+arcPortrait(person)+'</div>';
  if(id==='wheel')return pscWheel.art();
  if(id==='jack')return '<div class="arc-dealer"><img src="'+jackPortrait+'" alt=""><i>A<span>♥</span></i><i>J<span>♠</span></i></div>';
  let cards='';
  for(let y=0;y<2;y++)for(let x=0;x<5;x++){
    if(y===1&&x===2)continue;
    const red=(x+y)%2;
    cards+='<g transform="translate('+(x*19+18)+' '+(y*19+6)+')"><rect width="16" height="19" rx="2" fill="#10223f"/><rect width="16" height="17" rx="2" fill="'+(x===2?'#ffcd54':'#f7fffe')+'"/><path fill="'+(red?'#ed315f':'#16143c')+'" d="'+(red?'M3 6l2-2 3 2 3-2 2 2v3l-5 5-5-5z':'M8 3l5 6-2 2-2-1 1 4H6l1-4-2 1-2-2z')+'"/></g>'
  }
  return svg(cards+'<path stroke="#ffed88" stroke-width="3" d="M50 54l12-16m-4 18 11-16"/><circle cx="66" cy="35" r="7" fill="#ffb02f" stroke="#fff8d5" stroke-width="3"/><rect x="29" y="56" width="53" height="9" rx="3" fill="#149be6" stroke="#13112a" stroke-width="2"/><path d="M32 59h47" stroke="#77fcff" stroke-width="3"/>'+spark)
}


;

// Arcade · durée, gestes et commandes. Seul le moteur calcule les points.
const rushPlay=(()=>{
  let cleanup;
  function stop(){
    if(!cleanup)return;
    const fn=cleanup;cleanup=null;fn()
  }
  function loadFace(person){
    const player={...person,image:null};
    const image=new Image(128,128);
    image.onload=()=>{player.image=image};
    const svg=arcPortrait(person).replace('<svg ','<svg width="128" height="128" ');
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    return player
  }
  function start({seed,hero,friends,onFinish,onExit,game}){
    stop();
    const host=document.querySelector('#rush-root');
    const classic=game.id==='rush',survival=game.id==='break',title=game.name;
    const state=classic?rushEngine.create(seed,friends.length):{
      t:0,left:survival?null:45,speed:1,done:false,score:0,mult:1,level:1,tip:game.tip,mode:game.kind,summary:'',player:{x:180}
    };
    host.innerHTML=`<section class="rp-screen" data-game="${game.id}" aria-label="${title}">
      <div class="rp-game">
        <div class="rp-hud">
          <div class="rp-points"><span>Score</span><strong>0</strong></div>
          <div class="rp-chain"><span>Combo</span><strong>×1</strong></div>
          <div class="rp-clock"><span>${survival?'Vitesse':'Temps'}</span><strong>${survival?'×1,00':'0:45'}</strong></div>
          <button type="button" class="rp-pause" aria-label="Mettre en pause"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 2h4v12H3zm6 0h4v12H9z"/></svg></button>
        </div>
        <div class="rp-status">
          <span class="rp-mode"></span>
          <div class="rp-track" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <span class="rp-power" hidden></span>
        </div>
        <div class="rp-pad">
          <div class="rp-field">
            <canvas width="720" height="1080" role="img" aria-label="${title}. ${game.help}"></canvas>
            <div class="rp-ready" role="status"><span>${title}</span><b>3</b></div>
          </div>
          <div class="rp-steer">
            <div class="rp-rail"><i></i></div>
            <div class="rp-tip"><b aria-hidden="true">‹‹</b><span>Glisse pour viser</span><b aria-hidden="true">››</b></div>
          </div>
        </div>
      </div>
      <div class="rp-cover" hidden>
        <div class="rp-break" role="dialog" aria-modal="true" aria-labelledby="rp-heading">
          <span>${title}</span><h2 id="rp-heading">En pause</h2>
          <p>${game.help}</p>
          <button type="button" class="rp-resume">Reprendre</button>
          <button type="button" class="rp-quit">Quitter la manche</button>
        </div>
      </div>
    </section>`;
    const screen=host.querySelector('.rp-screen'),el=s=>screen.querySelector(s);
    const canvas=el('canvas'),pad=el('.rp-pad'),pause=el('.rp-pause'),resume=el('.rp-resume'),quit=el('.rp-quit');
    const cover=el('.rp-cover'),ready=el('.rp-ready'),count=el('.rp-ready b');
    const score=el('.rp-points strong'),combo=el('.rp-chain strong'),clock=el('.rp-clock strong');
    const tip=el('.rp-tip span'),cursor=el('.rp-rail i');
    const mode=el('.rp-mode'),boost=el('.rp-power');
    const track=Array.from(el('.rp-track').children);
    const motion=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const players=friends.map(loadFace),me=loadFace(hero);
    let elapsed=0,steps=0,sequence=seed>>>0;
    function createScene(){
      if(classic)return rushArt.create(canvas,me,players);
      const c=canvas.getContext('2d',{alpha:false});
      c.setTransform(2,0,0,2,0,0);c.imageSmoothingEnabled=false;
      const face=(p,x,y,size)=>{
        if(p?.image)c.drawImage(p.image,x-size/2,y-size/2,size,size)
      };
      const rand=()=>((sequence=(Math.imul(sequence,1664525)+1013904223)>>>0)/4294967296);
      return game.engine({c,hero:me,friends:players,rand,fx:(n,v)=>arcAudio.fx(n,v),face,motion})
    }
    const scene=createScene();
    const keys=new Set(),handlers=[];
    let frame=0,last=0,countdown=1.35,prep=countdown,paused=false,stopped=false,pointer=null;
    let x=state.player.x,previousReadout='',previousCount=0,previousScore=0,previousMult=1;
    let phase=-1,progress=-1;
    const boundaries=[0,10,23,35,45];
    const bump=node=>{if(motion&&node.animate)node.animate([{transform:'scale(1.11)'},{transform:'scale(1)'}],{duration:170,easing:'ease-out'})};
    const constrain=v=>Math.min(336,Math.max(24,v));
    const fmtScore=new Intl.NumberFormat('fr-FR');
    const text=(node,value)=>{if(node.textContent!==value)node.textContent=value};
    const cue=(type,value=0)=>!classic?arcAudio.fx(type,value):rushSfx.play({...state,events:[{type,value,x:180,y:270}]});
    rushSfx.reset();arcAudio.start(game.id);
    function listen(target,name,fn,opts){
      target.addEventListener(name,fn,opts);
      handlers.push(()=>target.removeEventListener(name,fn,opts))
    }
    function release(){
      const id=pointer?.id;pointer=null;
      if(id!=null&&pad.hasPointerCapture?.(id))pad.releasePointerCapture(id)
    }
    cleanup=()=>{
      stopped=true;cancelAnimationFrame(frame);release();
      rushSfx.reset();arcAudio.stop();handlers.forEach(off=>off());scene.destroy?.();screen.remove()
    };
    function hud(){
      const left=Math.max(0,Math.ceil(state.left));
      const readout=survival?'×'+state.speed.toFixed(2).replace('.',','):'0:'+String(left).padStart(2,'0');
      if(previousScore!==state.score){
        text(score,fmtScore.format(Math.floor(state.score/10)));
        if(state.score-previousScore>=100)bump(score);
        previousScore=state.score
      }
      if(previousMult!==state.mult){
        text(combo,'×'+state.mult);bump(combo);
        screen.classList.toggle('rp-hot',state.mult>1);
        previousMult=state.mult
      }
      if(readout!==previousReadout){
        text(clock,readout);
        screen.classList.toggle('rp-last',!survival&&left<=10);
        if(!survival&&left>0&&left<=3)bump(clock);
        previousReadout=readout
      }
      if(!classic){
        const index=Math.max(0,Math.min(3,state.level-1));
        if(index!==phase){phase=index;screen.dataset.phase=String(index);bump(mode)}
        // Royal Break suit les changements de donne, sans minuterie.
        const pct=survival?(index+1)*25:Math.floor(state.t*100/45);
        if(pct!==progress){
          progress=pct;
          track.forEach((v,i)=>v.style.setProperty('--fill',String(Math.min(1,Math.max(0,pct/25-i)))));
        }
        text(mode,state.mode||game.kind);text(tip,state.tip||game.tip);return
      }
      const p=state.player,stage=state.t>=35?3:(state.level||1)-1;
      if(phase!==stage){
        phase=stage;screen.dataset.phase=String(phase);
        track.forEach((v,i)=>{v.style.setProperty('--fill',i<phase?'1':'0')});
        progress=-1;bump(mode)
      }
      const ratio=Math.floor(100*(state.t-boundaries[phase])/(boundaries[phase+1]-boundaries[phase]));
      if(progress!==ratio){
        progress=ratio;track[phase].style.setProperty('--fill',String(ratio/100))
      }
      const boss=phase===3&&!state.bossDefeated;
      text(mode,boss?(state.rage?'Furie':'Boss'):state.bossDefeated?'Finale':'Niveau '+(phase+1));
      boost.hidden=false;
      const next=state.collected-state.collected%5+5;
      const current=['Jetons','Tir rapide','Double tir'][p.tier];
      const unlock=['tir rapide','double tir','Ultime'][p.tier];
      text(boost,p.boost>0?'Ultime · '+Math.ceil(p.boost)+' s':current+' '+state.collected+'/'+next);
      screen.classList.toggle('rp-boost',p.boost>0);
      cursor.style.left=(p.x/3.6).toFixed(2)+'%';
      const danger=!!state.warn&&!state.warn.failed;
      screen.classList.toggle('rp-danger',danger);
      const hint=p.boost>0?'Enchaîne les cibles !':next+' jetons = '+unlock;
      text(tip,danger?'Évite la bande rouge !':!state.started?'Glisse pour viser':boss?'Vise devant le boss':hint)
    }
    function setPaused(next){
      if(stopped||next===paused)return;
      paused=next;keys.clear();release();x=state.player.x;
      cover.hidden=!next;pause.disabled=next;
      if(next){
        cancelAnimationFrame(frame);rushSfx.reset();arcAudio.pause();
        if(!classic)scene.input(state,'cancel',x,270);
        resume.focus({preventScroll:true})
      }else{
        arcAudio.resume();last=0;prep=countdown=.9;previousCount=0;ready.hidden=false;pause.focus({preventScroll:true});
        frame=requestAnimationFrame(tick)
      }
    }
    function tick(now){
      if(stopped||paused)return;
      if(!screen.isConnected){stop();return}
      const dt=last?Math.max(0,Math.min(.066,(now-last)/1000)):0;
      last=now;
      const dir=Number(keys.has('ArrowRight')||keys.has('d'))-Number(keys.has('ArrowLeft')||keys.has('q')||keys.has('a'));
      if(dir){
        x=constrain(x+dir*400*dt);
        if(!classic&&prep<=0)scene.input(state,'move',x,270)
      }
      if(prep>0){
        prep=Math.max(0,prep-dt);
        const n=Math.min(3,Math.ceil(prep*3/countdown));
        if(n>0&&n!==previousCount){previousCount=n;text(count,String(n));cue('count',n)}
        if(prep===0){ready.hidden=true;cue('start')}
        scene.draw(state,0)
      }else{
        if(classic){
          rushEngine.step(state,dt,x);
          rushSfx.play(state)
        }else{
          elapsed+=dt;
          while(!state.done&&steps+1<=elapsed*60+1e-7){
            state.t=++steps/60;
            if(!survival)state.left=45-state.t;
            scene.step(state,1/60);
            if(!survival&&steps===2700)state.done=true
          }
          state.score=Math.min(survival?Number.MAX_SAFE_INTEGER:99990,Math.max(0,Math.round(state.score/10)*10));
        }
        arcAudio.tick(state.t,classic&&state.t>=35?4:state.level,state.mult,state.speed);
        scene.draw(state,dt);hud();
        if(state.done){if(!classic)cue(survival?'out':'finish');stop();onFinish(state);return}
      }
      frame=requestAnimationFrame(tick)
    }
    listen(pause,'click',()=>setPaused(true));
    listen(resume,'click',()=>setPaused(false));
    listen(quit,'click',()=>{stop();onExit()});
    listen(document,'visibilitychange',()=>{if(document.hidden)setPaused(true)});
    listen(window,'pagehide',()=>setPaused(true));
    listen(window,'blur',()=>setPaused(true));
    function input(e,kind){
      const r=canvas.getBoundingClientRect();
      x=Math.max(0,Math.min(360,(e.clientX-r.left)*360/Math.max(r.width,1)));
      scene.input(state,kind,x,Math.max(0,Math.min(540,(e.clientY-r.top)*540/Math.max(r.height,1))))
    }
    listen(pad,'pointerdown',e=>{
      if(paused||pointer||e.button!==0||(!classic&&prep>0))return;
      const rect=canvas.getBoundingClientRect();
      pointer={id:e.pointerId,from:e.clientX,at:e.clientX,left:rect.left,scale:360/Math.max(1,rect.width),drag:false};
      x=state.player.x;pad.setPointerCapture?.(e.pointerId);if(!classic)input(e,"down")
    });
    listen(pad,'pointermove',e=>{
      if(pointer?.id!==e.pointerId)return;
      if(!classic){input(e,"move");return}
      if(!pointer.drag&&Math.abs(e.clientX-pointer.from)<3)return;
      pointer.drag=true;
      x=constrain(x+(e.clientX-pointer.at)*pointer.scale*1.35);
      pointer.at=e.clientX
    });
    listen(pad,'pointerup',e=>{
      if(pointer?.id!==e.pointerId)return;
      if(!classic){input(e,"up");release();return}
      if(!pointer.drag){x=constrain((e.clientX-pointer.left)*pointer.scale)}
      release()
    });
    for(const name of ['pointercancel','lostpointercapture'])listen(pad,name,e=>{if(pointer?.id===e.pointerId){if(!classic)scene.input(state,"cancel",x,270);release()}});
    listen(pad,'contextmenu',e=>e.preventDefault());
    listen(window,'keydown',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey)return;
      const key=e.key.length===1?e.key.toLowerCase():e.key;
      if(paused&&key!=='Tab'&&e.target?.matches?.('select,input,textarea'))return;
      if(key==='Escape'||key==='p'){
        e.stopPropagation();e.preventDefault();if(!e.repeat)setPaused(!paused)
      }else if(key==='Tab'){
        e.preventDefault();
        if(!paused){pause.focus({preventScroll:true});return}
        // Le choix de musique peut changer les commandes visibles pendant la pause.
        const items=Array.from(cover.querySelectorAll('button,input,select,[tabindex]'))
          .filter(n=>!n.disabled&&n.tabIndex>=0&&n.getClientRects().length);
        const i=items.indexOf(document.activeElement);
        const index=i<0?0:(i+(e.shiftKey?-1:1)+items.length)%items.length;
        (items[index]||resume).focus()
      }else if(!paused&&!classic&&(key===' '||key==='ArrowUp')){
        e.preventDefault();
        if(prep<=0&&!e.repeat){scene.input(state,'down',x,220);scene.input(state,'up',x,220)}
      }else if(!paused&&['ArrowLeft','ArrowRight','q','a','d'].includes(key)){
        e.preventDefault();keys.add(key)
      }
    },true);
    listen(window,'keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
    hud();pause.focus({preventScroll:true});
    frame=requestAnimationFrame(tick);
    if(document.hidden)setPaused(true)
  }
  return {start,stop}
})();


;

// PSC · Arcade. L'accès invité ne touche ni aux comptes ni aux tables.
const pscRush=(()=>{
  let selected=arcGames[0];
  let panel='',generation=0,active=null,localBest=0,last='',sending=false;
  let shownRevision=-1;
  const profile=()=>pscSocial.arcade?.()||{};
  const contacts=()=>profile().friends||[];
  const byHandle=h=>contacts().find(p=>p.handle===h);
  // The new survival rules use separate records, including for guests.
  const wire=g=>g.wire||g.id;
  const duels=(g=selected)=>(profile().rush?.challenges||[]).filter(d=>(d.game||'rush')===wire(g));
  const pending=(g=selected)=>duels(g).filter(d=>d.incoming&&d.reply==null);
  const total=()=>arcGames.reduce((n,g)=>n+pending(g).length,0);
  // The game engines and historical records keep their original units.
  // Wallet values and rewards arrive in spendable points from the server.
  const arcadePoints=score=>Math.floor(score/10);
  const best=()=>personal(selected);
  const hero=()=>({style:storeData().style,name:member?.name||read('name')||castById.get(preset).name,look:myLook()});
  const group=(handle)=>{
    const rows=contacts().slice(),target=byHandle(handle);
    if(target)rows.unshift(...rows.splice(rows.indexOf(target),1));
    return rows.length?rows:[castById.get(31),...CAST.slice(0,7)].filter(c=>c&&c.look.face!==myLook().face).slice(0,7)
  };
  const storeData=()=>profile().shop||{balance:0,points:0,styles:[],style:'none',revision:0};
  const getGame=id=>arcGames.find(g=>g.id===id);
  const localKey=g=>g.id==='rush'?'rushLocal':'arcBest-'+wire(g);
  const personal=g=>member?.handle?(g.id==='rush'?profile().rush?.best:profile().rush?.bests?.[wire(g)])||0:Number(read(localKey(g)))||0;
  const funds=()=>profile().shop?countText(storeData().balance,'pt'):'—';
  const balanceButton=()=>'<button data-balance="'+funds()+'" class="arc-balance" data-cmd="jr:store" aria-label="Boutique · '+funds()+'">'+arcPoint+funds()+'<span>Boutique</span></button>';
  function container(name,body,aside=''){
    const el=$('#rush-root');
    el.setAttribute('aria-label',name);
    el.innerHTML='<div class="jr-wrap arc-main"><div class="jr-top"><button class="ib" data-cmd="jr:back" aria-label="Retour">'+ico('left')+'</button><h2>'+name+'</h2>'+aside+'</div><div class="jr-scroll">'+body+'</div></div>';
    el.querySelector('.jr-top button')?.focus({preventScroll:true})
  }
  function cabinet(){
    return arcGames.map(g=>{
      const n=pending(g).length,score=arcadePoints(personal(g));
      if(g.id==='jack'||g.id==='wheel'){
        const data=storeData(),playing=g.id==='jack'&&data.jack?.result==='play';
        return '<button data-cmd="jr:game:'+g.id+'" data-id="'+g.id+'" class="arc-tile" aria-label="'+g.name+'  · '+(playing?'Reprendre':'Jouer')+'">'+
          '<span class="arc-scene" aria-hidden="true">'+arcCover(g,hero())+'</span>'+
          '<span class="arc-caption"><small>Mise libre</small><strong>'+g.name+'</strong><span class="arc-funds">'+
          (member?.handle?(profile().shop?funds()+(data.balance===1?' disponible':' disponibles'):'Solde…'):'Points arcade')+'</span></span>'+
          '<span class="arc-action">'+(playing?'Reprendre':'Jouer')+' '+ico('arrow')+'</span></button>'
      }
      return '<button data-cmd="jr:game:'+g.id+'" data-id="'+g.id+'" class="arc-tile" style="--key:'+g.color+';--hue:'+g.base+'">'+
        '<span class="arc-scene">'+arcCover(g,hero())+'</span>'+
        '<span class="arc-caption"><strong>'+g.name+'</strong><small>'+(score?ico('cup')+fmt(score)+' pts':g.kind)+'</small></span>'+
        (n?'<span class="arc-flag">'+n+' défi'+(n>1?'s':'')+'</span>':'')+
        '</button>'
    }).join('')
  }
  // Private arcade wallet. The server quotes and settles every operation.
  // Integer pixel grid shared by the arcade portrait and the full office.
  function bankOffice(close=false){
    const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#${c}"/>`;
    const path=(c,d)=>`<path fill="#${c}" d="${d}"/>`;
    const group=(x,y,art,flip=1)=>`<g transform="translate(${x} ${y}) scale(${flip} 1)">${art}</g>`;
    // Keep motion in tank coordinates. Each fish turns about its centre.
    function fish(x,y,c,range,period,phase,bob){
      const tail='<g class="bc-fin">'+path(c,'M-7 0h2v1h3v2h-2v1h-3z')+'</g>';
      const body=path(c,'M-4 1h1v-2h6v1h2v1h1v2H4v1h-6V3h-2z')+box(-2,-1,2,5,'ffe4ae')+box(3,0,1,1,'132837')+box(1,3,2,2,c);
      return group(x,y,`<g class="bc-swim" style="--dx:${range}px;--period:${period}s;--phase:-${phase}s;--bob:${bob}s"><g class="bc-drift"><g class="bc-turn">${tail+body}</g></g></g>`)
    }
    const shoal=fish(23,36,'ff8027',27,12,1,1.7)+fish(27,45,'ffc142',21,9,5,1.3)+fish(104,35,'ff7834',25,13,6,2)+fish(112,46,'ffd365',27,11,8,1.6);
    const office='<image width="899" height="1750" preserveAspectRatio="none" style="image-rendering:pixelated" href="data:image/webp;base64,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"/>';
    const scene=`<svg class="bc-boss" preserveAspectRatio="xMidYMid slice" viewBox="${close?'295 115 289 289':'0 0 899 772'}" aria-hidden="true">
      ${office}
      <g transform="scale(5.6)" shape-rendering="crispEdges">${shoal}</g>
      ${close?'':`<g transform="rotate(-16 440 343)">
        <g class="bc-mouth" opacity="0">
          <path fill="#8b3020" d="M398 331Q442 342 481 330Q469 373 437 369Q411 367 398 331"/>
          <path fill="#310e09" d="M398 331Q442 343 481 330Q465 363 438 362Q414 361 398 331"/>
          <path fill="#f3c392" d="M407 335Q444 342 474 333L467 342Q440 349 412 342Z"/>
          <path fill="#be5443" d="M420 356Q440 346 457 356Q438 366 420 356"/>
          <path fill="#e67d53" d="M425 364Q440 367 458 361Q445 371 425 364"/>
        </g></g>`}
      <g class="bc-blink">
       <path fill="#9d4929" d="M372 296 Q382 269 411 282 Q396 297 372 296"/>
       <path fill="#dc7544" d="M435 276 Q449 251 474 264 Q458 279 435 276"/>
       <path fill="none" stroke="#35130e" stroke-width="4" d="M373 293 Q394 292 409 282 M436 274 Q457 273 473 262"/>
      </g></svg>`;
    return close?scene:scene+`<svg class="bc-felt" viewBox="0 772 899 978" preserveAspectRatio="none" aria-hidden="true">${office}</svg>`
  }
  // Banknotes are stacked from the bottom, so larger advances have more volume.
  function bundles(i){
    const stack=(x,y,n)=>Array.from({length:n},(_,k)=>
      `<g transform="translate(${x+k%2} ${y-7*k})">
        <path fill="#102820" d="M0 0l32 8 15-9v7L32 16 0 8Z"/>
        <path fill="#9fae7a" d="M0 0l32 8v6L0 6Z"/>
        <path stroke="#607351" stroke-width=".7" d="M0 2l32 8m-32-6 32 8"/>
        <path fill="#48705b" d="M32 8l15-9v6l-15 9Z"/>
        <path fill="#bde899" stroke="#234632" d="M0 0l15-10 32 8-15 10Z"/>
        <path fill="#497858" d="M5-1l11-6 26 6-11 6Z"/>
        <path fill="#f3b94e" d="M12 3l15-10 7 2L19 5v6l-7-2Z"/>
        <path stroke="#fff4b6" stroke-width="3" d="M15 4L30-6"/>
      </g>`).join('');
    return `<svg viewBox="0 0 120 62" aria-hidden="true"><ellipse cx="60" cy="49" rx="${i?51:29}" ry="10" fill="#130702" opacity=".65"/>${i?stack(48,30,i)+stack(14,39,i)+stack(58,45,i+1):stack(36,41,2)}</svg>`
  }
  const bankLine=lines=>lines[Math.floor(Math.random()*lines.length)];
  function bankLink(){
    return `<button class="arc-link bc-link" data-cmd="jr:bank">${bankOffice(true)}<span><b>The Bank Club</b><small>Crédit et remboursement</small></span>${ico('right')}</button>`
  }
  // The text and lip poses share one timeline. Removing the scene stops both.
  function bankSpeech(){
    const mouth=$('.bc-mouth'),bubble=$('.bc-quote');
    if(!mouth?.animate||!bubble||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let at=0;
    const poses=[];
    for(const word of bubble.querySelectorAll('span')){
      const letters=word.textContent;
      const duration=95+Math.min(10,letters.length)*29;
      word.animate([{opacity:0},{opacity:1}],{delay:at,duration:85,fill:'backwards'});
      const beats=duration>260?2:1;
      for(let i=0;i<beats;i++){
        const start=at+i*duration/beats;
        const height=i===1 ? .7 : letters.length<4 ? .62 : 1;
        poses.push([start,0,.4],[start+duration/beats*.43,1,height],[start+duration/beats*.96,0,.5]);
      }
      at+=duration+(/[,.!?…]$/.test(letters)?145:0);
    }
    if(at)mouth.animate(poses.map(([t,opacity,h])=>({offset:t/at,opacity,transform:'scaleY('+h+')'})),at);
  }
  let bankQuote=null;
  function bank(note='',quote=null){
    if(!member?.handle)return login();
    const data=storeData(),loan=data.loan,terms=profile().bank?.terms;
    panel='bank';generation++;sending=false;shownRevision=data.revision;bankQuote=quote;
    const points=n=>fmt(n)+' pts';
    const voice=note||bankLine(loan?['Alors mon reuf, tu m’as pris pour le Père Noël ?','T’as oublié ma thune ou t’as oublié mon adresse ?','Même les poissons savent combien tu me dois, gros.']:['Encore à sec, le sang ? Vas-y, choisis ta liasse.','Pose-toi, mon rhey. Combien il te manque cette fois ?','Ah, la grande mif ! T’as encore tout claqué ?']);
    const lead=`<div class="bc-quote" role="status">${voice.split(/\s+/).map(w=>'<span>'+esc(w)+'</span>').join(' ')}</div>`;
    let body;
    if(!terms)body='<button class="arc-buy" data-cmd="jr:reloadbank">Actualiser le compte</button>';
    else if(quote){
      const debt=quote.action==='borrow',n=quote.amount;
      body=`<section class="bc-box"><h3>${debt?'Confirmer le crédit':'Confirmer le remboursement'}</h3>
        <p>${debt?'Avance':'Versement'} <b>${points(n)}</b></p>
        ${debt?`<p>Frais fixes <b>+${points(quote.total-n)}</b></p>`:''}
        <p>${debt?'Total à rembourser':'Dette restante'} <b>${points(debt?quote.total:loan.left-n)}</b></p>
        <p>Nouveau solde <b>${points(data.balance+(debt?n:-n))}</b></p>
        <button class="arc-buy" data-cmd="jr:sign">${debt?'Emprunter':'Rembourser'} ${points(n)}</button>
        <button class="jr-text" data-cmd="jr:bank">Annuler</button></section>`
    }else if(loan){
      const max=Math.min(loan.left,data.balance);
      body=`<section class="bc-box"><small>Reste à rembourser</small><strong>${points(loan.left)}</strong>
        <progress max="${loan.total}" value="${loan.total-loan.left}"></progress>
        <p>Déjà remboursé <b>${fmt(loan.total-loan.left)} / ${points(loan.total)}</b></p>
        <p>Crédit + frais fixes <b>${fmt(loan.principal)} + ${points(loan.total-loan.principal)}</b></p>
        ${max?`<label for="bc-value">Remboursement libre</label><div class="bc-input"><input inputmode="decimal" id="bc-value" value="${String(max).replace('.',',')}" maxlength="12"><button class="fr-mini" data-cmd="jr:bankmax">Max</button></div>
        <button class="arc-buy" data-cmd="jr:pay">Rembourser</button>`:'<p>Le remboursement manuel sera disponible dès que ton solde sera positif.</p>'}</section>`
    }else{
      body=`<h3>Choisis ta liasse</h3><div class="bc-options">${terms.map(([n,d],i)=>`<button data-cmd="jr:borrow:${n}">${bundles(i)}<span>${points(n)}</span><small>Frais ${fmt(d-n)} · ${Math.round((d-n)*100/n)} %</small><b>${fmt(d)} à rendre</b></button>`).join('')}</div>`
    }
    container('The Bank Club',`<section class="bc">${bankOffice()}${lead}<div class="bc-desk">${body}
      <p class="bc-rule"><b>Remboursement auto · 20 % des bénéfices de jeu.</b> Un seul crédit, sans pénalité de retard. Cadeaux et bonus exclus.</p>
      <p class="bc-daily">+2 000 pts par jour, même hors ligne</p></div></section>`,`<strong class="bc-wallet" aria-label="Solde arcade">${arcPoint}${points(data.balance)}</strong>`);
    $('#rush-root .jr-wrap').classList.add('bc-room');
    bankSpeech();
    const field=$('#bc-value');
    if(field)field.oninput=()=>{
      const n=bankAmount();
      const b=$('[data-cmd="jr:pay"]');b.disabled=!n;b.textContent=n?'Rembourser '+points(n):'Montant invalide'
    }
  }
  function bankAmount(){
    const d=storeData(),raw=$('#bc-value')?.value.trim().replace(',','.')||'',n=Number(raw);
    return /^\d+(?:\.[05])?$/.test(raw)&&n>0&&n<=Math.min(d.balance,d.loan?.left)?n:0
  }
  async function settleBank(quote){
    const gen=++generation;
    block(true);
    const r=await pscSocial.rushRequest(quote?'rushBank':'social',quote||{});
    if(gen!==generation)return;
    if(!r){
      await pscSocial.rushRequest('social');
      if(gen===generation)bank('Vérifie ton solde avant de réessayer.');
      return
    }
    bank(!quote?'':quote.action==='borrow'?'Tiens, la mif. Fais pas le mort quand je t’appelle.':r.shop.loan?'Bien vu, le sang. Pour le reste, j’ai toujours ton 06.':bankLine(['Bien vu la grande mif, j’étais à deux doigts d’envoyer mes soldats.','T’es un bon, mon rhey. J’annule la visite en bas de chez toi.','Merci, le sang. Les gars étaient déjà dans l’ascenseur.']))
  }
  function hub(){
    generation++;sending=false;panel='hub';active=null;last='';
    last=cabinet();
    container('Arcade',bankLink()+'<div class="arc-grid">'+last+'</div>'+
      '<button class="arc-link" data-cmd="jr:store">'+arcPoint+'<span><b>Jetons du club</b><small>'+fmt(clubRate)+' points arcade = 1 point club</small></span>'+ico('right')+'</button>',balanceButton())
  }
  const clubRate=1000;
  let clubQuantity=null;
  function shop(note=''){
    panel='store';sending=false;generation++;clubQuantity=null;
    const data=storeData(),n=clubProgress(member),remaining=allTiers.filter(t=>!canWearChip(member,t));
    const next=remaining[0],goal=remaining.at(-1),balance=data.balance||0,has=!!member?.handle;
    const maxClub=Math.min(Math.floor(balance/clubRate),goal?Math.max(0,goal.at-n):0);
    shownRevision=data.revision;
    const buy=(item,cost,verb,disabled=false)=>'<button class="arc-buy" data-cmd="jr:buy:'+item+'" '+(disabled?'disabled':'')+'>'+verb+(cost?' · '+cost+' pts':'')+'</button>';
    const controls=maxClub?`
      <div class="arc-step">
        <button data-cmd="jr:quantity:less" aria-label="Retirer un point club">−</button>
        <label><input id="cp-qty" aria-label="Nombre de points club" type="text" inputmode="numeric" enterkeyhint="done" maxlength="4" autocomplete="off" value="1"><span>point club</span></label>
        <button data-cmd="jr:quantity:more" aria-label="Ajouter un point club">+</button>
        <button data-cmd="jr:quantity:max" aria-label="Maximum de points club">Max</button>
      </div>
      <p class="arc-total" id="cp-info" aria-live="polite"></p>
      <button class="arc-buy" data-cmd="jr:quantity:validate" aria-describedby="cp-info" disabled>Acheter</button>`:
      '<p class="arc-short">Encore '+countText(clubRate-balance,'point')+' arcade pour un point club.</p>';
    container('Boutique',
      '<div class="arc-wallet">'+
      '<div class="jr-msg" role="status">'+esc(note)+'</div>'+
      '<div class="arc-level"><b>'+countText(n,'point')+' club</b><span>'+(next?tierRemaining(member,next)+' · '+next.name:'Collection complète')+'</span></div>'+
      '<progress max="1" value="'+(next?tierRatio(member,next):1)+'" aria-label="Progression du club"></progress>'+
      '<p>1 point club = 1 victoire au poker ou '+fmt(clubRate)+' points arcade.</p>'+
      medalCases(true)+
      (has?(next&&goal.at>n?controls:''):'<button class="arc-buy" data-cmd="jr:friends">Se connecter</button>')+
      '</div>'+
      '<h3>Badges d’avatar</h3><p class="arc-rule">Tes amis les voient dans les jeux et les classements de l’arcade.</p>'+
      arcStyles.map(item=>{
        const mine=data.styles.includes(item.id),active=data.style===item.id;
        return '<div class="arc-item">'+arcPortrait({...hero(),style:item.id})+'<b>'+item.name+'</b>'+
          buy(active?'none':item.id,mine?0:item.cost,active?'Retirer':mine?'Porter':'Acheter',!has||(!mine&&balance<item.cost))+'</div>'
      }).join('')+'<p class="arc-rule">Les achats ne modifient ni les piles de poker ni le classement des victoires.</p>',
      '<strong class="arc-sum" aria-label="Solde arcade · '+funds()+'">'+arcPoint+funds()+'</strong>');
    if(!has||!maxClub||!next)return;
    const field=$('#cp-qty'),info=$('#cp-info');
    const control=action=>$('#rush-root [data-cmd="jr:quantity:'+action+'"]');
    const readQuantity=()=>/^[0-9]+$/.test(field.value.trim())?Number(field.value):0;
    function draw(){
      const count=readQuantity(),valid=count>=1&&count<=maxClub&&Number.isSafeInteger(count);
      field.nextElementSibling.textContent=count===1?'point club':'points club';
      control('less').disabled=count<=1;
      control('more').disabled=count>=maxClub;
      control('max').disabled=count===maxClub;
      const cta=control('validate'),cost=count*clubRate;
      cta.disabled=!valid;
      cta.textContent=valid?'Acheter pour '+fmt(cost)+' pts arcade':'Acheter';
      info.textContent=valid?'Solde après achat · '+countText(balance-cost,'pt')+' arcade':
          count>maxClub?'Maximum de '+countText(maxClub,'point')+' club.':'Choisis une quantité.'
    }
    field.onfocus=()=>field.select();
    field.oninput=()=>{if(!sending){msg('');draw()}};
    field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();field.blur()}};
    clubQuantity=action=>{
      const q=readQuantity();
      if(action==='validate'){
        if(q>0&&q<=maxClub&&Number.isSafeInteger(q))purchase('point',q);
        return
      }
      field.value=String(action==='max'?maxClub:Math.min(maxClub,Math.max(1,q+(action==='more'?1:-1))));
      msg('');draw()
    };
    draw()
  }
  async function purchase(item,quantity=1){
    if(!member?.handle||panel!=='store'||sending)return;
    const gen=++generation,revision=shownRevision,old=clubProgress(member);
    const args=item==='point'?{item,revision,price:clubRate,quantity}:{item,revision};
    block(true);msg('En cours…');
    const input=$('#cp-qty');if(input)input.disabled=true;
    const r=await pscSocial.rushRequest('rushShop',args);
    if(gen!==generation)return;
    if(!r?.shop){
      const fresh=await pscSocial.rushRequest('social');
      if(gen===generation)shop(fresh?.shop?'Solde actualisé. Vérifie-le avant de réessayer.':'Connexion indisponible. Vérifie ton solde avant de réessayer.');
      return
    }
    shop(item==='point'?'+'+countText(quantity,'point')+' club · −'+fmt(quantity*clubRate)+' pts arcade':item==='none'?'Badge retiré.':'Badge équipé !');
    const unlocked=allTiers.filter(t=>old<t.at&&earnedChip(member,t)&&!chipGift({gift:member?.gift,parrain:member?.parrain,arcPoints:old},t)).pop();
    if(item==='point'&&unlocked)celebrateLegend(unlocked)
  }

  function button(){
    const n=total();
    return `<button class="jr-entry" data-cmd="arcade"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5 5h14v2h2v3h1v3h1v7h-5v-2h-2v-2H8v2H6v2H1v-7h1v-3h1V7h2zm1 3v2H4v2h2v2h2v-2h2v-2H8V8zm11 0v2h2V8zm-3 3v2h2v-2z"/></svg>Arcade <b>6 jeux</b><i ${n?'':'hidden'}>${n}</i></button>`
  }
  function update(){
    const badge=$('.jr-entry i');
    const n=total();
    if(badge){badge.hidden=!n;badge.textContent=n}
    if(sheet!=='rush'||sending)return;
    if(panel==='wheel'){pscWheel.sync();return}
    if(panel==='jack'){pscJack.sync();return}
    if(panel==='bank'&&(shownRevision!==storeData().revision||(!$('.bc-options')&&!$('.bc-box')&&profile().bank)))bank('Compte actualisé.');
    if(panel==='intro')list();
    if(panel==='hub'){
      const grid=$('.arc-grid'),balance=$('.arc-balance');
      if(grid){
        const tiles=cabinet();
        if(tiles.replace(/pscAce[0-9]+/g,'pscAce')!==last.replace(/pscAce[0-9]+/g,'pscAce')){last=tiles;grid.innerHTML=tiles}
      }
      if(balance&&balance.dataset.balance!==funds())balance.outerHTML=balanceButton();
    }
    if(panel==='store'&&storeData().revision!==shownRevision&&$('.arc-wallet')){
      const top=$('.jr-scroll').scrollTop;shop();$('.jr-scroll').scrollTop=top
    }
  }
  function layout(result,heading,info,body){
    const others=selected.friends?group(active?.challenge?.handle):[],me=hero();
    $('#rush-root').setAttribute('aria-label',selected.name);
    const headingArt=selected.name.split(' ');
    $('#rush-root').innerHTML=`<div class="jr-wrap">
      <div class="jr-top"><button class="ib" data-cmd="jr:back" aria-label="Retour">${ico('left')}</button><span>${result?selected.name:"PSC · ARCADE"}</span><strong aria-label="Record personnel">${ico('cup')} ${fmt(arcadePoints(best()))}</strong></div>
      <div class="jr-scroll"><div style="--hue:${selected.base};--key:${selected.color}" data-id="${selected.id}" class="jr-art${result?' jr-result':''}"><i></i>
        <h2>${result?fmt(arcadePoints(active.score))+' <em>pts</em>':selected.id==='rush'?'ALL-<em>IN</em>':headingArt[0]+' <em>'+headingArt[1]+'</em>'}</h2>
        ${selected.friends?`<div class="jr-cast" aria-hidden="true"><span>${arcPortrait(others[0])}</span><span>${arcPortrait(me)}</span><span>${arcPortrait(others[1]||CAST.find(c=>c.look.face!==others[0].look.face&&c.look.face!==me.look.face))}</span></div>`:`<div class="jr-emblem" aria-hidden="true">${arcCover(selected,me)}</div>`}</div>
      <div class="jr-intro"><b>${heading}</b><p>${info}</p></div>
      ${body}<div class="jr-msg" role="status"></div><div class="jr-list"></div></div></div>`;
    $('#rush-root .jr-top button')?.focus({preventScroll:true});
  }
  function row(p,note,label,cmd){
    return `<button class="jr-row" ${cmd?'data-cmd="jr:'+esc(cmd)+'"':'disabled'}>${arcPortrait(p)}<span><b>${esc(p.name)}</b><small>${esc(note)}</small></span><strong>${label}</strong></button>`
  }
  function list(){
    const node=$('#rush-root .jr-list');if(!node)return;
    const c=contacts(),playing=pending(),hist=duels().filter(v=>!v.incoming||v.reply!=null);
    const recordOf=p=>arcadePoints(selected.id==='rush'?p.rushBest||0:p.bests?.[wire(selected)]||0);
    const html=(playing.length?'<h3>À toi de faire mieux 🏆</h3>'+playing.map(d=>{
      const f=byHandle(d.handle);return f?row(f,fmt(arcadePoints(d.score))+' pts à battre','Relever','duel:'+d.id):''
    }).join(''):'')+
    (hist.length?'<h3>Mes défis</h3>'+hist.slice(0,8).map(d=>{
      const f=byHandle(d.handle),mine=arcadePoints(d.incoming?d.reply:d.score),other=d.incoming?d.score:d.reply;
      const theirs=other==null?null:arcadePoints(other);
      return f?row(f,theirs==null?fmt(mine)+' pts envoyés':fmt(mine)+' à '+fmt(theirs),theirs==null?'En attente':mine>theirs?'Victoire':mine===theirs?'Égalité':'Défaite'):''
    }).join(''):'')+
    (c.length?'<h3>Records des amis</h3>'+[...c].sort((a,b)=>recordOf(b)-recordOf(a)).map(p=>row(p,'@'+p.handle,fmt(recordOf(p))+' pts')).join(''):`<p>${member?.handle?'Ajoute tes amis pour les retrouver dans le jeu.':'En invité, ton record reste sur cet appareil.'}</p><button class="jr-text" data-cmd="jr:friends">${member?.handle?'Ajouter des amis':'Jouer avec mes amis'}</button>`);
    if(html.replace(/pscAce[0-9]+/g,'pscAce')!==last.replace(/pscAce[0-9]+/g,'pscAce')){node.innerHTML=html;last=html}
    const record=$('#rush-root .jr-top strong');
    if(record)record.innerHTML=ico('cup')+' '+fmt(arcadePoints(best()))
  }
  function login(){
    generation++;hide();if(member?.handle)socialCommand('friends');else clubCommand(member?'keys':'login')
  }
  function blackjack(){
    generation++;panel='jack';sending=false;active=null;
    pscJack.start({onExit:hub,onLogin:login})
  }
  function intro(){
    generation++;sending=false;panel='intro';active=null;last='';
    localBest=personal(selected);
    layout(false,selected.id==='break'?'Survie · Une seule vie':'45 secondes · '+selected.kind,selected.help,
      '<button class="jr-play" data-cmd="jr:play">Jouer '+ico('arrow')+'</button>');
    list()
  }
  let direct=false;
  function open(store=false){
    if(mode!=='home'||state||sheet)return;
    sheet='rush';root.inert=true;layer.hidden=false;
    layer.innerHTML='<div id="rush-root" role="dialog" aria-modal="true" aria-label="Arcade"></div>';
    direct=store;if(store)shop();else hub();
    if(member?.handle&&!profile().rush)pscSocial.rushRequest('social')
  }
  function back(){
    if(panel==='game')return;
    if(panel==='wheel'){pscWheel.back();return}
    if(panel==='store'&&direct){direct=false;generation++;panel='';hide();$('.home-store')?.focus();return}
    if(panel==='jack'){pscJack.back();return}
    if(panel==='result'){intro();return}
    if(panel==='intro'||panel==='store'||panel==='bank'){hub();return}
    generation++;panel='';hide();pscSocial.homeGifts?.();$('.jr-entry')?.focus({preventScroll:true})
  }
  const msg=s=>{const el=$('#rush-root .jr-msg');if(el)el.textContent=s};
  function block(v){sending=v;document.querySelectorAll('#rush-root [data-cmd^="jr:"]:not([data-cmd="jr:back"])').forEach(b=>b.disabled=v)}
  async function begin(id,solo=false){
    const challenge=id?pending().find(c=>c.id===id):null;
    if(id&&!challenge){msg('Ce défi a déjà été joué.');return}
    if(selected.id==='jack'||selected.id==='wheel')return;
    const gen=++generation;
    let run=null;
    if(member?.handle&&!solo){
      block(true);msg('Préparation du parcours…');
      const data=await pscSocial.rushRequest('rushStart',{game:wire(selected),...(challenge?{challengeId:id}:{})});
      if(gen!==generation)return;
      block(false);
      if(!data?.run||(data.run.game||'rush')!==wire(selected)){
        msg('Parcours indisponible. Réessaie ou joue hors classement.');
        if(!$('#rush-root [data-cmd="jr:solo"]'))$('.jr-msg')?.insertAdjacentHTML('afterend','<button class="jr-text" data-cmd="jr:solo">Partie libre</button>');
        return
      }
      run=data.run
    }
    active={challenge,run,before:best(),saved:false,sent:new Set()};
    panel='game';
    rushPlay.start({game:selected,seed:run?.seed??parseInt(random(4),16),hero:hero(),friends:selected.friends?group(challenge?.handle):[],onExit:intro,
      onFinish:s=>{
        if(gen!==generation)return;
        active.score=s.score;active.frames=selected.id==='break'?Math.round(s.t*60):undefined;active.summary=s.summary;active.dodges=s.dodges;active.kills=s.kills;active.piles=s.collected;active.boss=s.bossDefeated;
        if(!member?.handle){localBest=Math.max(localBest,s.score);save(localKey(selected),String(localBest))}
        panel='result';result();if(run)finish()
      }})
  }
  function result(){
    const a=active,d=a.challenge,opponent=d&&byHandle(d.handle);
    const score=arcadePoints(a.score),target=d&&arcadePoints(d.score);
    const summary=d?(score===target?'Égalité':score>target?'Défi remporté !':'Bien tenté !'):(score>arcadePoints(a.before)?'Nouveau record !':a.boss?'Boss battu !':selected.id==='break'?'Bille perdue':'Manche terminée');
    const note=(opponent?esc(opponent.name)+' · '+fmt(target)+' pts à battre<br>':'')+(selected.id==='rush'?fmt(a.kills)+' adversaires · '+fmt(a.dodges||0)+' esquives'+(a.boss?' · Boss battu':''):esc(a.summary||''));
    const social=!!member?.handle;
    layout(true,summary,note+(a.saved?'<span class="arc-earned">'+arcPoint+'+'+countText(a.earned,'point')+' arcade'+(a.collected?' · Banque −'+fmt(a.collected):'')+' · Solde '+funds()+'</span>':''),'<button class="jr-play" data-cmd="jr:play">Rejouer '+ico('arrow')+'</button>'+
      (!social||!contacts().length?'<button class="jr-text" data-cmd="jr:friends">'+(social?'Ajouter un ami':'Se connecter pour défier ses amis')+'</button>':''));
    if(social&&!a.run)msg('Partie libre · Hors classement')
  }
  function choices(){
    const node=$('#rush-root .jr-list'),a=active;
    if(!node||!a.saved||!contacts().length)return;
    node.innerHTML='<h3>À toi de faire mieux 🏆</h3><p>Envoie ton score à un ami. Il aura 7 jours pour jouer le même parcours.</p>'+
      group(a.challenge?.handle).map(p=>{
        const done=a.sent.has(p.handle),waiting=duels().some(d=>!d.incoming&&d.handle===p.handle&&d.reply==null);
        return row(p,'@'+p.handle,done?'Envoyé ✓':waiting?'En attente':a.challenge?.handle===p.handle?'Revanche':'Défier',done||waiting?'':'send:'+p.handle)
      }).join('')
  }
  async function finish(){
    const gen=generation,a=active;
    msg('Enregistrement du score…');block(true);
    const r=await pscSocial.rushRequest('rushFinish',{game:wire(selected),score:a.score,frames:a.frames,runId:a.run.id});
    if(gen!==generation)return;
    block(false);
    if(!r?.rush){
      msg('Score non enregistré.');
      $('.jr-list').innerHTML='<button class="jr-text" data-cmd="jr:retry">Réessayer</button>';
      return
    }
    a.saved=true;a.collected=r.collected||0;a.earned=r.earned||0;result();choices()
  }
  async function sendDuel(handle){
    const gen=generation,a=active;
    if(!a?.saved||!byHandle(handle)||a.sent.has(handle))return;
    block(true);msg('Envoi du défi…');
    const r=await pscSocial.rushRequest('rushChallenge',{game:wire(selected),runId:a.run.id,handle});
    if(gen!==generation)return;
    block(false);
    if(r?.rush){a.sent.add(handle);msg('Défi envoyé à '+(byHandle(handle)?.name||handle)+' 🏆')}
    else msg('Envoi impossible. Réessaie.');
    choices()
  }
  function command(cmd){
    if(cmd==='boutique'){open(true);return true}
    if(cmd==='arcade'){open();return true}
    if(!cmd.startsWith('jr:'))return false;
    const [,op,arg]=cmd.split(':');
    if(sheet!=='rush')return true;
    if(op==='back'){back();return true}
    if(sending)return true;
    if(op==='bank'){bank();return true}
    if(panel==='bank'){
      const d=storeData(),n=bankAmount();
      if(op==='reloadbank')settleBank();
      if(op==='bankmax'&&d.loan){const el=$('#bc-value');el.value=String(Math.min(d.balance,d.loan.left)).replace('.',',');el.oninput()}
      if(op==='borrow'&&!d.loan){
        const row=profile().bank?.terms.find(a=>a[0]===Number(arg));
        if(row)bank('Lis bien, mon rhey. Après, viens pas me dire « je savais pas ».',{action:'borrow',amount:row[0],total:row[1],revision:d.revision})
      }
      if(op==='pay'&&n)bank('Ah, t’as retrouvé mon numéro ! On recompte ?',{action:'repay',amount:n,revision:d.revision});
      if(op==='sign'&&bankQuote)settleBank(bankQuote);
      return true
    }
    if(op==='quantity'&&panel==='store'){clubQuantity?.(arg);return true}
    if(op==='game'&&getGame(arg)){selected=getGame(arg);if(arg==='jack')blackjack();else if(arg==='wheel'){generation++;panel='wheel';pscWheel.start({onExit:hub,onLogin:login})}else intro()}
    if(op==='store'){shop();if(member?.handle&&!profile().shop)pscSocial.rushRequest('social')}
    if(op==='buy')purchase(arg);
    if(op==='play'||op==='solo')begin(null,op==='solo');
    if(op==='retry')finish();
    if(op==='duel')begin(arg);
    if(op==='send')sendDuel(arg);
    if(op==='friends')login()
    return true
  }
  return {button,update,command,back}
})();


;

// PSC · Le volet vit hors de la table. Une nouvelle donne ne remplace ni
// le champ de saisie, ni le clavier. Les messages ne sont pas stockés en local.
const tableChat=(()=>{
  let room='',rows=[],ready=false,unread=0,draft='',sending=null,retry=null;
  let panel=null,strip=null,previousTurn=false;
  const previews=new Map(),lifetime=15000,exitTime=360;
  const reactions=[['😂','Mort de rire'],['🤡','Le clown'],['🫣','Je ne regarde pas'],['🍆','Aubergine']];
  // Touches directes dans le salon et à la table. Pas d'ouverture du volet
  // et pas de focus sur le champ de saisie, même avec un brouillon en cours.
  function shortcuts(){
    if(!current())return '';
    const keys=reactions.map(([glyph,title],i)=>'<button type="button" data-cmd="react-'+i+'" aria-label="Réagir · '+title+'"'+(sending?' disabled':'')+'><span aria-hidden="true">'+glyph+'</span></button>');
    return '<div class="quick-reactions" role="group" aria-label="Réactions rapides"><div>'+keys.slice(0,2).join('')+'</div><div>'+keys.slice(2).join('')+'</div></div>'
  }
  function react(cmd){
    if(!/^react-[0-3]$/.test(cmd))return false;
    if(!current()||panel||sheet||sending)return true;
    if(room!==state.code)sync(state.chat||[]);
    sendText(reactions[Number(cmd.slice(-1))][0],true);
    return true
  }
  const reaction=text=>reactions.some(([value])=>value===text);
  const own=m=>m.mine??(m.seat===state?.me);
  const badge=()=>unread>9?'9+':String(unread||'');
  const current=()=>state?.code&&['lobby','table'].includes(mode);
  const trigger=()=>document.querySelector('.talk-toggle');
  const icon='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.5h8a5 5 0 0 1 5 5V13a5 5 0 0 1-5 5h-5l-6 3.2.6-4A5 5 0 0 1 3 13V8.5a5 5 0 0 1 5-5Z"/><path stroke-width="2.8" d="M8 11h.01M12 11h.01M16 11h.01"/></svg>';
  function label(){
    return unread?'Chat de la table · '+unread+' message'+(unread>1?'s non lus':' non lu'):'Chat de la table'
  }
  function button(){
    return '<button type="button" class="talk-toggle ib" data-cmd="chat" aria-haspopup="dialog" aria-expanded="'+!!panel+'" aria-label="'+label()+'">'+icon+'<b aria-hidden="true">'+badge()+'</b></button>'
  }
  function refreshBadge(){
    const b=trigger();
    if(!b)return;
    b.setAttribute('aria-label',label());b.setAttribute('aria-expanded',String(!!panel));
    const n=b.querySelector('b');
    if(n)n.textContent=badge()
  }
  // Cherche de la place à gauche en partant du bouton. En paysage, le
  // siège du bas ou les mises peuvent occuper une partie de cet espace.
  function positionStrip(host){
    const area=host.getBoundingClientRect?.();
    if(!area)return;
    delete strip.dataset.compact;
    const button=trigger()?.getBoundingClientRect?.();
    if(!button)return;
    const style=window.getComputedStyle(strip);
    const row=parseFloat(style.getPropertyValue('--talk-row')),compactRow=parseFloat(style.getPropertyValue('--talk-compact-row'));
    const gap=parseFloat(style.getPropertyValue('--talk-gap'));
    const left=button.left,maxWidth=Math.min(area.width*.30,180),minWidth=Math.min(58,maxWidth),clearance=6;
    const pieces=host.querySelectorAll('.op .portrait,.op .pair,.op .dealer,.op .seat,.op .wager,.hero .pair,.hero .dealer,.hero .myseat,.commons,.outcome,.pot,.drop .stake');
    const nearby=Array.from(pieces,el=>el.getBoundingClientRect()).filter(box=>
      box.width&&box.height&&box.right>left&&box.left<left+maxWidth+clearance
    );
    const anchor=button.top-clearance;
    const candidates=[anchor,...nearby.map(box=>box.top-clearance)].filter(y=>y<=anchor).sort((a,b)=>b-a);
    const available=(top,bottom,pad)=>Math.min(maxWidth,...nearby.filter(box=>
      box.top-pad<bottom&&box.bottom+pad>top
    ).map(box=>box.left-left-pad));
    function show(bottom,width,rows){
      strip.dataset.rows=rows;
      strip.style.setProperty('--talk-width',Math.floor(width)+'px');
      strip.style.setProperty('--talk-bottom',Math.ceil(area.bottom-bottom)+'px');
      strip.hidden=false
    }
    for(const bottom of candidates){
      if(bottom-row<area.top+area.height*.43)break;
      const width=available(bottom-row,bottom,clearance);
      if(width<minWidth)continue;
      const doubled=area.height>=480?available(bottom-row*2-gap,bottom,clearance):0;
      const two=doubled>=Math.min(100,maxWidth);
      show(bottom,two?doubled:width,two?'2':'1');
      return
    }
    // Une ligne garde le message à portée du pouce entre le siège et l’icône.
    const compactPad=2,beforeButton=button.top-compactPad;
    for(const bottom of [beforeButton,area.bottom-button.height-compactPad]){
      const width=available(bottom-compactRow,bottom,compactPad);
      if(width<minWidth)continue;
      strip.dataset.compact=bottom>beforeButton?'lowered':'true';
      show(bottom,width,'1');
      return
    }
    strip.hidden=true
  }
  // Les nouveaux rendus réutilisent les mêmes bulles et leurs minuteurs.
  function attachStrip(){
    if(!strip)return;
    const now=Date.now();
    for(const [id,item] of previews)if(item.expires<=now)forget(id);
    if(!strip)return;
    const host=document.querySelector(mode==='table'?'.table .play':'.lobby header');
    if(!host||strip.parentNode===host)return;
    host.appendChild(strip);
    if(mode==='table')positionStrip(host);
    else{strip.hidden=false;strip.scrollLeft=strip.scrollWidth}
  }
  window.addEventListener?.('resize',()=>{
    if(mode==='table'&&strip?.parentNode)positionStrip(strip.parentNode)
  });
  function forget(id){
    const item=previews.get(id);
    if(!item)return;
    clearTimeout(item.timer);
    item.node.remove();previews.delete(id);
    if(!previews.size){strip?.remove();strip=null}
  }
  function peek(m){
    const remaining=Math.min(lifetime,m.at+lifetime-Date.now()-offset);
    if(!Number.isFinite(remaining)||remaining<=exitTime||previews.has(m.id))return;
    if(!strip){
      strip=document.createElement('section');
      strip.className='talk-strip';
      strip.setAttribute('aria-label','Messages récents de la table');
      strip.setAttribute('aria-live','polite');
      strip.setAttribute('aria-relevant','additions');
      strip.inert=!!panel
    }
    const mine=own(m),name=mine?'Toi':m.name;
    const face=m.seat>=0&&state.looks?.[m.seat]?avatar(m.seat):'';
    const node=document.createElement('button');
    node.setAttribute('type','button');
    node.setAttribute('data-cmd','chat');
    node.setAttribute('aria-label',name+' · '+m.text+' · Ouvrir le chat');
    node.className='talk-flash entering'+(mine?' is-mine':'')+(reaction(m.text)?' is-emoji':'');
    node.onanimationend=e=>{if(e.animationName==='talkPop')node.classList.remove('entering')};
    node.innerHTML=face+'<b dir="auto">'+esc(name)+'</b><span dir="auto">'+esc(m.text)+'</span>';
    strip.appendChild(node);
    const item={node,expires:Date.now()+remaining};
    previews.set(m.id,item);
    if(previews.size>16)forget(previews.keys().next().value);
    item.timer=setTimeout(()=>{
      if(Date.now()>=item.expires)return forget(m.id);
      node.classList.add('leaving');
      item.timer=setTimeout(()=>forget(m.id),item.expires-Date.now())
    },remaining-exitTime)
  }
  function details(m){
    const mine=own(m),who=mine?'Toi':m.name;
    return '<li class="'+(mine?'mine ':'')+(reaction(m.text)?'emoji':'')+'"><span dir="auto">'+esc(who)+'</span><p dir="auto">'+esc(m.text)+'</p></li>'
  }
  function paint(scroll=false){
    if(!panel)return;
    const messages=panel.querySelector('ol');
    const stick=scroll||messages.scrollHeight-messages.clientHeight-messages.scrollTop<35;
    const distance=messages.scrollHeight-messages.scrollTop;
    messages.innerHTML=rows.length?rows.map(details).join(''):'<li class="talk-empty">Qui bluffe à cette table ?</li>';
    messages.scrollTop=stick?messages.scrollHeight:messages.scrollHeight-distance
  }
  function tick(seconds){
    attachStrip();
    if(!panel)return;
    const turn=state?.game?.actor===state?.me&&mode==='table';
    const action=panel.querySelector('.talk-turn');
    action.hidden=!turn;
    if(turn){
      const n=seconds??Math.max(0,Math.ceil((state.deadline-Date.now()-offset)/1000));
      const text='À toi de jouer'+(n>0?' · '+n+' s':'');
      if(text!==action.textContent)action.textContent=text;
    }
    if(turn!==previousTurn)panel.classList.toggle('has-turn',turn);
    previousTurn=turn
  }
  function sync(batch){
    if(!current())return stop();
    if(room!==state.code){stop();room=state.code}
    tick();
    if(!Array.isArray(batch))return;
    const known=new Set(rows.map(m=>m.id)),last=rows.at(-1)?.at||0;
    // Une réponse de synchronisation peut arriver après l’envoi suivant.
    const delta=batch.filter(m=>m&&typeof m.id==='string'&&typeof m.text==='string'&&m.at>=last&&!known.has(m.id));
    if(delta.length){
      rows=rows.concat(delta).slice(-16);
      if(panel)paint();
      if(ready){
        if(!panel)unread+=delta.filter(m=>!own(m)).length;
        for(const m of delta)peek(m);
        attachStrip();
        if(mode==='lobby'&&strip)strip.scrollLeft=strip.scrollWidth
      }
    }
    ready=true;refreshBadge()
  }
  function size(){
    if(!panel)return;
    const view=window.visualViewport;
    if(!view||view.scale!==1)return;
    panel.style.setProperty('--chat-h',view.height+'px');
    panel.style.setProperty('--chat-y',view.offsetTop+'px')
  }
  function collapse(focus=true){
    if(!panel)return;
    draft=panel.querySelector('input').value;
    window.visualViewport?.removeEventListener('resize',size);
    window.visualViewport?.removeEventListener('scroll',size);
    panel.remove();panel=null;previousTurn=false;refreshBadge();
    if(strip)strip.inert=false;
    if(focus)trigger()?.focus({preventScroll:true})
  }
  function stop(){
    collapse(false);
    for(const id of previews.keys())forget(id);
    room='';rows=[];ready=false;unread=0;draft='';sending=null;retry=null
  }
  function progress(error=''){
    for(const b of document.querySelectorAll?.('.quick-reactions button')||[]){
      b.disabled=!!sending;
      b.classList.toggle('pending',!!sending&&reactions[Number(b.dataset.cmd.slice(-1))]?.[0]===sending.text)
    }
    if(!panel)return;
    const msg=panel.querySelector('.talk-notice');
    msg.textContent=error||(sending?'Envoi…':'');
    for(const button of panel.querySelectorAll('form button'))button.disabled=!!sending
  }
  async function sendText(raw,emote=false){
    const text=raw.trim();
    if(!current()||!text||sending||room!==state.code)return;
    if(text.length>180)return progress('180 caractères maximum.');
    const packet=retry?.text===text?retry:{op:'chat',code:room,token,text,nonce:random(12)};
    sending=packet;progress();
    let error='';
    try{
      const answer=await request(packet);
      if(sending!==packet||room!==state?.code)return;
      if(answer?.error){error=answer.error;retry=null;return}
      if(!Array.isArray(answer?.chat))throw Error('Chat');
      retry=null;
      if(!emote){
        const field=panel?.querySelector('input');
        if(field?.value===raw)field.value='';
        if(draft===raw)draft=''
      }
      sync(answer.chat);
      if(panel)panel.querySelector('ol').scrollTop=panel.querySelector('ol').scrollHeight
    }catch{
      if(sending!==packet)return;
      retry=packet;error='Connexion interrompue. Réessaie.'
    }finally{
      if(sending===packet){
        sending=null;progress(error);
        if(error&&!panel)toast(error)
      }
    }
  }
  function open(){
    if(!current()||sheet)return;
    if(panel)return collapse();
    if(room!==state.code)sync(state.chat||[]);
    unread=0;if(strip)strip.inert=true;
    panel=document.createElement('div');panel.className='talk-wrap';
    panel.innerHTML='<section role="dialog" aria-label="Chat de la table" class="talk-panel">'+
      '<div class="talk-head"><h2>Chat de la table</h2><button class="talk-turn" hidden></button><button class="talk-close" aria-label="Fermer le chat">'+ico('close')+'</button></div>'+
      '<ol role="log" aria-label="Messages de cette table" aria-live="polite"></ol>'+
      '<form autocomplete="off"><div class="talk-react">'+reactions.map(([emoji,title])=>'<button type="button" data-reaction="'+emoji+'" aria-label="Envoyer '+title+'">'+emoji+'</button>').join('')+'<span class="talk-notice" role="status"></span></div>'+
      '<div class="talk-compose"><input aria-label="Ton message" placeholder="Écris à la table…" maxlength="180" enterkeyhint="send" autocomplete="off"><button type="submit" aria-label="Envoyer le message"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button></div></form></section>';
    document.body.appendChild(panel);
    const field=panel.querySelector('input');field.value=draft;
    panel.querySelector('form').onsubmit=e=>{e.preventDefault();sendText(field.value);field.focus({preventScroll:true})};
    panel.onmousedown=e=>{if(e.target.closest('form button'))e.preventDefault()};
    panel.onclick=e=>{
      e.stopPropagation();
      if(e.target===panel||e.target.closest('.talk-close,.talk-turn'))return collapse();
      const reaction=e.target.closest('[data-reaction]');if(reaction)sendText(reaction.dataset.reaction,true)
    };
    panel.onkeydown=e=>{
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();collapse()}
      if(e.key==='Tab'){
        const targets=panel.querySelectorAll('button:not([hidden]):not(:disabled),input');
        if(e.shiftKey&&e.target===targets[0]){e.preventDefault();targets[targets.length-1].focus()}
        else if(!e.shiftKey&&e.target===targets[targets.length-1]){e.preventDefault();targets[0].focus()}
      }
    };
    window.visualViewport?.addEventListener('resize',size);
    window.visualViewport?.addEventListener('scroll',size);
    size();tick();progress();paint(true);refreshBadge();
    field.focus({preventScroll:true})
  }
  return {button,sync,stop,open,tick,shortcuts,react}
})();
function quickReactions(){return tableChat.shortcuts()}
function chatButton(){return tableChat.button()}
function chatSync(rows){tableChat.sync(rows)}
function chatStop(){tableChat.stop()}
function chatCommand(cmd){if(cmd!=='chat')return tableChat.react(cmd);tableChat.open();return true}
function chatTick(t){tableChat.tick(t)}


;

// PSC · accès à la version installable et mise à jour sans redémarrage en jeu.
const pscDevice=(()=>{
  const standalone=()=>window.navigator?.standalone===true||window.matchMedia?.('(display-mode: standalone)')?.matches===true;
  const mobileApp=typeof PSC_REMOTE==='string';
  const address='https://noframestudiopro.github.io/poker-social-club/';
  const apple=()=>/iPhone|iPad|iPod/.test(window.navigator?.userAgent||'')||(window.navigator?.platform==='MacIntel'&&window.navigator.maxTouchPoints>1);
  const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>';
  const shareIcon='<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v13M7 7l5-5 5 5m-2 2h5v12H4V9h5"/></svg>';
  let savedPrompt=null,available=false;
  const label=()=>available?'Mettre à jour':mobileApp?'Installer PSC':'Appli mobile';
  function button(){
    if(!available&&mobileApp&&standalone())return '';
    return `<button type="button" class="psc-add" data-cmd="psc-install" aria-label="${label()}">${icon}${label()}</button>`
  }
  function refresh(){
    const zone=document.querySelector('.home .install-zone');
    if(zone)zone.innerHTML=button()
  }
  function guide(){
    const ios=apple(),android=/Android/i.test(window.navigator?.userAgent||'');
    const onIOS=`<div class="psc-step"><b>iPhone</b><span>Dans Safari, touche <strong>${shareIcon} Partager</strong>, puis <strong>Sur l’écran d’accueil</strong>. Active « Ouvrir comme app web » si proposé, puis touche <strong>Ajouter</strong>.</span></div>`;
    const onAndroid=`<div class="psc-step"><b>Android</b><span>Dans Chrome, ouvre le menu <strong>⋮</strong> puis choisis <strong>Installer l’application</strong> ou <strong>Ajouter à l’écran d’accueil</strong>, puis <strong>Installer</strong>.</span></div>`;
    if(!mobileApp){
      const old=!!member&&!member.handle;
      show(`<div class="install-sheet"><h2 id="dialog-title">PSC sur ton téléphone</h2>
      <p>${old?'Pour conserver tes résultats, choisis d’abord un identifiant.':member?'Connecte-toi avec ton identifiant PSC pour retrouver tes résultats et tes avatars.':'Ouvre le lien sur ton téléphone puis touche « Installer PSC ».'}</p>
      ${old?'<button class="primary" data-cmd="keys">Choisir mon identifiant</button>':''}
      <a class="${old?'secondary':'primary'}" target="_blank" rel="noopener noreferrer" href="${address}">${icon} Ouvrir l’appli</a>
      <button class="text-btn" data-cmd="psc-copy">Copier le lien</button></div>`,'install');
      return
    }
    const desktop=!ios&&!android;
    show(`<div class="install-sheet"><h2 id="dialog-title">Installer PSC</h2>
      ${desktop?'<div class="psc-scan">'+qrGraphic(address)+'</div><p class="psc-scan-label">Scanne avec ton téléphone</p>':''}
      ${ios?onIOS:android?onAndroid:onIOS+onAndroid}
      ${savedPrompt?'<button class="primary" data-cmd="psc-prompt">'+icon+' Installer sur cet appareil</button>':''}
      <button class="text-btn" data-cmd="psc-copy">Copier le lien</button>
      <p class="psc-online">Mises à jour incluses · Internet requis pour jouer</p></div>`,'install')
  }
  async function prompt(){
    if(!savedPrompt){guide();return}
    const ev=savedPrompt;savedPrompt=null;
    try{await ev.prompt();const reply=await ev.userChoice;if(reply?.outcome==='accepted'){hide();return}}
    catch{}
    guide()
  }
  // La clé publique et l’état du téléphone sont prêts avant le geste d’activation.
  // Aucun abonnement ni demande d’autorisation à l’ouverture de la cloche.
  let push=null;
  const active=p=>push===p&&p.owner===token&&!!member?.handle;
  function invitationRow(text,caption,cmd){
    return '<div><strong>Invitations sur cet appareil</strong><small>'+text+'</small></div>'+
      (caption?'<button type="button" class="fr-mini" data-cmd="'+cmd+'">'+caption+'</button>':'')
  }
  function paintPush(p,text,caption,cmd){
    if(!active(p))return;
    p.pending=!cmd;
    p.row=invitationRow(text,caption,cmd);
    const box=document.getElementById('psc-phone');
    if(box)box.innerHTML=p.row
  }
  function statusPush(p){
    if(p.enabled)return paintPush(p,'Alertes activées pour les invitations à une partie.','Désactiver','psc-push-off');
    if(Notification.permission==='denied')return paintPush(p,'Notifications bloquées. Autorise PSC dans les réglages de ton appareil.','Vérifier','psc-push-check');
    paintPush(p,'Reçois une alerte quand un ami t’invite, même si PSC est fermé.','Activer','psc-push-on')
  }
  async function checkPush(p){
    let timer;
    try{
      const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error()),9000)});
      const [reg,r]=await Promise.all([Promise.race([navigator.serviceWorker.ready,timeout]),request({op:'pushKey',token:p.owner})]);
      if(!active(p))return;
      if(!reg?.pushManager||!r?.key||typeof r.enabled!=='boolean')throw Error();
      p.manager=reg.pushManager;
      const raw=r.key.replace(/-/g,'+').replace(/_/g,'/');
      p.key=Uint8Array.from(atob(raw.padEnd(Math.ceil(raw.length/4)*4,'=')),c=>c.charCodeAt(0));
      if(p.key.length!==65||p.key[0]!==4)throw Error();
      p.sub=await p.manager.getSubscription();
      p.enabled=r.enabled&&!!p.sub&&Notification.permission==='granted';
      statusPush(p)
    }catch{paintPush(p,'Vérification indisponible pour le moment.','Réessayer','psc-push-check')}
    finally{clearTimeout(timer)}
  }
  function invitations(){
    if(!member?.handle)return '';
    let row;
    if(!mobileApp)row=invitationRow('Ouvre la version mobile pour recevoir des alertes.','Voir l’appli','psc-install');
    else if(apple()&&!standalone())row=invitationRow('Sur iPhone ou iPad, ajoute PSC à l’écran d’accueil puis ouvre son icône.','Installer','psc-install');
    else if(!window.isSecureContext||!navigator.serviceWorker||!window.PushManager||!window.Notification)
      row=invitationRow('Alertes indisponibles ici. Tes invitations restent dans cette boîte.');
    else{
      if(push?.owner!==token||!push.pending){
        push={owner:token,pending:true,row:invitationRow('Vérification des alertes…')};
        checkPush(push)
      }
      row=push.row
    }
    return '<section id="psc-phone" aria-live="polite">'+row+'</section>'
  }
  async function togglePush(enable){
    const p=push;
    if(!p||!active(p)||p.pending||!p.manager||enable===p.enabled)return;
    paintPush(p,enable?'Activation…':'Désactivation…');
    try{
      if(enable){
        if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted'){
          statusPush(p);return
        }
        if(!active(p))return;
        const key=p.sub?.options?.applicationServerKey;
        if(key&&new Uint8Array(key).join()!==p.key.join()){
          await p.sub.unsubscribe();p.sub=null;
          if(!active(p))return
        }
        if(!p.sub)p.sub=await p.manager.subscribe({userVisibleOnly:true,applicationServerKey:p.key});
        if(!active(p))return
      }
      // Seul le serveur détient le secret de signature. Aucune clé de compte
      // ni adresse de notification n’est stockée dans les préférences locales.
      const r=await request(enable?{op:'pushOn',token:p.owner,endpoint:p.sub.endpoint}:{op:'pushOff',token:p.owner});
      if(!active(p))return;
      if(r?.enabled!==enable)throw Error();
      p.enabled=enable;
      if(!enable&&p.sub){
        await p.sub.unsubscribe().catch(()=>{});
        p.sub=null
      }
      statusPush(p)
    }catch{
      if(Notification.permission==='denied')statusPush(p);
      else paintPush(p,'La modification n’a pas pu être confirmée.','Vérifier','psc-push-check')
    }
  }
  function drop(){
    push=null;
    if(!mobileApp||!navigator.serviceWorker||!window.PushManager)return;
    navigator.serviceWorker.getRegistration?.().then(async reg=>{
      if(!reg||push)return;
      const sub=await reg.pushManager?.getSubscription();
      if(sub&&!push)await sub.unsubscribe()
    }).catch(()=>{})
  }
  function openInvites(attempt=0){
    if(busy&&attempt<80){setTimeout(()=>openInvites(attempt+1),250);return}
    if(busy||state?.game||mode==='table'||(sheet&&sheet!=='psc-inbox')){
      toast('Invitation reçue. Retrouve-la dans la cloche du club.');return
    }
    if(!member?.handle){toast('Connecte-toi au club pour voir tes invitations.');return}
    socialCommand('fr:inbox')
  }
  function action(cmd){
    if(cmd==='psc-push-on'||cmd==='psc-push-off')togglePush(cmd==='psc-push-on');
    else if(cmd==='psc-push-check'){
      const box=document.getElementById('psc-phone');
      if(box)box.outerHTML=invitations()
    }
    else if(cmd==='psc-copy')copy(address,'Lien de l’application copié.');
    else if(cmd==='psc-prompt')prompt();
    else if(cmd==='psc-install'){
      if(available&&mode==='home'&&!state){window.location.reload();return true}
      if(savedPrompt&&/Android/i.test(window.navigator?.userAgent||''))prompt();else guide()
    }else return false;
    return true
  }
  if(mobileApp){
    window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();savedPrompt=e;if(sheet==='install')guide()});
    window.addEventListener('appinstalled',()=>{savedPrompt=null;if(sheet==='install')hide();refresh();toast('PSC est installé.')});
    const offline=()=>{const n=document.getElementById('offline-psc');if(n)n.hidden=navigator.onLine!==false};
    offline();window.addEventListener('offline',offline);window.addEventListener('online',()=>{offline();if(!state&&!sheet&&!busy&&mode==='home'&&!member&&read('member'))boot()});
    if('serviceWorker' in navigator&&window.isSecureContext){
      const sw=navigator.serviceWorker;
      const ask=()=>sw.controller?.postMessage({kind:'psc-version'});
      sw.addEventListener('message',e=>{
        if(!sw.controller||e.source!==sw.controller)return;
        if(e.data?.kind==='psc-invitations'){openInvites();return}
        if(e.data?.kind!=='psc-version')return;
        available=e.data.version!==PSC_RELEASE;
        refresh()
      });
      sw.addEventListener('controllerchange',ask);
      sw.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
        if(sw.controller)reg.update().catch(()=>{});
        sw.ready.then(ask);
        let last=Date.now();
        document.addEventListener('visibilitychange',()=>{
          if(!document.hidden&&Date.now()-last>60000){last=Date.now();reg.update().then(ask).catch(()=>{})}
        })
      }).catch(()=>{})
    }
  }
  return {button,action,invitations,drop,openInvites}
})();
function phoneInvites(){return pscDevice.invitations()}
function dropPhoneInvites(){pscDevice.drop()}


;

// The decision function only gets the acting seat's two cards, board and
// current price. No deck, other seats, history, account or previous decisions.
function soloDecision({cards,board,combo,stack,bet,pot,big,legal},style,rng=Math.random){
  const {call,min,max,canRaise}=legal;
  const [a,b]=cards.map(c=>'23456789TJQKA'.indexOf(c[0])+2);
  const high=Math.max(a,b),low=Math.min(a,b),pair=a===b;
  const suited=cards[0][1]===cards[1][1];
  let strength;
  if(!board.length){
    strength=pair?.60+high*.018:.14+high*.019+low*.011+(suited?.07:0)+(high-low<=2?.05:0);
  }else{
    const hit=cards.some(c=>board.some(k=>k[0]===c[0]));
    const draw=board.length<5&&cards.some(c=>cards.concat(board).filter(k=>k[1]===c[1]).length===4);
    strength=combo==='Carte haute'?.14+high*.01:
      combo==='Paire'?(pair||hit?.53:.29):combo==='Double paire'?(pair||hit?.72:.46):.88;
    if(draw)strength+=.11;
  }
  // Occasionally overvalue or give up a playable hand. No opponent model.
  strength+=(rng()-.5)*.24;
  const pressure=call/Math.max(big,pot+call),risk=call/stack;
  const light=call<=big&&risk<.18;
  const fold=.43-strength+pressure*.75+risk*.41-style.loose-(light?.15:0);
  const bluff=strength<.45&&(!call||light)&&min<max&&rng()<style.bluff;
  if(call&&!bluff&&rng()<Math.max(.035,Math.min(.89,fold)))return ['fold'];
  const raiseChance=(strength>.72?.46:strength>.46?.16:.025)*style.bold;
  if(canRaise&&(bluff||rng()<raiseChance)&&(!call||light||strength>.73)&&
      (min<max||strength>.68)){
    const fraction=bluff?.34+ .23*rng():.25+.40*rng();
    const extra=Math.min((pot+call)*fraction,stack*.32);
    const target=bet+call+Math.round(extra/25)*25;
    return ['raise',Math.min(max,Math.max(min,target))]
  }
  return [call?'call':'check']
}
function soloInfo(v){
  const {cards,combo,stack,bet}=v.players[v.actor];
  return {cards:cards.slice(),board:v.board.slice(),combo,stack,bet,pot:v.pot,big:v.big,legal:{...v.legal}}
}
const soloPoker=(()=>{
  // No-limit Texas Hold'em. Only view() is safe to send to a player.
// The entire server state can be saved as JSON between actions.
const RANKS = "23456789TJQKA"
const CARDS = [..."cdhs"].flatMap(suit => [...RANKS].map(rank => rank + suit))
const BIG_BLINDS = [
  100, 150, 200, 300, 400, 600, 800, 1000, 1500, 2000, 3000, 4000,
  6000, 8000, 10000, 15000, 20000, 30000, 40000, 60000, 80000, 120000, 240000,
]
const LEGACY_FAST_BLINDS = [100, 200, 400, 800, 1400, 2400, 4000, 7000, 12000, 20000, 40000, 80000]
const FAST_BLINDS = [100, 350, 1200, 4200, 15000, 50000, 80000]
const CLASSIC_BLINDS = [100, 250, 800, 2500, 8000, 25000, 80000]

// Prices per deal group. Both Express stacks meet at 4,000 / 8,000 on hands
// 9 and 10. From there each increase is at most 50% in either format.
const FINISH_10K = [8000, 12000, 18000, 26000, 36000, 48000, 60000, 80000]
const FINISH_20K = [...FINISH_10K, 100000, 120000, 160000]
const EXPRESS_10K = [100, 300, 900, 2700, ...FINISH_10K]
const EXPRESS_20K = [200, 500, 1300, 3200, ...FINISH_20K]
const CLASSIC_10K = [100, 200, 500, 1400, 4000, ...FINISH_10K]
const CLASSIC_20K = [200, 400, 1000, 2800, ...FINISH_20K]

function handBlinds(s) {
  if (s.blindPlan === 12) {
    if (s.classic) return s.progression === 2 ? CLASSIC_20K : CLASSIC_10K
    return s.progression === 2 ? EXPRESS_20K : EXPRESS_10K
  }
  // Saved V10 and V11 tournaments finish with their original prices.
  const original = s.classic ? CLASSIC_BLINDS : FAST_BLINDS
  return s.progression === 2 ? original.map(big => big * 2) : original
}

// Only fast-forwarded streets use a paced reveal. Keep time for the players
// to read the result after the river, including in the case of split pots.
function runoutTimes(s) {
  if (!s.showdown) return []
  if (s.runoutFrom === 0) return [680, 1390, 2180, 3240, 4660]
  if (s.runoutFrom === 3) return [850, 2270]
  if (s.runoutFrom === 4) return [1250]
  return []
}

// Server and timing simulations both use the same action and reveal windows.
function decisionDelay(s) {
  if (s.stage === "finished") return 0
  if (s.stage !== "end") return 40000
  if (!s.showdown) return 2400
  const times = runoutTimes(s)
  return (s.winners.length > 1 ? 8000 : 6500) + (times[times.length - 1] || 0)
}

// Throw away the incomplete last bucket. Taking a raw integer modulo n
// would slightly favour the first cards when n does not divide 2^32.
function randomBelow(n) {
  const size = 0x100000000
  const limit = size - size % n
  const word = new Uint32Array(1)
  do { crypto.getRandomValues(word) } while (word[0] >= limit)
  return word[0] % n
}

function shuffle() {
  const deck = CARDS.slice()
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomBelow(i + 1)
    const tmp = deck[i]
    deck[i] = deck[j]
    deck[j] = tmp
  }
  return deck
}

const COMBOS = [
  "Carte haute", "Paire", "Double paire", "Brelan", "Suite", "Couleur",
  "Full", "Carré", "Quinte flush",
]

function score(category, ...kickers) {
  // 5 fixed-width base-15 digits include only the ranks actually played.
  let value = category
  for (let i = 0; i < 5; i++) value = value * 15 + (kickers[i] ?? 0)
  return {
    score: value,
    label: category === 8 && kickers[0] === 14 ? "Quinte flush royale" : COMBOS[category],
  }
}

function straightHigh(ranks) {
  let run = 1
  for (let i = 1; i < ranks.length; i++) {
    run = ranks[i] === ranks[i - 1] - 1 ? run + 1 : 1
    if (run === 5) return ranks[i] + 4
  }
  return run === 4 && ranks[0] === 14 && ranks[ranks.length-1] === 2 ? 5 : 0
}

// Best five out of five to seven unique cards. Suits never break a tie.
function rank(cards) {
  const counts = Array(15).fill(0)
  const suits = { c: [], d: [], h: [], s: [] }
  for (const card of cards) {
    const n = RANKS.indexOf(card[0]) + 2
    counts[n]++
    suits[card[1]].push(n)
  }
  const ranks = [], trips = [], pairs = []
  let quad = 0
  for (let n = 14; n >= 2; n--) {
    if (counts[n]) ranks.push(n)
    if (counts[n] === 4) quad = n
    if (counts[n] === 3) trips.push(n)
    if (counts[n] >= 2) pairs.push(n)
  }
  const flush = Object.values(suits).find(values => values.length >= 5)
  if (flush) {
    flush.sort((a, b) => b - a)
    const high = straightHigh(flush)
    if (high) return score(8, high)
  }
  if (quad) return score(7, quad, ranks.find(n => n !== quad))
  if (trips.length && pairs.length >= 2) return score(6, trips[0], pairs.find(n => n !== trips[0]))
  if (flush) return score(5, ...flush.slice(0, 5))
  const high = straightHigh(ranks)
  if (high) return score(4, high)
  if (trips.length) return score(3, trips[0], ...ranks.filter(n => n !== trips[0]).slice(0, 2))
  if (pairs.length >= 2) return score(2, pairs[0], pairs[1], ranks.find(n => n !== pairs[0] && n !== pairs[1]))
  if (pairs.length) return score(1, pairs[0], ...ranks.filter(n => n !== pairs[0]).slice(0, 3))
  return score(0, ...ranks.slice(0, 5))
}

// Exclude both hole cards first, then one, then neither. Among equivalent
// hands this lights up as many shared cards as possible, including board ties.
function playingFive(board, hole) {
  const cards = [...board, ...hole]
  const best = rank(cards).score
  for (let a = 6; a > 0; a--) {
    for (let b = a - 1; b >= 0; b--) {
      const five = cards.filter((_, n) => n !== a && n !== b)
      if (rank(five).score === best) return five
    }
  }
  throw new Error("Combinaison introuvable.")
}

const live = p => !p.folded
const funded = p => p.stack > 0
const canAct = p => live(p) && funded(p)
const ended = s => s.stage === "end" || s.stage === "finished"
const number = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")

function clockwise(s, after) {
  return s.players.map((_, i) => (after + i + 1) % s.players.length)
}
function pay(s, p, chips, label) {
  p.stack -= chips
  p.total += chips
  p.bet += chips
  s.pot += chips
  p.last = p.stack === 0 ? "Tapis" : label
}

function beginHand(s, now) {
  const seats = s.players
  const count = seats.filter(funded).length
  if (s.hand === 0) {
    s.dealer = randomBelow(seats.length)
  } else if (count === 2) {
    // When the table becomes heads-up, avoid making the old BB post twice.
    const newBB = clockwise(s, s.bb).find(i => funded(seats[i]))
    s.dealer = clockwise(s, newBB).find(i => funded(seats[i]))
  } else {
    s.dealer = clockwise(s, s.dealer).find(i => funded(seats[i]))
  }
  const order = clockwise(s, s.dealer).filter(i => funded(seats[i]))
  s.sb = count === 2 ? s.dealer : order[0]
  s.bb = count === 2 ? order[0] : order[1]
  s.hand++
  // Count one hand per deal, including a walk, regardless of elapsed time.
  if (s.handsPerLevel) {
    const blinds = handBlinds(s)
    s.level = Math.min(blinds.length, 1 + Math.floor((s.hand - 1) / s.handsPerLevel))
    s.levelEnd = 0
    s.big = blinds[s.level - 1]
  } else if (s.progression) {
    // Catch up after a long hand, always between deals. No running hand
    // changes price, no arbitrary winner, even on the final level.
    // A pre-upgrade tournament keeps its current blind schedule.
    const blinds = !s.blindStep ? LEGACY_FAST_BLINDS : s.classic ? CLASSIC_BLINDS : FAST_BLINDS
    const first = !s.blindStep ? (s.progression === 2 ? 15 : 20) : s.classic ? 90 : 60
    const step = s.blindStep || 5, maxSteps = s.blindStep ? 4 : 5
    let level = 1, end = s.startedAt + first * 1000
    while (level < blinds.length && (now >= end || level < s.level)) {
      end += (first + step * Math.min(level, maxSteps)) * 1000
      level++
    }
    s.level = level
    s.levelEnd = level < blinds.length ? end : 0
    s.big = blinds[level - 1] * s.progression
  } else {
    // Existing tables keep the clock that players agreed to at creation.
    const elapsed = Math.max(0, now - s.startedAt)
    const level = s.interval ? Math.floor(elapsed / s.interval) + 1 : 1
    s.level = Math.min(BIG_BLINDS.length, Math.max(s.level || 1, level))
    s.levelEnd = s.interval && s.level < BIG_BLINDS.length ? s.startedAt + s.level * s.interval : 0
    s.big = BIG_BLINDS[s.level - 1]
  }
  s.small = s.big / 2
  s.stage = "preflop"
  s.result = ""
  s.showdown = false
  s.runoutFrom = null
  s.events = []
  s.collection = null
  s.pot = 0
  s.current = s.increment = s.big
  s.winners = []
  s.payouts = seats.map(() => 0)
  s.board = []
  s.deckOrder = shuffle()
  s.cursor = 0
  for (const p of seats) {
    p.cards = []
    p.combo = ""
    p.last = ""
    p.folded = !funded(p)
    p.total = p.bet = 0
    p.actedAt = null
  }
  for (let j = 0; j < 2; j++) {
    for (const i of order) seats[i].cards.push(s.deckOrder[s.cursor++])
  }
  pay(s, seats[s.sb], Math.min(seats[s.sb].stack, s.small), "Petite blinde")
  pay(s, seats[s.bb], Math.min(seats[s.bb].stack, s.big), "Grosse blinde")
  advance(s, s.bb)
  // Two short stacks can run the entire board without an initial action.
  if (s.actor < 0) s.collection = {street: 0, seq: 0, wagers: seats.map(p => p.total)}
}

function nextStreet(s) {
  s.cursor++ // burn one before each street
  const n = s.stage === "preflop" ? 3 : 1
  for (let i = 0; i < n; i++) s.board.push(s.deckOrder[s.cursor++])
  s.stage = s.board.length === 3 ? "flop" : s.board.length === 4 ? "turn" : "river"
  s.increment = s.big
  s.current = 0
  for (const p of s.players) {
    p.bet = 0
    p.actedAt = null
    if (canAct(p)) p.last = ""
  }
}

function settle(s) {
  const seats = s.players
  const order = clockwise(s, s.dealer)
  const remaining = order.filter(i => live(seats[i]))
  s.actor = -1
  s.showdown = remaining.length > 1

  // Chips at risk above the second-largest contribution are uncalled.
  // Return them to their owner before computing any winning amounts.
  const [first, second] = [...seats].sort((a, b) => b.total - a.total)
  const refund = first.total - second.total
  first.stack += refund
  first.total -= refund
  s.pot -= refund

  const values = seats.map(p => {
    p.bet = 0
    if (!live(p) || !s.showdown) return 0
    const hand = rank([...s.board, ...p.cards])
    p.combo = hand.label
    return hand.score
  })

  // Only live players' contribution limits create new side pots. A folded
  // contribution counts as dead money, never a separate rounding boundary.
  let floor = 0
  const limits = [...new Set(remaining.map(i => seats[i].total))].sort((a, b) => a - b)
  for (const cap of limits) {
    const amount = seats.reduce((sum, p) => sum + Math.max(0, Math.min(cap, p.total) - floor), 0)
    const eligible = remaining.filter(i => seats[i].total >= cap)
    const best = Math.max(...eligible.map(i => values[i]))
    const tied = eligible.filter(i => values[i] === best)
    // An odd chip goes clockwise starting left of the dealer.
    tied.forEach((seat, k) => {
      s.payouts[seat] += Math.floor(amount / tied.length) + Number(k < amount % tied.length)
    })
    floor = cap
  }
  if (s.payouts.reduce((sum, n) => sum + n, 0) !== s.pot) throw new Error("Pot incohérent.")
  seats.forEach((p, i) => { p.stack += s.payouts[i] })
  s.winners = remaining.filter(i => s.payouts[i] > 0).sort((a, b) => s.payouts[b] - s.payouts[a])
  s.stage = seats.filter(funded).length === 1 ? "finished" : "end"
  if (s.winners.length === 1) {
    const win = seats[s.winners[0]]
    s.result = win.name + " gagne " + number(s.pot) + (s.showdown ? " · " + win.combo : "")
  } else {
    s.result = s.winners.map(i => seats[i].name + " +" + number(s.payouts[i])).join(" · ")
  }
}

// Progress automatically until a real decision is needed. A sole player
// with chips can only call a pending wager or fold, never bet into a dry pot.
function advance(s, after) {
  for (;;) {
    const stillIn = s.players.filter(live)
    if (stillIn.length === 1) return settle(s)
    const able = stillIn.filter(funded).length
    if (able < 2) s.current = Math.max(...stillIn.map(p => p.bet))
    const next = clockwise(s, after).find(i => {
      const p = s.players[i]
      return canAct(p) && (p.bet < s.current || (able > 1 && p.actedAt === null))
    })
    if (next !== undefined) {
      s.actor = next
      return
    }
    if (s.stage === "river") return settle(s)
    if (able < 2 && s.runoutFrom == null) s.runoutFrom = s.board.length
    nextStreet(s)
    after = s.dealer
  }
}

function legalActions(s, i) {
  if (ended(s) || i !== s.actor) return null
  const p = s.players[i]
  const max = p.bet + p.stack
  // Multiple short all-ins may reopen action for a previous caller whose
  // last decision is now at least a full raise behind the current price.
  const reopened = p.actedAt === null || s.current - p.actedAt >= s.increment
  return {
    call: Math.min(s.current - p.bet, p.stack),
    min: Math.min(s.current + s.increment, max),
    max,
    canRaise: max > s.current && reopened && s.players.some(q => q !== p && canAct(q)),
  }
}

function checkSeat(s, i) {
  if (!Number.isInteger(i) || i < 0 || i >= s.players.length) throw new Error("Place invalide.")
}

function newGame(names, stack, minutes = 5, nowMs = Date.now(), express = false) {
  if (!Array.isArray(names) || names.length < 2 || names.length > 6 ||
      !names.every(name => typeof name === "string" && name.trim())) {
    throw new Error("Il faut entre 2 et 6 joueurs.")
  }
  if (!Number.isSafeInteger(stack) || stack < 1 || stack > 100000000 ||
      !Number.isFinite(minutes) || minutes < 0 || minutes > 1440 ||
      !Number.isSafeInteger(nowMs)) throw new Error("Réglages de table invalides.")
  const s = {
    hand: 0,
    startedAt: nowMs,
    interval: Math.round(minutes * 60000),
    progression: minutes === 0 ? (stack === 20000 ? 2 : 1) : 0,
    classic: minutes === 0 && !express,
    handsPerLevel: minutes === 0 ? (express ? 2 : 3) : 0,
    blindPlan: minutes === 0 ? 12 : undefined,
    players: names.map(name => ({ name, stack })),
  }
  beginHand(s, nowMs)
  return s
}

function act(s, i, action, amount, nowMs = Date.now()) {
  checkSeat(s, i)
  if (action === "next") {
    if (s.stage !== "end") throw new Error("Impossible de distribuer maintenant.")
    if (!Number.isSafeInteger(nowMs)) throw new Error("Heure invalide.")
    return beginHand(s, nowMs)
  }
  const legal = legalActions(s, i)
  if (!legal) throw new Error("Ce n’est pas à toi de jouer.")
  const p = s.players[i]
  const before = p.stack
  switch (action) {
    case "fold":
      p.folded = true
      p.last = "Couché"
      break
    case "check":
      if (legal.call !== 0) throw new Error("Une mise est en cours.")
      p.last = "Check"
      break
    case "call":
      if (!legal.call) throw new Error("Il n’y a rien à suivre.")
      pay(s, p, legal.call, "Suit")
      break
    case "raise": {
      if (!legal.canRaise || !Number.isSafeInteger(amount) || amount < legal.min || amount > legal.max) {
        throw new Error("Montant de relance invalide.")
      }
      pay(s, p, amount - p.bet, s.current ? "Relance" : "Mise")
      s.increment = Math.max(s.increment, amount - s.current)
      s.current = amount
      break
    }
    default:
      throw new Error("Action inconnue.")
  }
  // Keep the paid delta before advance clears bets or returns uncalled chips.
  const events = s.events || (s.events = [])
  const seq = events.length ? events[events.length - 1][0] + 1 : 1
  events.push([seq, i, action, before - p.stack])
  if (events.length > 6) events.shift()
  p.actedAt = s.current
  // Save the last street independently of the event buffer. A call may
  // also turn the remaining board cards over or end the hand immediately.
  const street = s.board.length, wagers = s.players.map(seat => seat.bet)
  const beforeSettle = s.pot
  advance(s, i)
  if (s.actor < 0 || s.board.length !== street) {
    const refund = beforeSettle - s.pot
    if (refund > 0) {
      const high = wagers.indexOf(Math.max(...wagers))
      wagers[high] -= refund
    }
    s.collection = wagers.some(Boolean) ? {street, seq, wagers} : null
  }
}

// Allowlist only. Do not copy the full game object into a network response.
function view(s, i) {
  checkSeat(s, i)
  const bestFive = {}
  const handsPerLevel = s.handsPerLevel || 0
  const maxLevel = handsPerLevel ? handBlinds(s).length : 0
  if (s.showdown) {
    for (const seat of s.winners) bestFive[seat] = playingFive(s.board, s.players[seat].cards)
  }
  const times = runoutTimes(s)
  const me = s.players[i]
  return {
    showdown: !!s.showdown, bestFive,
    // The local hand label must not give away any future board cards.
    runout: times.map((at, index) => ({
      at, combo: live(me) ? rank([...me.cards, ...s.board.slice(0, s.runoutFrom + index)]).label : "",
    })),
    events: (s.events || []).map(([seq, seat, action, amount]) => ({ seq, seat, action, amount })),
    players: s.players.map((p, seat) => ({
      name: p.name, stack: p.stack, bet: p.bet, folded: p.folded,
      allIn: !ended(s) && live(p) && !funded(p),
      out: !p.cards.length || (ended(s) && !funded(p)),
      cards: seat === i || (s.showdown && live(p)) ? p.cards.slice() : [],
      last: p.last,
      combo: seat === i && p.cards.length ? rank([...s.board, ...p.cards]).label : p.combo,
    })),
    board: s.board.slice(), pot: s.pot, hand: s.hand, stage: s.stage,
    bank: s.pot - s.players.reduce((sum,p) => sum + p.bet, 0),
    collection: s.collection ? { street:s.collection.street, seq:s.collection.seq, wagers:s.collection.wagers.slice() } : null,
    dealer: s.dealer, sb: s.sb, bb: s.bb, small: s.small, big: s.big,
    level: s.level, levelEnd: s.levelEnd, actor: s.actor, legal: legalActions(s, i),
    handsPerLevel,
    handsLeft: handsPerLevel && s.level < maxLevel ? s.level * handsPerLevel - s.hand + 1 : 0,
    result: s.result, winners: s.winners.slice(), payouts: s.payouts.slice(),
  }
}

  const personas=[
    {name:'Milo',loose:.15,bold:.72,bluff:.06},
    {name:'Lina',loose:.03,bold:1.16,bluff:.19},
    {name:'Sam',loose:-.09,bold:.84,bluff:.04},
    {name:'Nina',loose:.12,bold:1,bluff:.11},
    {name:'Jo',loose:.02,bold:1.28,bluff:.14}
  ];
  let match=null,timer,settings;
  function choices(){
    show(`<h2 id="dialog-title">Créer une table</h2>
      <div class="psc-modes">
      <button data-cmd="multi">${ico('people')}<span><b>Multijoueur</b><small>Invite tes amis avec un code privé</small></span>${ico('right')}</button>
      <button data-cmd="solo">${ico('cards')}<span><b>Solo</b><small>Affronte 1 à 5 IA à ton rythme</small></span>${ico('right')}</button>
      </div>`,'poker-modes')
  }
  function shuffled(list){
    const out=list.slice();
    for(let i=out.length-1;i>0;i--){
      const j=randomBelow(i+1);[out[i],out[j]]=[out[j],out[i]]
    }
    return out
  }
  function configure(){
    const look=myLook(),name=member?.name||read('name').trim()||'Toi';
    const faces=shuffled(CAST.filter(c=>c.look.face!==look.face));
    const opponents=shuffled(personas).map((p,i)=>({...p,look:faces[i].look,
      name:p.name.toLowerCase()===name.toLowerCase()?p.name+' IA':p.name}));
    show(`<h2 id="dialog-title">Table solo</h2>
      <form id="solo-setup">
      <fieldset><legend>Nombre d’adversaires IA</legend>${options('count',[1,2,3,4,5],settings?.count||2,'')}</fieldset>
      <div class="solo-lineup" aria-live="polite"></div>
      <fieldset><legend>Jetons par joueur</legend>${options('stack',[10000,20000],settings?.stack||10000,'')}</fieldset>
      <fieldset><legend>Rythme des blindes</legend>${options('pace',['Classique','Express'],settings?.pace||'Classique','')}</fieldset>
      <p class="solo-note">${ico('lock')}<span>Les IA ne voient que leur main et les cartes communes. Partie locale, hors classement.</span></p>
      <button type="submit" class="primary">Distribuer les cartes ${ico('right')}</button>
      <button type="button" class="solo-back" data-cmd="create">Changer de mode</button></form>`,'solo-setup');
    const form=$('#solo-setup');
    const lineup=()=>$('.solo-lineup').innerHTML=opponents.slice(0,+form.elements.namedItem('count').value)
      .map(o=>`<span>${portrait(o.look)}<b>${esc(o.name)}</b></span>`).join('');
    form.onchange=lineup;lineup();
    form.onsubmit=e=>{
      e.preventDefault();
      const f=new FormData(form),count=+f.get('count');
      if(!Number.isInteger(count)||count<1||count>5)return;
      settings={count,name,look,opponents:opponents.slice(0,count),stack:+f.get('stack'),pace:f.get('pace')};
      start()
    }
  }
  function stop(){
    clearTimeout(timer);match=null;
  }
  function start(){
    stop();hide();chatStop();stopSalon();clearTimeout(refresh);closeSeatRank();
    epoch++;checking=0;offset=0;unreachable=false;pendingMove=null;
    const {name,look,opponents,stack,pace}=settings;
    const names=[name,...opponents.map(p=>p.name)],express=pace==='Express';
    match=newGame(names,stack,0,Date.now(),express);
    state={solo:true,me:0,stack,express,names,looks:[look,...opponents.map(p=>p.look)],ranks:[tierFor(member)?.at||0]};
    paint(null)
  }
  function paint(old){
    clearTimeout(timer);
    const g=view(match,0);
    if(g.stage==='end'&&g.players[0].out)g.stage='finished';
    state.game=g;
    state.deadline=Date.now()+decisionDelay(match);
    table(old);
    if(g.stage==='finished'||g.actor===0)return;
    const first=!old||g.hand!==old.hand;
    const wait=g.actor<0?decisionDelay(match):(collecting||first?1420:620)+Math.random()*580;
    function play(){
      if(!match||state?.game!==g)return;
      if(collecting||document.hidden||sheet){timer=setTimeout(play,240);return}
      if(g.actor<0)act(match,0,'next');
      else{
        const info=soloInfo(view(match,g.actor));
        const move=soloDecision(info,settings.opponents[g.actor-1]);
        act(match,g.actor,...move)
      }
      paint(g)
    }
    timer=setTimeout(play,wait)
  }
  function action(cmd,amount){
    if(!match||collecting)return;
    const g=state.game;
    if(cmd==='reset'&&g.stage==='finished')return start();
    if(g.actor!==0||!['fold','check','call','raise'].includes(cmd))return;
    try{act(match,0,cmd,amount)}catch(err){toast(err.message);return}
    paint(g)
  }
  function menu(){
    show(`<h2 id="dialog-title">Table solo</h2><p>${settings.count} adversaire${settings.count>1?'s':''} IA · ${settings.pace} · Hors classement</p>
      <div class="mixer">${mixButtons()}</div>
      <button class="secondary" data-cmd="help">${ico('help')}Règles du jeu</button>
      <button class="primary" data-cmd="close">Reprendre</button>
      <button class="solo-back" data-cmd="solo-leave">Quitter la table</button>`,'menu')
  }
  function leave(){
    if(state?.solo)show(`<h2 id="dialog-title">Quitter la table ?</h2><p>Cette partie solo prendra fin.</p>
      <button class="primary" data-cmd="back">Quitter la table</button><button class="solo-back" data-cmd="close">Continuer à jouer</button>`,'confirm')
  }
  return {choices,configure,action,menu,leave,stop}
})();


;

// The server already credited the wallet. This is a one-time notice only.
const clubGift143=(()=>{
  let owner='',nonce='',timer,waiting=false,shown=false;
  function notice(){
    const sparks=Array.from({length:24},(_,i)=>
      `<i style="--spin:${15*i}deg;--reach:${74+(i*29)%77}px;--lag:${320+(i*73)%340}ms"></i>`).join('');
    show(`<div class="psc-present">
      <div class="gift-kicker">Cadeau du club</div>
      <div class="gift-coins" aria-hidden="true"><div class="gift-sparks">${sparks}</div>
        <div>${disc(palettes[1],.91)}</div><div>${disc(palettes[2],.91)}</div><div>${disc(palettes[0],.95)}</div></div>
      <h2 id="dialog-title">+10 000</h2>
      <strong>points arcade offerts</strong>
      <p>Déjà sur ton solde. À toi de jouer !</p>
      <button class="primary" data-cmd="close">Merci le club !</button></div>`,'club-gift');
  }
  function queue(){
    if(!owner||owner!==token||shown||waiting||document.hidden)return;
    clearTimeout(timer);
    timer=setTimeout(open,350)
  }
  async function open(){
    if(!owner||owner!==token||shown||waiting||document.hidden)return;
    if(sheet||mode!=='home'||busy){timer=setTimeout(open,1200);return}
    const current=owner;
    waiting=true;
    try{
      const answer=await request({op:'openGift143',token:current,nonce});
      if(owner!==current||token!==current)return;
      if(!answer||answer.error)throw Error();
      shown=true;
      if(!answer.show)return;
      function reveal(){
        if(owner!==current||token!==current||!member)return;
        if(sheet||busy||mode!=='home'||document.hidden){timer=setTimeout(reveal,900);return}
        notice()
      }
      reveal()
    }catch{if(owner===current)timer=setTimeout(open,4500)}
    finally{if(owner===current)waiting=false}
  }
  function sync(p){
    if(owner!==token||!p){
      clearTimeout(timer);owner='';shown=waiting=false;
    }
    if(p?.clubGift143&&!owner){
      owner=token;nonce=random(12);queue()
    }
  }
  document.addEventListener('visibilitychange',queue);
  return {sync}
})();

