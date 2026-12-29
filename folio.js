const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
$('#copy').onclick=async e=>{
 const button=e.currentTarget, address=$('.email').href.slice(7);
 try{await navigator.clipboard.writeText(address);button.textContent='복사 완료'}
 catch{prompt('이메일 주소를 복사하세요',address)}
 setTimeout(()=>button.textContent='주소 복사',2000)
};
const dialog=$('dialog');
all('.zoom').forEach(button=>button.onclick=()=>{
 const source=button.querySelector('img');
 dialog.querySelector('img').src=source.src;
 dialog.querySelector('img').alt=source.alt;
 dialog.classList.remove('large');dialog.showModal();
 dialog.scrollTo(0,0);
});
dialog.onclick=e=>{
 if(e.target.tagName==='IMG')dialog.classList.toggle('large');
 else dialog.close();
};
const buttons=all('[data-img]');
buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));
 const keys=b.dataset.img==='both'?['desktop','mobile']:[b.dataset.img];
 $('.stage').replaceChildren(...keys.map(k=>{
 const img=new Image();img.src=k+'.webp';img.alt=buttons.find(t=>t.dataset.img===k).textContent;return img;
 }));
});
const articles=all('article'), links=all('aside a');
function indicate(){
 let current=articles.filter(a=>a.getBoundingClientRect().top<=innerHeight*.45).length-1;
 links.forEach((a,i)=>a.classList.toggle('active',i===Math.max(0,current)));
}
if(articles.length){indicate();addEventListener('scroll',indicate,{passive:true})}

const siteNav=document.querySelector('.site-nav');
if(siteNav){
 const navToggle=()=>siteNav.classList.toggle('scrolled',scrollY>8);
 ['scroll','resize','pageshow'].forEach(t=>addEventListener(t,navToggle,{passive:true}));
 navToggle();
}
