// Bộ hình vẽ dùng chung cho mọi clip. Kiểu "bản 1" chị chọn: hình phẳng, nền pastel, không viền.
// Canvas c rộng 1080, cao 1600. T là giây trong clip, t là giây trong cảnh, p là độ hiện (0 ẩn, 1 đủ).
const M={kem:'#FCF8F2',vang:'#F8C95B',be:'#E7D9C1',duong:'#A8C9F2',xam:'#6E7566',chu:'#2F2F55',san:'#F07769',ngoc:'#2E8D84',da:'#FBDCC0',daDam:'#F0C09A',toc:'#46304F',trang:'#FFFFFF',ma:'#F7A594',tayXam:'#1F6F67',tayXanh:'#8DB4E4',moi:'#B4503F'};
const FONT='CS';
const kep=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const em=x=>{x=kep(x);return 1-Math.pow(1-x,3)};
const nay=x=>{x=kep(x);const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function o(c,x,y,rx,ry,m,r=0){c.beginPath();c.ellipse(x,y,rx,ry,r,0,7);c.fillStyle=m;c.fill()}
function hop(c,x,y,w,h,r,m){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=m;c.fill()}
function net(c,m,w){c.strokeStyle=m;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function chu(c,s,x,y,co,m,dam=800,can='center'){c.font=`${dam} ${co}px ${FONT}`;c.textAlign=can;c.textBaseline='middle';c.fillStyle=m;c.fillText(s,x,y)}
function ve(c,x,y,s,f,r=0){if(s<=0.001)return;c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f();c.restore()}
function giot(c,x,y,s,m='#FFFFFF',vien='#7FA8DC'){ve(c,x,y,s,()=>{c.beginPath();c.moveTo(0,-46);c.bezierCurveTo(14,-20,34,0,34,20);c.arc(0,20,34,0,Math.PI);c.bezierCurveTo(-34,0,-14,-20,0,-46);c.closePath();c.fillStyle=m;c.fill();if(vien)net(c,vien,6);c.beginPath();c.arc(0,20,19,0.4,1.4);net(c,vien||'#fff',5)})}
function tim(c,x,y,s,m){ve(c,x,y,s,()=>{c.beginPath();c.moveTo(0,30);c.bezierCurveTo(-60,-10,-34,-48,0,-20);c.bezierCurveTo(34,-48,60,-10,0,30);c.fillStyle=m;c.fill()})}
function mat(c,t,vui,k=1,m=M.chu){ // hai mắt, chớp mắt
  const chop=(t%3.1)<0.13;
  for(const d of[-1,1]){const x=d*34*k;
    if(vui||chop){c.beginPath();c.arc(x,vui?6*k:-4*k,11*k,vui?Math.PI*1.1:0.1*Math.PI,vui?Math.PI*1.9:0.9*Math.PI);net(c,m,5.5*k)}
    else{o(c,x,0,7*k,9*k,m);c.beginPath();c.moveTo(x-d*13*k,-25*k);c.lineTo(x+d*13*k,-19*k);net(c,m,5*k)}}
}
function mieng(c,vui,y,k=1){c.beginPath();if(vui){c.arc(0,y-10*k,18*k,0.15*Math.PI,0.85*Math.PI)}else{c.arc(0,y+14*k,14*k,1.2*Math.PI,1.8*Math.PI)}net(c,M.moi,5.5*k)}
function be(c,x,y,s,t,vui=true){ // bé quấn khăn, nằm nghiêng
  ve(c,x,y,s,()=>{
    c.beginPath();c.moveTo(-60,-62);c.bezierCurveTo(60,-100,215,-60,225,10);c.bezierCurveTo(215,75,40,95,-60,66);c.closePath();c.fillStyle=M.trang;c.fill();
    for(const i of[30,95,160]){c.beginPath();c.moveTo(i,-78+i*0.12);c.quadraticCurveTo(i+34,0,i-8,78-i*0.08);net(c,M.vang,7)}
    o(c,-70,0,72,70,M.da);
    c.beginPath();c.arc(-70,0,72,Math.PI*0.95,Math.PI*1.75);c.quadraticCurveTo(-60,-30,-141,10);c.fillStyle=M.toc;c.fill();
    c.save();c.translate(-62,14);
    for(const d of[-1,1]){c.beginPath();c.arc(d*22,0,9,0.1*Math.PI,0.9*Math.PI);net(c,M.chu,4.5)}
    o(c,-36,18,10,7,M.ma);o(c,36,18,10,7,M.ma);c.beginPath();c.arc(0,18,8,0.1*Math.PI,0.9*Math.PI);net(c,M.moi,4.5);c.restore();
  },-0.16)}
function me(c,x,y,s,t,{vui=true,bong=false,ao=M.san}={}){ // mẹ tóc buộc lệch, băng đô vàng
  ve(c,x,y+Math.sin(t*2)*5,s,()=>{
    c.beginPath();c.moveTo(-120,-250);c.bezierCurveTo(-165,-440,165,-440,125,-240);c.bezierCurveTo(130,-160,90,-120,0,-120);c.bezierCurveTo(-90,-120,-130,-160,-120,-250);c.fillStyle=M.toc;c.fill();
    c.beginPath();c.moveTo(-230,760);c.lineTo(-230,420);c.bezierCurveTo(-245,60,-190,-55,-62,-75);c.lineTo(62,-75);c.bezierCurveTo(190,-55,245,60,230,420);c.lineTo(230,760);c.closePath();c.fillStyle=ao;c.fill();
    c.beginPath();c.moveTo(-62,-78);c.quadraticCurveTo(0,-8,62,-78);c.closePath();c.fillStyle=M.da;c.fill();
    hop(c,-32,-150,64,92,28,M.daDam);
    o(c,0,-232,100,108,M.da);
    c.beginPath();c.moveTo(-103,-215);c.bezierCurveTo(-112,-360,112,-360,103,-215);c.bezierCurveTo(88,-285,20,-300,-20,-306);c.bezierCurveTo(-50,-280,-92,-270,-103,-215);c.fillStyle=M.toc;c.fill();
    c.beginPath();c.moveTo(-104,-292);c.quadraticCurveTo(0,-392,104,-292);net(c,M.vang,20);
    // tóc buộc vắt vai
    c.beginPath();c.moveTo(92,-190);c.bezierCurveTo(165,-150,165,-20,112,60);c.bezierCurveTo(98,20,70,-30,80,-120);c.closePath();c.fillStyle=M.toc;c.fill();hop(c,82,-150,52,20,10,M.vang);
    c.save();c.translate(0,-222);mat(c,t,vui);o(c,-58,28,17,11,M.ma);o(c,58,28,17,11,M.ma);mieng(c,vui,48);c.restore();
    if(bong){be(c,-30,150,0.92,t);
      c.beginPath();c.moveTo(-195,60);c.bezierCurveTo(-235,250,-120,275,40,250);net(c,ao==M.duong?M.tayXanh:M.tayXam,74);
      c.beginPath();c.moveTo(195,70);c.bezierCurveTo(240,220,170,262,80,246);net(c,ao==M.duong?M.tayXanh:M.tayXam,74);
      o(c,62,248,40,33,M.da)}
  })}
function tuyen(c,x,y,s,t,p=1,mau=M.san){ // tuyến sữa dạng chùm hoa
  ve(c,x,y,s,()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3+0.5,q=em(p*1.8-i*0.13);if(q<=0)continue;const X=Math.cos(a)*92*q,Y=Math.sin(a)*92*q;
    c.beginPath();c.moveTo(0,0);c.lineTo(X,Y);net(c,mau,10);for(const[k,l]of[[0,0],[24,-14],[-20,-20],[4,26]])o(c,X+k*q,Y+l*q,17*q*(1+0.06*Math.sin(t*4+i)),17*q*(1+0.06*Math.sin(t*4+i)),mau)}
    o(c,0,0,22,22,M.trang);o(c,0,0,13,13,mau)})}
