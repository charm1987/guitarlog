// GuitarLog - Practice Tracker
(function(){
'use strict';
const i18n={
en:{timer:'Timer',log:'Log',stats:'Stats',start:'Start',stop:'Stop',reset:'Reset',day_streak:'day streak',
total_practice:'total',today:'today',practice_log:'Practice Log',language:'Language',
scales:'Scales',chords:'Chords',songs:'Songs',technique:'Technique',theory:'Theory',other:'Other',
statistics:'Statistics',chord_ref:'Quick Chord Reference',total_time:'Total time',sessions:'Sessions',
by_category:'By Category',no_log:'No sessions yet. Start practicing!',what_placeholder:'What are you practicing?'},
zh:{timer:'\u8ba1\u65f6',log:'\u65e5\u5fd7',stats:'\u7edf\u8ba1',start:'\u5f00\u59cb',stop:'\u505c\u6b62',reset:'\u91cd\u7f6e',day_streak:'\u5929\u8fde\u7eed',
total_practice:'\u603b\u8ba1',today:'\u4eca\u5929',practice_log:'\u7ec3\u4e60\u65e5\u5fd7',language:'\u8bed\u8a00',
scales:'\u97f3\u9636',chords:'\u548c\u5f26',songs:'\u66f2\u5b50',technique:'\u6280\u5de7',theory:'\u7406\u8bba',other:'\u5176\u4ed6',
statistics:'\u7edf\u8ba1',chord_ref:'\u548c\u5f26\u53c2\u8003',total_time:'\u603b\u65f6\u95f4',sessions:'\u6b21\u6570',
by_category:'\u6309\u5206\u7c7b',no_log:'\u8fd8\u6ca1\u6709\u7ec3\u4e60\u8bb0\u5f55\u3002',what_placeholder:'\u7ec3\u4e60\u4ec0\u4e48\uff1f'},
es:{timer:'Timer',log:'Registro',stats:'Estad\u00edsticas',start:'Iniciar',stop:'Parar',reset:'Reset',day_streak:'d\u00edas',
total_practice:'total',today:'hoy',practice_log:'Registro',language:'Idioma',
scales:'Escalas',chords:'Acordes',songs:'Canciones',technique:'T\u00e9cnica',theory:'Teor\u00eda',other:'Otro',
statistics:'Estad\u00edsticas',chord_ref:'Acordes',total_time:'Tiempo total',sessions:'Sesiones',
by_category:'Por categor\u00eda',no_log:'Sin sesiones. \u00a1Empieza!',what_placeholder:'\u00bfQu\u00e9 practicas?'},
ja:{timer:'\u30bf\u30a4\u30de\u30fc',log:'\u30ed\u30b0',stats:'\u7d71\u8a08',start:'\u30b9\u30bf\u30fc\u30c8',stop:'\u30b9\u30c8\u30c3\u30d7',reset:'\u30ea\u30bb\u30c3\u30c8',day_streak:'\u65e5\u9023\u7d9a',
total_practice:'\u5408\u8a08',today:'\u4eca\u65e5',practice_log:'\u7df4\u7fd2\u30ed\u30b0',language:'\u8a00\u8a9e',
scales:'\u30b9\u30b1\u30fc\u30eb',chords:'\u30b3\u30fc\u30c9',songs:'\u66f2',technique:'\u30c6\u30af\u30cb\u30c3\u30af',theory:'\u7406\u8ad6',other:'\u305d\u306e\u4ed6',
statistics:'\u7d71\u8a08',chord_ref:'\u30b3\u30fc\u30c9\u53c2\u8003',total_time:'\u5408\u8a08\u6642\u9593',sessions:'\u56de\u6570',
by_category:'\u30ab\u30c6\u30b4\u30ea\u5225',no_log:'\u30bb\u30c3\u30b7\u30e7\u30f3\u306a\u3057\u3002',what_placeholder:'\u4f55\u3092\u7df4\u7fd2\uff1f'},
de:{timer:'Timer',log:'Log',stats:'Statistik',start:'Start',stop:'Stop',reset:'Reset',day_streak:'Tage',
total_practice:'Gesamt',today:'Heute',practice_log:'Log',language:'Sprache',
scales:'Tonleitern',chords:'Akkorde',songs:'Lieder',technique:'Technik',theory:'Theorie',other:'Andere',
statistics:'Statistik',chord_ref:'Akkorde',total_time:'Gesamtzeit',sessions:'Sitzungen',
by_category:'Nach Kategorie',no_log:'Keine Sitzungen.',what_placeholder:'Was \u00fcbst du?'},
fr:{timer:'Minuteur',log:'Journal',stats:'Stats',start:'D\u00e9but',stop:'Stop',reset:'Reset',day_streak:'jours',
total_practice:'total',today:"auj.",practice_log:'Journal',language:'Langue',
scales:'Gammes',chords:'Accords',songs:'Morceaux',technique:'Technique',theory:'Th\u00e9orie',other:'Autre',
statistics:'Statistiques',chord_ref:'Accords',total_time:'Temps total',sessions:'S\u00e9ances',
by_category:'Par cat\u00e9gorie',no_log:'Pas de s\u00e9ances.',what_placeholder:'Que pratiquez-vous ?'}
};
const SK='guitarlog_data';
let state={lang:'en',sessions:[]};
let timerInterval=null,startTime=null,elapsed=0;

const CHORDS=[
{name:'C',dia:' x32010\n ||*|*|\n |*||*|'},
{name:'D',dia:' xx0232\n |||*|*\n ||*||*'},
{name:'E',dia:' 022100\n *||*||\n |*||*|'},
{name:'G',dia:' 320003\n *|||*|\n |*|*||'},
{name:'A',dia:' x02220\n ||***|\n ||||||'},
{name:'Am',dia:' x02210\n ||*|*|\n |*||*|'},
{name:'Em',dia:' 022000\n *||*||\n ||||||'},
{name:'Dm',dia:' xx0231\n |||*|*\n ||*|||'},
{name:'F',dia:' 133211\n *|*|*|\n |*|*||'},
{name:'B7',dia:' x21202\n |*|*|*\n *|||||'},
{name:'C7',dia:' x32310\n ||*|*|\n |*||*|'},
{name:'G7',dia:' 320001\n *|||*|\n |*|*||'}
];

function load(){try{const r=localStorage.getItem(SK);if(r)state={...state,...JSON.parse(r)};}catch(e){}}
function save(){try{localStorage.setItem(SK,JSON.stringify(state));}catch(e){}}
function t(k){return(i18n[state.lang]&&i18n[state.lang][k])||i18n.en[k]||k;}
function applyI18n(){document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.getAttribute('data-i18n')));}
function genId(){return's'+Date.now().toString(36);}
function todayKey(){return new Date().toISOString().split('T')[0];}

