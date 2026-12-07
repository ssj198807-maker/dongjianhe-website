const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航':'打开导航');nav.classList.toggle('open',open)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','打开导航');menu.focus()}});
const form=document.querySelector('#brief-form');
if(form){
 const allowed=['AEO认证辅导','标准对照与模拟评估','进出口活动内部审查','关务与岗位培训','持续合规与复核准备','希望先沟通了解'];
 const requested=new URLSearchParams(location.search).get('service');if(allowed.includes(requested))form.elements.service.value=requested;
 form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);const company=String(data.get('company')||'').trim();const need=String(data.get('need')||'').trim();if(!company||!need){form.querySelector(!company?'[name="company"]':'[name="need"]').focus();return}const text=['东见合咨询需求摘要','企业名称：'+company,'服务需求：'+data.get('service'),'当前阶段：'+data.get('stage'),'希望解决的问题：'+need,'说明：本摘要仅在当前页面生成，尚未发送或提交。'].join('\n');document.querySelector('#brief-text').value=text;document.querySelector('#brief-result').hidden=false;document.querySelector('#copy-status').textContent='摘要已生成，尚未发送。';document.querySelector('#brief-text').focus()});
 document.querySelector('#copy-brief').addEventListener('click',async()=>{const field=document.querySelector('#brief-text');try{await navigator.clipboard.writeText(field.value);document.querySelector('#copy-status').textContent='摘要已复制，可粘贴保存。'}catch{field.focus();field.select();document.querySelector('#copy-status').textContent='请使用系统复制命令，复制已选中的摘要。'}});
}

const newsSearch=document.querySelector('#news-search');
if(newsSearch){
 let category='全部';
 const items=[...document.querySelectorAll('.news-item')];
 const filterNews=()=>{
  const q=newsSearch.value.trim().toLocaleLowerCase();
  let count=0;
  items.forEach(item=>{const visible=(category==='全部'||item.dataset.category===category)&&item.textContent.toLocaleLowerCase().includes(q);item.hidden=!visible;if(visible)count++;});
  document.querySelector('#news-count').textContent='共 '+count+' 篇内容';
  document.querySelector('#news-empty').hidden=count>0;
 };
 document.querySelectorAll('.news-tabs button').forEach(button=>button.addEventListener('click',()=>{
  category=button.dataset.category;
  document.querySelectorAll('.news-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  filterNews();
 }));
 newsSearch.addEventListener('input',filterNews);filterNews();
}