function nhan(c,s,x,y,p,nen,m='#fff',co=42){ve(c,x,y,nay(p),()=>{c.font=`700 ${co}px ${FONT}`;const w=c.measureText(s).width+64;hop(c,-w/2,-co*0.95,w,co*1.9,co*0.95,nen);chu(c,s,0,2,co,m,700)})}

const L=(a,b,k)=>a+(b-a)*kep(k), S=x=>{x=kep(x);return x*x*(3-2*x)};
const SOC='#F8C95B';
function doan(p,m,w){c.beginPath();c.moveTo(...p[0]);if(p.length==3)c.quadraticCurveTo(...p[1],...p[2]);else c.lineTo(...p[1]);net(c,m,w)}
// Bé nhìn ngang, đầu bên phải, mặt đất y=0. r: 0 nằm ngửa, 1 nằm sấp. h: 0 gục đầu, 1 ngóc đầu. d: 0..1 chống tay
function besap(x,y,s,t,{r=1,h=0,d=0,kieu='mo',hl={}}={}){ve(c,x,y,s,()=>{
  const k=Math.cos((1-r)*Math.PI), up=d*78, sy=-78-up, da=Math.sin(t*5)*10*(1-r);
  c.save();c.translate(0,-78);c.scale(1,Math.abs(k)<.12?.12:k);c.translate(0,78);
  const chan=(dx,m,mda)=>{const q=(1-r)*46;doan([[-160+dx,-62],[-245+dx,-58+q*.2],[-300+dx,-26+q*-.6+da]],m,58);o(c,-322+dx,-24-q*.6+da,30,24,mda)};
  chan(24,'#6F9DCB',M.daDam);
  // tay phía xa
  doan([[70,sy+6],[96,-40],[150+d*-20,-20]],M.daDam,38);
  // thân
  c.beginPath();c.moveTo(-170,-78);c.quadraticCurveTo(-50,-92-up*.35,55,sy);c.strokeStyle='#8DB7E0';c.lineWidth=140;c.lineCap='round';c.stroke();
  o(c,-172,-82,82,80,'#8DB7E0');
  for(let i=0;i<5;i++){const u=.08+i*.2,X=(1-u)**2*-170+2*u*(1-u)*-50+u*u*55,Y=(1-u)**2*-78+2*u*(1-u)*(-92-up*.35)+u*u*sy;c.beginPath();c.moveTo(X-8,Y-66);c.quadraticCurveTo(X+20,Y,X-4,Y+64);net(c,'#FFF8EA',9)}
  chan(0,'#8DB7E0',M.da);
  // tay phía gần
  doan([[40,sy+20],[42-d*6,-34],[118-d*40,-20]],'#7DAAD6',54);o(c,136-d*40,-20,28,22,M.da);
  c.restore();
  const cx=L(178,L(168,150,d),h)-(1-r)*20, cy=r<.5?L(-92,-92,0):L(-80,sy-88,h), g=L(.42,-.1,h)*r;
  // cổ
  doan([[70,(r<.5?-80:sy-4)],[cx-20,cy+30]],M.daDam,60);
  ve(c,cx,cy,1,()=>{o(c,0,0,84,80,M.da);
    c.beginPath();c.moveTo(-84,6);c.bezierCurveTo(-98,-98,60,-112,82,-18);c.quadraticCurveTo(40,-52,-6,-46);c.quadraticCurveTo(-60,-40,-84,6);c.fillStyle=M.toc;c.fill();
    c.save();c.translate(18,12);const chop=(t%2.7)<.12;
    for(const e of[-1,1]){const X=e*28;if(kieu=='cuoi'||chop){c.beginPath();c.arc(X,2,11,Math.PI*1.1,Math.PI*1.9);net(c,M.chu,5.5)}else if(kieu=='met'){c.beginPath();c.arc(X,-6,11,.1*Math.PI,.9*Math.PI);net(c,M.chu,5.5)}else{o(c,X,-2,8,10,M.chu);o(c,X-3,-6,3,3.5,'#fff')}}
    o(c,-46,20,12,8,M.ma);o(c,46,20,12,8,M.ma);
    c.beginPath();if(kieu=='met')c.arc(0,34,10,1.15*Math.PI,1.85*Math.PI);else c.arc(0,16,kieu=='cuoi'?15:11,.12*Math.PI,.88*Math.PI);net(c,M.moi,5);c.restore()},g);
  // chỗ cơ đang nhắc
  const cho={tay:[108,-22],vai:[48,sy+2],hong:[-165,-84],chan:[-262,-46],co:[96,sy-34]};
  for(const n in hl){const p=hl[n];if(p<=0)continue;const[X,Y]=cho[n],b=1+.12*Math.sin(t*7);c.globalAlpha=.32*kep(p);o(c,X,Y,62*b,62*b,M.san);c.globalAlpha=kep(p);o(c,X,Y,20,20,M.san);o(c,X,Y,8,8,'#fff');c.globalAlpha=1}
})}
function nen(m,m2,y){c.fillStyle=m;c.fillRect(0,0,1080,1600);c.beginPath();c.moveTo(0,1600);c.lineTo(0,y);for(let x=0;x<=1080;x+=20)c.lineTo(x,y+Math.sin(x/170+TT*1.1)*12);c.lineTo(1080,1600);c.closePath();c.fillStyle=m2;c.fill()}
const hoi=(x,y,p,t,co=130)=>ve(c,x,y+Math.sin(t*3+x)*8,nay(p),()=>chu(c,'?',0,0,co,M.chu),.1*Math.sin(t*2));
const tham=(x,y,w,m='#fff')=>o(c,x,y,w,w*.09,m);
let TT=0;
function khung(T){c.clearRect(0,0,1080,1600);TT=T;const s=CANH.find(s=>T>=s.a-1e-6&&T<s.b-1e-6);if(!s)return false;const t=T-s.a;c.save();
  const q=Math.min(em(t/.32),em((s.b-T)/.28));if(q<1){c.beginPath();c.arc(540,560,1000*q,0,7);c.clip()}s.f(t,T);c.restore();return true}
