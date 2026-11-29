const $=s=>document.querySelector(s);let bn=false;let posts=[["Anika Rahman","A quiet afternoon, a cup of tea, and a memory worth keeping. ☁️",24],["Tanvir Hasan","Small moments make the biggest memories. #Forever",18]];
function render(){ $('#posts').innerHTML=posts.map((p,i)=>`<article class="post"><b>${p[0]}</b><p>${p[1].replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</p><button data-like="${i}">♡ ${p[2]}</button><button onclick="toast('Comments will be added later')">Comment</button></article>`).join('');}
function toast(t){$('#toast').textContent=t;$('#toast').style.display='block';setTimeout(()=>$('#toast').style.display='none',2200)}
$('#lang').onclick=()=>{bn=!bn;$('#lang').textContent=bn?'English':'বাংলা';document.querySelectorAll('[data-en]').forEach(e=>e.textContent=bn?e.dataset.bn:e.dataset.en);};
$('#join').onclick=()=>toast('Account setup will be connected in the next step.');
$('#login').onclick=()=>toast('Secure login needs a backend connection.');
function post(){ $('#dlg').showModal(); }$('#new').onclick=post;$('#navpost').onclick=post;
$('#publish').onclick=e=>{e.preventDefault();let v=$('#content').value.trim();if(!v)return;posts.unshift(['You',v,0]);$('#content').value='';$('#dlg').close();render();toast('Post added to this preview.');};
$('#posts').onclick=e=>{let b=e.target.closest('[data-like]');if(b){posts[+b.dataset.like][2]++;render();}};
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{['feed','profile','capsules'].forEach(id=>$('#'+id).hidden=id!==b.dataset.page);document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x===b));});
render();if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));