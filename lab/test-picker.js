<style>
/* TEST COPY ONLY: play War Games against the computer (online matching doesn't run inside the test page) */
#reTest{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;background:#120d08 url(menu/wg_redenv.webp) center/cover;font-family:Georgia,serif;color:#f3e9d5;padding:16px;overflow:auto}
#reTest[hidden]{display:none!important}
#reTest .box{display:flex;flex-direction:column;gap:12px;background:rgba(18,10,6,.84);padding:22px 30px;border-radius:16px;max-width:620px;text-align:center}
#reTest h1{margin:0;font:700 28px Cinzel,Georgia,serif;letter-spacing:.06em}
#reTest .k{font:700 12px Cinzel,Georgia,serif;letter-spacing:.3em;color:#e2b85a}
#reTest p{margin:0;font-style:italic;color:#ead9b8;font-size:15px}
#reTest .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
#reTest button{font:700 14px Cinzel,Georgia,serif;letter-spacing:.08em;padding:10px 18px;border:0;border-radius:10px;background:rgba(243,233,213,.16);color:#f3e9d5;cursor:pointer}
#reTest button[aria-pressed=true]{background:#e2b85a;color:#2a1a0e}
#reTest button.go{background:#9b3324;font-size:16px;padding:12px 30px}
#reTest small{color:#bfae8e;font-size:12px}
@media (max-height:500px){#reTest .box{padding:10px 18px;gap:7px}#reTest h1{font-size:20px}#reTest button{padding:6px 12px;font-size:12px}}
</style>
<div id="reTest"><div class="box">
 <div class="k">TEST · WAR GAMES VS THE COMPUTER</div>
 <h1>Pick a War Game</h1>
 <div class="row" id="reTestM"><button type="button" data-m="redenv" aria-pressed="true">Fortune</button><button type="button" data-m="scholars" aria-pressed="false">Scholars</button><button type="button" data-m="clash" aria-pressed="false">Clash of Dragons</button></div>
 <p>Computer</p>
 <div class="row" id="reTestL"><button type="button" data-l="blind" aria-pressed="false">Recruit</button><button type="button" data-l="reactive" aria-pressed="true">Captain</button><button type="button" data-l="hard" aria-pressed="false">General</button><button type="button" data-l="expert" aria-pressed="false">Commander</button></div>
 <button type="button" class="go" onclick="reTestGo()">Start</button>
 <button type="button" onclick="$('reTest').hidden=true;try{$('hmBoot').hidden=true;}catch(e){}showScreen('menu',null);">Go to the Play page</button>
 <small>Only in this test copy. Fortune here: a free opening fortune for both players when the battle starts; no luck after that — your next card is a fortune only when the bar is full (Synergies fill +12.5 / 25 / 37.5 / 50%). Bridge limit 15, 20 from 5:00. A full bridge still sends — it only fills the fortune bar. Enter opens a fortune card. Income never drops below 5g/s; the treasury pays +200 every minute. Send recharges in 10s, instantly from 5:00. After each match you come back here.</small>
</div></div>
<script>
['reTestM','reTestL'].forEach(id=>document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>document.querySelectorAll('#'+id+' button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))));
function reTestGo(){const m=document.querySelector('#reTestM [aria-pressed=true]').dataset.m,l=document.querySelector('#reTestL [aria-pressed=true]').dataset.l;
  $('reTest').hidden=true;try{sndUnlock();}catch(e){}try{$('hmBoot').hidden=true;hmShow('hmTutAsk',false);}catch(e){}
  WG_ON=true;WG_MODE=m;window._botGo=true;try{hmStartVsCpu(l);}finally{window._botGo=false;}HM.mode='wargames';HM.opp='Computer';}
hmTutAsk=function(){};
RE_FILL=true;RE_STEP=12.5;RE_CAP=true;RE_FULLSEND=true;RE_GOLD=true;RE_SEND=true;RE_CAPS=[15,20];RE_OPEN=true;   /* test: bar full = fortune; +12.5/25/37.5/50% per Synergy level; bridge 20 → 25 at 5:00; a full bridge still sends (fills the bar only) */
{const _tm=hmToMenu;hmToMenu=function(){const r=_tm.apply(this,arguments);setTimeout(()=>{$('reTest').hidden=false;},900);return r;};}
</script>
