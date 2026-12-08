// 실험 페이지 공통: 머리줄 아래 읽은 만큼 차오르는 노란 선, 목록 링크가 없는 페이지엔 머리줄 붙이기
(()=>{
let top=document.querySelector('.mm-chrome');
if(!top){
 const field={'기어 물림과 기어비':['machine','기계요소'],'절삭 이론과 공구 수명':['process','가공·용접']}[decodeURIComponent(location.pathname.split('/').pop()).replace(/\.html$/,'')];
 top=document.createElement('div');top.className='lab-bar';top.setAttribute('role','banner');
 top.innerHTML='<a href="index.html">기계·금속 교수학습자료</a>'+(field?'<span><a href="index.html#'+field[0]+'">'+field[1]+'</a> 자료 목록으로</span>':'');
 document.body.prepend(top);
 const old=document.querySelector('.masthead');if(old)old.hidden=true; // 원래 머리줄과 겹치지 않게
}
const bar=document.createElement('i');bar.className='lab-progress';bar.setAttribute('aria-hidden','true');top.appendChild(bar);
const set=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';};
addEventListener('scroll',set,{passive:true});addEventListener('resize',set);set();
})();
