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