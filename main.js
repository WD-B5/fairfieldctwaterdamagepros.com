(function(){var n=document.querySelector('nav.mainnav'),b=document.querySelector('.menu-btn'),d=document.querySelector('.has-drop'),db=document.querySelector('.drop-btn');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
if(db){db.addEventListener('click',function(){var o=d.classList.toggle('open');db.setAttribute('aria-expanded',o?'true':'false');});}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n){n.classList.remove('open');if(d){d.classList.remove('open');}}});})();