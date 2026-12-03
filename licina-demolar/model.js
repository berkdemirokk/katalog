'use strict';
window.LicinaModel = function(canvas, kind) {
 const ctx=canvas.getContext('2d'); if(!ctx) return null;
 const models={
 factory:[[-2,-.58,0,4,.18,1.6,'#495b70'],[-.5,.94,.07,1.95,2.4,1.48,'#e8eaf0'],[-.54,1.15,.84,1.41,1.3,.035,'#395769'],[-.54,.64,.87,1.36,.03,.035,'#ff6b3a'],[.9,.83,.2,.64,1.7,.72,'#8b9ca9'],[.9,1.25,.58,.49,.53,.04,'#314d69'],[.9,1.3,.61,.34,.25,.012,'#79dccd'],[1.45,-.21,0,2.67,.17,1.06,'#758799'],[2.05,.08,.12,.54,.37,.52,'#c6a070']],
 hotel:[[0,-.42,0,4.1,.25,3.1,'#c1ad91'],[-.7,.52,0,2.35,1.8,1.7,'#dfcfb3'],[1.03,.24,.29,1.32,1.26,1.68,'#d8c5a9'],[-.7,1.47,0,2.5,.13,1.89,'#9b7450'],[-.7,.6,.86,1.76,.8,.05,'#567e86'],[1,.35,1.16,.67,.78,.04,'#668f94'],[.1,-.24,1.13,1.22,.1,.71,'#469bb4']],
 house:[[0,-.42,0,4.2,.21,2.9,'#aa9877'],[-.86,.58,.04,1.84,1.81,1.63,'#dfccb5'],[.9,.29,.05,1.59,1.2,1.82,'#c7b397'],[.93,.51,.97,1.22,.7,.04,'#557077'],[-.86,.8,.88,1.41,.9,.05,'#45605e'],[.1,-.24,1,1.1,.12,.58,'#a5ab7c']],
 building:[[0,-.35,0,4.06,.21,2.75,'#9a8577'],[-.2,.91,0,2.62,2.35,1.74,'#c5a695'],[-.2,2.13,0,2.78,.13,1.87,'#72534a'],[-.2,1.39,.89,2.29,.33,.06,'#557286'],[-.2,.88,.89,2.29,.33,.06,'#557286'],[-.2,.36,.89,2.29,.33,.06,'#557286']],
 sensor:[[0,.55,0,2.33,1.95,1.78,'#b4cad0'],[0,.58,.91,1.76,1.49,.07,'#386578'],[0,.74,.97,1.19,.78,.06,'#153944'],[-.25,.76,1.02,.14,.14,.02,'#69edbc'],[.06,.76,1.02,.14,.14,.02,'#70cdeb'],[.36,.76,1.02,.14,.14,.02,'#ffd38a'],[0,-.12,.96,.94,.1,.025,'#537887']],
 lamp:[[0,-.47,0,1.48,.18,1.48,'#c24528'],[0,.25,0,.32,1.27,.32,'#de6741'],[0,1.0,0,2.1,.16,1.95,'#d95727'],[0,1.17,0,1.9,.19,1.78,'#ee6d35'],[0,1.35,0,1.55,.19,1.48,'#f18b51'],[0,1.5,0,1.13,.16,1.13,'#f29b61'],[0,1.62,0,.67,.09,.67,'#f6b779']]
 };
 const model=models[kind]; if(!model)return null;
 const faceIndices=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,4,7,3],[1,2,6,5]];
 function shade(col,l){const v=col.match(/[a-f\d]{2}/gi).map(n=>Math.min(255,Math.round(parseInt(n,16)*l)));return 'rgb('+v.join(',')+')'}
 function draw(deg) {
  const w=canvas.width,h=canvas.height,a=(deg-30)*Math.PI/180,s=Math.sin(a),c=Math.cos(a),tc=Math.cos(.35),ts=Math.sin(.35);
  const rot=([x,y,z])=>{let X=x*c+z*s,Z=z*c-x*s;return [X,y*tc-Z*ts,Z*tc+y*ts]};
  const faceList=[];ctx.clearRect(0,0,w,h);
  const shadow=ctx.createRadialGradient(w/2,h*.81,0,w/2,h*.81,w*.34);shadow.addColorStop(0,'#0009');shadow.addColorStop(1,'#0000');ctx.fillStyle=shadow;ctx.save();ctx.translate(0,h*.59);ctx.scale(1,.27);ctx.fillRect(0,0,w,h);ctx.restore();
  for(const [x,y,z,dx,dy,dz,color] of model){
   const xp=dx/2,yp=dy/2,zp=dz/2;const p=[[-xp,-yp,-zp],[xp,-yp,-zp],[xp,yp,-zp],[-xp,yp,-zp],[-xp,-yp,zp],[xp,-yp,zp],[xp,yp,zp],[-xp,yp,zp]].map(([u,v,t])=>rot([u+x,v+y,t+z]));
   const bright=[.66,1,.7,1.09,.85,.74];
   faceIndices.forEach((f,i)=>{const q=f.map(n=>p[n]);faceList.push([q,q.reduce((t,k)=>t+k[2],0)/4,shade(color,bright[i])]);});
  }
  faceList.sort((a,b)=>a[1]-b[1]);
  for(const [face,depth,color] of faceList){ctx.beginPath();face.forEach(([x,y,z],i)=>{let k=1/(1-z*.042),px=w*.49+x*w*.145*k,py=h*.65-y*w*.145*k;if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py)});ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#20282d53';ctx.lineWidth=.95;ctx.stroke();}
 }
 return draw;
};