// Đổi giây trong live sang giây trong clip
const Q=x=>{for(const[a,b,t]of MOC)if(x>=a-.01&&x<=b+.01)return t+x-a;const s=MOC.filter(m=>m[0]>x).sort((p,q)=>p[0]-q[0])[0];return s?s[2]:0};
function the(x,y,w,h,p,g,m='#fff'){ve(c,x,y,nay(p),()=>{hop(c,-w/2,-h/2,w,h,52,m);c.save();c.beginPath();c.roundRect(-w/2,-h/2,w,h,52);c.clip();g();c.restore()})}
const tich=(x,y,s,p,m=M.ngoc)=>ve(c,x,y,s*nay(p),()=>{o(c,0,0,44,44,m);c.beginPath();c.moveTo(-19,2);c.lineTo(-5,17);c.lineTo(21,-14);net(c,'#fff',11)});
var bs=function(x,y,s,t,vui=true){me(c,x,y,s,t,{vui,ao:'#FFFFFF'});ve(c,x,y+Math.sin(t*2)*5,s,()=>{c.beginPath();c.moveTo(-62,-72);c.quadraticCurveTo(0,40,62,-72);c.fillStyle=M.duong;c.fill();c.beginPath();c.moveTo(-70,-66);c.bezierCurveTo(-95,60,-70,110,-50,130);c.moveTo(70,-66);c.bezierCurveTo(100,60,95,120,78,170);net(c,M.chu,10);o(c,78,188,24,24,M.san);o(c,78,188,10,10,'#fff');c.beginPath();c.moveTo(0,-8);c.lineTo(0,600);net(c,'#DDE3EE',5);hop(c,-150,120,70,12,5,M.san)})};
// Sóng phía trước, che gấu áo như "bản 1"
function song(m,y=1040){c.beginPath();c.moveTo(0,1600);c.lineTo(0,y);for(let x=0;x<=1080;x+=20)c.lineTo(x,y+Math.sin(x/170+TT*1.1)*12);c.lineTo(1080,1600);c.closePath();c.fillStyle=m;c.fill()}
const _bs=bs;bs=function(...a){const u=M.toc,v=M.vang;M.toc='#8A5A3C';M.vang='#8DB7E0';_bs(...a);M.toc=u;M.vang=v};

