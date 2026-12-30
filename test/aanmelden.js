/* Gedeelde formulierlogica. Slaat niets op: de aanmelding gaat via de mail van de bezoeker. */
(function(){
var C=window.AVOND,AAN='secretaris@jovdhartvanbrabant.nl',$=function(i){return document.getElementById(i)},f=$('f');
var schoon=function(v){return (v||'').replace(/\s+/g,' ').trim()};
var plus=$('plus1'),pv=$('plus1-veld');
function gast(){if(plus)pv.hidden=!plus.checked}
if(plus){plus.addEventListener('change',gast);window.addEventListener('pageshow',gast)}
function goed(v){
  if(v.hidden)return true;
  var i=v.querySelector('input,textarea'),t=schoon(i.value);
  if(i.type==='radio')return !!v.querySelector('input:checked');
  if(i.type==='checkbox')return !v.hasAttribute('data-moet')||i.checked;
  if(v.hasAttribute('data-moet')&&!t)return false;
  if(i.type==='email')return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t);
  if(i.type==='tel'){var n=t.replace(/[\s\-().]/g,'');return /^0\d{9}$/.test(n)||/^(\+|00)\d{7,15}$/.test(n)}
  return true}
f.addEventListener('input',function(e){var v=e.target.closest('.mis');if(v&&goed(v)){v.classList.remove('mis');v.querySelectorAll('[aria-invalid]').forEach(function(i){i.removeAttribute('aria-invalid')})}});
f.addEventListener('submit',function(e){e.preventDefault();gast();
  var eerste=null;
  f.querySelectorAll('.veld').forEach(function(v){var ok=goed(v),i=v.querySelector('input,textarea');v.classList.toggle('mis',!ok);if(ok)i.removeAttribute('aria-invalid');else{i.setAttribute('aria-invalid','true');eerste=eerste||i}});
  if(eerste){eerste.focus();return}
  var r=[];
  f.querySelectorAll('[data-label]').forEach(function(el){
    if(el.closest('[hidden]'))return;var w;
    if(el.tagName==='FIELDSET')w=[].map.call(el.querySelectorAll('input:checked'),function(x){return x.value}).join(', ');
    else if(el.type==='checkbox')w=el.checked?'ja':'nee';else w=schoon(el.value);
    if(w)r.push(el.dataset.label+': '+w)});
  var naam=schoon($('voornaam').value+' '+$('achternaam').value),onderwerp=C.onderwerp+' — '+naam;
  var tekst=C.intro+'\n\n'+r.join('\n')+'\n\n— verstuurd via '+location.hostname;
  $('tekst').value='Aan: '+AAN+'\nOnderwerp: '+onderwerp+'\n\n'+tekst;
  (window.openMail||function(u){location.href=u})('mailto:'+AAN+'?subject='+encodeURIComponent(onderwerp)+'&body='+encodeURIComponent(tekst));
  f.hidden=true;$('klaar').hidden=false;$('klaar').focus({preventScroll:true});$('aanmelden').scrollIntoView()});
$('toon').onclick=function(){$('kopie').hidden=false;$('tekst').select()};
$('kopieer').onclick=function(){var b=this,t=$('tekst'),ok=function(){b.textContent='Gekopieerd'},nood=function(){t.select();if(document.execCommand('copy'))ok()};navigator.clipboard?navigator.clipboard.writeText(t.value).then(ok,nood):nood()};
$('terug').onclick=function(e){e.preventDefault();$('klaar').hidden=true;f.hidden=false;$('voornaam').focus()};
$('ics').onclick=function(){
  var z=function(d){return new Date(d).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')},x=function(s){return s.replace(/[,;\\]/g,'\\$&')};
  var t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//JOVD Hart van Brabant//NL','BEGIN:VEVENT','UID:'+C.uid+'@jovdhvb.nl','DTSTAMP:'+z(new Date()),'DTSTART:'+z(C.start),'DTEND:'+z(C.eind),'SUMMARY:'+x(C.titel),'LOCATION:'+x(C.plek),'URL:'+location.href.split('#')[0],'END:VEVENT','END:VCALENDAR'].join('\r\n');
  var u=URL.createObjectURL(new Blob([t],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download=C.uid+'.ics';a.click();setTimeout(function(){URL.revokeObjectURL(u)},1000)};
})();