function fmtTime(sec){const m=Math.floor(sec/60),s=sec%60;return`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
function fmtDuration(sec){const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60);return h>0?`${h}h${m}m`:`${m}m`;}

function getStreak(){
    const dates=new Set(state.sessions.map(s=>s.date));
    let streak=0,d=new Date();
    for(let i=0;i<365;i++){
        const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
        if(dates.has(k)){streak++;}else if(i>0){break;}
        d.setDate(d.getDate()-1);
    }
    return streak;
}

function updateStats(){
    const streak=getStreak();
    const totalSec=state.sessions.reduce((s,x)=>s+x.duration,0);
    const todaySec=state.sessions.filter(s=>s.date===todayKey()).reduce((s,x)=>s+x.duration,0);
    document.getElementById('statStreak').textContent=streak;
    document.getElementById('statTotal').textContent=fmtDuration(totalSec);
    document.getElementById('statToday').textContent=fmtDuration(todaySec);
}

function startTimer(){
    startTime=Date.now();
    timerInterval=setInterval(()=>{
        elapsed=Math.floor((Date.now()-startTime)/1000);
        document.getElementById('timerDisplay').textContent=fmtTime(elapsed);
    },1000);
    document.getElementById('btnStart').style.display='none';
    document.getElementById('btnStop').style.display='';
    document.getElementById('btnReset').style.display='';
}

function stopTimer(){
    clearInterval(timerInterval);
    if(elapsed<5)return;
    const cat=document.getElementById('selectCategory').value;
    const what=document.getElementById('inputWhat').value.trim();
    state.sessions.push({id:genId(),date:todayKey(),category:cat,what:what||t(cat),duration:elapsed});
    save();updateStats();
    elapsed=0;startTime=null;
    document.getElementById('timerDisplay').textContent='00:00';
    document.getElementById('inputWhat').value='';
    document.getElementById('btnStart').style.display='';
    document.getElementById('btnStop').style.display='none';
    document.getElementById('btnReset').style.display='none';
}

function resetTimer(){
    clearInterval(timerInterval);elapsed=0;startTime=null;
    document.getElementById('timerDisplay').textContent='00:00';
    document.getElementById('btnStart').style.display='';
    document.getElementById('btnStop').style.display='none';
    document.getElementById('btnReset').style.display='none';
}

function renderLog(){
    const list=document.getElementById('logList');
    if(state.sessions.length===0){list.innerHTML=`<div class="empty-state"><div class="empty-icon">&#127928;</div><p>${t('no_log')}</p></div>`;return;}
    list.innerHTML='';
    [...state.sessions].reverse().forEach(s=>{
        const icons={scales:'&#127908;',chords:'&#127928;',songs:'&#127925;',technique:'&#9889;',theory:'&#128218;',other:'&#127911;'};
        const item=document.createElement('div');
        item.className='log-item';
        item.innerHTML=`
            <button class="log-delete" data-id="${s.id}">&times;</button>
            <div class="log-icon">${icons[s.category]||'&#127928;'}</div>
            <div class="log-info"><div class="log-what">${s.what}</div><div class="log-meta">${s.date} &middot; ${t(s.category)}</div></div>
            <div class="log-duration">${fmtDuration(s.duration)}</div>
        `;
        item.querySelector('.log-delete').addEventListener('click',()=>{state.sessions=state.sessions.filter(x=>x.id!==s.id);save();updateStats();renderLog();});
        list.appendChild(item);
    });
}