// Hình thêm dần từ các clip đã làm. Vẽ hình mới dùng lại được thì chép vào đây.
function matroi(x,y,s,t){ve(c,x,y,s,()=>{for(let i=0;i<10;i++){const a=t*.5+i*Math.PI/5;c.beginPath();c.moveTo(Math.cos(a)*78,Math.sin(a)*78);c.lineTo(Math.cos(a)*108,Math.sin(a)*108);net(c,SOC,13)}o(c,0,0,60,60,SOC)})}
function trang_(x,y,s,m='#FFF3C4'){ve(c,x,y,s,()=>{c.beginPath();c.arc(0,0,66,.35*Math.PI,1.65*Math.PI);c.bezierCurveTo(-20,-40,-20,40,30,59);c.closePath();c.fillStyle=m;c.fill()})}
// Bào thai co tròn trong bụng
function thai(x,y,s,t){ve(c,x,y+Math.sin(t*2)*6,s,()=>{c.beginPath();c.moveTo(-30,-20);c.bezierCurveTo(90,-60,130,70,40,112);c.bezierCurveTo(0,130,-50,110,-60,80);net(c,M.daDam,10);c.fillStyle=M.da;c.fill();doan([[30,100],[-50,130],[-64,76]],M.da,40);doan([[10,10],[-40,40],[-74,30]],M.daDam,28);o(c,-40,-50,74,70,M.da);c.beginPath();c.arc(-40,-54,74,1.05*Math.PI,1.95*Math.PI);c.closePath();c.fillStyle=M.toc;c.fill();for(const d of[-1,1]){c.beginPath();c.arc(-52+d*22,-34,8,.1*Math.PI,.9*Math.PI);net(c,M.chu,5)}c.beginPath();c.arc(-52,-16,8,.1*Math.PI,.9*Math.PI);net(c,M.moi,5)},.05*Math.sin(t*1.5))}
function khi(x,y,s,t){ // khỉ mẹ ôm khỉ con
  const N1='#9A6B4B',N2='#7C5339',S1='#F0CDA6';
  const dau=(X,Y,k,vui)=>ve(c,X,Y,k,()=>{for(const d of[-1,1]){o(c,d*98,-6,36,38,N1);o(c,d*98,-6,20,22,S1)}o(c,0,-10,100,96,N1);o(c,-34,-12,44,48,S1);o(c,34,-12,44,48,S1);o(c,0,34,66,46,S1);const ch=(t%2.9)<.12;for(const d of[-1,1]){if(vui||ch){c.beginPath();c.arc(d*32,-6,11,1.1*Math.PI,1.9*Math.PI);net(c,M.chu,6)}else{o(c,d*32,-10,10,12,M.chu);o(c,d*32-3,-15,4,4,'#fff')}}o(c,0,20,9,6,N2);c.beginPath();c.arc(0,30,18,.15*Math.PI,.85*Math.PI);net(c,M.moi,6)});
  ve(c,x,y+Math.sin(t*2)*5,s,()=>{c.beginPath();c.moveTo(130,250);c.bezierCurveTo(290,250,280,80,220,60+Math.sin(t*2)*14);net(c,N2,24);
    o(c,0,170,150,190,N1);o(c,0,180,98,140,S1);for(const d of[-1,1])o(c,d*96,340,74,36,N2);
    dau(0,-80,1.05,true);
    ve(c,10,150,1,()=>{o(c,0,70,66,84,N2);dau(-6,-20,.62,false);doan([[-40,40],[-90,10],[-112,-10]],N2,24);doan([[44,40],[92,14],[108,-14]],N2,24)});
    doan([[-140,90],[-200,250],[-30,262]],N1,46);doan([[140,90],[200,270],[50,282]],N1,46)})}
