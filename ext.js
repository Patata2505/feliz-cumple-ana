/* extension: exterior detallado y candado nuevo */
var envT=null,ckS=0,XT={};
function tombGeo(){const s=new THREE.Shape();s.moveTo(-.42,-.7);s.lineTo(.42,-.7);s.lineTo(.42,.32);s.absarc(0,.32,.42,0,Math.PI,false);s.lineTo(-.42,-.7);const g=new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:10});g.translate(0,0,-.08);return g}
XT.trees=function(C){with(C){
  const pt=ctex(256,256,g=>{g.fillStyle='#1c151e';g.fillRect(0,0,256,256);const N=7,cw=256/N;for(let r=0;r<N;r++)for(let c=0;c<=N;c++){const x=c*cw+(r%2?cw/2:0)-cw/2+(Math.random()-.5)*5,y=r*cw+(Math.random()-.5)*4,w=cw-5-Math.random()*4,h=cw-5-Math.random()*4,l=34+Math.random()*30|0,rr=8+Math.random()*4;
    [-256,0,256].forEach(ox=>[-256,0,256].forEach(oy=>{const X=x+ox,Y=y+oy;if(X>256||Y>256||X+w<0||Y+h<0)return;const gr=g.createRadialGradient(X+w*.38,Y+h*.32,2,X+w/2,Y+h/2,w*.72);gr.addColorStop(0,'rgb('+(l+34)+','+(l+22)+','+(l+34)+')');gr.addColorStop(1,'rgb('+(l-12)+','+(l-18)+','+(l-8)+')');g.fillStyle=gr;
      g.beginPath();g.moveTo(X+rr,Y);g.lineTo(X+w-rr,Y);g.quadraticCurveTo(X+w,Y,X+w,Y+rr);g.lineTo(X+w,Y+h-rr);g.quadraticCurveTo(X+w,Y+h,X+w-rr,Y+h);g.lineTo(X+rr,Y+h);g.quadraticCurveTo(X,Y+h,X,Y+h-rr);g.lineTo(X,Y+rr);g.quadraticCurveTo(X,Y,X+rr,Y);g.fill()}))}
    for(let i=0;i<700;i++){g.fillStyle='rgba('+(Math.random()<.5?'0,0,0,':'160,130,150,')+Math.random()*.12+')';g.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*3,1+Math.random()*3)}});pt.wrapS=pt.wrapT=THREE.RepeatWrapping;pt.repeat.set(2.5,85);pt.anisotropy=8;
  add(new THREE.PlaneGeometry(5,170),new THREE.MeshStandardMaterial({map:pt,bumpMap:pt,bumpScale:2.2,roughness:.5,metalness:.12,color:0xc8b8c8}),[0,.03,108],[-Math.PI/2,0,0]);
  const barkT=ctex(64,256,g=>{g.fillStyle='#2c222c';g.fillRect(0,0,64,256);for(let i=0;i<110;i++){const x=Math.random()*64,w=1+Math.random()*3.5;g.fillStyle=(Math.random()<.55?'rgba(6,3,8,':'rgba(84,70,86,')+(.3+Math.random()*.45)+')';g.fillRect(x,Math.random()*256,w,30+Math.random()*130)}for(let i=0;i<50;i++){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(Math.random()*64,Math.random()*256,4+Math.random()*9,1.5+Math.random())}});barkT.wrapS=barkT.wrapT=THREE.RepeatWrapping;
  const bark=new THREE.MeshStandardMaterial({map:barkT,bumpMap:barkT,bumpScale:2.5,color:0x8a7a8c,roughness:1});
  const HS=[];for(let i=0;i<18;i++){const sd=i%2?1:-1;HS.push([sd*(15+Math.random()*14),40+i*7.5+Math.random()*4,6+Math.random()*3,6+Math.random()*2,4+Math.random()*2])}
  const okp=(x,z)=>HS.every(h=>Math.hypot(x-h[0],z-h[1])>9);
  const seg=new THREE.CylinderGeometry(1,1.28,1,6,1,true);seg.translate(0,.5,0);const twg=new THREE.CylinderGeometry(1,1.5,1,3,1,true);twg.translate(0,.5,0);const rtg=new THREE.ConeGeometry(1,1,5,1,true);rtg.translate(0,.5,0);
  const trunkM=new THREE.InstancedMesh(seg,bark,12000),twigM=new THREE.InstancedMesh(twg,bark,16000),rootM=new THREE.InstancedMesh(rtg,bark,800),tm=new THREE.Matrix4(),tq=new THREE.Quaternion(),ts=new THREE.Vector3(),upv=new THREE.Vector3(0,1,0);let tc=0,wc=0,rc=0;
  const grow=(p,dir,len,rad,dep)=>{const tw=dep<=1&&rad<.065;if(tw?wc>=15990:tc>=11990)return;let d2=dir.clone(),e=p.clone();const ns=dep>=3?2:1;
    for(let s=0;s<ns;s++){const l=len/ns,r=rad*(1-.1*s);tq.setFromUnitVectors(upv,d2);ts.set(r,l*1.03,r);tm.compose(e,tq,ts);if(tw)twigM.setMatrixAt(wc++,tm);else trunkM.setMatrixAt(tc++,tm);e=e.clone().addScaledVector(d2,l);d2=d2.clone();d2.x+=(Math.random()-.5)*.4;d2.z+=(Math.random()-.5)*.4;d2.normalize()}
    if(dep<=0)return;const n=dep>2?2:(Math.random()<.45?2:3);
    for(let i=0;i<n;i++){const d=d2.clone();d.x+=(Math.random()-.5)*1.25;d.z+=(Math.random()-.5)*1.25;d.y+=dep>2?.35:.12;if(dep<=2&&Math.random()<.3)d.y-=.4;d.normalize();grow(e,d,len*(.6+Math.random()*.16),rad*.6,dep-1)}};
  const tree=(x,z,deep)=>{OB.push([x,z,.55]);const h=5+Math.random()*8,r0=.12+h*.025;grow(V(x,0,z),V((Math.random()-.5)*.25,1,(Math.random()-.5)*.25).normalize(),h*.4,r0,deep);
    const nr=3+(Math.random()*3|0);for(let k=0;k<nr&&rc<798;k++){const a=k/nr*6.283+Math.random()*.7,dd=V(Math.cos(a),-.42-Math.random()*.25,Math.sin(a)).normalize();tq.setFromUnitVectors(upv,dd);ts.set(r0*.75,.9+Math.random()*.7,r0*.75);tm.compose(V(x+Math.cos(a)*r0*.3,.5+Math.random()*.2,z+Math.sin(a)*r0*.3),tq,ts);rootM.setMatrixAt(rc++,tm)}};
  for(let i=0;i<84;i++){const sd=i%2?1:-1,x=sd*(5.5+Math.pow(Math.random(),1.4)*42),z=26+Math.random()*150;if(okp(x,z))tree(x,z,Math.abs(x)<17?5:4)}
  for(let i=0;i<14;i++){const sd=i%2?1:-1,x=sd*(18+Math.random()*30),z=-44+Math.random()*66;if(okp(x,z))tree(x,z,4)}
  trunkM.count=tc;twigM.count=wc;rootM.count=rc;[trunkM,twigM,rootM].forEach(m=>{m.frustumCulled=false;sc.add(m)});
  {const buT=ctex(64,64,g=>{g.fillStyle='#1a1a1c';g.fillRect(0,0,64,64);for(let i=0;i<500;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.55)':'rgba(110,80,100,.3)';g.fillRect(Math.random()*64,Math.random()*64,1+Math.random()*3,1+Math.random()*3)}});const n=300,bi=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.75,1),new THREE.MeshStandardMaterial({map:buT,bumpMap:buT,bumpScale:3,color:0x9a8a96,roughness:1,flatShading:true}),n),m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),eu=new THREE.Euler();
    for(let i=0;i<n;i++){const sd=i%2?1:-1,k=.5+Math.random()*1.1;eu.set(0,Math.random()*6,0);qt.setFromEuler(eu);m4.compose(V(sd*(5.5+Math.random()*44),.3*k,24+Math.random()*150),qt,V(k,k*(.55+Math.random()*.45),k));bi.setMatrixAt(i,m4)}bi.frustumCulled=false;sc.add(bi)}
  return {HS:HS,okp:okp}}};
XT.ext=function(C){with(C){
  /* ---- exterior detallado: casas, faroles, cipreses, lapidas, camino ---- */
  {
    const mergeG=L=>{let n=0;const Q=L.map(a=>{const g=a[0].index?a[0].toNonIndexed():a[0].clone();g.applyMatrix4(a[1]);if(a[2]&&g.attributes.uv){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*a[2][0],uv.getY(i)*a[2][1])}n+=g.attributes.position.count;return g});
      const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;
      Q.forEach((g,k)=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);if(g.attributes.normal)N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);const col=L[k][3]||[1,1,1];for(let i=0;i<c;i++)C.set(col,(o+i)*3);o+=c;g.dispose()});
      const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.setAttribute('color',new THREE.BufferAttribute(C,3));G.computeBoundingSphere();return G};
    try{const pm=new THREE.PMREMGenerator(R),et=ctex(256,128,g=>{const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#2a1828');gr.addColorStop(.4,'#3a1220');gr.addColorStop(.52,'#4a1824');gr.addColorStop(.62,'#200810');gr.addColorStop(1,'#060204');g.fillStyle=gr;g.fillRect(0,0,256,128);
      for(let i=0;i<6;i++){const x=Math.random()*256,y=18+Math.random()*44,r=g.createRadialGradient(x,y,0,x,y,4+Math.random()*5);r.addColorStop(0,'rgba(255,215,170,.85)');r.addColorStop(1,'rgba(255,190,150,0)');g.fillStyle=r;g.fillRect(0,0,256,128)}});
      et.mapping=THREE.EquirectangularReflectionMapping;envT=pm.fromEquirectangular(et).texture;pm.dispose()}catch(e){envT=null}
    const AXY=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),V(sx||1,sy||1,sz||1));
    /* texturas */
    const hT=lower=>ctex(256,256,g=>{g.fillStyle='#625460';g.fillRect(0,0,256,256);
      for(let i=0;i<2200;i++){g.fillStyle=Math.random()<.5?'rgba(255,235,240,'+Math.random()*.08+')':'rgba(25,10,20,'+Math.random()*.1+')';g.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*7,2+Math.random()*7)}
      for(let i=0;i<10;i++){const x=Math.random()*256,y=Math.random()*256,r=g.createRadialGradient(x,y,0,x,y,25+Math.random()*45);r.addColorStop(0,'rgba(40,20,30,.32)');r.addColorStop(1,'rgba(40,20,30,0)');g.fillStyle=r;g.fillRect(0,0,256,256)}
      const bm=(x1,y1,x2,y2,w)=>{g.lineCap='square';g.strokeStyle='#26151c';g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='rgba(130,90,90,.28)';g.lineWidth=2;g.beginPath();g.moveTo(x1-w*.3,y1-w*.3);g.lineTo(x2-w*.3,y2-w*.3);g.stroke()};
      if(lower){for(let r=0;r<4;r++)for(let c=-1;c<9;c++){const x=c*32+(r%2?16:0),y=170+r*22,l=45+Math.random()*30|0;g.fillStyle='rgb('+(l+8)+','+l+','+(l+12)+')';g.fillRect(x+2,y+2,28,18);g.fillStyle='rgba(0,0,0,.32)';g.fillRect(x+2,y+16,28,4)}
        bm(0,8,256,8,16);bm(0,166,256,166,12);[8,88,168,248].forEach(x=>bm(x,8,x,166,13));bm(8,96,88,166,8);bm(248,96,168,166,8)}
      else{bm(0,8,256,8,16);bm(0,248,256,248,16);bm(0,128,256,128,11);[8,128,248].forEach(x=>bm(x,0,x,256,13));bm(8,128,128,10,9);bm(248,128,128,10,9);[68,188].forEach(x=>bm(x,128,x,248,9));bm(8,248,68,188,7);bm(248,248,188,188,7)}});
    const rfT=ctex(128,128,g=>{g.fillStyle='#100a12';g.fillRect(0,0,128,128);for(let r=0;r<8;r++)for(let c=0;c<9;c++){const x=c*16+(r%2?8:0)-8,y=r*16,l=30+Math.random()*24|0;g.fillStyle='rgb('+(l+12)+','+l+','+(l+16)+')';g.beginPath();g.moveTo(x+1,y);g.lineTo(x+15,y);g.lineTo(x+15,y+10);g.quadraticCurveTo(x+8,y+18,x+1,y+10);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+1,y,14,2)}});
    rfT.wrapS=rfT.wrapT=THREE.RepeatWrapping;rfT.center.set(.5,.5);rfT.rotation=Math.PI/2;rfT.anisotropy=8;
    const archClip=(g,w,h)=>{g.beginPath();g.moveTo(2,h-2);g.lineTo(2,w*.5);g.quadraticCurveTo(2,2,w/2,2);g.quadraticCurveTo(w-2,2,w-2,w*.5);g.lineTo(w-2,h-2);g.closePath()};
    const lwT=ctex(64,128,g=>{g.save();archClip(g,64,128);g.clip();const gr=g.createRadialGradient(32,84,4,32,72,74);gr.addColorStop(0,'#fff4c8');gr.addColorStop(.5,'#ffb060');gr.addColorStop(1,'#9a3a1c');g.fillStyle=gr;g.fillRect(0,0,64,128);
      g.strokeStyle='rgba(40,16,8,.85)';g.lineWidth=1.6;for(let k=-8;k<12;k++){g.beginPath();g.moveTo(k*10,0);g.lineTo(k*10+64,128);g.stroke();g.beginPath();g.moveTo(k*10+64,0);g.lineTo(k*10,128);g.stroke()}
      g.fillStyle='rgba(60,10,20,.5)';g.beginPath();g.arc(32,40,9,0,6.3);g.fill();g.fillStyle='#1a0c08';g.fillRect(29,0,6,128);g.fillRect(0,66,64,5);g.restore();g.strokeStyle='#1a0c08';g.lineWidth=5;archClip(g,64,128);g.stroke()});
    const drT=ctex(64,128,g=>{g.save();archClip(g,64,128);g.clip();g.fillStyle='#3e1c1e';g.fillRect(0,0,64,128);
      for(let x=0;x<64;x+=11){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x,0,2,128);for(let i=0;i<6;i++){g.fillStyle='rgba(110,50,50,.22)';g.fillRect(x+3+Math.random()*6,Math.random()*128,1,10+Math.random()*30)}}
      [36,98].forEach(y=>{g.fillStyle='#16141c';g.fillRect(0,y,64,6);g.fillStyle='#6a6470';for(let x=6;x<64;x+=12){g.beginPath();g.arc(x,y+3,1.6,0,6.3);g.fill()}});
      g.strokeStyle='#d0a050';g.lineWidth=2.5;g.beginPath();g.arc(49,72,5,0,6.3);g.stroke();g.restore();g.strokeStyle='#120a0c';g.lineWidth=4;archClip(g,64,128);g.stroke()});
    for(let i=0;i<3;i++)winM.push(new THREE.MeshBasicMaterial({map:lwT,color:0xff9a50,alphaTest:.5}));
    /* casas con entramado */
    const tintC=[[1,1,1],[.84,.9,1.06],[1.08,.94,.86],[.92,.82,.92]],Bk={},bx=new THREE.BoxGeometry(1,1,1),pl=new THREE.PlaneGeometry(1,1),cyl=new THREE.CylinderGeometry(.5,.5,1,8),ico=new THREE.IcosahedronGeometry(.5,0);
    const triS=new THREE.Shape();triS.moveTo(-.5,0);triS.lineTo(.5,0);triS.lineTo(0,1);triS.lineTo(-.5,0);const tri=new THREE.ShapeGeometry(triS);
    HS.forEach((a,idx)=>{const x=a[0],z=a[1],w=a[2],d=a[3],h=a[4],ry=(x<0?1:-1)*(.3+Math.random()*.5),rh=h*.7,y0=h*1.45,col=tintC[idx%4],wk='w'+(idx%3),HM=AXY(x,0,z,0,ry,0);
      const put=(k,geo,px,py,pz,rx,ryy,rz,sx,sy,sz,uv,c)=>{(Bk[k]=Bk[k]||[]).push([geo,HM.clone().multiply(AXY(px,py,pz,rx,ryy,rz,sx,sy,sz)),uv,c])};
      const hs=(w+1.2)/2,L=Math.hypot(hs,rh),an=Math.atan2(rh,hs),yU=h+h*.225,zU=(d+.5)/2;
      put('st',bx,0,.18,0,0,0,0,w+.25,.36,d+.25,[w*.7,.5]);
      put('pa',bx,0,h/2,0,0,0,0,w,h,d,null,col);
      put('hw',bx,0,h+.02,0,0,0,0,w+.64,.22,d+.64,[w*.6,.4]);
      put('pb',bx,0,yU,0,0,0,0,w+.5,h*.45,d+.5,null,col);
      [-1,1].forEach(s=>{put('rf',bx,s*hs/2,y0+rh/2,0,0,0,-s*an,L+.3,.16,d+1.3,[L*1.4,(d+1.3)*1.4],col);
        [1,-1].forEach(e=>put('hw',bx,s*hs/2,y0+rh/2+.02,e*(d+1.32)/2,0,0,-s*an,L+.34,.14,.1,[L,.3]))});
      put('hw',bx,0,y0+rh+.08,0,0,0,0,.24,.24,d+1.45,[.3,d*.6]);
      put('pb',tri,0,y0,zU,0,0,0,w+.5,rh,1,null,col);put('pb',tri,0,y0,-zU,0,Math.PI,0,w+.5,rh,1,null,col);
      const cx=w*.25,cz=-d*.2,cy=y0+rh*.55;put('st',bx,cx,cy,cz,0,0,0,.9,2.7,.9,[.9,2.7]);put('st',bx,cx,cy+1.38,cz,0,0,0,1.15,.2,1.15,[1,.2]);[-.18,.18].forEach(o=>put('st',cyl,cx+o,cy+1.65,cz,0,0,0,.22,.42,.22,[.5,.4]));
      put('dr',pl,0,1.0,d/2+.025,0,0,0,.98,2,1);[-1,1].forEach(s=>put('st',bx,s*.58,1.05,d/2+.06,0,0,0,.18,2.1,.14,[.2,2]));put('st',bx,0,2.14,d/2+.07,0,0,0,1.36,.24,.17,[1.3,.25]);put('st',bx,0,.08,d/2+.36,0,0,0,1.5,.16,.6,[1.5,.6]);
      put('hw',bx,.8,2.12,d/2+.12,0,0,0,.05,.05,.22);put('ln',bx,.8,2.0,d/2+.24,0,0,0,.15,.24,.15);put('hw',bx,.8,2.15,d/2+.24,0,0,0,.22,.05,.22);put('hw',bx,.8,1.86,d/2+.24,0,0,0,.19,.04,.19);
      const win=(px,py,pz,face,big)=>{const sw=big?.8:.62,sh=big?1.25:.95,R=face?[0,face*Math.PI/2,0]:[0,0,0],o=(dx,dy,dz)=>face?[pz*0+px+face*dz,py+dy,0+(-face)*dx+pz]:[px+dx,py+dy,pz+dz];
        const P=(k,geo,dx,dy,dz,sx,sy,sz,uv)=>{const q=o(dx,dy,dz);put(k,geo,q[0],q[1],q[2],R[0],R[1],R[2],sx,sy,sz,uv)};
        P(wk,pl,0,0,.062,sw,sh,1);P('hw',bx,0,0,.005,sw+.2,sh+.2,.08,[1,1]);P('st',bx,0,-sh/2-.07,.09,sw+.35,.1,.22,[1,.2]);P('st',bx,0,sh/2+.1,.05,sw+.3,.14,.14,[1,.2]);
        [-1,1].forEach(s=>P('hw',bx,s*(sw/2+.27),0,.04,.42,sh+.1,.05,[.6,1.2]))};
      [-1,1].forEach(s=>{win(s*w*.3,h*.56,d/2,0,1);win(s*w*.28,yU,zU,0,1);
        put('hw',bx,s*w*.28,yU-.74,zU+.14,0,0,0,.95,.2,.26,[1,.3]);for(let k=0;k<4;k++)put('fl',ico,s*w*.28-.33+k*.22,yU-.6,zU+.15,0,k,0,.17,.14,.17)});
      [-1,1].forEach(f=>{win(f*w/2,h*.56,0,f,1);win(f*(w+.5)/2,yU,-d*.15,f,1)});
      win(0,y0+rh*.32,zU,0,0);
      OB.push([x,z,Math.hypot(w,d)/2+.4]);
      const cp=V(cx,cy+1.95,cz).applyMatrix4(HM);for(let k=0;k<3;k++){const sm2=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:0x6a6070,opacity:.3,transparent:true,depthWrite:false}));sm2.position.copy(cp);sc.add(sm2);smoke.push({s:sm2,p:cp,o:k/3})}
      sp(0xff8a40,.4,[w*1.8,h*1.4],[x+Math.sin(ry)*d*.6,h*.9,z+Math.cos(ry)*d*.6],true);
      const lp=V(.8,2.0,d/2+.4).applyMatrix4(HM);sp(0xffb060,.85,[.6,.75],lp.toArray(),true);sp(0xff7a40,.35,[3.2,3.2],lp.toArray(),true)});
    const hwM=new THREE.MeshStandardMaterial({map:woodT,bumpMap:woodT,bumpScale:.8,roughness:.8,color:0x7a5a62}),hsM=stoneMat(0x6e5e6c,1,1,.9);
    const HMAT={st:hsM,pa:new THREE.MeshStandardMaterial({map:hT(1),vertexColors:true,roughness:.95}),pb:new THREE.MeshStandardMaterial({map:hT(0),vertexColors:true,roughness:.95}),
      rf:new THREE.MeshStandardMaterial({map:rfT,bumpMap:rfT,bumpScale:1.6,roughness:.7,color:0xb0a0b8,vertexColors:true}),hw:hwM,dr:new THREE.MeshStandardMaterial({map:drT,alphaTest:.5,roughness:.65,metalness:.15}),
      ln:new THREE.MeshBasicMaterial({color:0xffc070}),fl:new THREE.MeshStandardMaterial({color:0xa00c26,roughness:.6,emissive:0x300008}),w0:winM[0],w1:winM[1],w2:winM[2]};
    for(const k in Bk){const m=new THREE.Mesh(mergeG(Bk[k]),HMAT[k]);m.frustumCulled=false;sc.add(m)}
    /* faroles victorianos */
    const LP=[];for(let i=0;i<8;i++)[-1,1].forEach(s=>LP.push([s*3.6,34+i*11]));for(let i=0;i<6;i++)[-1,1].forEach(q=>{LP.push([q*19,15-i*11]);OB.push([q*19,15-i*11,.4])});
    const lgT=ctex(32,64,g=>{const gr=g.createRadialGradient(16,40,1,16,36,32);gr.addColorStop(0,'#fffae8');gr.addColorStop(.35,'#ffc878');gr.addColorStop(1,'#b04020');g.fillStyle=gr;g.fillRect(0,0,32,64);g.strokeStyle='rgba(60,20,10,.7)';g.lineWidth=2;g.strokeRect(1,1,30,62);g.beginPath();g.moveTo(16,0);g.lineTo(16,64);g.moveTo(0,22);g.lineTo(32,22);g.stroke()});
    const lmM=new THREE.MeshStandardMaterial({color:0x2c2832,roughness:.3,metalness:.85,envMap:envT,envMapIntensity:1.3}),PI2=Math.PI/2;
    const LPT=[[new THREE.CylinderGeometry(.24,.32,.42,8),lmM,[[0,.21,0]]],
      [new THREE.TorusGeometry(1,.2,6,18),lmM,[[0,.44,0,PI2,0,0,.22,.22,.22],[0,1.15,0,PI2,0,0,.085,.085,.085],[0,2.78,0,PI2,0,0,.085,.085,.085]]],
      [new THREE.CylinderGeometry(.055,.08,2.5,10),lmM,[[0,1.68,0]]],
      [new THREE.SphereGeometry(1,10,8),lmM,[[0,2.92,0,0,0,0,.1,.1,.1],[0,3.86,0,0,0,0,.055,.055,.055]]],
      [new THREE.TorusGeometry(.13,.017,5,14,Math.PI),lmM,[0,1,2,3].map(k=>{const a=k*PI2+Math.PI/4;return[Math.cos(a)*.13,3.0,Math.sin(a)*.13,0,-a,Math.PI]})],
      [new THREE.BoxGeometry(1,1,1),lmM,[[0,3.05,0,0,0,0,.38,.045,.38],[0,3.5,0,0,0,0,.4,.045,.4]].concat([[1,1],[-1,1],[1,-1],[-1,-1]].map(c=>[c[0]*.155,3.27,c[1]*.155,0,0,0,.035,.46,.035]))],
      [new THREE.ConeGeometry(.31,.34,4),lmM,[[0,3.69,0,0,Math.PI/4,0]]],[new THREE.ConeGeometry(.022,.2,6),lmM,[[0,3.99,0]]],
      [new THREE.BoxGeometry(.27,.4,.27),new THREE.MeshBasicMaterial({map:lgT,color:0xffd0a0}),[[0,3.27,0]]],
      [new THREE.PlaneGeometry(4.4,4.4),new THREE.MeshBasicMaterial({map:gt,color:0xff5a30,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}),[[0,.075,0,-PI2,0,0]]]];
    {const m4=new THREE.Matrix4();LPT.forEach(([geo,mat,L])=>{const im=new THREE.InstancedMesh(geo,mat,LP.length*L.length);let k=0;LP.forEach(p=>{L.forEach(t=>{m4.makeTranslation(p[0],0,p[1]).multiply(AXY(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8]));im.setMatrixAt(k++,m4)})});im.frustumCulled=false;sc.add(im)})}
    LP.forEach(p=>{glints.push(sp(0xff4a3a,.9,[3,3],[p[0],3.3,p[1]],true));glints.push(sp(0xffc080,.9,[.85,1.05],[p[0],3.28,p[1]],true))});
    /* cipreses */
    {const cyT=ctex(64,64,g=>{g.fillStyle='#16241c';g.fillRect(0,0,64,64);for(let i=0;i<600;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.55)':'rgba(80,110,90,.35)';g.fillRect(Math.random()*64,Math.random()*64,1+Math.random()*2,2+Math.random()*4)}});cyT.wrapS=cyT.wrapT=THREE.RepeatWrapping;
      const cyM=new THREE.MeshStandardMaterial({map:cyT,bumpMap:cyT,bumpScale:3,color:0x8a9a90,roughness:1,flatShading:true}),per=7,n=26,ci=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),cyM,n*per),m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),eu=new THREE.Euler();let k=0;
      for(let i=0;i<n*5&&k<n*per;i++){const sd=i%2?1:-1,x=sd*(7.5+Math.random()*34),z=24+Math.random()*150;if(!okp(x,z)||OB.some(o=>Math.hypot(o[0]-x,o[1]-z)<1.6))continue;
        OB.push([x,z,.8]);const H=6+Math.random()*5,R0=.85+Math.random()*.4;for(let j=0;j<per;j++){const t=j/(per-1),r=R0*(1-t*.82)*(.9+Math.random()*.2);eu.set(Math.random(),Math.random()*6,0);qt.setFromEuler(eu);m4.compose(V(x+(Math.random()-.5)*.25,.7+t*H*.8,z+(Math.random()-.5)*.25),qt,V(r,H/per*1.1,r));ci.setMatrixAt(k++,m4)}}
      ci.count=k;ci.frustumCulled=false;sc.add(ci)}
    /* cruces celtas en el cementerio */
    {const cs=new THREE.Shape();[[-.09,-.9],[.09,-.9],[.09,.25],[.36,.25],[.36,.43],[.09,.43],[.09,.76],[-.09,.76],[-.09,.43],[-.36,.43],[-.36,.25],[-.09,.25]].forEach((p,i)=>i?cs.lineTo(p[0],p[1]):cs.moveTo(p[0],p[1]));
      const cg=new THREE.ExtrudeGeometry(cs,{depth:.12,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2});cg.translate(0,0,-.06);
      const n=26,cm=stoneMat(0x6a5e6c,1.4,1.4,.95),ci=new THREE.InstancedMesh(cg,cm,n),ri=new THREE.InstancedMesh(new THREE.TorusGeometry(.2,.035,6,20),cm,n),m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),eu=new THREE.Euler();let k=0;
      for(let i=0;i<n*4&&k<n;i++){const q=i%2?1:-1,x=q*(10.5+Math.random()*14),z=28+Math.random()*100;if(!okp(x,z)||OB.some(o=>Math.hypot(o[0]-x,o[1]-z)<1.3))continue;OB.push([x,z,.5]);
        eu.set((Math.random()-.5)*.2,Math.random()*.8-.4,(Math.random()-.5)*.2);qt.setFromEuler(eu);const s=.9+Math.random()*.4;m4.compose(V(x,.85*s,z),qt,V(s,s,s));ci.setMatrixAt(k,m4);m4.multiply(new THREE.Matrix4().makeTranslation(0,.34,0));ri.setMatrixAt(k++,m4)}
      ci.count=ri.count=k;[ci,ri].forEach(m=>{m.frustumCulled=false;sc.add(m)})}
    /* bordillos del camino */
    {const cm=stoneMat(0x5e5060,.6,.4,.85),zs=[];for(let z=24;z<192;z+=.74){if(z>24.5&&z<45.5)continue;zs.push(z)}const ci=new THREE.InstancedMesh(new THREE.BoxGeometry(.32,.17,.7),cm,zs.length*2),m4=new THREE.Matrix4();let k=0;
      zs.forEach(z=>[-1,1].forEach(q=>{m4.makeRotationY((Math.random()-.5)*.05).setPosition(q*2.64,.07,z);ci.setMatrixAt(k++,m4)}));ci.frustumCulled=false;sc.add(ci)}
    /* matas de hierba */
    {const grT=ctex(64,64,g=>{for(let i=0;i<28;i++){const x=6+Math.random()*52,hh=24+Math.random()*38,b=(Math.random()-.5)*18;g.strokeStyle='rgb('+(34+Math.random()*30|0)+','+(36+Math.random()*30|0)+','+(30+Math.random()*20|0)+')';g.lineWidth=1.5+Math.random()*2;g.beginPath();g.moveTo(x,64);g.quadraticCurveTo(x+b*.3,64-hh*.6,x+b,64-hh);g.stroke()}});
      const tuft=mergeG([[new THREE.PlaneGeometry(.8,.55),AXY(0,.27,0)],[new THREE.PlaneGeometry(.8,.55),AXY(0,.27,0,0,PI2,0)]]),n=2400,gm=new THREE.InstancedMesh(tuft,new THREE.MeshStandardMaterial({map:grT,alphaTest:.45,side:THREE.DoubleSide,color:0x9a8a8a,roughness:1}),n),m4=new THREE.Matrix4();
      for(let i=0;i<n;i++){const sd=i%2?1:-1,x=sd*(2.95+Math.pow(Math.random(),1.6)*40),z=22+Math.random()*165,s=.6+Math.random()*.9;m4.compose(V(x,0,z),new THREE.Quaternion().setFromAxisAngle(AY,Math.random()*6.3),V(s,s*(.8+Math.random()*.6),s));gm.setMatrixAt(i,m4)}gm.frustumCulled=false;sc.add(gm)}
  }
}};
XT.lock=function(C){with(C){
  /* ---- candado del vampiro (3D) ---- */
  {
    lockG=new THREE.Group();lockG.position.set(0,3.3,17.72);lockG.scale.setScalar(1.45);sc.add(lockG);
    const hamT=ctex(64,64,g=>{g.fillStyle='#808080';g.fillRect(0,0,64,64);for(let i=0;i<90;i++){const x=Math.random()*64,y=Math.random()*64,r=g.createRadialGradient(x,y,0,x,y,3+Math.random()*5);const l=Math.random()<.5?0:255;r.addColorStop(0,'rgba('+l+','+l+','+l+',.35)');r.addColorStop(1,'rgba('+l+','+l+','+l+',0)');g.fillStyle=r;g.fillRect(0,0,64,64)}});hamT.wrapS=hamT.wrapT=THREE.RepeatWrapping;hamT.repeat.set(6,6);
    const E=envT,ironL=new THREE.MeshStandardMaterial({color:0x2a2430,bumpMap:hamT,bumpScale:.8,roughness:.4,metalness:.8,envMap:E,envMapIntensity:1}),
      goldL=new THREE.MeshStandardMaterial({color:0xc08a38,roughness:.34,metalness:1,emissive:0x140800,envMap:E,envMapIntensity:.9}),
      silvL=new THREE.MeshStandardMaterial({color:0x8e8a9c,roughness:.28,metalness:1,envMap:E,envMapIntensity:.9}),
      rubyL=new THREE.MeshStandardMaterial({color:0x9a0820,roughness:.12,metalness:.3,emissive:0x6a0012,emissiveIntensity:.8,envMap:E,envMapIntensity:1.4}),
      blkL=new THREE.MeshBasicMaterial({color:0x040103});
    const filT=ctex(256,256,g=>{const r=g.createRadialGradient(128,150,10,128,150,170);r.addColorStop(0,'#3a0814');r.addColorStop(1,'#080104');g.fillStyle=r;g.fillRect(0,0,256,256);
      for(let i=0;i<500;i++){g.fillStyle='rgba(255,120,140,'+Math.random()*.05+')';g.fillRect(Math.random()*256,Math.random()*256,2,2)}
      g.strokeStyle='rgba(240,190,110,.9)';g.fillStyle='rgba(240,190,110,.95)';g.lineCap='round';
      for(const sx of [1,-1]){g.save();g.translate(128,0);g.scale(sx,1);g.lineWidth=2.6;
        g.beginPath();g.moveTo(8,226);g.bezierCurveTo(44,214,74,182,66,150);g.bezierCurveTo(60,126,34,128,38,146);g.bezierCurveTo(41,158,54,156,52,146);g.stroke();
        g.beginPath();g.moveTo(14,40);g.bezierCurveTo(54,34,92,58,94,92);g.bezierCurveTo(96,118,72,124,68,110);g.bezierCurveTo(64,98,78,94,80,104);g.stroke();
        g.lineWidth=1.6;g.beginPath();g.moveTo(66,150);g.bezierCurveTo(88,160,102,182,94,208);g.stroke();g.beginPath();g.moveTo(94,92);g.bezierCurveTo(104,120,100,140,84,156);g.stroke();
        [[52,146],[80,104],[94,208],[104,70],[30,190],[112,150]].forEach(p=>{g.beginPath();g.arc(p[0],p[1],3.2,0,6.3);g.fill()});
        for(let k=0;k<5;k++){g.beginPath();g.ellipse(40+k*13,28+k*2,3,7,.6,0,6.3);g.fill()}g.restore()}
      g.lineWidth=1.2;g.strokeStyle='rgba(240,190,110,.55)';g.strokeRect(12,12,232,232)});
    const body=new THREE.Shape();body.moveTo(-.2,.16);body.lineTo(.2,.16);body.quadraticCurveTo(.25,.16,.25,.11);body.lineTo(.25,-.03);body.bezierCurveTo(.25,-.16,.12,-.24,0,-.3);body.bezierCurveTo(-.12,-.24,-.25,-.16,-.25,-.03);body.lineTo(-.25,.11);body.quadraticCurveTo(-.25,.16,-.2,.16);
    const bp=body.getPoints(24),scl=k=>bp.map(p=>new THREE.Vector2(p.x*k,(p.y+.07)*k-.07)),mk=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);lockG.add(m);return m};
    {const g=new THREE.ExtrudeGeometry(body,{depth:.09,bevelEnabled:true,bevelThickness:.026,bevelSize:.02,bevelSegments:4,curveSegments:18});g.translate(0,0,-.045);mk(g,ironL)}
    {const s=new THREE.Shape(scl(1.005));s.holes.push(new THREE.Path(scl(.83)));const g=new THREE.ExtrudeGeometry(s,{depth:.016,bevelEnabled:true,bevelThickness:.01,bevelSize:.008,bevelSegments:3,curveSegments:18});mk(g,goldL,0,0,.064)}
    {const g=new THREE.ShapeGeometry(new THREE.Shape(scl(.84)),18),uv=g.attributes.uv,p=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getX(i)+.25)/.5,(p.getY(i)+.3)/.46);mk(g,new THREE.MeshStandardMaterial({map:filT,roughness:.5,metalness:.2,envMap:E,envMapIntensity:.3}),0,0,.072)}
    {const bat=new THREE.Shape(),P=(x,y)=>[x*.0037,-y*.0037+.008],q=(a,b,c,d)=>bat.quadraticCurveTo(...P(a,b),...P(c,d));bat.moveTo(...P(0,-14));q(10,-28,30,-26);q(24,-12,42,-4);q(26,-6,22,8);q(10,-2,6,12);bat.lineTo(...P(0,2));bat.lineTo(...P(-6,12));q(-10,-2,-22,8);q(-26,-6,-42,-4);q(-24,-12,-30,-26);q(-10,-28,0,-14);
      const g=new THREE.ExtrudeGeometry(bat,{depth:.008,bevelEnabled:true,bevelThickness:.006,bevelSize:.004,bevelSegments:2,curveSegments:8});mk(g,new THREE.MeshStandardMaterial({color:0x3e3848,roughness:.3,metalness:.9,envMap:E,envMapIntensity:1.1}),0,.0,.075);
      [-.009,.009].forEach(x=>mk(new THREE.SphereGeometry(.005,8,6),new THREE.MeshBasicMaterial({color:0xff3050}),x,.046,.09))}
    const hs=new THREE.Shape();hs.moveTo(0,-.07);hs.bezierCurveTo(-.02,-.05,-.076,-.02,-.072,.022);hs.bezierCurveTo(-.068,.058,-.028,.066,0,.036);hs.bezierCurveTo(.028,.066,.068,.058,.072,.022);hs.bezierCurveTo(.076,-.02,.02,-.05,0,-.07);
    {const s=new THREE.Shape(hs.getPoints(16).map(p=>new THREE.Vector2(p.x*1.25,p.y*1.25+.006)));const g=new THREE.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2});mk(g,goldL,0,-.062,.074);
      const r=new THREE.ExtrudeGeometry(hs,{depth:.02,bevelEnabled:true,bevelThickness:.022,bevelSize:.013,bevelSegments:6,curveSegments:16});lockG.userData.ruby=mk(r,rubyL,0,-.062,.09);
      const ck=new THREE.Shape();[[-.004,.03],[.012,.012],[-.006,-.004],[.01,-.022],[-.002,-.045],[-.008,-.022],[.004,-.004],[-.014,.012]].forEach((p,i)=>i?ck.lineTo(p[0],p[1]):ck.moveTo(p[0],p[1]));lockG.userData.crack=mk(new THREE.ShapeGeometry(ck),new THREE.MeshBasicMaterial({color:0x1a0006,transparent:true,opacity:0}),0,-.062,.134)}
    {const es=new THREE.Shape();es.moveTo(0,-.24);es.quadraticCurveTo(.036,-.215,.034,-.165);es.quadraticCurveTo(.03,-.14,0,-.135);es.quadraticCurveTo(-.03,-.14,-.034,-.165);es.quadraticCurveTo(-.036,-.215,0,-.24);
      mk(new THREE.ExtrudeGeometry(es,{depth:.008,bevelEnabled:true,bevelThickness:.005,bevelSize:.004,bevelSegments:2}),goldL,0,0,.074);
      const kh=new THREE.Shape();kh.absarc(0,-.168,.011,0,Math.PI*2,false);const kt=new THREE.Shape();kt.moveTo(-.006,-.172);kt.lineTo(.006,-.172);kt.lineTo(.01,-.212);kt.lineTo(-.01,-.212);kt.lineTo(-.006,-.172);mk(new THREE.ShapeGeometry([kh,kt]),blkL,0,0,.0885)}
    lockG.userData.gems=[-.085,0,.085].map(x=>{mk(new THREE.TorusGeometry(.021,.006,6,16),goldL,x,.139,.084);const m=new THREE.MeshStandardMaterial({color:0x1a0a14,roughness:.15,metalness:.3,emissive:0x000000,envMap:E,envMapIntensity:1.2});mk(new THREE.OctahedronGeometry(.018,1),m,x,.139,.088).scale.set(1,1.15,.75);return m});
    {const ri=new THREE.InstancedMesh(new THREE.SphereGeometry(.009,8,6),goldL,16),m4=new THREE.Matrix4(),pts=scl(.915);for(let i=0;i<16;i++){const p=pts[Math.floor(i*pts.length/16)];m4.makeTranslation(p.x,p.y,.083);ri.setMatrixAt(i,m4)}lockG.add(ri)}
    [-.12,.12].forEach(x=>{const t=mk(new THREE.TorusGeometry(.04,.012,8,18),goldL,x,.168,0);t.rotation.x=Math.PI/2});
    shkG=new THREE.Group();shkG.position.set(.12,.16,0);lockG.add(shkG);
    {const pts=[];for(let i=0;i<=6;i++)pts.push(new THREE.Vector3(-.24,-.07+i*.028,0));for(let i=1;i<24;i++){const a=Math.PI-i/24*Math.PI;pts.push(new THREE.Vector3(-.12+Math.cos(a)*.12,.1+Math.sin(a)*.12,0))}for(let i=0;i<=6;i++)pts.push(new THREE.Vector3(0,.1-i*.028,0));
      shkG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),64,.03,14,false),silvL));
      [[-.24,.075],[0,.075]].forEach(p=>{const t=new THREE.Mesh(new THREE.TorusGeometry(.033,.008,6,16),goldL);t.position.set(p[0],p[1],0);t.rotation.x=Math.PI/2;shkG.add(t)})}
    lockGlow=sp(0xff2a45,.5,[1.4,1.4],[0,3.3,17.6]);for(let i=0;i<6;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:0x1a1226,opacity:0,transparent:true,depthWrite:false,fog:false}));m.position.set(0,3.2,17.8);m.scale.set(.2,.2,1);sc.add(m);smokeS.push(m)}
    chainG=new THREE.Group();chainG.position.set(0,3.3,17.62);sc.add(chainG);
    {const n=35,ci=new THREE.InstancedMesh(new THREE.TorusGeometry(.05,.014,8,16),new THREE.MeshStandardMaterial({color:0x4a4652,roughness:.35,metalness:.9,envMap:E,envMapIntensity:1.1}),n),m4=new THREE.Matrix4(),qa=new THREE.Quaternion(),qb=new THREE.Quaternion(),ax=new THREE.Vector3(1,0,0);
      for(let i=0;i<n;i++){const x=-1.75+i*.103,ax2=Math.abs(x),y=.34-.03*(1-Math.min(1,ax2/1.2))-(ax2>1.2?.32*Math.pow((ax2-1.2)/.55,2):0),zz=ax2<1.2?.1*(1-Math.pow(ax2/1.2,2)):0,x2=x+.103,ay2=Math.abs(x2),y2=.34-.03*(1-Math.min(1,ay2/1.2))-(ay2>1.2?.32*Math.pow((ay2-1.2)/.55,2):0),ang=Math.atan2(y2-y,.103);
        qa.setFromAxisAngle(new THREE.Vector3(0,0,1),ang);if(i%2)qa.multiply(qb.setFromAxisAngle(ax,Math.PI/2));m4.compose(V(x,y,zz),qa,V(1.45,1,1));ci.setMatrixAt(i,m4)}ci.frustumCulled=false;chainG.add(ci)}
  }
}
  animLock=function animLock(now){if(!lockG)return;const su=semiT?(now-semiT)/1000:-1,u=ulk?(now-ulk)/1000:-1;const semi=su>=0?sm(clamp(su/.9,0,1)):0;
  lockGlow.material.color.setHex(semiT?0xa060ff:0xff2a45);lockGlow.material.opacity=(locked?.2+.1*Math.sin(now/400)+(su>.8&&su<1.4?.5:0):(u<0?0:Math.max(0,.9-u*.5)))*(1-.7*ckS);
  {const ud=lockG.userData;if(ud.gems){const lit=ulk?3:semiT?2:Math.min(PZ.stage,1);ud.gems.forEach((m,i)=>{const on=i<lit;m.color.setHex(on?0xff5a8a:0x1a0a14);m.emissive.setHex(on?(i===1?0xb030ff:0xff1050):0);m.emissiveIntensity=on?1.1+.4*Math.sin(now/180+i*2):0});ud.ruby.material.emissiveIntensity=.7+.3*Math.sin(now/300)+(su>=0?1.2*Math.max(0,1-Math.abs(su-1)*1.4):0);ud.crack.material.opacity=semiT?clamp((su-.5)/.4,0,1):0}}
  smokeS.forEach((m,i)=>{const t=su-i*.25;if(su>=0&&t>0&&t<3){m.material.opacity=.5*(1-t/3);m.position.set(Math.sin(i*2.1+t*2)*.15,3.2+t*.5,17.8);m.scale.set(.2+t*.5,.2+t*.5,1)}else m.material.opacity=0});
  if(locked){shkG.position.y=.16+.078*semi;shkG.rotation.z=-.05*semi;shkG.rotation.y=-.42*semi;if(su>=0&&su<2.6){const k=Math.max(0,1-su/2.2);lockG.position.x=Math.sin(now/22)*.006*k;chainG.rotation.z=Math.sin(now/40)*.01*k}else{lockG.position.x=0;chainG.rotation.z=0}return}
  if(u<0)return;
  if(u>4){lockG.visible=false;chainG.visible=false;lockGlow.visible=false;return}
  const s1=sm(clamp((u-.4)/.5,0,1)),s2=sm(clamp((u-.9)/.8,0,1));shkG.position.y=.238+.08*s1;shkG.rotation.z=-.05*(1-s1);shkG.rotation.y=-.42-s2*1.9;
  const f=Math.max(0,u-1.6);lockG.position.y=3.3-4.5*f*f;lockG.rotation.z=f*1.8;lockG.position.x=f*.15+(u<.4?Math.sin(now/30)*.006*(1-u/.4):0);
  const f2=Math.max(0,u-2);chainG.position.y=3.3-5*f2*f2;chainG.rotation.z=f2*.6};
  telePlay=function telePlay(){const tp=$('tp'),A=(f,t,d,v,ty)=>tone(f,t,d,v,ty),D=1800;
  setTimeout(()=>{tp.classList.add('al');for(let i=0;i<5;i++){A(i%2?330:520,i*.42,.4,.09,'sawtooth')}A(60,0,2,.14,'square')},D);
  setTimeout(()=>{tp.classList.remove('al');tp.classList.add('tele');tpT0=performance.now();tpLoop();for(let i=0;i<14;i++)A(180+i*70,i*.1,.5,.06,'sine');rumble()},2400+D);
  setTimeout(()=>{tp.classList.add('wh');A(1200,0,.6,.1,'sine');A(90,0,1.4,.2,'sawtooth')},4000+D);
  setTimeout(()=>{cut=0;PZ.stage=2;try{pzOpen()}catch(e){console.error(e);pzClose()}},4350+D);
  setTimeout(()=>tp.classList.remove('wh'),4500+D);
  setTimeout(()=>{tp.classList.remove('tele');tpStop()},5300+D)};
};