function renderStats(){
    const cats={};let totalSec=0;
    state.sessions.forEach(s=>{cats[s.category]=(cats[s.category]||0)+s.duration;totalSec+=s.duration;});
    const bd=document.getElementById('statsBreakdown');
    bd.innerHTML=`
        <div class="breakdown-row"><span>${t('total_time')}</span><span>${fmtDuration(totalSec)}</span></div>
        <div class="breakdown-row"><span>${t('sessions')}</span><span>${state.sessions.length}</span></div>
        <div style="margin:12px 0 6px;font-size:13px;font-weight:600;color:var(--text2)">${t('by_category')}</div>
        ${Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="breakdown-row"><span>${t(k)}</span><span>${fmtDuration(v)}</span></div>`).join('')}
    `;
    // Chords
    const grid=document.getElementById('chordGrid');
    grid.innerHTML=CHORDS.map(c=>`<div class="chord-cell"><div class="chord-name">${c.name}</div><div class="chord-diagram">${c.dia}</div></div>`).join('');
}

function switchView(viewId){
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
    const nb=document.querySelector(`.nav-item[data-view="${viewId}"]`);if(nb)nb.classList.add('active');
    if(viewId==='viewLog')renderLog();
    if(viewId==='viewStats')renderStats();
}

function init(){
    load();applyI18n();updateStats();
    // Update category select options
    const sel=document.getElementById('selectCategory');
    sel.innerHTML=['scales','chords','songs','technique','theory','other'].map(k=>`<option value="${k}">${t(k)}</option>`).join('');

    document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>switchView(btn.getAttribute('data-view'))));
    document.getElementById('btnStart').addEventListener('click',startTimer);
    document.getElementById('btnStop').addEventListener('click',stopTimer);
    document.getElementById('btnReset').addEventListener('click',resetTimer);

    document.getElementById('btnLang').addEventListener('click',()=>document.getElementById('modalLang').style.display='flex');
    document.getElementById('btnCloseLang').addEventListener('click',()=>document.getElementById('modalLang').style.display='none');
    document.getElementById('modalLang').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.style.display='none';});
    document.querySelectorAll('.lang-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
            state.lang=btn.getAttribute('data-lang');save();applyI18n();updateStats();
            const sel=document.getElementById('selectCategory');
            sel.innerHTML=['scales','chords','songs','technique','theory','other'].map(k=>`<option value="${k}">${t(k)}</option>`).join('');
            document.getElementById('inputWhat').placeholder=t('what_placeholder');
            document.getElementById('modalLang').style.display='none';
        });
    });
    document.getElementById('inputWhat').placeholder=t('what_placeholder');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