function ran(x,y,s,t){ve(c,x,y,s,()=>{const P=[];for(let i=0;i<=40;i++){const u=i/40;P.push([-190+u*330,20+Math.sin(u*11-t*6)*26*(1-u*.35)])}
  c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));net(c,'#4E9A6B',42);c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.setLineDash([2,34]);net(c,'#CBE6B4',14);c.setLineDash([]);
  const[X,Y]=P[40];if((t%1)<.45){c.beginPath();c.moveTo(X+50,Y-12);c.lineTo(X+88,Y-12);c.lineTo(X+104,Y-24);c.moveTo(X+88,Y-12);c.lineTo(X+104,Y);net(c,M.san,6)}o(c,X+18,Y-12,46,34,'#4E9A6B');o(c,X+28,Y-24,9,10,'#fff');o(c,X+30,Y-24,5,6,M.chu)})}
function bocap(x,y,s,t){ve(c,x,y,s,()=>{const m='#B5533C',w=Math.sin(t*10)*6;for(let i=0;i<4;i++)for(const d of[-1,1]){c.beginPath();c.moveTo(-40+i*26,0);c.lineTo(-54+i*30,d*48+w*(i%2?1:-1));net(c,m,9)}
  for(const d of[-1,1]){doan([[50,d*12],[96,d*54],[128,d*34]],m,13);ve(c,140,d*28,1,()=>{o(c,0,0,24,17,m);c.beginPath();c.moveTo(4,0);c.lineTo(40,-10);c.lineTo(40,10);c.closePath();c.fillStyle='#fff';c.fill()},d*Math.sin(t*6)*.2)}
  o(c,0,0,72,32,m);for(const i of[-34,-8,18]){c.beginPath();c.moveTo(i,-24);c.lineTo(i,24);net(c,'#8E3D2B',5)}
  const q=Math.sin(t*5)*6;c.beginPath();c.moveTo(-66,0);c.bezierCurveTo(-150,0,-160,-90,-90,-96+q);net(c,m,20);o(c,-82,-98+q,15,12,'#8E3D2B');for(const d of[-1,1])o(c,54,d*10,5,5,'#fff')})}
