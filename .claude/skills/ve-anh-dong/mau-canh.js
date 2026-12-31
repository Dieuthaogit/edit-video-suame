// Mẫu để chép ra rồi sửa cho từng clip. Mỗi cảnh: a, b là giây bắt đầu và kết thúc trong clip,
// f(t,T) vẽ một hình: t là giây trong cảnh, T là giây trong clip.
// Q(giây trong live) đổi sang giây trong clip, dùng khi hình phải bật đúng lúc nói một từ.
const CANH=[
 // Kiểu 1: tình huống. Mẹ bế con, hai nhãn bật theo lời.
 {a:2.0,b:6.0,f(t,T){nen('#FCF0CF','#F6CF74',1040);
   me(c,540,640,.86,T,{vui:false,bong:true,ao:M.ngoc});song('#F6CF74',1040);
   nhan(c,'Bé đòi mẹ cả ngày',540,140,(t+.05)*3,M.chu,'#fff',50);
   nhan(c,'Đòi ẵm',190,420,(t-.6)*3,M.ngoc,'#fff',50);
   nhan(c,'Đòi ti',890,420,(t-1.4)*3,M.san,'#fff',50);hoi(890,640,(t-2)*3,T)}},
 // Kiểu 2: các bước. Thẻ hiện lần lượt, có dấu tích.
 {a:8.0,b:12.0,f(t,T){nen('#DCEFE8','#9ED1C5',1090);
   [['1','Tập nằm sấp',300,.1],['2','Tập ngóc đầu',590,1.2],['3','Rồi mới học lẫy',880,2.3]].forEach(([n,s,y,d])=>
     the(540,y,940,230,(t-d)*3,()=>{o(c,-370,0,58,58,M.san);chu(c,n,-370,4,64,'#fff');chu(c,s,-280,2,54,M.chu,800,'left');tich(390,0,1.05,(t-d-.5)*3)}))}},
 // Kiểu 3: em bé vận động. r: 0 nằm ngửa, 1 nằm sấp; h: ngóc đầu; d: chống tay; hl: nhóm cơ đang nhắc.
 {a:14.0,b:18.0,f(t,T){nen('#E1E8F6','#AFC2E6',900);tham(520,1000,460);
   const r=S((t-.4)/.9),h=S((t-1.6)/.8);besap(550,985,1.4,T,{r,h,d:h*.8,kieu:h>.6?'cuoi':'mo',hl:{co:h,vai:h}});
   nhan(c,'Cổ và vai cứng cáp dần',540,200,(t-.2)*3,M.ngoc,'#fff',50)}}];
