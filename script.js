(function(){
var root=document.documentElement,btn=document.getElementById('lang');
function set(l){root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
 document.title=l==='ar'?'سلمى العزمي | مطورة ويب وذكاء اصطناعي':'Salma Alazmi | Full-Stack Developer & AI Engineer';
 btn.textContent=l==='ar'?'English':'العربية';
 try{localStorage.setItem('lang',l)}catch(e){}}
var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
set(saved||((navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en'));
btn.addEventListener('click',function(){set(root.lang==='ar'?'en':'ar')});
})();
(function(){
var r=document.documentElement,b=document.getElementById('theme');
function s(t){r.setAttribute('data-theme',t);b.textContent=t==='dark'?'☀️':'🌙';try{localStorage.setItem('theme',t)}catch(e){}}
var sv=null;try{sv=localStorage.getItem('theme')}catch(e){}
s(sv||'light');
b.addEventListener('click',function(){s(r.getAttribute('data-theme')==='dark'?'light':'dark')});
})();