function ret(x,y,s,t){ve(c,x,y,s,()=>{for(let i=0;i<9;i++){const X=-140+i*34,Y=Math.sin(i*.8-t*6)*16;for(const d of[-1,1]){c.beginPath();c.moveTo(X,Y);c.lineTo(X-8+Math.sin(t*12+i)*7,Y+d*44);net(c,'#D98B3A',7)}}
  for(let i=0;i<9;i++)o(c,-140+i*34,Math.sin(i*.8-t*6)*16,23,21,i%2?'#8C4A3C':'#A65A48');const Y=Math.sin(6.4-t*6)*16;for(const d of[-1,1]){c.beginPath();c.moveTo(142,Y);c.quadraticCurveTo(176,Y+d*10,186,Y+d*30);net(c,'#D98B3A',6)}o(c,142,Y-6,5,6,'#fff')})}
function rom(x,y,w){for(let i=0;i<46;i++){const u=(i*.618)%1,X=x-w+u*2*w,h=Math.sqrt(Math.max(0,1-(u*2-1)**2))*80,Y=y-h*((i*.37)%1),a=((i*.77)%1-.5)*1.3;c.beginPath();c.moveTo(X-60*Math.cos(a),Y-60*Math.sin(a));c.lineTo(X+60*Math.cos(a),Y+60*Math.sin(a));net(c,i%3?'#E2B04A':'#C99433',9)}}
// Mẹ đang ngủ / người ngủ trong chăn, đầu bên trái
function ngu(x,y,s,t,ao,tocm){ve(c,x,y,s,()=>{hop(c,-270,20,540,44,22,'#C8CFE0');hop(c,-262,-42,170,76,34,'#fff');const th=Math.sin(t*2)*5;
  c.beginPath();c.moveTo(-110,24);c.bezierCurveTo(-110,-90-th,30,-110-th,140,-70);c.bezierCurveTo(230,-50,264,-20,264,24);c.closePath();c.fillStyle=ao;c.fill();
  o(c,-160,-50,68,64,tocm);o(c,-150,-40,56,54,M.da);c.beginPath();c.arc(-158,-52,62,Math.PI*.95,Math.PI*1.8);c.quadraticCurveTo(-150,-74,-218,-44);c.fillStyle=tocm;c.fill();
  for(const d of[-1,1]){c.beginPath();c.arc(-142+d*19,-40,8,.1*Math.PI,.9*Math.PI);net(c,M.chu,5)}c.beginPath();c.arc(-142,-22,7,.1*Math.PI,.9*Math.PI);net(c,M.moi,4.5);
  for(let i=0;i<3;i++){const q=(t*.45+i/3)%1;c.globalAlpha=Math.sin(q*Math.PI);chu(c,'Z',-80+q*90+i*8,-90-q*110,34+q*26,M.chu);c.globalAlpha=1}})}
function buico(x,y,s,t,l){ve(c,x+Math.sin(t*38)*9*l,y,s,()=>{for(let i=0;i<7;i++){const a=-1.2+i*.4+Math.sin(t*30+i)*.07*l;c.beginPath();c.moveTo(i*8-24,0);c.quadraticCurveTo(Math.sin(a)*90,-110,Math.sin(a)*170,-170*Math.cos(a)-20);net(c,i%2?'#4E9A6B':M.ngoc,30)}})}
function ta_(x,y,s){ve(c,x,y,s,()=>{hop(c,-80,-11,160,22,8,'#9AA3B5');for(const d of[-1,1]){hop(c,d*78-18,-58,36,116,12,M.chu);hop(c,d*108-13,-40,26,80,10,M.san)}})}
function nguoi(t,kieu){ // người que tròn: chạy hoặc ngồi yoga
  const w=Math.sin(t*9);
  if(kieu=='chay'){ve(c,0,Math.abs(w)*-10,1,()=>{doan([[0,40],[-30*w+26,80],[-60*w,128]],M.chu,30);doan([[0,40],[30*w+26,80],[60*w,128]],'#474A78',30);doan([[6,-48],[-46*w,-10],[-46*w+34,14]],M.daDam,22);c.beginPath();c.moveTo(10,-50);c.lineTo(0,40);net(c,M.san,64);doan([[8,-48],[46*w,-10],[46*w+34,14]],M.da,22);o(c,24,-118,42,42,M.da);c.beginPath();c.arc(20,-124,46,Math.PI*.85,Math.PI*1.85);c.closePath();c.fillStyle=M.toc;c.fill();doan([[-22,-134],[-62,-140+w*8],[-70,-100+w*10]],M.toc,22)})}
  else{const n=Math.sin(t*2)*4;doan([[-20,80],[-120,60],[-20,118]],M.chu,34);doan([[20,80],[120,60],[20,118]],M.chu,34);for(const d of[-1,1])doan([[d*24,-40+n],[d*110,-20],[d*96,64]],M.da,22);c.beginPath();c.moveTo(0,-38+n);c.lineTo(0,74);net(c,M.ngoc,68);o(c,0,-108+n,42,42,M.da);c.beginPath();c.arc(0,-116+n,46,Math.PI*.95,Math.PI*2.05);c.closePath();c.fillStyle=M.toc;c.fill();o(c,0,-172+n,22,22,M.toc);for(const e of[-1,1]){c.beginPath();c.arc(e*15,-104+n,7,.1*Math.PI,.9*Math.PI);net(c,M.chu,4)}c.beginPath();c.arc(0,-96+n,9,.15*Math.PI,.85*Math.PI);net(c,M.moi,4)}}
const not_=(x,y,s,m)=>ve(c,x,y,s,()=>{o(c,-22,30,18,14,m,-.3);o(c,32,18,18,14,m,-.3);c.beginPath();c.moveTo(-6,28);c.lineTo(-6,-40);c.lineTo(48,-52);c.lineTo(48,16);net(c,m,8)});
function hoa(x,y,s,t,m){ve(c,x,y,s,()=>{doan([[0,0],[6,-50],[Math.sin(t*2)*6,-100]],M.ngoc,10);ve(c,Math.sin(t*2)*6,-110,1,()=>{for(let k=0;k<6;k++)o(c,Math.cos(k*1.047)*28,Math.sin(k*1.047)*28,20,20,m);o(c,0,0,16,16,SOC)})})}
function chim(x,y,s,t){ve(c,x,y+Math.sin(t*4)*8,s,()=>{c.beginPath();c.moveTo(-52,0);c.lineTo(-100,-26);c.lineTo(-92,18);c.closePath();c.fillStyle='#5E92CC';c.fill();o(c,0,0,60,44,'#8DB7E0');o(c,46,-32,32,30,'#8DB7E0');c.beginPath();c.moveTo(74,-38);c.lineTo(104,-28);c.lineTo(74,-20);c.closePath();c.fillStyle=SOC;c.fill();o(c,54,-38,5,6,M.chu);ve(c,-6,-10,1,()=>o(c,0,-24,20,40,'#5E92CC'),Math.sin(t*12)*.7)})}
function nao(x,y,s,t){ve(c,x,y,s*(1+.025*Math.sin(t*4)),()=>{const P='#F4A9A0',Dd='#DD7F76';for(const[X,Y,r]of[[-120,-20,100],[-60,-110,95],[60,-110,95],[120,-20,100],[-85,70,92],[85,70,92],[0,-20,150],[0,90,80]])o(c,X,Y,r,r*.92,P);
  c.beginPath();c.moveTo(0,-195);c.quadraticCurveTo(14,-140,0,-92);for(const d of[-1,1]){c.moveTo(d*60,-150);c.quadraticCurveTo(d*120,-130,d*100,-80);c.moveTo(d*170,-50);c.quadraticCurveTo(d*120,-40,d*140,10);c.moveTo(d*145,75);c.quadraticCurveTo(d*95,70,d*90,115)}net(c,Dd,11);
  for(const d of[-1,1]){c.beginPath();c.arc(d*48,-6,18,1.1*Math.PI,1.9*Math.PI);net(c,M.chu,9);o(c,d*84,26,20,13,'#EE7D70')}c.beginPath();c.arc(0,16,26,.12*Math.PI,.88*Math.PI);net(c,M.moi,9)})}
