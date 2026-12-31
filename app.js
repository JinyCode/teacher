/* ========== 기본 설정 ========== */
// 고양이 학교 아이콘 (여기만 고치면 잠금화면·학생명단 아이콘이 함께 바뀜)
const CAT_SVG='<svg class="cat school" viewBox="0 0 120 112" xmlns="http://www.w3.org/2000/svg"><ellipse cx="58" cy="104" rx="40" ry="5" fill="#6E56B0" opacity=".14"/><g transform="translate(58 58) scale(3.3) translate(-16 -16.2)"><path d="M5 15.5 L9 9 L10.5 4.5 L13 8 L16 5.8 L19 8 L21.5 4.5 L23 9 L27 15.5 V27 H5Z" fill="#FFDCCB" stroke="#6E56B0" stroke-width="1.6" stroke-linejoin="round"/><path d="M10.6 7.2 L11.6 9.6 L12.6 9.1Z" fill="#F7B6CF"/><path d="M21.4 7.2 L20.4 9.6 L19.4 9.1Z" fill="#F7B6CF"/><path d="M13 27v-4.5a3 3 0 0 1 6 0V27" fill="#fff" stroke="#6E56B0" stroke-width="1.4"/><g class="eyes"><circle cx="12" cy="16" r="1.15" fill="#6E56B0"/><circle cx="20" cy="16" r="1.15" fill="#6E56B0"/></g><path d="M14.9 17.6q1.1.9 2.2 0" fill="none" stroke="#6E56B0" stroke-width="1" stroke-linecap="round"/><ellipse cx="10" cy="18.2" rx="1.3" ry=".8" fill="#F7A8C4"/><ellipse cx="22" cy="18.2" rx="1.3" ry=".8" fill="#F7A8C4"/></g><path d="M104 8l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill="#FFE58F" stroke="#6E56B0" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="30" r="3" fill="#fff"/></svg>';
const TILE_IC={"students": "<svg viewBox=\"0 0 120 108\"><path d=\"M24 50 L17 10 Q18 4 24 7 L52 30 Z\" fill=\"#3B3447\"/>\n<path d=\"M96 50 L103 10 Q102 4 96 7 L68 30 Z\" fill=\"#3B3447\"/>\n<path d=\"M28 39 L24 16 L43 31 Z\" fill=\"#F7B6CF\"/>\n<path d=\"M92 39 L96 16 L77 31 Z\" fill=\"#F7B6CF\"/>\n<ellipse cx=\"60\" cy=\"64\" rx=\"47\" ry=\"40\" fill=\"#3B3447\"/>\n<g class=\"eyes\">\n<ellipse cx=\"41\" cy=\"61\" rx=\"11\" ry=\"12\" fill=\"#FFE58F\"/><ellipse cx=\"79\" cy=\"61\" rx=\"11\" ry=\"12\" fill=\"#FFE58F\"/>\n<ellipse cx=\"42\" cy=\"62\" rx=\"6.5\" ry=\"9\" fill=\"#221C2B\"/><ellipse cx=\"78\" cy=\"62\" rx=\"6.5\" ry=\"9\" fill=\"#221C2B\"/>\n<circle cx=\"39\" cy=\"57\" r=\"3.4\" fill=\"#fff\"/><circle cx=\"75\" cy=\"57\" r=\"3.4\" fill=\"#fff\"/>\n<circle cx=\"45\" cy=\"67\" r=\"1.6\" fill=\"#fff\"/><circle cx=\"81\" cy=\"67\" r=\"1.6\" fill=\"#fff\"/>\n</g>\n<ellipse cx=\"27\" cy=\"79\" rx=\"8\" ry=\"4.5\" fill=\"#F7A8C4\" opacity=\".85\"/><ellipse cx=\"93\" cy=\"79\" rx=\"8\" ry=\"4.5\" fill=\"#F7A8C4\" opacity=\".85\"/>\n<path d=\"M56.5 74 h7 l-3.5 4 z\" fill=\"#F7B6CF\" stroke=\"#F7B6CF\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/>\n<path d=\"M53 80 Q56.5 85 60 80 Q63.5 85 67 80\" fill=\"none\" stroke=\"#F7B6CF\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n<g stroke=\"#8E82A6\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M16 72 L4 69\"/><path d=\"M16 77 L5 79\"/><path d=\"M104 72 L116 69\"/><path d=\"M104 77 L115 79\"/></g>\n<g transform=\"translate(86 22) rotate(18)\"><path d=\"M0 0 L-12 -7 L-12 7 Z\" fill=\"#C9B6F0\"/><path d=\"M0 0 L12 -7 L12 7 Z\" fill=\"#C9B6F0\"/><circle r=\"3.6\" fill=\"#E6DDF8\" stroke=\"#9D84D8\" stroke-width=\"1.2\"/></g></svg>", "stats": "<svg viewBox=\"0 0 40 40\"><rect x=\"6\" y=\"20\" width=\"7\" height=\"13\" rx=\"3\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"16.5\" y=\"9\" width=\"7\" height=\"24\" rx=\"3\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"27\" y=\"15\" width=\"7\" height=\"18\" rx=\"3\" fill=\"#C9B6F0\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M7 7l1 2 2 .3-1.5 1.4.4 2.1L7 11.8 5.1 12.8l.4-2.1L4 9.3l2-.3z\" fill=\"#FFE58F\" stroke=\"#E0B84A\" stroke-width=\"1\"/></svg>", "counsel": "<svg viewBox=\"0 0 40 40\"><path d=\"M6 10a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6H17l-7 6v-6.3A6 6 0 0 1 6 21z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 21.5s-6-3.5-6-7.3a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 3.8-6 7.3-6 7.3z\" fill=\"#F38FB4\"/></svg>", "submit": "<svg viewBox=\"0 0 40 40\"><rect x=\"5\" y=\"9\" width=\"30\" height=\"22\" rx=\"5\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M6 11l14 11 14-11\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"22\" r=\"5\" fill=\"#F7A8C4\" stroke=\"#6E56B0\" stroke-width=\"1.6\"/><path d=\"M20 24.2s-2.4-1.4-2.4-2.9a1.2 1.2 0 0 1 2.4-.4 1.2 1.2 0 0 1 2.4.4c0 1.5-2.4 2.9-2.4 2.9z\" fill=\"#fff\"/></svg>", "notice": "<svg viewBox=\"0 0 40 40\"><path d=\"M7 16h5l13-8v24l-13-8H7a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M11 24l2 8h4l-1.5-8\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M30 14q3 6 0 12M33 10q6 10 0 20\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "duty": "<svg viewBox=\"0 0 40 40\"><path d=\"M27 4L19 20\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\" stroke-width=\"3\"/><path d=\"M14 18l10 5-4 12c-5 0-11-3-14-8z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M11 25l9 4.5M13 21.5l9 4.5\" stroke=\"#E5A07F\" stroke-width=\"1.6\"/><path d=\"M32 22l1 2.2 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z\" fill=\"#FFE58F\"/></svg>", "settings": "<svg viewBox=\"0 0 40 40\"><path d=\"M11 30a7 7 0 0 1-1-13.9A10 10 0 0 1 29.5 14 7.5 7.5 0 0 1 30 30z\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M20 26.5s-5.5-3.2-5.5-6.6a2.8 2.8 0 0 1 5.5-.9 2.8 2.8 0 0 1 5.5.9c0 3.4-5.5 6.6-5.5 6.6z\" fill=\"#F38FB4\"/></svg>"};
TILE_IC.students=CAT_SVG;
const SCHOOL_SVG=CAT_SVG;
TILE_IC.monthdoc='<svg viewBox="0 0 40 40"><rect x="8" y="6" width="24" height="30" rx="5" fill="#FFF1B8" stroke="#6E56B0" stroke-width="2.2"/><rect x="14" y="3" width="12" height="7" rx="3" fill="#E6DDF8" stroke="#6E56B0" stroke-width="2"/><path d="M13 18l2 2 3.5-4M13 27l2 2 3.5-4" fill="none" stroke="#6E56B0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 18h5M22 27h5" stroke="#F38FB4" stroke-width="2.4" stroke-linecap="round"/></svg>';
TILE_IC.notif='<svg viewBox="0 0 40 40"><path d="M11 27V18a9 9 0 0 1 18 0v9l2.5 3h-23z" fill="#FFE58F" stroke="#6E56B0" stroke-width="2.2" stroke-linejoin="round"/><path d="M16.5 33a3.5 3.5 0 0 0 7 0" fill="none" stroke="#6E56B0" stroke-width="2.2" stroke-linecap="round"/><path d="M20 6v3" stroke="#6E56B0" stroke-width="2.2" stroke-linecap="round"/><circle cx="16.5" cy="20" r="1.2" fill="#6E56B0"/><circle cx="23.5" cy="20" r="1.2" fill="#6E56B0"/><path d="M18.6 23q1.4 1 2.8 0" fill="none" stroke="#6E56B0" stroke-width="1.5" stroke-linecap="round"/><path d="M32 9l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" fill="#F7B6CF"/></svg>';
TILE_IC.timetable='<svg viewBox="0 0 40 40"><rect x="5" y="7" width="26" height="26" rx="6" fill="#E6DDF8" stroke="#6E56B0" stroke-width="2.2"/><path d="M5 15h26M14 15v18M22.5 15v18M5 24h26" stroke="#6E56B0" stroke-width="1.8"/><rect x="14.8" y="15.8" width="7" height="7.4" fill="#FAD4E4"/><circle cx="30" cy="29" r="7.5" fill="#FFF1B8" stroke="#6E56B0" stroke-width="2.2"/><path d="M30 25.5V29l2.4 1.6" fill="none" stroke="#6E56B0" stroke-width="2" stroke-linecap="round"/></svg>';
TILE_IC.ttimport='<svg viewBox="0 0 40 40"><rect x="5" y="9" width="30" height="23" rx="6" fill="#D3E6FA" stroke="#6E56B0" stroke-width="2.2"/><path d="M14 9l2.5-3.5h7L26 9" fill="#fff" stroke="#6E56B0" stroke-width="2.2" stroke-linejoin="round"/><circle cx="20" cy="20" r="6" fill="#fff" stroke="#6E56B0" stroke-width="2.2"/><circle cx="18" cy="19.5" r="1" fill="#6E56B0"/><circle cx="22" cy="19.5" r="1" fill="#6E56B0"/><path d="M18.6 22q1.4 1 2.8 0" fill="none" stroke="#6E56B0" stroke-width="1.4" stroke-linecap="round"/><circle cx="30" cy="13.5" r="1.6" fill="#F38FB4"/><path d="M33 26v8m-3-3 3 3 3-3" fill="none" stroke="#F38FB4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PW = '0205';
const KEY = 'homeroomDiary_v1';
const DOW = ['일','월','화','수','목','금','토'];
const CATS = {
  '학사':{label:'학사일정',color:'#C9B6F0',bg:'#F1EBFB',e:'🏫'},
  '수업':{label:'수업',color:'#8FD5BD',bg:'#E6F7F0',e:'📚'},
  '마감':{label:'업무 마감',color:'#F5A3A3',bg:'#FFEDED',e:'⏰'},
  '상담':{label:'상담',color:'#F2A7C8',bg:'#FDEBF3',e:'💬'},
  '개인':{label:'개인',color:'#9CC3EE',bg:'#E9F2FC',e:'🌼'},
  '연수':{label:'연수',color:'#F5C27A',bg:'#FFF3DF',e:'🎓'}
};
const ADD_TR_SVG='<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M8 18 24 10l16 8-16 8z" fill="#FFD98A" stroke="#6E56B0" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 22v8c0 3 5 6 10 6s10-3 10-6v-8l-10 5z" fill="#FFF3DF" stroke="#6E56B0" stroke-width="2.2" stroke-linejoin="round"/><path d="M40 18v9" stroke="#6E56B0" stroke-width="2.2" stroke-linecap="round"/><circle cx="40" cy="29" r="2.4" fill="#F7A8C4" stroke="#6E56B0" stroke-width="1.6"/><circle cx="20.5" cy="30" r="1.3" fill="#6E56B0"/><circle cx="27.5" cy="30" r="1.3" fill="#6E56B0"/><path d="M22.5 32.6q1.5 1.1 3 0" fill="none" stroke="#6E56B0" stroke-width="1.3" stroke-linecap="round"/></svg>';
const REASONS = {
  '질병':{bg:'#FFDCCB',fg:'#A0583A'},
  '인정':{bg:'#CDEFE3',fg:'#2F6B57'},
  '미인정':{bg:'#FFC0C8',fg:'#9B3B4E'},
  '기타':{bg:'#E4E1EE',fg:'#5B5470'}
};
const KINDS = ['결석','지각','조퇴','결과'];
const TASK_CATS = {
  '학과':{label:'학과 업무',color:'#8DB8EC',bg:'#E9F2FC',fg:'#3F6FA8',e:'📘'},
  '교과':{label:'교과 업무',color:'#7FCFB3',bg:'#E6F7F0',fg:'#2F6B57',e:'📗'},
  '행정':{label:'행정 업무',color:'#F5BE7E',bg:'#FFF3E4',fg:'#A0622A',e:'🗂️'},
  '담임':{label:'담임 업무',color:'#A88FE0',bg:'#F1EBFB',fg:'#6E56B0',e:'💜'}
};

/* ========== 날짜 도우미 ========== */
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function today(){return fmt(new Date())}
/* 기준일: 오후 6시가 지나면 다음 날, 주말이면 다음 월요일 */
function baseDay(){let d=today();if(new Date().getHours()>=18)d=addDays(d,1);let w=parse(d).getDay();while(w===0||w===6){d=addDays(d,1);w=parse(d).getDay()}return d}
function dayWord(d){const t=today();return d===t?'오늘':d===addDays(t,1)?'내일':DOW[parse(d).getDay()]+'요일'}
function parse(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)}
function addDays(s,n){const d=parse(s);d.setDate(d.getDate()+n);return fmt(d)}
function diff(a,b){return Math.round((parse(b)-parse(a))/86400000)}
function kdate(s,withDow=true){const d=parse(s);return (d.getMonth()+1)+'월 '+d.getDate()+'일'+(withDow?' ('+DOW[d.getDay()]+')':'')}
function dday(s){const n=diff(today(),s);return n===0?'D-DAY':n>0?'D-'+n:'D+'+(-n)}
function weekStart(s){const d=parse(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return fmt(d)}

/* ========== 데이터 ========== */
function def(){return {
  students:[], checklists:{},
  templates:{jo:['출석 확인','오늘 일정·전달사항 안내'],jong:['청소 상태 확인','가정통신문 배부','내일 준비물 안내']},
  events:[], attendance:{}, counsel:[], submissions:[], notices:[],
  duties:{roles:[],areas:[],groups:[],startDate:weekStart(today())},
  timetable:{periods:7,times:[],cls:{},my:{},swaps:[]},
  tasks:[],
  docRules:{
    '질병':['{종류}계','진료확인서·처방전 등 의료 증빙'],
    '보건':['{종류}계 (보건)'],
    '인정':['{종류}계','출석인정 증빙 (공문·참가확인서·경조사 증빙 등)'],
    '미인정':['{종류}계 (사유 확인)'],
    '기타':['{종류}계','관련 증빙']
  }
}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d)return Object.assign(def(),d)}catch(e){}return def()}
let S = load();

/* ========== 우리반 기본 시간표 (2026학년도 2학기 임시 시간표, 08.18) ==========
   새 시간표가 나오면 아래 내용을 바꾸고 CLS_PRESET_VER 숫자를 올리면 앱에 다시 반영돼요. */
const CLS_PRESET_VER = 2;
const CLS_PRESET = {
  1:['독서 민경대T','스포 류영주T','성직 최종대T','성직 최종대T','통과 이현지T','국사 김예진T',''],
  2:['정보 김지은T','정보 김지은T','정보 김지은T','통과 이현지T','국사 김예진T','국사 김예진T','독서 민경대T'],
  3:['미분 용현중T','미분 용현중T','기하 용현중T','통과 이현지T','기하 김정태T','기하 김정태T','기하 김정태T'],
  4:['VR 유수민T','VR 유수민T','VR 유수민T','스포 류영주T','진로 김형순T','영어 김형순T','영어 김형순T'],
  5:['독서 민경대T','영어 김형순T','미분 김정태T','공강 심원보T','체1 김지은T','체2 김운경T','']
};
function applyClsPreset(force){
  const t=S.timetable=S.timetable||{};
  if(!force&&t.clsPresetVer===CLS_PRESET_VER)return;
  t.cls=JSON.parse(JSON.stringify(CLS_PRESET));t.periods=Math.max(t.periods||7,7);
  t.my=t.my||{};t.swaps=t.swaps||[];t.times=t.times||[];t.clsPresetVer=CLS_PRESET_VER;save();
}
applyClsPreset(false);
(function migrateGender(){let ch=false;(S.students||[]).forEach(x=>{if(!x.gender){x.gender='남';ch=true}});if(ch)save()})();
(function migrateDocs2(){if(S._docMig2)return;Object.values(S.attendance||{}).forEach(day=>Object.values(day).forEach(r=>{if(!r.docs)return;r.docs=r.docs.filter(x=>!/^조퇴계/.test(x.name));r.docs.forEach(x=>{if(/^결석계/.test(x.name))x.name=x.name.replace(/^결석계/,'결석신고서')})}));S._docMig2=1;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}})();
(function migrateDocs(){let ch=false;Object.values(S.attendance||{}).forEach(day=>Object.values(day).forEach(r=>{if(!r.docs){r.docs=r.docNeeded?[{name:'증빙서류',done:!!r.docDone,date:r.docDate||''}]:[];delete r.docNeeded;delete r.docDone;delete r.docDate;ch=true}}));if(ch)save()})();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('저장에 실패했어요 😢')}if(window.__syncReady)markDirty()}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function sortedStudents(){return [...S.students].sort((a,b)=>(+a.no||999)-(+b.no||999))}
const STATUS={'재학':{bg:'#F1EBFB',fg:'#6E56B0'},'전입':{bg:'#CDEFE3',fg:'#2F6B57'},'전출':{bg:'#FFDCCB',fg:'#A0583A'},'자퇴':{bg:'#E4E1EE',fg:'#5B5470'}};
function isActive(s){return !['전출','자퇴'].includes(s.status)}
function activeStudents(){return sortedStudents().filter(isActive)}
function statusTag(s){const st=s.status||'재학';if(st==='재학')return '';const c=STATUS[st];return `<span class="tag" style="background:${c.bg};color:${c.fg}">${st}${s.statusDate?' '+kdate(s.statusDate,false):''}</span>`}
function stu(id){return S.students.find(s=>s.id===id)}
function sname(id){if(typeof id==='string'&&id.startsWith('x:'))return id.slice(2)+' (기타)';const s=stu(id);return s?(s.no?s.no+'번 ':'')+s.name:'(삭제된 학생)'}

/* ========== 화면 상태 ========== */
let tab=['check','cal','att','more'].includes(new URLSearchParams(location.search).get('go'))?new URLSearchParams(location.search).get('go'):'home', sub=null;
let chkDate=baseDay(), attDate=baseDay(), calSel=baseDay();
let calY=parse(baseDay()).getFullYear(), calM=parse(baseDay()).getMonth();
let counselFilter='', statYM=today().slice(0,7), docYM=today().slice(0,7);
let M={}; // 모달 임시 상태

/* ========== 위젯 모드 (?widget=1) ========== */
const THEMES=[['ivory','구름','#FFFFFF','#A9D2F2','☁️'],['yellow','토끼','#FFF1E6','#FFC3A0','🐰'],['purple','야옹이','#F4EFFC','#C9B6F0','💜'],['pink','하트','#FFE9F0','#FF8FAE','💗'],['blue','고래','#E3F1FC','#8EC5EF','🐳']];
function applyTheme(t){t=THEMES.some(x=>x[0]===t)?t:'purple';document.documentElement.setAttribute('data-theme',t);const m=document.querySelector('meta[name=theme-color]');const th=THEMES.find(x=>x[0]===t);if(m)m.setAttribute('content',th[3])}
applyTheme(localStorage.getItem('hr_theme')||'purple');
function setTheme(t){localStorage.setItem('hr_theme',t);applyTheme(t);lockArt();S.theme=t;save();render();toast(`${THEMES.find(x=>x[0]===t)[1]} 테마로 바꿨어요 ${THEMES.find(x=>x[0]===t)[4]}`)}
function themeCard(){const cur=document.documentElement.getAttribute('data-theme')||'purple';
  return `<div class="card"><h3>🎨 테마</h3><p class="muted" style="margin-top:-4px">앱 전체 색을 바꿔요. 휴대폰·컴퓨터에 같이 적용돼요.</p>
    <div class="thgrid">${THEMES.map(([k,n,bg,ac,e])=>`<button class="thb ${cur===k?'on':''}" onclick="setTheme('${k}')"><span class="thsw" style="background:${bg};box-shadow:inset 0 0 0 2px ${ac}"><b class="thm">${k==='purple'?HOME_ART:THEME_ART[k]}</b></span><small>${n}</small></button>`).join('')}</div></div>`}
const QS=new URLSearchParams(location.search);
const WIDGET=QS.get('widget')==='1';
if(WIDGET)document.documentElement.classList.add('widget');
else{try{if(!window.name||window.name!=='hr_app')window.name='hr_app'}catch(e){}}
/* ========== 잠금 화면 ========== */
let pin='';
(function initLock(){
  document.getElementById('lockCat').innerHTML=SCHOOL_SVG;
  const pad=document.getElementById('pad');
  ['1','2','3','4','5','6','7','8','9','','0','⌫'].forEach(k=>{
    const b=document.createElement('button');b.textContent=k;
    if(k==='')b.style.visibility='hidden';
    b.onclick=()=>pinKey(k);pad.appendChild(b);
  });
  if(sessionStorage.getItem('hr_unlocked')==='1'||(WIDGET&&+localStorage.getItem('hr_unlock_until')>Date.now()))setTimeout(unlock,0);
})();
function pinKey(k){
  if(k==='⌫')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;
  drawPin();
  if(pin.length===4){
    const tryPin=pin;checkPin(tryPin).then(ok=>{
    if(ok){sessionStorage.setItem('hr_unlocked','1');localStorage.setItem('hr_unlock_until',String(Date.now()+12*3600e3));setTimeout(unlock,150)}
    else{const p=document.getElementById('pdots');p.classList.add('shake');setTimeout(()=>{p.classList.remove('shake');pin='';drawPin()},420)}});
  }
}
/* 컴퓨터 키보드로 잠금 풀기: 숫자(키패드 포함)·Backspace·Esc */
document.addEventListener('keydown',e=>{
  const lock=document.getElementById('lock');
  if(!lock||lock.style.display==='none'||e.ctrlKey||e.metaKey||e.altKey)return;
  let k=null;
  if(/^[0-9]$/.test(e.key))k=e.key;
  else if(/^Numpad[0-9]$/.test(e.code))k=e.code.slice(-1);
  else if(e.key==='Backspace'||e.key==='Delete')k='⌫';
  else if(e.key==='Escape'){pin='';drawPin();e.preventDefault();return}
  if(k===null)return;
  e.preventDefault();
  const btn=[...document.querySelectorAll('#pad button')].find(b=>b.textContent===k);
  if(btn){btn.classList.add('press');setTimeout(()=>btn.classList.remove('press'),130)}
  pinKey(k);
});
function drawPin(){document.querySelectorAll('#pdots i').forEach((el,i)=>el.classList.toggle('f',i<pin.length))}
function unlock(){if(!WIDGET)localStorage.setItem('hr_unlock_until',String(Date.now()+12*3600e3));document.getElementById('lock').style.display='none';document.getElementById('app').style.display='';document.getElementById('nav').style.display='';render();if(typeof startSync==='function')startSync()}
function lockNow(){sessionStorage.removeItem('hr_unlocked');localStorage.removeItem('hr_unlock_until');pin='';drawPin();document.getElementById('lock').style.display='flex';document.getElementById('app').style.display='none';document.getElementById('nav').style.display='none'}

/* ========== 공통 ========== */
document.querySelectorAll('nav.bottom button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;sub=null;if(tab==='check'&&typeof CHK_TAB!=='undefined')CHK_TAB=null;render();window.scrollTo(0,0)});
function go(t,s=null){if(s==='settings'&&tab!=='more'||s==='settings'&&sub!=='settings')SET_CAT=null;ADD_LIMIT=null;if(t!=="cal")CAL_ADD=null;tab=t;sub=s;render();window.scrollTo(0,0)}
function undoToast(msg,code){document.querySelectorAll('.toast.undo').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast undo';t.innerHTML=`<span>${esc(msg)}</span><button onclick="this.parentNode.remove();${code}">되돌리기</button>`;document.body.appendChild(t);setTimeout(()=>t.remove(),4500)}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),1700)}
function celebrate(x,y){['💜','⭐','🌷','✨'].forEach((e,i)=>{const c=document.createElement('div');c.className='celebrate';c.textContent=e;c.style.left=(x-20+i*14)+'px';c.style.top=(y-10)+'px';c.style.animationDelay=(i*.08)+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),1300)})}
/* Enter = 입력 완료: 모달의 입력칸에서 Enter를 누르면 저장 버튼을 눌러요 (한글 조합 중·줄바꿈 칸 제외) */
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229||e.shiftKey)return;
  const t=e.target;const sheet=document.getElementById('sheet');
  if(!document.getElementById('modal').classList.contains('show')||!sheet.contains(t))return;
  if(t.tagName==='TEXTAREA'&&t.dataset.enter!=='save')return;
  if(t.tagName!=='INPUT'&&t.tagName!=='TEXTAREA')return;
  if(t.getAttribute('onkeydown')&&/Enter/.test(t.getAttribute('onkeydown')))return;
  const btns=[...sheet.querySelectorAll('.row .btn')].filter(b=>!b.classList.contains('soft')&&!b.classList.contains('warn')&&!b.classList.contains('mint')&&b.offsetParent!==null);
  const b=btns[btns.length-1];if(b){e.preventDefault();b.click()}
});
/* ========== ◀ 뒤로 버튼: 창 닫기 → 더보기 목록 → 홈 순서로 돌아가요 ========== */
try{if(history.state&&history.state.hr)history.replaceState({base:1},'')}catch(e){}
function lockPortrait(){try{const o=screen.orientation;if(o&&o.lock&&matchMedia('(display-mode: standalone)').matches&&matchMedia('(pointer:coarse)').matches)o.lock('portrait').catch(()=>{})}catch(e){}}
lockPortrait();document.addEventListener('visibilitychange',()=>{if(!document.hidden)lockPortrait()});
function navPush(){try{if(!(history.state&&history.state.hr))history.pushState({hr:1},'')}catch(e){}}
function locked(){return document.getElementById('lock').style.display!=='none'}
window.addEventListener('popstate',()=>{
  if(locked())return;
  const dp=document.getElementById('dpick');
  if(dp&&dp.classList.contains('show'))closeDP();
  else if(document.getElementById('modal').classList.contains('show'))closeModal();
  else if(sub){sub=null;render();window.scrollTo(0,0)}
  else if(tab!=='home'){tab='home';sub=null;render();window.scrollTo(0,0)}
  else{history.back();return}
  if(tab!=='home'||sub||document.getElementById('modal').classList.contains('show'))navPush();
});
/* Esc = 닫기 (뒤로 버튼과 같아요): 날짜 선택 → 창 → 더보기 목록 → 홈 */
function goBackOne(){
  const dp=document.getElementById('dpick');
  if(dp&&dp.classList.contains('show')){closeDP();return true}
  if(document.getElementById('modal').classList.contains('show')){closeModal();return true}
  if(sub){sub=null;render();window.scrollTo(0,0);return true}
  if(tab!=='home'){tab='home';render();window.scrollTo(0,0);return true}
  return false;
}
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||e.isComposing||locked())return;
  const dp=document.getElementById('dpick');const open=(dp&&dp.classList.contains('show'))||document.getElementById('modal').classList.contains('show');
  if(!open&&!sub&&tab==='home')return; // 홈에서는 Esc로 앱이 닫히지 않게
  e.preventDefault();
  if(history.state&&history.state.hr)history.back();else goBackOne();
});
function openModal(html){navPush();document.getElementById('sheet').innerHTML='<div class="handle"></div>'+html;document.getElementById('modal').classList.add('show')}
function closeModal(){document.getElementById('modal').classList.remove('show');if(typeof syncState!=='undefined')syncState.needRender=false;render()}
function chipPick(el){const g=el.dataset.g;M[g]=el.dataset.v;el.parentElement.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===el))}
function datenav(val,fnName,label=''){
  const n=diff(today(),val);
  return `<div class="datenav">
    <button class="arr" onclick="${fnName}(-1)">◀</button>
    <button class="d dtap" onclick="pickDate('${val}',v=>${fnName}(0,v))">${kdate(val)}${val===today()?' 🌟':''}<small>${label}${n===0?'오늘':Math.abs(n)+'일 '+(n>0?'후':'전')} · <span class="dhint">📅 눌러서 날짜 선택</span></small></button>
    <button class="arr" onclick="${fnName}(1)">▶</button></div>`;
}

/* ========== 귀여운 날짜 선택 창 ========== */
let DP={};
function pickDate(cur,cb,opts={}){
  navPush();
  const base=cur||today();const d=parse(base);
  DP={sel:cur||'',y:d.getFullYear(),m:d.getMonth(),cb,opts,mode:'day'};
  let el=document.getElementById('dpick');
  if(!el){el=document.createElement('div');el.id='dpick';document.body.appendChild(el)}
  el.className='show';renderDP();
}
function closeDP(){const el=document.getElementById('dpick');if(el)el.className=''}
function dpMove(n){if(DP.mode==='month'){DP.y+=n}else{DP.m+=n;if(DP.m<0){DP.m=11;DP.y--}if(DP.m>11){DP.m=0;DP.y++}}renderDP()}
function dpPick(v){DP.sel=v;renderDP();setTimeout(()=>{closeDP();DP.cb&&DP.cb(v)},170)}
function dpQuick(k){
  const t=today();let v=t;
  if(k==='tom')v=addDays(t,1);
  if(k==='mon'){const w=parse(t).getDay();v=addDays(t,((8-w)%7)||7)}
  if(k==='week')v=addDays(t,7);
  dpPick(v);
}
function renderDP(){
  const el=document.getElementById('dpick');const t=today();
  let body='';
  if(DP.mode==='month'){
    body=`<div class="dp-months">${Array.from({length:12},(_,i)=>`<button class="${DP.y===new Date().getFullYear()&&i===new Date().getMonth()?'now':''} ${i===DP.m?'on':''}" onclick="DP.m=${i};DP.mode='day';renderDP()">${i+1}월</button>`).join('')}</div>`;
  }else{
    const first=new Date(DP.y,DP.m,1).getDay();const days=new Date(DP.y,DP.m+1,0).getDate();
    let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
    for(let d=1;d<=days;d++){
      const ds=fmt(new Date(DP.y,DP.m,d));const dw=(first+d-1)%7;
      const has=eventsOn(ds).length||(typeof tasksOn==='function'&&tasksOn(ds).some(k=>!k.done))||(typeof counselsOn==='function'&&counselsOn(ds).some(c=>cStatus(c)==='예정'));
      cells+=`<button class="dp-d ${dw===0?'sun':dw===6?'sat':''} ${ds===t?'today':''} ${ds===DP.sel?'on':''}" onclick="dpPick('${ds}')">${ds===DP.sel?'<i class="pawbg">🐾</i>':''}<b>${d}</b>${has?'<em></em>':''}</button>`;
    }
    body=`<div class="dp-grid" data-swipe="dp">${DOW.map((w,i)=>`<span class="dp-w ${i===0?'sun':i===6?'sat':''}">${w}</span>`).join('')}${cells}</div>`;
  }
  el.innerHTML=`<div class="dp-dim" onclick="closeDP()"></div>
  <div class="dp-card">
    <div class="dp-top"><span class="dp-paw">🐾</span><span class="dp-title">${DP.opts.title||'날짜를 골라 주세요'}</span><button class="dp-x" onclick="closeDP()">✕</button></div>
    <div class="dp-head"><button class="dp-arr" onclick="dpMove(-1)">‹</button>
      <button class="dp-ym" onclick="DP.mode=DP.mode==='day'?'month':'day';renderDP()">${DP.y}년${DP.mode==='day'?' '+(DP.m+1)+'월':''} <small>${DP.mode==='day'?'▾':'▴'}</small></button>
      <button class="dp-arr" onclick="dpMove(1)">›</button></div>
    ${body}
    <div class="dp-quick"><button onclick="dpQuick('today')">☀️ 오늘</button><button onclick="dpQuick('tom')">🌙 내일</button><button onclick="dpQuick('mon')">🌱 다음 월요일</button><button onclick="dpQuick('week')">⭐ 일주일 뒤</button></div>
    ${DP.opts.optional?`<button class="dp-clear" onclick="dpPick('')">날짜 지우기</button>`:''}
  </div>`;
}
function dfLabel(v,opt){return v?`<span>📅 ${kdate(v)}</span><small>${v===today()?'오늘':dday(v)}</small>`:`<span class="muted">📅 ${opt?'선택 안 함':'날짜 선택'}</span>`}
function dateField(id,val,opt=false,onchange=''){
  return `<input type="hidden" id="${id}" value="${val||''}" ${onchange?`onchange="${onchange}"`:''}><button type="button" class="datefield" id="${id}_btn" onclick="pickField('${id}',${opt?1:0})">${dfLabel(val,opt)}</button>`;
}
function pickField(id,opt){
  const el=document.getElementById(id);
  pickDate(el.value,v=>{el.value=v;document.getElementById(id+'_btn').innerHTML=dfLabel(v,opt);el.dispatchEvent(new Event('change'))},{optional:!!opt});
}

function render(){
  if(WIDGET){renderWidget();return}
  if(tab!=='home'||sub)navPush();
  document.querySelectorAll('nav.bottom button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
  const views={home:viewHome,check:viewCheck,tasks:viewTasks,cal:viewCal,att:viewAtt,more:viewMore};
  const titles={home:'💜 담임 수첩',check:'📝 조회 · 종례',tasks:'📋 업무 관리',cal:'📅 일정 달력',att:'👩‍🎓 학생',more:'🌷 더보기'};
  if(tab==='home')document.getElementById('htitle').innerHTML=`<span class="hico-w">${themeArt().replace('class="hart"','class="hico"')}</span>담임 수첩`;else document.getElementById('htitle').textContent=titles[tab];
  document.getElementById('hright').innerHTML=`<div class="row" style="gap:6px">${typeof syncChip==='function'?syncChip():''}${tab==='home'&&!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?'<button class="hbtn" onclick="openWidgetWin()" title="위젯 띄우기">📌</button>':''}${tab==='home'?'<button class="hbtn" onclick="lockNow()">🔒</button>':''}</div>`;
  document.getElementById('main').innerHTML=views[tab]();
  {let slot=document.getElementById('fab');if(!slot){slot=document.createElement('div');slot.id='fab';document.body.appendChild(slot)}slot.innerHTML='';const f=document.querySelector('#main .calfab');if(f)slot.appendChild(f)}
}


/* ========== 업무 탭 ========== */
let TKV='todo', TKC='', TKQ='';
let TKF=(()=>{try{return JSON.parse(localStorage.getItem('hr_tk_fold')||'{}')}catch(e){return {}}})();
const TKF_DEF={today:false,late:false,tom:false,week:false,next:true};
function tkFolded(k){return k in TKF?TKF[k]:TKF_DEF[k]}
function tkFold(k){TKF[k]=!tkFolded(k);try{localStorage.setItem('hr_tk_fold',JSON.stringify(TKF))}catch(e){}const el=document.getElementById('tkbody');if(el)el.innerHTML=tkBody()}
function tkSet(k,v){TL_SC='';if(k==='v')TKV=v;else if(k==='c')TKC=TKC===v?'':v;render()}
function tkSearch(v){TKQ=v;const el=document.getElementById('tkbody');if(el)el.innerHTML=TKV==='time'?tkTimeline():TKV==='cal'?tkCal():tkBody()}
function tkBody(){
  const T=today(),tm=addDays(T,1),wkEnd=addDays(T,7-(parse(T).getDay()||7));
  let L=(S.tasks||[]).filter(k=>(!TKC||k.cat===TKC)&&(!TKQ||(k.title+' '+(k.memo||'')).toLowerCase().includes(TKQ.toLowerCase())));
  const srt=(a,b)=>a.date.localeCompare(b.date)||slotIdx(a)-slotIdx(b);
  const grp=(t,list,cls)=>list.length?`<div class="tkg ${cls||''}"><div class="tkg-h">${t}<span>${list.length}</span></div>${list.map(k=>taskItem(k,true)).join('')}</div>`:'';
  const byDate=list=>{let h='',cur='';list.forEach(k=>{if(k.date!==cur){cur=k.date;h+=`<div class="tkg-d"><b>${kdate(k.date)}</b><span>${dday(k.date)}</span></div>`}h+=taskItem(k,false)});return h};
  const fg=(key,t,list,cls,dated)=>list.length?`<div class="tkg ${cls||''} ${tkFolded(key)?'fold':''}"><button class="tkg-h tkg-t" onclick="tkFold('${key}')">${t}<span>${list.length}</span><i>${tkFolded(key)?'펼치기 ▾':'접기 ▴'}</i></button>${tkFolded(key)?'':(dated?byDate(list):list.map(k=>taskItem(k,true)).join(''))}</div>`:'';
  if(TKV==='done'){const D=L.filter(k=>k.done).sort((a,b)=>(b.doneDate||b.date).localeCompare(a.doneDate||a.date)).slice(0,80);
    if(!D.length)return '<div class="empty" style="padding:24px">아직 끝낸 업무가 없어요</div>';
    const by={};D.forEach(k=>{const d=k.doneDate||k.date;(by[d]=by[d]||[]).push(k)});
    return Object.entries(by).map(([d,l])=>grp(`✓ ${d===T?'오늘':kdate(d,false)} 완료`,l)).join('')}
  const O=L.filter(k=>!k.done).sort(srt);
  const TD=L.filter(k=>k.date===T).sort((a,b)=>(a.done-b.done)||slotIdx(a)-slotIdx(b));
  const tdN=TD.filter(k=>!k.done).length;
  const tf=tkFolded('today');
  const today_=`<div class="tkg today ${tf?'fold':''}"><button class="tkg-h tkg-t" onclick="tkFold('today')">☀️ 오늘 ${kdate(T,false)}<span>${TD.length?(tdN?'남은 '+tdN+' · ':'')+'끝냄 '+(TD.length-tdN):'0'}</span><i>${tf?'펼치기 ▾':'접기 ▴'}</i></button>${tf?'':TD.length?TD.map(k=>taskItem(k,false)).join(''):'<div class="si-none" style="padding:6px 0 2px">오늘 업무가 없어요</div>'}</div>`;
  return today_+fg('late','⏳ 밀린 업무',O.filter(k=>k.date<T),'late',true)+fg('tom','🌙 내일 '+kdate(tm,false),O.filter(k=>k.date===tm))+fg('week','📆 이번 주',O.filter(k=>k.date>tm&&k.date<=wkEnd),'',true)+fg('next','🗓️ 다음에 할 일',O.filter(k=>k.date>wkEnd&&k.date>tm),'',true);
}


let TKD=null;
function tkDayMove(n){TKD=addDays(TKD||today(),n);TL_SC='';TL_PAST=false;render()}
let TL_SC='',TL_PAST=false;
function h12(h){return (h%12||12)}
function ampm(h){return h<12?'오전':'오후'}
function t12(t){const m=t2m(t);if(m==null)return t;const h=Math.floor(m/60),mi=m%60;return `${ampm(h)} ${h12(h)}:${String(mi).padStart(2,'0')}`}
function tlScroll(){const el=document.querySelector('.tl-r.now');if(!el)return;const top=el.getBoundingClientRect().top+window.scrollY-(document.querySelector('header')?.offsetHeight||60)-12;window.scrollTo({top:Math.max(0,top),behavior:'smooth'})}
function tkTimeline(){
  const d=TKD||today();TKD=d;const T=today();const sh=shortOn(d);const times=timesOn(d);const rows=dayRows(d);
  const L=(S.tasks||[]).filter(k=>k.date===d&&(!TKC||k.cat===TKC)&&(!TKQ||(k.title+' '+(k.memo||'')).toLowerCase().includes(TKQ.toLowerCase())));
  const minOf=k=>{if(k.time){const m=t2m(k.time);if(m!=null)return m}if(k.slot){if(/^\d$/.test(k.slot)){const x=hm(times[+k.slot-1]);if(x)return x[0]}if(k.slot==='조회전')return t2m(nfTime('jo'));if(k.slot==='종례후')return t2m(sh?sh.jong:nfTime('jong'));if(k.slot==='점심'){if(sh){const l=hm(sh.lunch);if(l)return l[0]}const x=hm(times[3]);if(x)return x[1]}}return null};
  const none=[],H={};L.forEach(k=>{const m=minOf(k);if(m==null)none.push(k);else (H[Math.floor(m/60)]=H[Math.floor(m/60)]||[]).push([m,k])});
  const per={};rows.forEach((r,i)=>{const x=hm(times[i]);if(x)(per[Math.floor(x[0]/60)]=per[Math.floor(x[0]/60)]||[]).push(`${i+1}교시 ${h12(Math.floor(x[0]/60))}:${String(x[0]%60).padStart(2,'0')}`)});
  {const x=sh?hm(sh.lunch):null;if(x)(per[Math.floor(x[0]/60)]=per[Math.floor(x[0]/60)]||[]).push('점심 '+h12(Math.floor(x[0]/60))+':'+String(x[0]%60).padStart(2,'0'))}
  {const j=t2m(sh?sh.jong:nfTime('jong'));if(j!=null)(per[Math.floor(j/60)]=per[Math.floor(j/60)]||[]).push('종례 '+h12(Math.floor(j/60))+':'+String(j%60).padStart(2,'0'))}
  const hs=Object.keys(H).map(Number);const h0=Math.min(7,...hs),h1=Math.max(18,...hs);
  const n=new Date(),nh=n.getHours();
  {const key=d+'|'+nh;if(d===T&&TL_SC!==key){TL_SC=key;setTimeout(tlScroll,60)}}
  let rowsH='',pastN=0,pastC=0;const hideP=d===T&&!TL_PAST&&nh>h0;
  for(let h=h0;h<=h1;h++){if(hideP&&h<nh){pastN++;pastC+=(H[h]||[]).filter(x=>!x[1].done).length;continue}const it=(H[h]||[]).sort((a,b)=>a[0]-b[0]||(a[1].done-b[1].done)).map(x=>x[1]);const now=d===T&&h===nh;
    rowsH+=`<div class="tl-r ${it.length?'has':''} ${now?'now':''} ${d===T&&h<nh?'past':''}"><div class="tl-t"><b><i class="tl-ap">${ampm(h)}</i>${h12(h)}:00</b>${per[h]?`<small>${per[h].join('<br>')}</small>`:''}</div><div class="tl-l">${it.length?it.map(k=>taskItem(k,false,true)).join(''):`<button class="tl-add" onclick="ADD_LIMIT=['task'];openTask(null,'${d}');setTimeout(()=>{const e=document.getElementById('tk_time');if(e)e.value='${String(h).padStart(2,'0')}:00'},80)">＋</button>`}</div></div>`}
  return `<div class="card"><div class="ab-nav"><button onclick="tkDayMove(-1)">‹</button><span class="tl-dt"><button class="tl-cal" onclick="pickDate(TKD||today(),v=>{TKD=v;render()})" aria-label="날짜 고르기">${CAL_ICON_SM}</button><b onclick="TKD=null;render()" style="cursor:pointer">${kdate(d)}${d===T?' · 오늘':''}</b></span><button onclick="tkDayMove(1)">›</button></div>${sh?'<div style="text-align:center;margin-top:4px"><span class="sh-tag">⏱️ 단축수업</span></div>':''}${holOn(d)?`<div style="text-align:center;margin-top:4px;color:#C0392B">🌴 ${esc(holOn(d))}</div>`:''}</div>
    <div class="card tl" style="margin-bottom:84px">${d===T&&nh>h0?`<button class="tl-past" onclick="TL_PAST=!TL_PAST;render()">${TL_PAST?'▴ 지난 시간 접기':`▾ 지난 시간 ${ampm(h0)} ${h12(h0)}시~${ampm(Math.min(nh,h1+1)-1)} ${h12(Math.min(nh,h1+1)-1)}시 보기${pastC?` · 남은 업무 ${pastC}개`:''}`}</button>`:''}${rowsH}${none.length?`<div class="tl-r has"><div class="tl-t"><b>⏳ 미정</b><small>시간 없음</small></div><div class="tl-l">${none.map(k=>taskItem(k,false,true)).join('')}</div></div>`:''}</div>`;
}
let TKYM=null, TKSEL=null;
function tkCalMove(n){const [y,m]=(TKYM||today().slice(0,7)).split('-').map(Number);const t=new Date(y,m-1+n,1);TKYM=fmt(t).slice(0,7);render()}
function tkCalPick(d){TKSEL=d;render()}
function tkCal(){
  const T=today();const ym=TKYM||T.slice(0,7);TKYM=ym;const sel=TKSEL&&TKSEL.startsWith(ym)?TKSEL:(T.startsWith(ym)?T:ym+'-01');TKSEL=sel;
  const [y,mo]=ym.split('-').map(Number);const first=new Date(y,mo-1,1).getDay();const last=new Date(y,mo,0).getDate();
  const L=(S.tasks||[]).filter(k=>k.date.startsWith(ym)&&(!TKC||k.cat===TKC)&&(!TKQ||(k.title+' '+(k.memo||'')).toLowerCase().includes(TKQ.toLowerCase())));
  let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
  for(let i=1;i<=last;i++){const d=ym+'-'+String(i).padStart(2,'0');const w=parse(d).getDay();const ks=L.filter(k=>k.date===d);const open=ks.filter(k=>!k.done);
    const late=open.length&&d<T;
    cells+=`<button class="tkc-d ${d===sel?'sel':''} ${d===T?'today':''} ${w===0?'sun':w===6?'sat':''}" onclick="tkCalPick('${d}')"><b>${i}</b>${ks.length?`<span class="tkc-dots">${ks.slice(0,4).map(k=>`<i style="background:${(TASK_CATS[k.cat]||TASK_CATS['담임']).color};${k.done?'opacity:.3':''}"></i>`).join('')}</span>${open.length?`<em class="${late?'late':''}">${open.length}</em>`:'<em class="ok">✓</em>'}`:''}</button>`}
  const day=(S.tasks||[]).filter(k=>k.date===sel&&(!TKC||k.cat===TKC)).sort((a,b)=>(a.done-b.done)||slotIdx(a)-slotIdx(b));
  const mo_open=L.filter(k=>!k.done).length,mo_done=L.filter(k=>k.done).length;
  return `<div class="card"><div class="ab-nav"><button onclick="tkCalMove(-1)">‹</button><b>${y}년 ${mo}월 업무</b><button onclick="tkCalMove(1)">›</button></div>
    <div class="muted" style="text-align:center;font-size:12px;margin-top:2px">남은 ${mo_open} · 끝냄 ${mo_done}</div>
    <div class="tkc-w">${['일','월','화','수','목','금','토'].map(x=>`<span>${x}</span>`).join('')}</div><div class="tkc-g">${cells}</div></div>
    <div class="card" style="margin-bottom:84px"><div class="tkg-h">${kdate(sel)}${sel===T?' · 오늘':''}<span>${day.filter(k=>!k.done).length}</span></div>
    ${day.length?day.map(k=>taskItem(k,false)).join(''):'<div class="si-none" style="padding:10px 0">이 날은 업무가 없어요</div>'}</div>`;
}
function viewTasks(){
  if(TKV!=='todo'&&TKV!=='time')TKV='todo';
  const all=S.tasks||[],T=today();const open=all.filter(k=>!k.done);
  const late=open.filter(k=>k.date<T).length,td=open.filter(k=>k.date===T).length,tdd=all.filter(k=>k.done&&(k.doneDate===T)).length;
  const cc=c=>open.filter(k=>k.cat===c).length;
  return `<div class="card tk-top"><div class="tk-sum"><span class="${late?'warn':''}"><b>${late}</b>밀린 업무</span><span><b>${td}</b>오늘 할 일</span><span><b>${open.length}</b>남은 전체</span><span class="ok"><b>${tdd}</b>오늘 끝냄</span></div>
    <div class="seg ab-seg tk4" style="margin-top:10px"><button class="${TKV==='todo'?'on':''}" onclick="tkSet('v','todo')">✅ 체크리스트</button><button class="${TKV==='time'?'on':''}" onclick="tkSet('v','time')">🕘 시간대별</button></div>
    <div class="tk-cats">${Object.entries(TASK_CATS).map(([k,c])=>`<button class="${TKC===k?'on':''}" style="--cc:${c.color};--cb:${c.bg};--cf:${c.fg}" onclick="tkSet('c','${k}')">${c.e} ${c.label.replace(' 업무','')}${cc(k)?` <b>${cc(k)}</b>`:''}</button>`).join('')}</div>
    <input class="tk-q" placeholder="🔍 업무 찾기" value="${esc(TKQ)}" oninput="tkSearch(this.value)"></div>
    ${TKV==='time'?`<div id="tkbody">${tkTimeline()}</div>`:TKV==='cal'?`<div id="tkbody">${tkCal()}</div>`:`<div class="card" id="tkbody">${tkBody()}</div>`}
    <button class="calfab" onclick="ADD_LIMIT=['task'];openTask(null,TKV==='cal'&&TKSEL?TKSEL:TKV==='time'&&TKD?TKD:today())" aria-label="업무 추가"><svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="27" fill="var(--p3)" stroke="#fff" stroke-width="3"/><path d="M17 24a16 16 0 0 1 10-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M32 22v20M22 32h20" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><path d="M53 5l1.5 3.8 3.8 1.5-3.8 1.5L53 15.6l-1.5-3.8-3.8-1.5 3.8-1.5z" fill="#FFE08A" stroke="#fff" stroke-width="1"/></svg><small>업무</small></button>`;
}
/* ========== 홈 ========== */
const BOGEON_LIMIT=3; // 보건 인정: 한 달에 결석 1회(=3) 또는 지각·조퇴 3회
function ymOf(d){return d.slice(0,7)}
function kmonth(ym){const [y,m]=ym.split('-');return y+'년 '+(+m)+'월'}
function addMonth(ym,n){const [y,m]=ym.split('-').map(Number);const d=new Date(y,m-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
function docsOf(r){return r.docs||[]}
function isPending(r){return docsOf(r).some(x=>!x.done)}
/* 증빙서류 규칙 (학교 기준)
   결석: 결석신고서 (+ 질병은 진료확인서, 인정은 출석인정 증빙)
   지각·조퇴·결과: 질병 → 진료확인서만 / 인정 → 결석신고서
   교외체험학습: 체험학습신청서(가기 전) + 체험학습결과보고서·결석신고서(다녀와서) */
const DOC_KEYS=['질병','인정','미인정','기타','보건','체험'];
const DOC_LABEL={'질병':'질병','인정':'인정','미인정':'미인정','기타':'기타','보건':'🩷 인정(보건)','체험':'🎒 교외체험학습'};
const DOC_DEFAULT={
  absent:{'질병':['결석신고서','진료확인서'],'인정':['결석신고서','출석인정 증빙 (공문·확인서 등)'],'미인정':['결석신고서'],'기타':['결석신고서'],'보건':['결석신고서'],'체험':['체험학습신청서','체험학습결과보고서','결석신고서']},
  part:{'질병':['진료확인서'],'인정':['결석신고서'],'미인정':[],'기타':[],'보건':['결석신고서'],'체험':['체험학습신청서','체험학습결과보고서','결석신고서']}
};
function docRulesNow(){const r=S.docRules2||{};return {absent:Object.assign({},DOC_DEFAULT.absent,r.absent||{}),part:Object.assign({},DOC_DEFAULT.part,r.part||{})}}
function ruleDocs(reason,kind,bogeon,trip){
  const R=docRulesNow();const grp=kind==='결석'?R.absent:R.part;
  const key=trip&&reason==='인정'?'체험':bogeon?'보건':reason;
  return [...(grp[key]||[])];
}
function monthRecs(ym){const out=[];Object.keys(S.attendance).filter(d=>d.startsWith(ym)).sort().forEach(d=>Object.entries(S.attendance[d]).forEach(([sid,r])=>out.push({date:d,sid,r})));return out}
function pendingDocs(){
  const out=[];
  Object.keys(S.attendance).sort().forEach(d=>{Object.entries(S.attendance[d]).forEach(([sid,r])=>{if(isPending(r))out.push({date:d,sid,r})})});
  return out;
}
function bogeonUse(sid,ym,skipDate){
  let abs=0,late=0;
  Object.keys(S.attendance).filter(d=>d.startsWith(ym)&&d!==skipDate).forEach(d=>{const r=S.attendance[d][sid];if(r&&r.bogeon){if(r.kind==='결석')abs++;else late++}});
  return {abs,late,units:abs*BOGEON_LIMIT+late};
}
function bogeonText(u){
  if(u.abs>=1)return `보건 결석 ${u.abs}회 사용 → 이번 달 보건 인정은 끝났어요`;
  if(u.late>=BOGEON_LIMIT)return `보건 지각·조퇴 ${u.late}/${BOGEON_LIMIT}회 → 이번 달 보건 인정은 끝났어요`;
  return `보건 지각·조퇴 ${u.late}/${BOGEON_LIMIT}회 사용${u.late?' (보건 결석은 이미 쓸 수 없어요)':' · 보건 결석 1회도 가능'}`;
}
function bogeonBadge(sid,ym){const u=bogeonUse(sid,ym);if(!u.units)return '';const full=u.units>=BOGEON_LIMIT;const over=u.units>BOGEON_LIMIT;return `<span class="tag" style="background:${full?'#FFC0C8':'#FDEBF3'};color:#B0476A">🩷 ${over?'한도 초과 ⚠️':u.abs?'결석 사용':u.late+'/'+BOGEON_LIMIT}</span>`}
function eventsOn(d){return S.events.filter(e=>e.date<=d&&(e.endDate||e.date)>=d).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'))}
const HOME_ART='<svg class="hart" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><ellipse cx="46" cy="88" rx="30" ry="4" fill="#6E56B0" opacity=".12"/><path d="M22 22l3-12 9 8z" fill="#B9A3F0" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round"/><path d="M64 22l-3-12-9 8z" fill="#B9A3F0" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round"/><path d="M25.5 14l1.5 5 3.5-2.8z" fill="#F7B6CF"/><path d="M60.5 14l-1.5 5-3.5-2.8z" fill="#F7B6CF"/><rect x="24" y="20" width="50" height="62" rx="12" fill="#fff" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="16" width="50" height="64" rx="12" fill="#C9B6F0" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round"/><path d="M18 28a12 12 0 0 1 12-12h2v64h-2a12 12 0 0 1-12-12z" fill="#B09AE8"/><g fill="#fff" stroke="#6E56B0" stroke-width="2"><circle cx="25" cy="30" r="2.6"/><circle cx="25" cy="48" r="2.6"/><circle cx="25" cy="66" r="2.6"/></g><circle cx="42" cy="44" r="3" fill="#6E56B0"/><circle cx="57" cy="44" r="3" fill="#6E56B0"/><circle cx="43" cy="43" r="1" fill="#fff"/><circle cx="58" cy="43" r="1" fill="#fff"/><path d="M46.5 49q3 2.6 6 0" fill="none" stroke="#6E56B0" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="37.5" cy="50" rx="3.6" ry="2.2" fill="#F7A8C4"/><ellipse cx="61.5" cy="50" rx="3.6" ry="2.2" fill="#F7A8C4"/><path d="M49.5 68s-6-3.4-6-7.4a3.1 3.1 0 0 1 6-1.4 3.1 3.1 0 0 1 6 1.4c0 4-6 7.4-6 7.4z" fill="#F7B6CF" stroke="#6E56B0" stroke-width="2" stroke-linejoin="round"/><path d="M58 80v10l3.5-3 3.5 3V80" fill="#F38FB4" stroke="#6E56B0" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(32 80 52)"><rect x="76" y="28" width="9" height="40" rx="2.5" fill="#FFE58F" stroke="#6E56B0" stroke-width="2.4"/><rect x="76" y="28" width="9" height="6" rx="2.5" fill="#F7B6CF" stroke="#6E56B0" stroke-width="2.4"/><path d="M76 68l4.5 9 4.5-9z" fill="#FFE4D1" stroke="#6E56B0" stroke-width="2.4" stroke-linejoin="round"/><path d="M79.2 73.5l1.3 3.5 1.3-3.5z" fill="#6E56B0"/></g><path d="M84 6l1.6 4.4L90 12l-4.4 1.6L84 18l-1.6-4.4L78 12l4.4-1.6z" fill="#FFE58F" stroke="#6E56B0" stroke-width="1.8" stroke-linejoin="round"/><circle cx="10" cy="40" r="2.4" fill="#F7B6CF"/></svg>';
const THEME_ART={ivory:'<svg class="hart" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="89" rx="30" ry="4" fill="#6E56B0" opacity=".12"/><circle cx="70" cy="26" r="13" fill="#FFE08A" stroke="#F2B84B" stroke-width="2.4"/><g stroke="#F2B84B" stroke-width="2.4" stroke-linecap="round"><path d="M70 6v-3M86 12l2-2M90 27h3"/></g><path d="M22 74a14 14 0 0 1-2-27.8A20 20 0 0 1 58 32a15 15 0 0 1 24 14 13.5 13.5 0 0 1-4 28z" fill="#FFFFFF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 46a12 12 0 0 1 10-8" fill="none" stroke="#DDEEFB" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="58" r="3" fill="#6E56B0"/><circle cx="58" cy="58" r="3" fill="#6E56B0"/><circle cx="43" cy="57" r="1" fill="#fff"/><circle cx="59" cy="57" r="1" fill="#fff"/><path d="M47 63q3 2.6 6 0" fill="none" stroke="#6E56B0" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="37" cy="63" rx="3.6" ry="2.2" fill="#F7A8C4"/><ellipse cx="63" cy="63" rx="3.6" ry="2.2" fill="#F7A8C4"/><path d="M8 24a4 4 0 0 1 3.8-4 5.6 5.6 0 0 1 10.4 1.3 3.5 3.5 0 0 1-.6 6.7H11a3.6 3.6 0 0 1-3-4z" fill="#EAF4FC" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"/><polygon points="14.0,46.0 15.1,48.4 17.8,48.8 15.8,50.6 16.4,53.2 14.0,51.9 11.6,53.2 12.2,50.6 10.2,48.8 12.9,48.4" fill="#FFE08A" stroke="#F2B84B" stroke-width="1.2" stroke-linejoin="round"/><path transform="translate(86 48) scale(0.35)" d="M0 6C-3-1-10 0-10 5c0 5 6 8 10 11 4-3 10-6 10-11 0-5-7-6-10 1z" fill="#F7B6CF" /></svg>',yellow:'<svg class="hart" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="89" rx="30" ry="4" fill="#6E56B0" opacity=".12"/><path d="M34 38C26 26 24 8 31 5s12 15 12 30" fill="#FFFFFF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M33 33c-4-8-5-19-1-21 3 2 6 12 6 22" fill="#FFC7D4"/><path d="M62 38c4-13 3-31-4-33s-11 16-9 31" fill="#FFFFFF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M59 33c2-9 2-20-2-22-3 2-5 13-4 23" fill="#FFC7D4"/><ellipse cx="48" cy="60" rx="29" ry="25" fill="#FFFFFF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="40" cy="58" r="3" fill="#6E56B0"/><circle cx="56" cy="58" r="3" fill="#6E56B0"/><circle cx="41" cy="57" r="1" fill="#fff"/><circle cx="57" cy="57" r="1" fill="#fff"/><path d="M45 63q3 2.6 6 0" fill="none" stroke="#6E56B0" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="35" cy="63" rx="3.6" ry="2.2" fill="#F7A8C4"/><ellipse cx="61" cy="63" rx="3.6" ry="2.2" fill="#F7A8C4"/><path d="M45.5 61.5h5l-2.5 2.6z" fill="#F7A8C4"/><g transform="translate(80 74) scale(1.05)"><path d="M-2-9q-4-7-1-10 2 4 3 7M1-9q2-8 6-8-1 5-4 8" fill="#8FD3A8" stroke="#5FAE7E" stroke-width="1.4" stroke-linejoin="round"/><path d="M-5-9h10c1 0 1 2 .5 3L1 14c-.4 1-1.6 1-2 0L-5.5-6c-.5-1-.5-3 .5-3z" fill="#FFA15C" stroke="#6E56B0" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3-3h3M-1 3h2.5" stroke="#6E56B0" stroke-width="1.2" stroke-linecap="round"/></g><g transform="translate(13 24)"><circle cx="-3" cy="-3" r="3.4" fill="#A6DDBB"/><circle cx="3" cy="-3" r="3.4" fill="#A6DDBB"/><circle cx="-3" cy="3" r="3.4" fill="#A6DDBB"/><circle cx="3" cy="3" r="3.4" fill="#A6DDBB"/><circle r="1.4" fill="#FFF"/></g><path transform="translate(84 18) scale(0.4)" d="M0 6C-3-1-10 0-10 5c0 5 6 8 10 11 4-3 10-6 10-11 0-5-7-6-10 1z" fill="#FFC7D4" /></svg>',pink:'<svg class="hart" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><ellipse cx="48" cy="89" rx="30" ry="4" fill="#6E56B0" opacity=".12"/><path d="M48 84S12 64 12 38a18 18 0 0 1 36-6 18 18 0 0 1 36 6c0 26-36 46-36 46z" fill="#FFB5CB" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M22 34a10 10 0 0 1 9-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="40" cy="46" r="3" fill="#6E56B0"/><circle cx="56" cy="46" r="3" fill="#6E56B0"/><circle cx="41" cy="45" r="1" fill="#fff"/><circle cx="57" cy="45" r="1" fill="#fff"/><path d="M45 51q3 2.6 6 0" fill="none" stroke="#6E56B0" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="35" cy="51" rx="3.6" ry="2.2" fill="#F7A8C4"/><ellipse cx="61" cy="51" rx="3.6" ry="2.2" fill="#F7A8C4"/><path transform="translate(80 8) scale(0.55)" d="M0 6C-3-1-10 0-10 5c0 5 6 8 10 11 4-3 10-6 10-11 0-5-7-6-10 1z" fill="#FF5C7A" stroke="#6E56B0" stroke-width="2.6" stroke-linejoin="round"/><path transform="translate(13 12) scale(0.42)" d="M0 6C-3-1-10 0-10 5c0 5 6 8 10 11 4-3 10-6 10-11 0-5-7-6-10 1z" fill="#FFFFFF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round"/><polygon points="87.0,39.0 88.4,42.1 91.8,42.5 89.3,44.7 89.9,48.0 87.0,46.4 84.1,48.0 84.7,44.7 82.2,42.5 85.6,42.1" fill="#FFC2D6" stroke="#6E56B0" stroke-width="1.6" stroke-linejoin="round"/><polygon points="8.0,46.5 9.0,48.6 11.3,48.9 9.6,50.5 10.1,52.8 8.0,51.7 5.9,52.8 6.4,50.5 4.7,48.9 7.0,48.6" fill="#FFE08A" /></svg>',blue:'<svg class="hart" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><path d="M2 84q8-6 16 0t16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#7FD3CB" stroke-width="3" stroke-linecap="round"/><path d="M10 50c0-17 16-28 36-28 22 0 34 13 34 26 0 3 0 5-1 7l8-9c3-3 7 0 6 4l-4 9 5 4c3 3 0 7-4 6l-12-3c-7 9-19 13-32 13C24 79 10 68 10 50z" fill="#8EC5EF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 58c6 10 18 15 32 15 10 0 19-3 25-9" fill="#E6F3FF" stroke="none"/><path d="M14 58c6 10 18 15 32 15 10 0 19-3 25-9" fill="none" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4"/><circle cx="28" cy="48" r="3" fill="#6E56B0"/><circle cx="44" cy="48" r="3" fill="#6E56B0"/><circle cx="29" cy="47" r="1" fill="#fff"/><circle cx="45" cy="47" r="1" fill="#fff"/><path d="M33 53q3 2.6 6 0" fill="none" stroke="#6E56B0" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="23" cy="53" rx="3.6" ry="2.2" fill="#F7A8C4"/><ellipse cx="49" cy="53" rx="3.6" ry="2.2" fill="#F7A8C4"/><path d="M46 18q-2-8-8-10M46 18q2-9 9-11M46 18v-12" fill="none" stroke="#6EA6DF" stroke-width="3" stroke-linecap="round"/><circle cx="37" cy="7" r="2.5" fill="#BFE0FF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5"/><circle cx="56" cy="6" r="2.5" fill="#BFE0FF" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5"/><g transform="translate(84 92) scale(0.7)"><path d="M0 0C-9 0-12-8-9-13 0-19 0-19 9-13 12-8 9 0 0 0z" fill="#FFC9B0" stroke="#E79A84" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 0V-16M0 0L-5-14M0 0L5-14" fill="none" stroke="#E79A84" stroke-width="1.3" stroke-linecap="round"/><path d="M-3 0h6v2.5h-6z" fill="#FFC9B0" stroke="#E79A84" stroke-width="1.3" stroke-linejoin="round"/></g><polygon points="12.0,85.0 13.4,88.1 16.8,88.5 14.3,90.7 14.9,94.0 12.0,92.4 9.1,94.0 9.7,90.7 7.2,88.5 10.6,88.1" fill="#FFB48A" stroke="#E8865C" stroke-width="1.3" stroke-linejoin="round"/><circle cx="84" cy="22" r="3" fill="#fff" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"/><circle cx="78" cy="12" r="1.8" fill="#fff" stroke="#6E56B0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.3"/></svg>'};
function lockArt(){const t=document.documentElement.getAttribute('data-theme');const el=document.getElementById('lockCat');if(el)el.innerHTML=t&&THEME_ART[t]?THEME_ART[t].replace('class="hart"','class="cat"'):SCHOOL_SVG}
lockArt();
function themeArt(){const t=document.documentElement.getAttribute('data-theme')||'purple';return THEME_ART[t]||HOME_ART}
let HOME_D=null;
const CAL_ICON_SM='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="4" fill="#fff" stroke="#6E56B0" stroke-width="2"/><path d="M3 10h18" stroke="#6E56B0" stroke-width="2"/><path d="M8 3v4M16 3v4" stroke="#6E56B0" stroke-width="2" stroke-linecap="round"/><circle cx="8.5" cy="14.5" r="1.3" fill="#F38FB4"/><circle cx="12" cy="14.5" r="1.3" fill="#B9A3F0"/><circle cx="15.5" cy="14.5" r="1.3" fill="#B9A3F0"/><circle cx="8.5" cy="18" r="1.3" fill="#B9A3F0"/></svg>';
const STAR_FACE='<svg viewBox="0 0 40 40"><path d="M20 3.5l4.9 10 11 1.6-8 7.8 1.9 11L20 28.7 10.2 33.9l1.9-11-8-7.8 11-1.6z" fill="#FFE58F" stroke="#6E56B0" stroke-width="2.4" stroke-linejoin="round"/><circle cx="16.3" cy="18.6" r="1.5" fill="#6E56B0"/><circle cx="23.7" cy="18.6" r="1.5" fill="#6E56B0"/><path d="M18 22q2 1.6 4 0" fill="none" stroke="#6E56B0" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="13.5" cy="21.8" rx="1.8" ry="1.1" fill="#F7A8C4"/><ellipse cx="26.5" cy="21.8" rx="1.8" ry="1.1" fill="#F7A8C4"/></svg>';
setInterval(()=>{const c=document.getElementById('hclock');if(c)c.textContent=new Date().toTimeString().slice(0,5)},15000);
function homeGoDate(){pickDate(HOME_D||baseDay(),v=>{HOME_D=v&&v!==baseDay()?v:null;HCK_OPEN=false;render();window.scrollTo(0,0)},{title:'홈에서 볼 날짜'})}
function homeToday(){HOME_D=null;render();window.scrollTo(0,0)}
function viewHome(){
  const t=HOME_D||baseDay();const W=dayWord(t);ensureDay(t);const other=!!HOME_D;
  const cl=S.checklists[t];const all=[...cl.jo,...cl.jong].filter(x=>!x.post);const done=all.filter(x=>x.done).length;
  const pct=all.length?Math.round(done/all.length*100):0;
  const evs=eventsOn(t);
  const att=Object.entries(S.attendance[t]||{});
  const pend=pendingDocs();
  const dls=S.events.filter(e=>e.cat==='마감'&&(e.endDate||e.date)>=today()).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
  const ACT=activeStudents();
  const subs=S.submissions.filter(s=>ACT.length&&!s.closed&&subStat(s).missing.length);
  const d=parse(t);const shifted=!other&&t!==today();
  const greet=other?(t<today()?`${-diff(today(),t)}일 전 기록이에요 📖`:`${dday(t)} · 미리 준비해요 🌱`):shifted?'내일을 미리 준비해요 🌙':['오늘도 화이팅이에요!','천천히, 하나씩 해봐요 🍀','선생님 최고예요 ✨','따뜻한 하루 보내세요 ☕'][d.getDate()%4];
  const absN=att.filter(([,r])=>r.kind==='결석').length;
  return `
  <div class="hello slim"><div class="deco hdeco">${themeArt()}</div><div class="hdrow"><button class="big hdate" onclick="homeGoDate()" title="날짜 고르기"><span class="hdcal">${CAL_ICON_SM}</span>${kdate(t)}</button></div><div class="hclock" id="hclock">${new Date().toTimeString().slice(0,5)}</div><div style="margin-top:2px">${greet}</div>${mdChips(t,true)}${evs.length?`<div class="hevs">${evs.slice().sort((a,b)=>(a.time||'').localeCompare(b.time||'')).slice(0,4).map(e=>`<button onclick="openEvent('${e.id}')">${(CATS[e.cat]||CATS['개인']).e} ${e.time?`<b class="evt">${esc(e.time)}</b> `:''}${esc(e.title)}</button>`).join('')}</div>`:''}
    ${shifted?`<div class="shiftnote">오후 6시가 지나서 ${W} 기준으로 보여줘요</div>`:''}
    ${other?`<button class="hbubble" onclick="homeToday()"><span class="hstar">${STAR_FACE}</span>오늘로 가요!</button>`:''}</div>

  ${homeTT(t)}
  ${HOME_D?(t<today()?'':homeAlert(t)):homeAlert(today())}
  ${homeAttSum(t)}
  ${homeChk(t)}
  ${homeTasks(t)}
  ${monthDocBanner()}
  ${installCard('home')}
  `;
}
function periodText(r){
  if(!r)return '';
  if(r.kind==='지각'&&r.period)return r.period==='조회'?'조회 지각':`조회~${r.period}교시 지각`;
  if(r.kind==='조퇴'&&r.period){const n=(typeof TT==='function'&&TT().periods)||7;return +r.period>=n?`${r.period}교시 조퇴`:`${r.period}교시부터 조퇴`}
  if(r.kind==='결과'&&r.periods&&r.periods.length)return r.periods.join('·')+'교시 결과';
  if(r.kind==='결석'&&r.grp&&r.from!==r.to)return `${kdate(r.from,false)}~${kdate(r.to,false)} · ${r.days||''}일 결석`;
  return '';
}
function reasonTag(r){const c=REASONS[r.reason]||REASONS['기타'];return `<span class="tag" style="background:${c.bg};color:${c.fg}">${r.trip?'체험학습':r.reason+(r.bogeon?'(보건)':'')} ${r.kind}</span>${periodText(r)?`<span class="tag ptag">🕘 ${periodText(r)}</span>`:''}`}
function docRow(p){
  const n=diff(p.date,today());const miss=docsOf(p.r).filter(x=>!x.done).map(x=>x.name);
  return `<div class="row between" style="padding:7px 0;border-bottom:1.5px dashed var(--p2)">
    <div><b>${esc(sname(p.sid))}</b> ${reasonTag(p.r)}<br><span class="muted">${kdate(p.date)} · ${n===0?'오늘':n+'일째 미제출'}${n>=5?' ⚠️':''}</span><br><span class="muted">📎 ${esc(miss.join(', '))}</span></div>
    <button class="btn mint sm" onclick="markDoc('${p.date}','${p.sid}',event)">모두 제출</button></div>`;
}
function markDoc(d,sid,ev){const r=S.attendance[d]?.[sid];if(!r)return;docsOf(r).forEach(x=>{if(!x.done){x.done=true;x.date=today()}});save();if(ev)celebrate(ev.clientX,ev.clientY);toast('서류 제출 완료로 표시했어요 📎');render()}
/* --- 증빙서류: 학생별로 묶어서 토글 (제출해도 그 달 동안은 남아서 다시 고칠 수 있어요) --- */
function docRecs(ym){
  const out=[];Object.keys(S.attendance).sort().forEach(d=>Object.entries(S.attendance[d]).forEach(([sid,r])=>{if(docsOf(r).length&&(isPending(r)||d.startsWith(ym)))out.push({date:d,sid,r})}));return out;
}
const DOC_OPEN=new Set();
function docToggle(sid){if(DOC_OPEN.has(sid))DOC_OPEN.delete(sid);else DOC_OPEN.add(sid);render()}
function docGroups(pend){
  const by={};pend.forEach(p=>{(by[p.sid]=by[p.sid]||[]).push(p)});
  const ids=Object.keys(by).sort((a,b)=>(+(stu(a)?.no)||99)-(+(stu(b)?.no)||99));
  return ids.map(sid=>{
    const L=by[sid];const miss=L.reduce((a,p)=>a+docsOf(p.r).filter(x=>!x.done).length,0);const tot=L.reduce((a,p)=>a+docsOf(p.r).length,0);
    const oldest=Math.max(0,...L.filter(p=>isPending(p.r)).map(p=>diff(p.date,today())));const open=DOC_OPEN.has(sid);
    return `<div class="dgrp ${open?'open':''} ${miss?'':'alldone'}">
      <button class="dgh" onclick="docToggle('${sid}')"><span class="dgn">${esc(sname(sid))}</span>
        <span class="tbsum">${miss?`미제출 ${miss}장`:'모두 제출 ✓'} <small style="opacity:.7">/ ${tot}장</small></span>${oldest>=5?`<span class="dgw">${oldest}일째 ⚠️</span>`:''}<span class="tbarrow">▾</span></button>
      ${open?`<div class="dgb">${L.map(p=>`<div class="dgr"><div class="row between"><span>${kdate(p.date,false)} ${reasonTag(p.r)}</span>${isPending(p.r)?`<button class="btn mint sm" onclick="markDoc('${p.date}','${p.sid}',event)">모두 제출</button>`:'<span class="muted" style="font-size:12px">✓ 제출 완료</span>'}</div>
        ${p.r.memo?`<div class="muted" style="font-size:12px">${esc(p.r.memo)}</div>`:''}
        ${docsOf(p.r).map((x,i)=>`<label class="row" style="gap:8px;padding:3px 0"><input type="checkbox" style="width:20px;height:20px" ${x.done?'checked':''} onchange="togDoc('${p.date}','${p.sid}',${i})"> <span style="${x.done?'color:var(--sub)':''}">${esc(x.name)}</span>${x.custom?'<span class="dctag">추가</span>':''}${x.done&&x.date?`<span class="muted" style="font-size:11px">${kdate(x.date,false)} 받음</span>`:''}<button class="dcx" onclick="event.preventDefault();delDoc('${p.date}','${p.sid}',${i})" title="서류 빼기">✕</button></label>`).join('')}${docAddBtn(p.date,p.sid)}</div>`).join('')}
        ${L.length>1&&miss?`<button class="btn mint full sm" style="margin-top:6px" onclick="L_ALL('${sid}',event)">${esc(stu(sid)?.name||'')} 서류 전부 제출</button>`:''}</div>`:''}
    </div>`;
  }).join('');
}
function L_ALL(sid,ev){pendingDocs().filter(p=>p.sid===sid).forEach(p=>docsOf(p.r).forEach(x=>{if(!x.done){x.done=true;x.date=today()}}));save();if(ev)celebrate(ev.clientX,ev.clientY);toast('서류를 모두 받았어요 📎');render()}
/* 출결 기록에 서류 직접 추가·빼기 */
function docAddBtn(d,sid){return `<button class="btn soft sm dcadd" onclick="openDocAdd('${d}','${sid}')">＋ 서류 추가</button>`}
function docSuggest(){const R=docRulesNow();const set=new Set();[R.absent,R.part].forEach(g=>Object.values(g).forEach(a=>a.forEach(n=>set.add(n))));(S.docCustomList||[]).forEach(n=>set.add(n));['학부모 확인서','담임 확인서','진단서','입원확인서','장례식장 확인서','대회 참가 확인서'].forEach(n=>set.add(n));return [...set]}
function openDocAdd(d,sid){
  const r=S.attendance[d]?.[sid];if(!r)return;const have=new Set(docsOf(r).map(x=>x.name));M={dd:d,dsid:sid};
  openModal(`<h2>📎 서류 추가</h2><div class="muted">${esc(sname(sid))} · ${kdate(d,false)} ${reasonTag(r)}</div>
    <label class="lb">자주 쓰는 서류</label><div class="chips">${docSuggest().filter(n=>!have.has(n)).map(n=>`<button class="chip sm" data-n="${esc(n)}" onclick="addDoc(this.dataset.n)">${esc(n)}</button>`).join('')||'<span class="muted">모두 추가되어 있어요</span>'}</div>
    <label class="lb">직접 입력</label><div class="addline" style="margin-top:0"><input id="doc_in" placeholder="서류 이름 (예: 학부모 확인서)" onkeydown="if(event.key==='Enter'&&!event.isComposing)addDoc(this.value)"><button class="btn sm" onclick="addDoc(document.getElementById('doc_in').value)">추가</button></div>
    <button class="btn soft full" style="margin-top:14px" onclick="closeModal()">닫기</button>`);
}
function addDoc(name){
  name=String(name||'').trim();if(!name)return;const r=S.attendance[M.dd]?.[M.dsid];if(!r)return;
  r.docs=r.docs||[];if(r.docs.some(x=>x.name===name)){toast('이미 있는 서류예요');return}
  r.docs.push({name,done:false,date:'',custom:true});
  if(!docSuggest().includes(name)){(S.docCustomList=S.docCustomList||[]).push(name)}
  save();toast(`「${name}」을(를) 추가했어요 📎`);closeModal();render();
}
function delDoc(d,sid,i){const r=S.attendance[d]?.[sid];if(!r)return;const x=docsOf(r)[i];if(!x)return;if(!confirm(`「${x.name}」을(를) 이 기록에서 뺄까요?`))return;r.docs.splice(i,1);save();render()}
function togDoc(d,sid,i){const r=S.attendance[d]?.[sid];if(!r)return;const x=docsOf(r)[i];x.done=!x.done;x.date=x.done?today():'';save();render()}
function monthDocBanner(){
  const t=today();const d=parse(t);const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
  let ym=null;if(d.getDate()>=last-4)ym=ymOf(t);else if(d.getDate()<=5)ym=addMonth(ymOf(t),-1);
  if(!ym)return '';
  const recs=monthRecs(ym).filter(x=>docsOf(x.r).length);if(!recs.length)return '';
  const miss=recs.reduce((a,x)=>a+docsOf(x.r).filter(y=>!y.done).length,0);
  return `<button class="card" style="width:100%;text-align:left;background:${miss?'#FFF6F7':'#F2FBF7'}" onclick="docYM='${ym}';go('more','monthdoc')">
    <h3>📎 ${(+ym.slice(5))}월 증빙서류 점검 <span class="more">바로가기 ›</span></h3>
    <div>${miss?`아직 받지 못한 서류가 <b style="color:#B0476A">${miss}장</b> 있어요`:'모든 서류를 받았어요 🎉'}</div></button>`;
}

/* ========== 조회·종례 ========== */
function ensureDay(d){
  if(!S.checklists[d]){S.checklists[d]={jo:S.templates.jo.map(t=>({id:uid(),text:t,done:false})),jong:S.templates.jong.map(t=>({id:uid(),text:t,done:false}))};save()}
  return S.checklists[d];
}
function moveChk(n,v){chkDate=v||addDays(chkDate,n);CHK_TAB=null;render()}
let CHK_TAB=null;
function moveChkReset(){CHK_TAB=null}
/* --- 1인1역을 조·종례에서 시키기·점검하기 --- */
let ROLE_OPEN=localStorage.getItem('hr_role_open')==='1';
function roleCard(k){
  const L=LD();const wl=weeklyOf(chkDate);
  const pseudo=[...(L.leaders.pres?[{id:'pres',role:'👑 회장',sid:L.leaders.pres}]:[]),...(L.leaders.vice?[{id:'vice',role:'🎖️ 부회장',sid:L.leaders.vice}]:[]),...(wl.length?[{id:'wk',role:'📅 주번',sid:wl[0],sids:wl}]:[]),...cleanRoles()];
  const roles=[...pseudo,...myRoles()];
  if(!roles.length)return `<div class="card"><h3>🙋 1인1역</h3><div class="empty">1인1역을 정해 두면 여기서 바로 일을 시키고 점검할 수 있어요<br><br><button class="btn soft sm" onclick="go('more','duty')">1인1역 정하기 ›</button></div></div>`;
  const chk=(S.roleChecks||{})[chkDate]||{};const dn=roles.filter(r=>chk[r.id]).length;
  return `<div class="card taskbox ${ROLE_OPEN?'open':''}">
    <button class="tbhead" onclick="ROLE_OPEN=!ROLE_OPEN;localStorage.setItem('hr_role_open',ROLE_OPEN?'1':'0');render()"><h3 style="margin:0">🙋 임원·주번·1인1역</h3><span class="tbsum">${chkDate===today()?'오늘':kdate(chkDate,false)} 점검 ${dn}/${roles.length}</span><span class="tbarrow">▾</span></button>
    <div class="tbbody"><div>
    <p class="muted" style="margin:-4px 0 6px;font-size:12px">□ 눌러 오늘 했는지 점검 · <b>시키기</b>로 ${k==='jo'?'조회':'종례'} 할 일에 넣어요</p>
    ${roles.map(r=>{const st=stu(r.sid);return `<div class="rolerow ${chk[r.id]?'done':''}"><button class="box" onclick="togRole('${r.id}',event)">${chk[r.id]?'✓':''}</button><span class="rn"><b>${esc(r.role)}</b><small>${r.sids?r.sids.map(x=>'👤 '+esc(stu(x)?.name||'')).join(' · ')+' <span class="pairtag">함께</span>':st?'👤 '+esc(st.name):'<span style="color:#B0476A">담당 없음</span>'}</small></span><button class="btn soft sm" onclick="openRoleOrder('${r.id}','${k}')">시키기</button></div>`}).join('')}
    <div style="text-align:right;margin-top:6px"><button class="btn soft sm" onclick="go('more','duty')">설정 ›</button></div>
    </div></div>
  </div>`;
}
function allRoles(){const L=LD();const wl=weeklyOf(chkDate);return [...(L.leaders.pres?[{id:'pres',role:'👑 회장',sid:L.leaders.pres}]:[]),...(L.leaders.vice?[{id:'vice',role:'🎖️ 부회장',sid:L.leaders.vice}]:[]),...(wl.length?[{id:'wk',role:'📅 주번',sid:wl[0],sids:wl}]:[]),...cleanRoles(),...myRoles()]}
/* 1인1역: 한 역할에 여러 학생 */
function roleSids(r){return (r.sids&&r.sids.length?r.sids:(r.sid?[r.sid]:[])).filter(Boolean)}
function myRoles(){return ((S.duties&&S.duties.roles)||[]).map(r=>{const a=roleSids(r);return {...r,sid:a[0]||'',sids:a.length>1?a:null}})}
function togRole(id,ev){S.roleChecks=S.roleChecks||{};const d=S.roleChecks[chkDate]=S.roleChecks[chkDate]||{};d[id]=!d[id];if(!d[id])delete d[id];save();
  const roles=allRoles();if(d[id]&&roles.every(r=>d[r.id])&&ev){celebrate(ev.clientX,ev.clientY);toast('1인1역 모두 확인! 🙋')}render()}
function openRoleOrder(id,k){
  const r=allRoles().find(x=>x.id===id);const st=stu(r.sid);M={rid:id,sec:k,sid:r.sid,sids:r.sids||null};
  openModal(`<h2>🙋 ${esc(r.role)} 시키기</h2><div class="muted">${r.sids?'함께: '+r.sids.map(x=>esc(sname(x))).join(', '):st?'담당: '+esc(sname(st.id)):'담당 학생이 없어요 · 아래에서 골라요'}</div>
    <label class="lb">시킬 일</label><input id="ro_text" value="" placeholder="예: 가정통신문 나눠주기, 교무실에서 프린트 받아오기">
    <div class="chips" style="margin-top:6px">${['가정통신문 배부','프린트 받아오기','칠판 정리','창문 닫기','우유 가져오기'].map(t=>`<button class="chip sm" onclick="document.getElementById('ro_text').value='${t}'">${t}</button>`).join('')}</div>
    <label class="lb">언제?</label><div class="chips"><button class="chip ${k==='jo'?'on':''}" data-g="sec" data-v="jo" onclick="chipPick(this)">☀️ 조회</button><button class="chip ${k==='jong'?'on':''}" data-g="sec" data-v="jong" onclick="chipPick(this)">🌙 종례</button></div>
    ${st?'':`<label class="lb">맡길 학생</label><select id="ro_sid">${activeStudents().map(a=>`<option value="${a.id}">${esc(sname(a.id))}</option>`).join('')}</select>`}
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveRoleOrder()">할 일에 넣기</button></div>`);
  setTimeout(()=>document.getElementById('ro_text')?.focus(),80);
}
function saveRoleOrder(){
  const r=allRoles().find(x=>x.id===M.rid);const text=document.getElementById('ro_text').value.trim()||r.role;
  const sid=M.sid||document.getElementById('ro_sid')?.value||'';const sids=M.sids&&M.sids.length?M.sids:(sid?[sid]:[]);
  const cl=ensureDay(chkDate);cl[M.sec].push({id:uid(),text:`${/^[👑🎖📅🧹]/u.test(r.role)?'':'🙋 '}${r.role}: ${text}`,done:false,sids});
  CHK_TAB=M.sec;save();toast(`${M.sec==='jo'?'조회':'종례'} 할 일에 넣었어요 🙋`);closeModal();
}
/* ========== 조·종례 항목 분류 ==========
   학생 관련 / 전달사항 / 수업 교체 / 가정통신문 / 기타 로 나눠 보여줘요 */
const CK_CATS={
  '학생':{e:'👩‍🎓',label:'학생 관련',c:'#F2A7C8',bg:'#FDEBF3'},
  '전달':{e:'📢',label:'전달사항',c:'#8DB8EC',bg:'#E9F2FC'},
  '교체':{e:'🔄',label:'수업 교체',c:'#B9A3F0',bg:'#F1EBFB'},
  '통신':{e:'📄',label:'가정통신문',c:'#7FCFB3',bg:'#E6F7F0'},
  '기타':{e:'📌',label:'기타',c:'#E4D9A8',bg:'#FBF7E6'}
};
let CK_ADD_CAT='전달';
const CK_ICON={"학생": "<svg viewBox=\"0 0 32 32\"><path d=\"M6 11l10-5 10 5-10 5z\" fill=\"#6E56B0\"/><path d=\"M10 13v4.5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5V13\" fill=\"#FDEBF3\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"22.5\" r=\"5.5\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"14\" cy=\"22\" r=\".9\" fill=\"#6E56B0\"/><circle cx=\"18\" cy=\"22\" r=\".9\" fill=\"#6E56B0\"/><path d=\"M14.6 24.4q1.4 1 2.8 0\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><ellipse cx=\"12.4\" cy=\"23.6\" rx=\"1.1\" ry=\".7\" fill=\"#F7A8C4\"/><ellipse cx=\"19.6\" cy=\"23.6\" rx=\"1.1\" ry=\".7\" fill=\"#F7A8C4\"/><path d=\"M26 11v5\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"17\" r=\"1.2\" fill=\"#F2A7C8\"/></svg>", "전달": "<svg viewBox=\"0 0 32 32\"><path d=\"M6 13h4l11-6v18l-11-6H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z\" fill=\"#E9F2FC\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 19l1.6 6h3.2l-1.3-6\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25 12.5q2 3.5 0 7\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27.5 10q3.5 6 0 12\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"13.5\" cy=\"15.8\" r=\"1.1\" fill=\"#8DB8EC\"/></svg>", "교체": "<svg viewBox=\"0 0 32 32\"><rect x=\"4\" y=\"5\" width=\"11\" height=\"11\" rx=\"3.5\" fill=\"#F1EBFB\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"17\" y=\"16\" width=\"11\" height=\"11\" rx=\"3.5\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19 7.5h4.5a2.5 2.5 0 0 1 2.5 2.5v3\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M23.5 11l2.5 2.5 2.5-2.5\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13 24.5H8.5A2.5 2.5 0 0 1 6 22v-3\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3.5 21L6 18.5 8.5 21\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"9.5\" y=\"13.6\" font-size=\"7\" text-anchor=\"middle\" fill=\"#6E56B0\" font-family=\"Jua\">1</text><text x=\"22.5\" y=\"24.6\" font-size=\"7\" text-anchor=\"middle\" fill=\"#6E56B0\" font-family=\"Jua\">2</text></svg>", "통신": "<svg viewBox=\"0 0 32 32\"><rect x=\"4\" y=\"9\" width=\"24\" height=\"17\" rx=\"4\" fill=\"#E6F7F0\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 11l11 8 11-8\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"9\" y=\"4\" width=\"14\" height=\"9\" rx=\"2\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 7.5h8M12 10h5\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"/><path d=\"M16 22.6s-2.8-1.6-2.8-3.4a1.4 1.4 0 0 1 2.8-.4 1.4 1.4 0 0 1 2.8.4c0 1.8-2.8 3.4-2.8 3.4z\" fill=\"#F38FB4\"/></svg>", "기타": "<svg viewBox=\"0 0 32 32\"><path d=\"M10 5h12l-2 8 4 4H8l4-4z\" fill=\"#FBF7E6\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 17v10\" stroke=\"#6E56B0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"9\" r=\"1.2\" fill=\"#E0B84A\"/></svg>"};
function chkCat(x){
  if(x.cat==='교체')return '전달';
  if(x.cat&&CK_CATS[x.cat])return x.cat;
  const t=x.text||'';
  if(/가정통신|통신문|회신|동의서/.test(t))return '통신';
  if((x.sids||[]).length||/^[🙋📅👑🎖🧹]/u.test(t)||/학생|출석|지각|결석|조퇴|상담|미제출/.test(t))return '학생';
  if(/안내|전달|공지|준비물|알림|📢/.test(t))return '전달';
  return '기타';
}
function postLabel(x){return `${kdate(x.post,false)} ${x.postSec==='jong'?'종례':'조회'}로 미룸`}
function chkRow(key,x,d,full){
  if(x.post)return `<div class="chk done post"><span class="box pbox">↪</span><span class="tx" onclick="chkDate='${x.post}';CHK_TAB='${x.postSec||key}';go('check')">${esc(x.text)}<span class="posttag">↪ ${postLabel(x)}</span></span><button class="x ppu" onclick="unpostponeChk('${key}','${x.id}','${d}')" title="미루기 취소">취소</button>${full?`<button class="x del" onclick="if(confirm('미룸 표시를 지울까요?')){chkDate='${d}';delChk('${key}','${x.id}')}" title="삭제">🗑️</button>`:''}</div>`;
  return `<div class="chk ${x.done?'done':''} ${x.pri?'pri':''}"><button class="box" onclick="chkDate='${d}';toggleChk('${key}','${x.id}',event)">${x.done?'✓':''}</button><span class="tx" onclick="chkDate='${d}';openChk('${key}','${x.id}')">${x.pri?'<span class="prib">중요</span> ':''}${esc(x.text)}${x.postFrom?`<span class="fromtag">${kdate(x.postFrom,false)}에서 미룸</span>`:''}${(x.sids||[]).length?`<span class="stuts">${x.sids.map(id=>`<span class="stut">👤 ${esc(stu(id)?stu(id).name:'(삭제됨)')}</span>`).join('')}</span>`:''}${(x.cm||[]).length?`<span class="cmts">${x.cm.map(c=>`<span class="cmt">💬 ${esc(c.t)}</span>`).join('')}</span>`:''}</span>${!full&&!x.done?(x.postFrom?`<span class="ppduo"><button class="x pp" onclick="openPostpone('chk','${key}','${x.id}','${d}')" title="또 미루기">${PP_ICON}</button><button class="x ppu" onclick="returnChk('${key}','${x.id}','${d}')" title="직전으로 되돌리기">↩</button></span>`:`<button class="x pp" onclick="openPostpone('chk','${key}','${x.id}','${d}')" title="미루기">${PP_ICON}<span>미루기</span></button>`):''}<button class="x cmb ${(x.cm||[]).length?'on':''}" onclick="chkDate='${d}';openCmt('${key}','${x.id}')" title="코멘트">💬</button>${!full?`<button class="x trash" onclick="delChkNow('${key}','${x.id}','${d}')" title="삭제">🗑️</button>`:''}${full?`<button class="x star ${x.pri?'on':''}" onclick="chkDate='${d}';togPri('${key}','${x.id}')" title="우선순위">${x.pri?'★':'☆'}</button><button class="x edit" onclick="chkDate='${d}';openChk('${key}','${x.id}')" title="수정">✏️</button><button class="x del" onclick="if(confirm('「'+this.dataset.t+'」 항목을 지울까요?')){chkDate='${d}';delChk('${key}','${x.id}')}" data-t="${esc(x.text)}" title="삭제">🗑️</button>`:''}</div>`;
}
let CK_OPEN=localStorage.getItem('hr_ck_open')||'';
function ckToggle(c){CK_OPEN=CK_OPEN===c?'':c;localStorage.setItem('hr_ck_open',CK_OPEN);render()}
function togPri(key,id){const it=S.checklists[chkDate][key].find(x=>x.id===id);it.pri=!it.pri;save();toast(it.pri?'중요 표시 · 맨 위로 올렸어요':'중요 표시를 뺐어요');render()}
/* 조·종례 탭: 한 번에 다 보이게 (중요 → 분류별) */
function chkAll(key,d){
  const cl=ensureDay(d);const list=cl[key];
  const sw=swapsOn(key==='jong'?nextSchoolDay(d):d).filter(w=>w.which==='cls').sort((a,b)=>a.period-b.period);
  const pri=list.filter(x=>x.pri).sort((a,b)=>a.done-b.done);
  let h='';
  if(pri.length)h+=`<div class="ckg prig"><div class="ckgh"><span class="ckgt"><i>${ICONS.star}</i>중요</span><small>${pri.filter(x=>x.done).length}/${pri.length}</small></div>${pri.map(x=>chkRow(key,x,d,true)).join('')}</div>`;
  Object.entries(CK_CATS).forEach(([c,info])=>{
    const items=list.filter(x=>!x.pri&&chkCat(x)===c);const auto=c==='교체'?sw:[];
    if(!items.length&&!auto.length)return;
    h+=`<div class="ckg" style="--gc:${info.c};--gb:${info.bg}"><div class="ckgh"><span class="ckgt"><i>${CK_ICON[c]}</i>${info.label}</span>${items.filter(x=>!x.post).length?`<small>${items.filter(x=>x.done&&!x.post).length}/${items.filter(x=>!x.post).length}</small>`:''}</div>
      ${auto.map(w=>{const base=swapCell('cls',w.date,w.period);return `<div class="ckauto" onclick="ttDate='${w.date}';ttView='day';go('more','timetable')">🕘 <b>${w.date!==d?dayWord(w.date)+' ':''}${w.period}교시</b> ${base?`<s>${esc(base)}</s> → `:''}<b>${w.text?esc(w.text):(w.which==='my'?'공강':'수업 없음')}</b>${w.memo?` <span class="muted">· ${esc(w.memo)}</span>`:''}</div>`}).join('')}
      ${items.map(x=>chkRow(key,x,d,true)).join('')}</div>`;
  });
  return h||`<div class="empty">${key==='jo'?'조회':'종례'} 할 일이 없어요</div>`;
}
function chkGroups(key,d,full){
  const cl=ensureDay(d);const list=cl[key];
  const sw=swapsOn(key==='jong'?nextSchoolDay(d):d).filter(w=>w.which==='cls').sort((a,b)=>a.period-b.period);
  const groups=Object.entries(CK_CATS).map(([c,info])=>{const items=list.filter(x=>!x.pri&&chkCat(x)===c);const auto=c==='교체'?sw:[];return {c,info,items,auto}}).filter(g=>g.items.length||g.auto.length);
  const pri=list.filter(x=>x.pri&&!x.done);
  const priH=pri.length?`<div class="ckg prig" style="margin-top:8px"><div class="ckgh"><span class="ckgt"><i>${ICONS.star}</i>중요</span></div>${pri.map(x=>chkRow(key,x,d,full)).join('')}</div>`:'';
  if(!groups.length)return priH||`<div class="empty">${key==='jo'?'조회':'종례'} 할 일이 없어요</div>`;
  const icons=`<div class="ckicons">${groups.map(g=>{const left=g.items.filter(x=>!x.done).length;const n=g.items.length+g.auto.length;
    return `<button class="cki ${CK_OPEN===g.c?'on':''} ${!left&&!g.auto.length?'fin':''}" style="--gc:${g.info.c};--gb:${g.info.bg}" title="${g.info.label}" onclick="ckToggle('${g.c}')"><span class="ie">${CK_ICON[g.c]}</span><span class="il">${g.info.label.replace(' 관련','').replace('사항','')}</span><b class="ib">${g.auto.length&&!g.items.length?g.auto.length:left?left:'✓'}</b></button>`}).join('')}</div>`;
  const g=groups.find(x=>x.c===CK_OPEN);
  const body=g?`<div class="ckg" style="--gc:${g.info.c};--gb:${g.info.bg}"><div class="ckgh"><span class="ckgt"><i>${CK_ICON[g.c]}</i>${g.info.label}</span>${g.items.length?`<small>${g.items.filter(x=>x.done).length}/${g.items.length}</small>`:''}</div>
      ${g.auto.map(w=>{const base=swapCell('cls',w.date,w.period);return `<div class="ckauto" onclick="ttDate='${w.date}';ttView='day';go('more','timetable')">🕘 <b>${w.date!==d?dayWord(w.date)+' ':''}${w.period}교시</b> ${base?`<s>${esc(base)}</s> → `:''}<b>${w.text?esc(w.text):(w.which==='my'?'공강':'수업 없음')}</b>${w.memo?` <span class="muted">· ${esc(w.memo)}</span>`:''}</div>`}).join('')}
      ${g.items.map(x=>chkRow(key,x,d,full)).join('')}${g.c==='교체'?`<div style="text-align:right;margin-top:4px"><button class="btn soft sm" onclick="ttDate='${d}';ttView='day';go('more','timetable')">시간표에서 바꾸기 ›</button></div>`:''}</div>`:`<p class="muted" style="font-size:12px;text-align:center;margin:8px 0 0">아이콘을 누르면 펼쳐져요</p>`;
  return priH+icons+body;
}
function chkAddLine(key,d){
  return `<div class="ckadd"><div class="ckcats">${Object.entries(CK_CATS).filter(([c])=>c!=='기타'&&c!=='교체').map(([c,i])=>`<button class="${CK_ADD_CAT===c?'on':''}" title="${i.label}" style="--gc:${i.c};--gb:${i.bg}" onclick="CK_ADD_CAT='${c}';document.querySelectorAll('.ckcats button').forEach(b=>b.classList.toggle('on',b===this));const e=document.getElementById('add_${key}');e.placeholder='${i.label} 추가';e.focus()">${CK_ICON[c]}</button>`).join('')}
    <input id="add_${key}" placeholder="${CK_CATS[CK_ADD_CAT].label} 추가" onkeydown="if(event.key==='Enter'&&!event.isComposing){chkDate='${d}';CK_OPEN=CK_ADD_CAT;localStorage.setItem('hr_ck_open',CK_OPEN);addChk('${key}')}"><button class="btn sm" onclick="chkDate='${d}';CK_OPEN=CK_ADD_CAT;localStorage.setItem('hr_ck_open',CK_OPEN);addChk('${key}')">추가</button></div></div>`;
}
function viewCheck(){
  const cl=ensureDay(chkDate);
  const sec=(key,title,emoji,now)=>{
    const list=cl[key].filter(x=>!x.post);const dn=list.filter(x=>x.done).length;
    return `<div class="card ${now?'phase '+key:''}"><h3>${emoji} ${title}${now?' <span class="nowtag">지금</span>':''} <span class="more">${dn}/${list.length}</span></h3>
      ${chkAll(key,chkDate)}
      ${chkAddLine(key,chkDate)}
    </div>`;
  };
  const ph=chkDate===today()?chkPhase():null;
  const auto=ph||(chkDate===today()&&new Date().getHours()>=12?'jong':'jo');
  const k=CHK_TAB||auto;
  const cnt=x=>{const L=cl[x].filter(i=>!i.post);return `${L.filter(i=>i.done).length}/${L.length}`};
  const tabs=`<div class="seg2"><button class="${k==='jo'?'on':''}" onclick="CHK_TAB='jo';render()">☀️ 조회 <small>${cnt('jo')}</small>${ph==='jo'?' <span class="nowtag">지금</span>':''}</button><button class="${k==='jong'?'on':''}" onclick="CHK_TAB='jong';render()">🌙 종례 <small>${cnt('jong')}</small>${ph==='jong'?' <span class="nowtag">지금</span>':''}</button></div>`;
  return datenav(chkDate,'moveChk')+tabs+lateCleanBtns(chkDate)+sec(k,k==='jo'?'조회':'종례',k==='jo'?'☀️':'🌙',ph===k)+subCheckCard()+roleCard(k)+`
    <div class="row" style="gap:10px">
      <button class="btn soft" style="flex:1" onclick="carryOver()">↪ 미완료 가져오기</button>
      <button class="btn soft" style="flex:1" onclick="openTemplates()">⭐ 매일 반복 항목</button>
    </div>
    <p class="muted" style="text-align:center;margin-top:12px">글자를 누르면 고치거나 관련 학생을 연결할 수 있어요 ✏️<br>'매일 반복 항목'은 새 날짜를 열 때 자동으로 들어가요</p>`;
}
function toggleChk(key,id,ev){
  const cl=S.checklists[chkDate];const it=cl[key].find(x=>x.id===id);it.done=!it.done;save();
  const list=cl[key];
  if(it.done&&list.every(x=>x.done)&&ev){celebrate(ev.clientX,ev.clientY);toast((key==='jo'?'조회':'종례')+' 완료! 수고하셨어요 💜')}
  render();
}
function addChk(key){const v=document.getElementById('add_'+key).value.trim();if(!v)return;ensureDay(chkDate);S.checklists[chkDate][key].push({id:uid(),text:v,done:false,cat:CK_ADD_CAT});save();render();setTimeout(()=>document.getElementById('add_'+key)?.focus(),0)}
/* --- 조·종례 항목 수정 + 관련 학생 --- */
function openChk(key,id){
  const it=S.checklists[chkDate][key].find(x=>x.id===id);if(!it)return;
  M={key,id,sec:key,sids:[...(it.sids||[])],from:chkDate,cat:chkCat(it)};
  openModal(`<h2>✏️ ${key==='jo'?'조회':'종례'} 항목 수정</h2>
    <label class="lb">내용 <span style="font-size:11px">(Enter 저장 · Shift+Enter 줄바꿈)</span></label><textarea id="ck_text" rows="3" data-enter="save">${esc(it.text)}</textarea>
    <label class="lb">분류</label><div class="chips">${Object.entries(CK_CATS).filter(([c])=>c!=='교체').map(([c,i])=>`<button class="chip sm ${M.cat===c?'on':''}" data-g="cat" data-v="${c}" onclick="chipPick(this)"><i class="cki-s">${CK_ICON[c]}</i>${i.label}</button>`).join('')}</div>
    <label class="lb">📅 날짜 <span style="font-size:11px">(바꾸면 그 날로 옮겨져요)</span></label>${dateField('ck_date',chkDate)}
    <div class="chips" style="margin-top:6px"><button class="chip sm" onclick="ckDateQuick(1)">내일로</button><button class="chip sm" onclick="ckDateQuick('next')">다음 등교일로</button><button class="chip sm" onclick="ckDateQuick(7)">일주일 뒤로</button></div>
    <label class="lb">조회 / 종례</label><div class="chips"><button class="chip ${key==='jo'?'on':''}" data-g="sec" data-v="jo" onclick="chipPick(this)">☀️ 조회</button><button class="chip ${key==='jong'?'on':''}" data-g="sec" data-v="jong" onclick="chipPick(this)">🌙 종례</button></div>
    <label class="lb">👤 관련 학생 <span id="ck_stun" style="font-size:11px">${M.sids.length?M.sids.length+'명 · ':''}누르면 골라져요</span></label>
    ${activeStudents().length?`<div class="ckmini" id="ck_stu">${ckStuButtons()}</div>`:'<div class="muted">학생 명단을 먼저 등록해 주세요</div>'}
    <label class="row" style="gap:10px;padding:12px 0 0"><input type="checkbox" id="ck_pri" style="width:22px;height:22px" ${it.pri?'checked':''}> <b style="color:#B0476A">★ 우선순위 높음</b> <span class="muted" style="font-size:12px">맨 위에 보여요</span></label>
    <label class="row" style="gap:10px;padding:12px 0 0"><input type="checkbox" id="ck_done" style="width:22px;height:22px" ${it.done?'checked':''}> 완료</label>
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn warn" onclick="if(confirm('이 항목을 지울까요?')){delChk('${key}','${id}');closeModal()}">삭제</button><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveChk()">저장</button></div>`);
}
function ckDateQuick(n){const base=M.from;const d=n==='next'?nextSchoolDay(base):addDays(base,n);const el=document.getElementById('ck_date');el.value=d;document.getElementById('ck_date_btn').innerHTML=dfLabel(d)}
function ckStuButtons(){return activeStudents().map(st=>`<button class="${M.sids.includes(st.id)?'pick':''}" onclick="ckTog('${st.id}')"><span class="sn">${esc(st.no||'')}</span><b>${esc(st.name)}</b></button>`).join('')}
function ckTog(sid){const i=M.sids.indexOf(sid);if(i>=0)M.sids.splice(i,1);else M.sids.push(sid);document.getElementById('ck_stu').innerHTML=ckStuButtons();const n=document.getElementById('ck_stun');if(n)n.textContent=(M.sids.length?M.sids.length+'명 · ':'')+'누르면 골라져요'}
function saveChk(){
  const text=document.getElementById('ck_text').value.trim();if(!text){toast('내용을 입력해 주세요');return}
  const cl=S.checklists[M.from];const it=cl[M.key].find(x=>x.id===M.id);
  Object.assign(it,{text,sids:M.sids,cat:M.cat||chkCat(it),pri:document.getElementById('ck_pri').checked,done:document.getElementById('ck_done').checked});
  const nd=document.getElementById('ck_date').value||M.from;const sec=M.sec||M.key;
  if(nd!==M.from||sec!==M.key){
    cl[M.key]=cl[M.key].filter(x=>x.id!==M.id);
    if(nd>M.from){cl[M.key].push({id:uid(),text:it.text,done:true,post:nd,postSec:sec,cat:it.cat,sids:[...(it.sids||[])]});it.done=false;it.postFrom=M.from}
    const tg=ensureDay(nd);const same=tg[sec].find(x=>x.text===it.text&&x.id!==it.id);
    if(same){same.sids=[...new Set([...(same.sids||[]),...(it.sids||[])])];same.done=same.done&&it.done}else tg[sec].push(it);
  }
  save();toast(nd>M.from?`${kdate(nd,false)} ${sec==='jo'?'조회':'종례'}로 미뤘어요 ↪`:nd!==M.from?`${kdate(nd,false)} ${sec==='jo'?'조회':'종례'}로 옮겼어요 📅`:'수정했어요 ✏️');closeModal();
}
function chkForStudent(sid){
  const out=[];Object.keys(S.checklists||{}).sort().reverse().forEach(d=>{const c=S.checklists[d];['jo','jong'].forEach(k=>(c[k]||[]).forEach(x=>{if((x.sids||[]).includes(sid))out.push({d,k,x})}))});return out;
}
/* 조·종례 항목 코멘트 */
function openCmt(key,id){CM_EDIT=null;
  const it=S.checklists[chkDate][key].find(x=>x.id===id);if(!it)return;M={cmKey:key,cmId:id};
  openModal(`<h2>💬 코멘트</h2><div class="cmtsrc">${esc(it.text)}</div><div id="cm_list">${cmtList(it)}</div>
    <div class="addline" style="margin-top:10px"><input id="cm_in" placeholder="코멘트 입력 (예: 3명 아직 안 냄, 내일 다시 안내)" onkeydown="if(event.key==='Enter'&&!event.isComposing)addCmt()"><button class="btn sm" onclick="addCmt()">달기</button></div>
    <button class="btn soft full" style="margin-top:12px" onclick="closeModal()">닫기</button>`);
  setTimeout(()=>document.getElementById('cm_in')?.focus(),80);
}
function cmtItem(){return (S.checklists[chkDate]||{})[M.cmKey]?.find(x=>x.id===M.cmId)}
let CM_EDIT=null;
function editCmt(cid){CM_EDIT=cid;const it=cmtItem();document.getElementById('cm_list').innerHTML=cmtList(it);setTimeout(()=>{const e=document.getElementById('cm_ed');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},30)}
function saveCmtEdit(){const it=cmtItem();const c=(it.cm||[]).find(x=>x.id===CM_EDIT);const v=document.getElementById('cm_ed').value.trim();if(c&&v){c.t=v;c.edited=Date.now();save()}CM_EDIT=null;document.getElementById('cm_list').innerHTML=cmtList(it);render()}
function cmtList(it){const L=it.cm||[];return L.length?L.map(c=>{const t=new Date(c.at);
  if(CM_EDIT===c.id)return `<div class="cmrow"><input id="cm_ed" value="${esc(c.t)}" style="flex:1" onkeydown="if(event.key==='Enter'&&!event.isComposing)saveCmtEdit();if(event.key==='Escape'){event.stopPropagation();CM_EDIT=null;document.getElementById('cm_list').innerHTML=cmtList(cmtItem())}"><button class="btn sm" onclick="saveCmtEdit()">저장</button></div>`;
  return `<div class="cmrow"><div style="flex:1;min-width:0" onclick="editCmt('${c.id}')"><div>${esc(c.t)}</div><small class="muted">${kdate(fmt(t),false)} ${t.toTimeString().slice(0,5)}${c.edited?' · 수정됨':''}</small></div><button onclick="editCmt('${c.id}')" style="color:var(--p4);padding:0 4px" title="수정">✏️</button><button onclick="delCmt('${c.id}')" style="color:#C7BCDD;padding:0 4px">✕</button></div>`}).join(''):'<div class="empty" style="padding:14px">아직 코멘트가 없어요</div>'}
function addCmt(){const i=document.getElementById('cm_in');const v=i.value.trim();if(!v)return;const it=cmtItem();if(!it)return;(it.cm=it.cm||[]).push({id:uid(),t:v,at:Date.now()});save();i.value='';document.getElementById('cm_list').innerHTML=cmtList(it);render();i.focus()}
function delCmt(cid){const it=cmtItem();if(!it)return;it.cm=(it.cm||[]).filter(c=>c.id!==cid);save();document.getElementById('cm_list').innerHTML=cmtList(it);render()}
/* ↪ 미루기: 다음 등교일 같은 시간(조회/종례)으로, 원래 날짜엔 미룸 표시 */
const PP_ICON='<svg viewBox="0 0 24 24"><rect x="3" y="5" width="13" height="14" rx="3" fill="#fff" stroke="currentColor" stroke-width="1.8"/><path d="M3 9.5h13" stroke="currentColor" stroke-width="1.8"/><path d="M7 3.5v3M12 3.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 15h7m-2.8-3 3 3-3 3" fill="none" stroke="#F38FB4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* 미루기: 언제로 미룰지 고르기 */
function ppOptions(base){
  const tm=addDays(base,1);const nx=nextSchoolDay(base);const w=addDays(base,7);
  const o=[[tm,'내일','🌙']];if(nx!==tm)o.push([nx,'다음 등교일','🏫']);o.push([w,'다음 주 같은 요일','🌱']);return o;
}
function openPostpone(kind,key,id,d){
  const base=kind==='task'?(d<today()?today():d):d;
  const title=kind==='task'?(S.tasks.find(x=>x.id===id)||{}).title:((S.checklists[d]||{})[key]||[]).find(x=>x.id===id)?.text;
  const go=v=>kind==='task'?`closeModal();postponeTask('${id}','${v}')`:`closeModal();postponeChk('${key}','${id}','${d}','${v}')`;
  openModal(`<h2><i class="ppi">${PP_ICON}</i> 언제로 미룰까요?</h2><div class="muted">${esc(title||'')}</div>
    <div class="ppopts">${kind!=='task'&&key==='jo'?`<button onclick="closeModal();postponeChk('jo','${id}','${d}','${d}','jong')"><span>🌙</span><b>${d===today()?'오늘':'같은 날'} 종례로</b><small>${kdate(d)} 종례</small></button>`:''}${ppOptions(base).map(([v,l,e])=>`<button onclick="${go(v)}"><span>${e}</span><b>${l}</b><small>${kdate(v)}</small></button>`).join('')}
      <button onclick="closeModal();pickDate('${addDays(base,1)}',v=>{if(v)${kind==='task'?`postponeTask('${id}',v)`:`postponeChk('${key}','${id}','${d}',v)`}},{title:'미룰 날짜'})"><span>📅</span><b>날짜 고르기</b><small>달력에서 골라요</small></button></div>
    <button class="btn soft full" style="margin-top:12px" onclick="closeModal()">취소</button>`);
}
function postponeChk(key,id,d,to,sec){
  const cl=S.checklists[d];const it=cl&&cl[key].find(x=>x.id===id);if(!it)return;
  const ts=sec||key;const nd=to||nextSchoolDay(d);if(nd===d&&ts===key)return;
  cl[key]=cl[key].filter(x=>x.id!==id);
  cl[key].push({id:uid(),text:it.text,done:true,post:nd,postSec:ts,cat:it.cat,sids:[...(it.sids||[])]});
  it.done=false;it.postHist=[...(it.postHist||[]),{d,k:key}];it.postFrom=d;
  const tg=ensureDay(nd);const same=tg[ts].find(x=>x.text===it.text&&!x.post);
  if(same){same.postFrom=d;same.sids=[...new Set([...(same.sids||[]),...(it.sids||[])])];same.cm=[...(same.cm||[]),...(it.cm||[])]}else tg[ts].push(it);
  const mk=cl[key][cl[key].length-1].id;
  save();undoToast(`${nd===d?'오늘':kdate(nd,false)} ${ts==='jo'?'조회':'종례'}로 미뤘어요 ↪`,`unpostponeChk('${key}','${mk}','${d}')`);render();
}
/* 🗑️ 바로 지우기 (되돌리기 가능) */
let DEL_BUF=null;
function delChkNow(key,id,d){
  const cl=S.checklists[d];if(!cl)return;const i=cl[key].findIndex(x=>x.id===id);if(i<0)return;
  DEL_BUF={t:'chk',key,d,i,item:cl[key][i]};cl[key].splice(i,1);save();render();
  undoToast(`「${DEL_BUF.item.text.slice(0,14)}」을(를) 지웠어요 🗑️`,'undoDel()');
}
function delTaskNow(id){
  const i=(S.tasks||[]).findIndex(x=>x.id===id);if(i<0)return;
  DEL_BUF={t:'task',i,item:S.tasks[i]};S.tasks.splice(i,1);save();render();
  undoToast(`「${DEL_BUF.item.title.slice(0,14)}」 업무를 지웠어요 🗑️`,'undoDel()');
}
function undoDel(){
  const b=DEL_BUF;if(!b)return;DEL_BUF=null;
  if(b.t==='chk'){const cl=ensureDay(b.d);cl[b.key].splice(Math.min(b.i,cl[b.key].length),0,b.item)}
  else{S.tasks.splice(Math.min(b.i,S.tasks.length),0,b.item)}
  save();toast('되돌렸어요 ↩');render();
}
/* 미뤄져 온 날에서 원래 날로 되돌리기 */
function returnChk(key,id,d){
  const it=(S.checklists[d]||{})[key]?.find(x=>x.id===id);if(!it||!it.postFrom)return;const f=it.postFrom;const fc=S.checklists[f];
  let mk=null,mkKey=key;if(fc)['jo','jong'].forEach(k=>{const m=(fc[k]||[]).find(x=>x.post===d&&x.text===it.text);if(m&&!mk){mk=m;mkKey=k}});
  if(mk){unpostponeChk(mkKey,mk.id,f);return}
  S.checklists[d][key]=S.checklists[d][key].filter(x=>x.id!==id);{const h=(it.postHist||[]).slice(0,-1);if(h.length){it.postHist=h;it.postFrom=h[h.length-1].d}else{delete it.postHist;delete it.postFrom}}ensureDay(f)[key].push(it);save();toast(`${kdate(f,false)}로 되돌렸어요 ↩`);render();
}
function unpostponeChk(key,mid,d){
  const cl=S.checklists[d];const mk=cl&&cl[key].find(x=>x.id===mid);if(!mk||!mk.post)return;
  const tg=S.checklists[mk.post];const sec=mk.postSec||key;let it=null;
  if(tg){it=tg[sec].find(x=>x.text===mk.text&&x.postFrom===d&&!x.post);if(it)tg[sec]=tg[sec].filter(x=>x!==it)}
  const back=it?{...it}:{id:uid(),text:mk.text,done:false,cat:mk.cat,sids:[...(mk.sids||[])]};
  back.done=false;const h=(back.postHist||[]).slice(0,-1);if(h.length){back.postHist=h;back.postFrom=h[h.length-1].d}else{delete back.postHist;delete back.postFrom}
  cl[key]=cl[key].map(x=>x.id===mid?back:x);
  save();toast('미루기를 취소했어요 ↩');render();
}
function postponeTask(id,to){
  const k=S.tasks.find(x=>x.id===id);if(!k)return;const base=k.date<today()?today():k.date;const nd=to||nextSchoolDay(base);if(nd===k.date)return;
  const from=k.date;k.postFrom=k.postFrom||k.date;k.postHist=[...(k.postHist||(k.postPrev?[k.postPrev]:[])),from];k.postPrev=from;k.date=nd;save();undoToast(`${kdate(nd,false)}로 미뤘어요 ↪`,`unpostponeTask('${id}')`);render();
}
function unpostponeTask(id){
  const k=S.tasks.find(x=>x.id===id);if(!k)return;const h=(k.postHist||[]).slice();
  const prev=h.length?h.pop():(k.postPrev||k.postFrom);if(!prev)return;k.date=prev;
  if(h.length){k.postHist=h;k.postPrev=h[h.length-1]}else{delete k.postHist;delete k.postPrev;delete k.postFrom}
  save();toast(`${kdate(prev,false)}로 되돌렸어요 ↩`);render();
}
function delChk(key,id){const cl=S.checklists[chkDate];cl[key]=cl[key].filter(x=>x.id!==id);save();render()}
function carryOver(){
  const prev=Object.keys(S.checklists).filter(d=>d<chkDate).sort().reverse();
  for(const d of prev){
    const c=S.checklists[d];const jo=c.jo.filter(x=>!x.done),jong=c.jong.filter(x=>!x.done);
    if(jo.length||jong.length){
      const cur=S.checklists[chkDate];let n=0;
      [['jo',jo],['jong',jong]].forEach(([k,L])=>L.forEach(x=>{if(!cur[k].some(y=>y.text===x.text)){cur[k].push({id:uid(),text:x.text,done:false,cat:x.cat,sids:[...(x.sids||[])],pri:x.pri,postFrom:d});n++}x.done=true;x.post=chkDate;x.postSec=k}));
      save();toast(n?`${kdate(d,false)} 미완료 ${n}개를 가져왔어요`:'이미 모두 가져왔어요');render();return;
    }
  }
  toast('가져올 미완료 항목이 없어요 🌸');
}
function openTemplates(){
  const box=(key,t)=>`<label class="lb">${t} (한 줄에 하나씩)</label><textarea id="tpl_${key}" rows="5">${esc(S.templates[key].join('\n'))}</textarea>`;
  openModal(`<h2>⭐ 매일 반복 항목</h2><p class="muted">새로운 날짜를 처음 열 때 자동으로 추가돼요.</p>${box('jo','☀️ 조회')}${box('jong','🌙 종례')}
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">닫기</button><button class="btn" style="flex:2" onclick="saveTemplates()">저장</button></div>`);
}
function saveTemplates(){
  ['jo','jong'].forEach(k=>S.templates[k]=document.getElementById('tpl_'+k).value.split('\n').map(s=>s.trim()).filter(Boolean));
  save();toast('반복 항목을 저장했어요');closeModal();
}

/* ========== 달력 ========== */
function moveMonth(n){calM+=n;if(calM<0){calM=11;calY--}if(calM>11){calM=0;calY++}render()}
let TASK_OPEN=localStorage.getItem('hr_task_open')!=='0';
function toggleTaskBox(){TASK_OPEN=!TASK_OPEN;localStorage.setItem('hr_task_open',TASK_OPEN?'1':'0');const el=document.querySelector('.taskbox');if(el)el.classList.toggle('open',TASK_OPEN)}
/* ========== 📅 달력 (간단 버전) ==========
   [달력] 한 달 보기 + 고른 날의 할 일 한 장
   [목록] 밀린 업무 + 앞으로 30일을 날짜별로 */
let CAL_TK_OPEN=localStorage.getItem('hr_cal_tk')==='1';
let calMode=localStorage.getItem('hr_cal_mode')||'month', listFilter='all', listDays=30;
function setCalMode(m){calMode=m;localStorage.setItem('hr_cal_mode',m);render()}
function viewCal(){
  const head=`<div class="seg2"><button class="${calMode==='month'?'on':''}" onclick="setCalMode('month')">📅 달력</button><button class="${calMode==='list'?'on':''}" onclick="setCalMode('list')">📋 목록</button></div>`;
  return head+(calMode==='list'?calList():calMonth());
}
const CAL_STU='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="13" r="8" fill="#FFF1E6" stroke="#6E56B0" stroke-width="1.6"/><path d="M4.6 11.6C5.2 7 8.2 4.6 12 4.6s6.8 2.4 7.4 7c-1.5-1.6-3.4-2.4-5-2.4-.6.9-1.8 1.6-3.3 1.6-1.9 0-3.4-.6-6.5.8z" fill="#8C6A4E" stroke="#6E56B0" stroke-width="1.4" stroke-linejoin="round"/><circle cx="9.4" cy="14" r=".9" fill="#6E56B0"/><circle cx="14.6" cy="14" r=".9" fill="#6E56B0"/><path d="M10.8 16.4q1.2.9 2.4 0" fill="none" stroke="#6E56B0" stroke-width="1.1" stroke-linecap="round"/></svg>';
const CAL_DOC='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 3.5h8l4 4v12a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19.5v-14.5a1.5 1.5 0 0 1 1.5-1.5z" fill="#fff" stroke="#6E56B0" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.5 3.5v4h4" fill="#EDE6FB" stroke="#6E56B0" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.5 11.5h7M8.5 14.5h7M8.5 17.5h4" stroke="#B9A3F0" stroke-width="1.5" stroke-linecap="round"/></svg>';
function calMonth(){
  const first=new Date(calY,calM,1);const start=first.getDay();const days=new Date(calY,calM+1,0).getDate();const t=today();
  let cells='';for(let i=0;i<start;i++)cells+='<span></span>';
  for(let d=1;d<=days;d++){
    const ds=fmt(new Date(calY,calM,d));const dw=(start+d-1)%7;
    const hol=holOn(ds);
    const evs=eventsOn(ds);const hak=evs.some(e=>e.cat==='학사');const oth=evs.some(e=>e.cat!=='학사');
    const tk=tasksOn(ds).filter(k=>!k.done).length;const cs=counselsOn(ds).length;const sb=subsOn(ds).length;const at=Object.keys(S.attendance?.[ds]||{}).length;const md=myDaysOn(ds);
    const lines=[...(hol?[`<span class="ml hol">🌴 ${esc(hol)}</span>`]:[]),...evs.slice().sort((a,b)=>(a.cat==='학사'?0:1)-(b.cat==='학사'?0:1)||(a.time||'').localeCompare(b.time||'')).map(e=>`<span class="ml ${e.cat==='학사'?'h':e.cat==='연수'?'r':'e'}">${esc(e.title)}</span>`),...md.map(x=>`<span class="ml k">${esc(x.name||x.type)}</span>`)];
    const more=lines.length>2?`<span class="ml x">+${lines.length-2}</span>`:'';
    const school=!hol&&dw>0&&dw<6&&ds<=t&&activeStudents().length&&!['01-01','03-01','05-05','06-06','08-15','10-03','10-09','12-25'].includes(ds.slice(5))&&!evs.some(e=>e.cat==='학사'&&/휴업|휴일|공휴|성탄|크리스마스|재량/.test(e.title));
    const atI=at?`<span class="mat bad">${CAL_STU}<em>${at}</em></span>`:school?`<span class="mat ok">${CAL_STU}<em>✓</em></span>`:'';
    const sbs=subsOn(ds).filter(x=>!x.closed);const sbm=sbs.reduce((a,x)=>a+subStat(x).missing.length,0);
    const sbI=sbs.length?`<span class="mat ${sbm?'bad':'ok'}">${CAL_DOC}<em>${sbm||'✓'}</em></span>`:'';
    const cnt=[tk?`<i class="t">${tk}</i>`:'',cs?`<i class="c">${cs}</i>`:''].join('');
    cells+=`<button class="mc mcb ${dw===0?'sun':dw===6?'sat':''} ${ds===t?'today':''} ${ds===calSel?'sel':''} ${hak?'hak':''}" onclick="calTap('${ds}')">
      <span class="mtop"><b class="${hol?'holb':''}">${d}</b>${atI||sbI?`<span class="mico">${atI||'<span class="mat"></span>'}${sbI}</span>`:''}</span><span class="mls">${lines.slice(0,2).join('')}${more}</span>${cnt?`<span class="mcn">${cnt}</span>`:''}</button>`;
  }
  return `<div class="card mcal">
    <div class="calhead"><button class="btn soft sm" onclick="moveMonth(-1)">◀</button><button class="t" onclick="calY=new Date().getFullYear();calM=new Date().getMonth();calSel=today();render()">${calY}년 ${calM+1}월</button><button class="btn soft sm" onclick="moveMonth(1)">▶</button></div>
    <div class="mgrid ${CAL_ADD?'adding add-'+CAL_ADD:''}" data-swipe="cal">${DOW.map((w,i)=>`<span class="dow ${i===0?'sun':i===6?'sat':''}">${w}</span>`).join('')}${cells}</div>
    <div class="mleg mleg2"><span><i class="h"></i>학사</span><span><i class="e"></i>일정</span><span><i class="r"></i>연수</span><span><i class="k"></i>내 일과</span><span><i class="t"></i>업무</span><span><i class="c"></i>상담</span><span><span class="mat bad">${CAL_STU}<em>1</em></span>출결 특이</span><span><span class="mat ok">${CAL_STU}<em>✓</em></span>모두 출석</span><span><span class="mat bad">${CAL_DOC}<em>2</em></span>제출물 미제출</span></div>
  </div>`;
}
/* ========== 🏷️ 내 일과 스티커 (중식지도·정문지도·당직 …) ========== */
const SK='stroke="#6E56B0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const STICKERS={
  '중식지도':{c:'#FFDCCB',svg:`<path d="M6 19h28a14 14 0 0 1-28 0z" fill="#FFDCCB" ${SK}/><path d="M10 19c0-5 4.5-8 10-8s10 3 10 8" fill="#fff" ${SK}/><circle cx="15" cy="15.5" r="1.2" fill="#E9D9C8"/><circle cx="21" cy="13.5" r="1.2" fill="#E9D9C8"/><path d="M27 4l-7 13M33 6l-9 11" ${SK}/><circle cx="16" cy="25" r="1.3" fill="#6E56B0"/><circle cx="24" cy="25" r="1.3" fill="#6E56B0"/><path d="M18.5 27.5q1.5 1.2 3 0" fill="none" ${SK} stroke-width="1.8"/><ellipse cx="13" cy="27.5" rx="1.8" ry="1.1" fill="#F7A8C4"/><ellipse cx="27" cy="27.5" rx="1.8" ry="1.1" fill="#F7A8C4"/>`},
  '정문지도':{c:'#FFE58F',svg:`<path d="M5 16a9 9 0 0 1 9-9h10l8 4v6h-8a10 10 0 1 1-19-1z" fill="#FFE58F" ${SK}/><circle cx="14" cy="21" r="4" fill="#fff" ${SK}/><path d="M32 11v6" ${SK}/><path d="M34 4l2-2M36 9h3M30 3l.5-2.5" ${SK} stroke-width="2"/><circle cx="21" cy="12" r="1.2" fill="#6E56B0"/><circle cx="26" cy="12" r="1.2" fill="#6E56B0"/>`},
  '당직':{c:'#E6DDF8',svg:`<path d="M27 26A12 12 0 1 1 15 7a10 10 0 0 0 12 19z" fill="#E6DDF8" ${SK}/><path d="M15 7l-3-4 6 1z" fill="#F7B6CF" ${SK} stroke-width="1.8"/><circle cx="12" cy="3" r="1.6" fill="#fff" ${SK} stroke-width="1.5"/><path d="M12 19q1.5 1.5 3 0M18 22q1.5 1.5 3 0" fill="none" ${SK} stroke-width="1.8"/><path d="M31 8l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#FFE58F" ${SK} stroke-width="1.6"/><circle cx="35" cy="20" r="1.4" fill="#FFE58F"/>`},
  '야자감독':{c:'#D3E6FA',svg:`<path d="M13 6l12 0 4 10H9z" fill="#FFE58F" ${SK}/><path d="M19 16v14M12 34h14" ${SK}/><path d="M12 34a7 4 0 0 1 14 0" fill="#D3E6FA" ${SK}/><path d="M8 20l-3 4M30 20l3 4M19 19v3" stroke="#FFC94D" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="11" r="1" fill="#6E56B0"/><circle cx="22" cy="11" r="1" fill="#6E56B0"/>`},
  '시험감독':{c:'#fff',svg:`<rect x="7" y="5" width="21" height="28" rx="4" fill="#fff" ${SK}/><path d="M11 12h13M11 17h10M11 22h7" ${SK} stroke-width="2"/><path d="M29 12l5 5-11 11-6 1 1-6z" fill="#FFB8D2" ${SK}/><path d="M27 14l5 5" ${SK} stroke-width="2"/><text x="17" y="31" font-size="7" fill="#F38FB4" font-family="Jua" text-anchor="middle">A+</text>`},
  '방과후':{c:'#FAD4E4',svg:`<path d="M9 15a11 11 0 0 1 22 0v16a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#FAD4E4" ${SK}/><path d="M15 6a5 5 0 0 1 10 0" fill="none" ${SK}/><rect x="13" y="21" width="14" height="8" rx="3" fill="#fff" ${SK} stroke-width="2"/><circle cx="16" cy="15" r="1.2" fill="#6E56B0"/><circle cx="24" cy="15" r="1.2" fill="#6E56B0"/><path d="M18.5 17q1.5 1.2 3 0" fill="none" ${SK} stroke-width="1.6"/>`},
  '회의':{c:'#FFDCCB',svg:`<path d="M7 13h20v10a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9z" fill="#FFDCCB" ${SK}/><path d="M27 16h3a4 4 0 0 1 0 8h-3" fill="none" ${SK}/><path d="M13 4q-2 3 0 6M19 3q-2 3 0 6" fill="none" ${SK} stroke-width="2"/><path d="M17 26s-4-2.3-4-5a2 2 0 0 1 4-.6 2 2 0 0 1 4 .6c0 2.7-4 5-4 5z" fill="#F38FB4"/>`},
  '출장':{c:'#D3E6FA',svg:`<rect x="5" y="7" width="30" height="22" rx="6" fill="#D3E6FA" ${SK}/><path d="M5 18h30" ${SK} stroke-width="2"/><rect x="9" y="11" width="9" height="5" rx="1.5" fill="#fff" ${SK} stroke-width="1.8"/><rect x="22" y="11" width="9" height="5" rx="1.5" fill="#fff" ${SK} stroke-width="1.8"/><circle cx="12" cy="31" r="3" fill="#fff" ${SK}/><circle cx="28" cy="31" r="3" fill="#fff" ${SK}/><circle cx="10" cy="23" r="1.4" fill="#FFE58F"/><circle cx="30" cy="23" r="1.4" fill="#FFE58F"/>`},
  '연수':{c:'#CDEFE3',svg:`<path d="M4 13l16-7 16 7-16 7z" fill="#6E56B0"/><path d="M10 16v7c0 3 4.5 5 10 5s10-2 10-5v-7" fill="#CDEFE3" ${SK}/><path d="M36 13v9" ${SK}/><circle cx="36" cy="24" r="2" fill="#F7B6CF" ${SK} stroke-width="1.5"/><circle cx="16.5" cy="22" r="1.2" fill="#6E56B0"/><circle cx="23.5" cy="22" r="1.2" fill="#6E56B0"/>`},
  '상담':{c:'#FAD4E4',svg:`<path d="M5 9a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5H18l-7 6v-6h-1a5 5 0 0 1-5-5z" fill="#FAD4E4" ${SK}/><path d="M20 21s-5-3-5-6.3a2.6 2.6 0 0 1 5-1 2.6 2.6 0 0 1 5 1C25 18 20 21 20 21z" fill="#F38FB4"/>`},
  '기타':{c:'#FFF1B8',svg:`<path d="M20 4l4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L20 27.8 10.7 32.7l1.9-10.4L5 15l10.4-1.4z" fill="#FFE58F" ${SK}/><circle cx="16.5" cy="18" r="1.3" fill="#6E56B0"/><circle cx="23.5" cy="18" r="1.3" fill="#6E56B0"/><path d="M18.3 21.4q1.7 1.4 3.4 0" fill="none" ${SK} stroke-width="1.8"/><ellipse cx="14" cy="21" rx="1.6" ry="1" fill="#F7A8C4"/><ellipse cx="26" cy="21" rx="1.6" ry="1" fill="#F7A8C4"/>`}
};
function stk(type,cls=''){const s=STICKERS[type]||STICKERS['기타'];return `<svg class="stk ${cls}" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">${s.svg}</svg>`}
function MD(){S.myDays=S.myDays||[];return S.myDays}
function myDaysOn(d){return MD().filter(x=>x.date===d).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'))}
function mdName(x){return x.name||x.type}
function mdChips(d,big){const L=myDaysOn(d);if(!L.length)return '';return `<div class="mdchips ${big?'big':''}">${L.map(x=>`<button class="mdchip" onclick="openMyDay('${d}','${x.id}')">${stk(x.type)}<span><b>${esc(mdName(x))}</b>${x.time?`<small>${esc(x.time)}</small>`:''}</span></button>`).join('')}</div>`}
function openMyDay(d,id){
  const x=id?MD().find(y=>y.id===id):null;
  M={mdId:id||null,type:x?x.type:'중식지도',grp:x?.grp||null};
  const grpN=x&&x.grp?MD().filter(y=>y.grp===x.grp).length:0;
  openModal(`${x?'<h2>🏷️ 내 일과 고치기</h2>':ADD_LIMIT?'<h2>🏷️ 내 일과 추가</h2>':addTypeSwitch('md')+evKind('md')}
    <div class="stkgrid" id="stkgrid">${stkGrid()}</div>
    <label class="lb">이름</label><input id="md_name" value="${esc(x?mdName(x):M.type)}" placeholder="예: 중식지도" maxlength="20">
    <label class="lb">📅 날짜</label>${dateField('md_date',x?x.date:d)}
    <label class="lb">🕘 시간 (선택)</label><input id="md_time" value="${esc(x?.time||'')}" placeholder="예: 12:30~13:10" maxlength="20">
    <label class="lb">메모 (선택)</label><input id="md_memo" value="${esc(x?.memo||'')}" placeholder="예: 2층 복도 · 짝: 김T" maxlength="60">
    ${x?'':`<label class="lb">🔁 반복</label><div class="chips"><button class="chip on" data-g="rep" data-v="" onclick="chipPick(this);document.getElementById('md_untilbox').style.display='none'">한 번</button><button class="chip" data-g="rep" data-v="w" onclick="chipPick(this);document.getElementById('md_untilbox').style.display=''">매주 같은 요일</button><button class="chip" data-g="rep" data-v="d" onclick="chipPick(this);document.getElementById('md_untilbox').style.display=''">평일 매일</button></div>
      <div id="md_untilbox" style="display:none"><label class="lb">언제까지</label>${dateField('md_until',addDays(d,28))}</div>`}
    <div class="row" style="margin-top:16px;gap:10px">${x?`<button class="btn warn" onclick="delMyDay(false)">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveMyDay()">저장</button></div>
    ${grpN>1?`<button class="btn soft sm full" style="margin-top:8px" onclick="delMyDay(true)">반복된 ${grpN}개 모두 지우기</button>`:''}`);
}
function stkGrid(){return Object.keys(STICKERS).map(k=>`<button class="${M.type===k?'on':''}" onclick="pickStk('${k}')">${stk(k)}<small>${k}</small></button>`).join('')}
function pickStk(k){const n=document.getElementById('md_name');if(!n.value.trim()||STICKERS[n.value.trim()]||n.value.trim()===M.type)n.value=k==='기타'?'':k;M.type=k;document.getElementById('stkgrid').innerHTML=stkGrid();if(k==='기타')n.focus()}
function saveMyDay(){
  const name=document.getElementById('md_name').value.trim()||M.type;const date=document.getElementById('md_date').value;if(!date){toast('날짜를 골라 주세요');return}
  const base={type:M.type,name:name===M.type?'':name,time:document.getElementById('md_time').value.trim(),memo:document.getElementById('md_memo').value.trim()};
  if(M.mdId){Object.assign(MD().find(y=>y.id===M.mdId),base,{date});save();toast('내 일과를 고쳤어요 🏷️');closeModal();return}
  const rep=document.querySelector('[data-g="rep"].on')?.dataset.v||'';let days=[date];
  if(rep){const until=document.getElementById('md_until').value||date;days=[];for(let x=date;x<=until&&days.length<200;x=addDays(x,1)){const w=parse(x).getDay();if(w===0||w===6)continue;if(rep==='w'&&w!==parse(date).getDay())continue;days.push(x)}}
  const grp=days.length>1?uid():undefined;days.forEach(x=>MD().push({id:uid(),...base,date:x,...(grp?{grp}:{})}));
  save();toast(days.length>1?`내 일과 ${days.length}개를 붙였어요 🏷️`:'달력에 스티커를 붙였어요 🏷️');closeModal();
}
function delMyDay(all){
  const x=MD().find(y=>y.id===M.mdId);if(!x)return;
  if(all){if(!confirm('반복된 일과를 모두 지울까요?'))return;S.myDays=MD().filter(y=>y.grp!==x.grp)}
  else{if(!confirm('이 일과를 지울까요?'))return;S.myDays=MD().filter(y=>y.id!==x.id)}
  save();toast('지웠어요');closeModal();
}
/* 하루 목록: 일정 → 업무(시간순) → 상담 */
function subsOn(d){return (S.submissions||[]).filter(x=>x.due===d)}
function subAgRow(x){const st=subStat(x);const fin=x.closed||!st.missing.length;
  return `<button class="ag ag-ev" onclick="openSubmit('${x.id}')"><i style="background:#7FCFB3"></i><span class="agt"><b>📮 ${esc(x.title)} 마감</b><small style="color:${fin?'#3C7A66':'#B0476A'}">${fin?(x.closed&&st.missing.length?'마감함 · 미제출 '+st.missing.length+'명':'모두 냈어요 ✓'):'제출 '+st.done.length+'/'+st.total+' · 미제출 '+st.missing.length+'명'}</small></span></button>`}
function agendaItems(d,noTasks){
  const evs=eventsOn(d),tk=noTasks?[]:tasksOn(d),cs=counselsOn(d);
  let h=mdChips(d);
  evs.forEach(e=>{const c=CATS[e.cat]||CATS['개인'];h+=`<button class="ag ag-ev ${e.cat==='학사'?'hak':''}" onclick="openEvent('${e.id}')"><i style="background:${c.color}"></i><span class="agt"><b>${c.e} ${e.time?`<span class="evt">${esc(e.time)}</span> `:''}${esc(e.title)}</b><small>${c.label}${e.endDate&&e.endDate!==e.date?' · '+kdate(e.date,false)+'~'+kdate(e.endDate,false):''}${e.cat==='마감'?' · '+dday(e.endDate||e.date):''}</small></span></button>`});
  tk.forEach(k=>{const c=TASK_CATS[k.cat]||TASK_CATS['담임'];h+=`<div class="ag ag-tk ${k.done?'done':''}"><button class="agbox" style="border-color:${c.color};${k.done?'background:'+c.color:''}" onclick="togTask('${k.id}',event)">${k.done?'✓':''}</button><span class="agt" onclick="openTask('${k.id}')"><b>${k.slot?`<span class="slotb ${SLOT_ICON[k.slot]?'sp'+TASK_SLOTS.indexOf(k.slot):''}">${slotTag(k.slot)}</span> `:''}${esc(k.title)}</b><small style="color:${c.fg}">${c.e} ${c.label}${k.memo?' · '+esc(k.memo):''}</small></span></div>`});
  subsOn(d).forEach(x=>{h+=subAgRow(x)});
  cs.forEach(c=>{h+=`<button class="ag ag-ev" onclick="openCounsel('${c.id}')"><i style="background:#F2A7C8"></i><span class="agt"><b>💬 ${esc(sname(c.sid))} 상담</b><small>${cStatus(c)}${c.time?' · '+esc(c.time):''}${c.topic?' · '+esc(c.topic):''}</small></span></button>`});
  return h;
}
function dayAgenda(d){
  const att=Object.keys(S.attendance[d]||{}).length;const sw=swapsOn(d).length;
  const items=agendaItems(d,true);const tk=tasksOn(d);const left=tk.filter(k=>!k.done).length;
  const tkBox=tk.length?`<div class="cal-tk ${CAL_TK_OPEN?'open':''}"><button class="cal-tkh" onclick="CAL_TK_OPEN=!CAL_TK_OPEN;localStorage.setItem('hr_cal_tk',CAL_TK_OPEN?'1':'0');render()"><span>📋 업무 ${tk.length}개</span><span class="tbsum">${left?left+'개 남음':'모두 완료 ✓'}</span><span class="tbarrow">▾</span></button>
    ${CAL_TK_OPEN?`<div class="cal-tkb">${tk.map(k=>{const c=TASK_CATS[k.cat]||TASK_CATS['담임'];return `<div class="ag ag-tk ${k.done?'done':''}"><button class="agbox" style="border-color:${c.color};${k.done?'background:'+c.color:''}" onclick="togTask('${k.id}',event)">${k.done?'✓':''}</button><span class="agt" onclick="openTask('${k.id}')"><b>${k.slot?`<span class="slotb ${SLOT_ICON[k.slot]?'sp'+TASK_SLOTS.indexOf(k.slot):''}">${slotTag(k.slot)}</span> `:''}${esc(k.title)}</b><small style="color:${c.fg}">${c.e} ${c.label}${k.memo?' · '+esc(k.memo):''}</small></span></div>`}).join('')}</div>`:''}</div>`:'';
  const ckBox=calChk(d);
  return `<div class="card agenda">
    <div class="aghead"><div class="agtl"><h3>${kdate(d)}</h3><small><span class="agdd ${d===today()?'today':''}">${d===today()?'오늘':dday(d)}</span>${tk.length?` 업무 ${left?left+'개 남음':'모두 완료 ✓'}`:''}</small></div></div>
    ${items}${!items?'<div class="empty" style="padding:8px 0">다른 일정은 없어요</div>':''}
    ${att||sw?`<div class="agfoot">${att?`<button onclick="attDate='${d}';go('att')">✅ 출결 ${att}명 ›</button>`:''}${sw?`<button onclick="ttDate='${d}';ttView='day';go('more','timetable')">🔄 수업 교체 ${sw}건 ›</button>`:''}</div>`:''}
  </div>`;
}
/* 달력: 그날 조·종례에서 안내한 내용 */
let CAL_CK_OPEN=localStorage.getItem('hr_cal_ck')==='1';
function calChk(d,plain){
  const c=(S.checklists||{})[d];if(!c)return '';
  const tpl=new Set([...(S.templates?.jo||[]),...(S.templates?.jong||[])]);
  const pick=k=>(c[k]||[]).filter(x=>x.done||x.post||x.pri||(x.cm||[]).length||!tpl.has(x.text)||d<=today());
  const jo=pick('jo'),jong=pick('jong');const n=jo.length+jong.length;if(!n)return '';
  const row=(k,x)=>`<div class="cc ${x.post?'post':x.done?'done':''}" onclick="chkDate='${d}';CHK_TAB='${k}';go('check')"><span class="ccb">${x.post?'↪':x.done?'✓':'·'}</span><span class="cct">${x.pri?'<b style="color:#B0476A">★</b> ':''}${esc(x.text)}${x.post?` <small class="posttag">${postLabel(x)}</small>`:''}${x.postFrom?` <small class="fromtag">${kdate(x.postFrom,false)}에서 미룸</small>`:''}${(x.cm||[]).length?`<small class="ccm">💬 ${esc(x.cm[x.cm.length-1].t)}</small>`:''}</span></div>`;
  const sec=(k,t,L)=>L.length?`<div class="ccs"><div class="ccsh">${t} <small>${L.filter(x=>x.done&&!x.post).length}/${L.filter(x=>!x.post).length}</small></div>${L.map(x=>row(k,x)).join('')}</div>`:'';
  if(plain)return sec('jo','☀️ 조회',jo)+sec('jong','🌙 종례',jong);
  return `<div class="cal-tk ${CAL_CK_OPEN?'open':''}"><button class="cal-tkh" onclick="CAL_CK_OPEN=!CAL_CK_OPEN;localStorage.setItem('hr_cal_ck',CAL_CK_OPEN?'1':'0');render()"><span>☀️ 조·종례 안내 ${n}개</span><span class="tbsum">${jo.length?'조회 '+jo.length:''}${jo.length&&jong.length?' · ':''}${jong.length?'종례 '+jong.length:''}</span><span class="tbarrow">▾</span></button>
    ${CAL_CK_OPEN?`<div class="cal-tkb">${sec('jo','☀️ 조회',jo)}${sec('jong','🌙 종례',jong)}</div>`:''}</div>`;
}
/* 목록 보기 */
function calList(){
  const t=today();const f=listFilter;
  const chips=[['all','전체'],['task','📋 업무'],['hak','🏫 학사일정'],['event','🗓️ 일정'],['sub','📮 제출물']].map(([k,l])=>`<button class="chip sm ${f===k?'on':''}" onclick="listFilter='${k}';render()">${l}</button>`).join('');
  const over=(S.tasks||[]).filter(k=>!k.done&&k.date<t).sort((a,b)=>a.date.localeCompare(b.date));
  let h=`<div class="chips" style="margin-bottom:12px">${chips}</div>`;
  if((f==='all'||f==='task')&&over.length)h+=`<div class="card agenda"><div class="aghead"><h3>⏰ 밀린 업무</h3><span class="tbsum" style="background:#FFF0F2;color:#B0476A">${over.length}개</span></div>${over.map(k=>{const c=TASK_CATS[k.cat]||TASK_CATS['담임'];return `<div class="ag ag-tk"><button class="agbox" style="border-color:${c.color}" onclick="togTask('${k.id}',event)"></button><span class="agt" onclick="openTask('${k.id}')"><b>${esc(k.title)}</b><small style="color:${c.fg}">${c.e} ${c.label} · ${kdate(k.date,false)}</small></span></div>`}).join('')}</div>`;
  let any=false;
  for(let i=0;i<listDays;i++){
    const d=addDays(t,i);let it='';
    if(f==='all')it=agendaItems(d);
    else{
      const evs=eventsOn(d).filter(e=>f==='hak'?e.cat==='학사':f==='event'?e.cat!=='학사':false);
      const tk=f==='task'?tasksOn(d):[];
      if(f==='sub')subsOn(d).forEach(x=>{it+=subAgRow(x)});
      evs.forEach(e=>{const c=CATS[e.cat]||CATS['개인'];it+=`<button class="ag ag-ev ${e.cat==='학사'?'hak':''}" onclick="openEvent('${e.id}')"><i style="background:${c.color}"></i><span class="agt"><b>${c.e} ${e.time?`<span class="evt">${esc(e.time)}</span> `:''}${esc(e.title)}</b><small>${c.label}</small></span></button>`});
      tk.forEach(k=>{const c=TASK_CATS[k.cat]||TASK_CATS['담임'];it+=`<div class="ag ag-tk ${k.done?'done':''}"><button class="agbox" style="border-color:${c.color};${k.done?'background:'+c.color:''}" onclick="togTask('${k.id}',event)">${k.done?'✓':''}</button><span class="agt" onclick="openTask('${k.id}')"><b>${k.slot?`<span class="slotb">${slotTag(k.slot)}</span> `:''}${esc(k.title)}</b><small style="color:${c.fg}">${c.e} ${c.label}</small></span></div>`});
    }
    if(!it)continue;any=true;
    const dw=parse(d).getDay();
    h+=`<div class="lday"><button class="ldh ${dw===0?'sun':dw===6?'sat':''}" onclick="calSel='${d}';const x=parse('${d}');calY=x.getFullYear();calM=x.getMonth();setCalMode('month')"><b>${kdate(d)}</b><span>${i===0?'오늘':i===1?'내일':'D-'+i}</span></button>${it}</div>`;
  }
  if(f==='sub'){const nod=(S.submissions||[]).filter(x=>!x.due&&!x.closed&&subStat(x).missing.length);if(nod.length)h+=`<div class="lday"><button class="ldh" onclick="go('more','submit')"><b>마감일 없음</b><span>제출물 ›</span></button>${nod.map(subAgRow).join('').replace(/ 마감<\/b>/g,'</b>')}</div>`}
  if(!any)h+=`<div class="card"><div class="empty">앞으로 ${listDays}일 동안 ${f==='task'?'업무가':f==='hak'?'학사일정이':f==='event'?'일정이':f==='sub'?'마감하는 제출물이':'할 일이'} 없어요</div></div>`;
  h+=`<div class="row" style="gap:8px;margin-top:4px">${listDays<120?`<button class="btn soft sm" style="flex:1" onclick="listDays+=30;render()">＋30일 더 보기</button>`:''}${f==='hak'?`<button class="btn sm" style="flex:1" onclick="openHakBulk()">📋 학사일정 한 번에 등록</button>`:''}</div>`;
  return h;
}
/* --- 업무 --- */
const TASK_SLOTS=['조회전','1','2','3','4','점심','5','6','7','종례후'];
const SLOT_ICON={'조회전':'🌅','점심':'🍚','종례후':'🌙'};
function tkMin(k){if(k.time){const m=t2m(k.time);if(m!=null)return m}const s=k.slot?slotStart(k.slot):null;return s==null?9999:s}
function slotIdx(k){return tkMin(k)}
function parseTimeTxt(t){t=String(t||'');let m=t.match(/(오전|오후|아침|저녁|밤)?\s*(\d{1,2})\s*[:시]\s*(\d{1,2})?\s*(분|반)?/);if(!m)return '';let h=+m[2],mi=m[4]==='반'?30:(+m[3]||0);if(h>23||mi>59)return '';
  if((m[1]==='오후'||m[1]==='저녁'||m[1]==='밤')&&h<12)h+=12;else if(!m[1]&&h>=1&&h<=6)h+=12;return String(h).padStart(2,'0')+':'+String(mi).padStart(2,'0')}
function slotLabel(v){return v==='조회전'?'조회 전':v==='종례후'?'종례 후':v==='점심'?'점심':v+'교시'}
function slotTag(v){return (SLOT_ICON[v]||'🕘')+' '+slotLabel(v)}
function tasksOn(d){return (S.tasks||[]).filter(k=>k.date===d).sort((a,b)=>(slotIdx(a)-slotIdx(b))||(a.done-b.done)||a.cat.localeCompare(b.cat))}
function taskTag(k){const c=TASK_CATS[k.cat]||TASK_CATS['담임'];return `<span class="tag" style="background:${c.bg};color:${c.fg}">${c.e} ${c.label}</span>`}
function taskItem(k,showDate,noCat){
  const c=TASK_CATS[k.cat]||TASK_CATS['담임'];
  return `<div class="chk ${k.done?'done':''}"><button class="box" style="border-color:${c.color};${k.done?'background:'+c.color:''}" onclick="togTask('${k.id}',event)">${k.done?'✓':''}</button>
    <span class="tx" onclick="openTask('${k.id}')">${k.time&&!k.title.includes(k.time)?`<b class="evt">${esc(t12(k.time))}</b> `:''}${k.slot?`<span class="slotb ${SLOT_ICON[k.slot]?'sp'+TASK_SLOTS.indexOf(k.slot):''}">${slotTag(k.slot)}</span> `:''}${esc(k.title)}${noCat?'':'<br>'+taskTag(k)}${showDate&&k.date!==today()?` <span class="muted" style="font-size:12px">${kdate(k.date,false)}${!k.done&&k.date<today()?' · 밀림':''}</span>`:''}${k.memo?`<span class="muted" style="font-size:12px"> · ${esc(k.memo)}</span>`:''}${k.alarm&&(k.slot||k.time)&&!k.done?`<span class="tkat">🔔 ${tkAlarmAt(k)||'시간표에 교시 시간 필요'}</span>`:''}</span>${k.done?'':`<button class="x pp" onclick="event.stopPropagation();openPostpone('task','','${k.id}','${k.date}')" title="미루기">${PP_ICON}<span>미루기</span></button>`+((k.postHist&&k.postHist.length)||(k.postPrev&&k.postPrev!==k.date)?`<button class="x ppu" onclick="event.stopPropagation();unpostponeTask('${k.id}')" title="직전으로 되돌리기">↩ 되돌리기</button>`:'')}${k.done?'':`<button class="x tkbell ${k.alarm&&(k.slot||k.time)?'on':''} ${k.slot||k.time?'':'off'}" onclick="event.stopPropagation();tkBell('${k.id}')" title="알림" aria-label="${k.alarm?'알림 끄기':'알림 켜기'}">${k.alarm&&(k.slot||k.time)?BELL_ON:BELL_OFF}</button>`}<button class="x trash" onclick="event.stopPropagation();delTaskNow('${k.id}')" title="삭제">🗑️</button></div>`;
}
function togTask(id,ev){const k=S.tasks.find(x=>x.id===id);k.done=!k.done;k.doneDate=k.done?today():'';save();if(k.done&&ev)celebrate(ev.clientX,ev.clientY);render()}
function evKind(cur){return `<div class="evkind"><button class="${cur==='ev'?'on':''}" onclick="${cur==='ev'?'':"swAddType('event',1)"}">📝 일정 쓰기</button><button class="${cur==='md'?'on':''}" onclick="${cur==='md'?'':"swAddType('md',1)"}">${stk('기타')} 일과 스티커</button></div>`}
function addTypeSwitch(cur){
  if(ADD_LIMIT)return `<div class="seg2 small" style="margin:-2px 0 6px"><button class="${cur==='task'?'on':''}" onclick="swAddType('task')">📋 업무</button><button class="${cur==='counsel'?'on':''}" onclick="swAddType('counsel')">💬 상담</button></div>`;
  return `<div class="seg2 small" style="margin:-2px 0 6px"><button class="${cur==='task'?'on':''}" onclick="swAddType('task')">📋 업무</button><button class="${cur==='hak'||cur==='event'||cur==='md'?'on':''}" onclick="swAddType('event')">🗓️ 일정</button><button class="${cur==='counsel'?'on':''}" onclick="swAddType('counsel')">💬 상담</button></div>`;
}
function swAddType(t,fresh){
  const title=fresh?'':(document.getElementById('tk_title')||document.getElementById('ev_title')||document.getElementById('md_name')||{}).value||'';
  const d=(document.getElementById('tk_date')||document.getElementById('ev_date')||document.getElementById('md_date')||document.getElementById('c_date')||{}).value||calSel;
  if(t==='task'){openTask(null,d);document.getElementById('tk_title').value=title}
  else if(t==='md'){openMyDay(d);if(title)document.getElementById('md_name').value=title}
  else if(t==='counsel'){openCounsel(null,'req');const e=document.getElementById('c_date');if(e){e.value=d;document.getElementById('c_date_btn').innerHTML=dfLabel(d)}const tp=document.getElementById('c_topic');if(tp&&title)tp.value=title}
  else{calSel=d;openEvent(null,t==='hak'?'학사':'개인');document.getElementById('ev_title').value=title}
}
function openTask(id,date,cat){
  const k=id?S.tasks.find(x=>x.id===id):{date:date||calSel,cat:cat||'담임',title:'',memo:''};
  M={id:id||null,cat:k.cat,slot:k.slot||''};
  openModal(`${id?'<h2>✏️ 업무 수정</h2>':addTypeSwitch('task')}
    <div class="tkc">
    <label class="lb">분류</label><div class="chips tkcats">${Object.entries(TASK_CATS).map(([key,c])=>`<button class="chip ${k.cat===key?'on':''}" data-g="cat" data-v="${key}" onclick="chipPick(this)">${c.e} ${c.label}</button>`).join('')}</div>
    <label class="lb">날짜</label>${dateField('tk_date',k.date,false,'taskSlots()')}
    <label class="lb">할 일</label><input id="tk_title" value="${esc(k.title)}" placeholder="예: 생활기록부 행발 입력 · 3시 회의" oninput="const t=parseTimeTxt(this.value),el=document.getElementById('tk_time');if(t&&el&&(!el.value||el.dataset.auto)){el.value=t;el.dataset.auto=1}" onkeydown="if(event.key==='Enter'&&!event.isComposing)saveTask()">
    <label class="lb">메모 <span style="font-size:11px">(선택)</span></label><input id="tk_memo" class="tkmemo" value="${esc(k.memo||'')}" placeholder="예: 교무부 제출">
    <label class="lb">교시 <span style="font-size:11px">(선택)</span></label><div id="tk_slots"></div>
    <label class="lb">시간 <span style="font-size:11px">(선택 · 할 일에 '3시 반', '15:30'처럼 적으면 자동으로 들어가요)</span></label><div class="row" style="gap:6px"><input type="time" id="tk_time" value="${esc(k.time||'')}" style="flex:1;min-width:0">${k.time?'':''}<button class="btn soft sm" onclick="document.getElementById('tk_time').value=''">지우기</button></div>
    <div class="tkopts"><label><input type="checkbox" id="tk_alarm" ${k.alarm?'checked':''}> 🔔 교시 전에 알림</label>${id?`<label><input type="checkbox" id="tk_done" ${k.done?'checked':''}> 완료</label>`:''}</div>
    </div>
    <div class="row" style="margin-top:16px;gap:10px">${id?`<button class="btn warn" onclick="delTask('${id}')">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveTask()">저장</button></div>`);
  taskSlots();
}
function taskSlots(){
  const el=document.getElementById('tk_slots');if(!el)return;
  const d=document.getElementById('tk_date').value;const dow=d?parse(d).getDay():0;
  const mine=p=>{if(isNaN(+p)||dow<1||dow>5)return '';const r=dayRows(d).find(x=>x.p===+p);return r?(r.my.now?r.my.now:'공강'):''};
  const sm=M.slot?mine(M.slot):'';
  el.innerHTML=`<div class="seg" style="grid-template-columns:repeat(${TASK_SLOTS.length},1fr)">${TASK_SLOTS.map(v=>{const m=mine(v);return `<button class="sg ${M.slot===v?'on':''} ${SLOT_ICON[v]?'sp':''}" title="${slotLabel(v)}${m?' · '+esc(m):''}" onclick="M.slot=M.slot==='${v}'?'':'${v}';taskSlots()">${SLOT_ICON[v]||v}${m==='공강'?'<i class="fr"></i>':''}</button>`}).join('')}</div>
    <div class="seg-cap">${M.slot?`<b>${slotTag(M.slot)}</b>${sm?' · '+(sm==='공강'?'<span class="free">공강</span>':esc(sm)+' 수업'):''}`:'<span>🌅 조회 전 · 🍚 점심 · 🌙 종례 후 · <i class="fr"></i> 공강</span>'}</div>`;
}
function saveTask(){
  const title=document.getElementById('tk_title').value.trim();const date=document.getElementById('tk_date').value;
  if(!title||!date){toast('할 일과 날짜를 입력해 주세요');return}
  S.tasks=S.tasks||[];
  const data={title,date,time:(document.getElementById('tk_time')||{}).value||'',cat:M.cat||'담임',slot:M.slot||'',memo:document.getElementById('tk_memo').value.trim(),alarm:!!document.getElementById('tk_alarm')?.checked};
  if(data.alarm&&(data.slot||data.time)&&!nfDevOn())setTimeout(()=>nfEnable(true),300);
  if(M.id){const k=S.tasks.find(x=>x.id===M.id);const d=document.getElementById('tk_done').checked;Object.assign(k,data,{done:d,doneDate:d?(k.doneDate||today()):''})}
  else S.tasks.push({id:uid(),...data,done:false,doneDate:''});
  calSel=date;const dd=parse(date);calY=dd.getFullYear();calM=dd.getMonth();
  save();toast(`${kdate(date,false)}${data.time?' '+data.time:M.slot?' '+slotLabel(M.slot):''}에 업무를 저장했어요 📋`);closeModal();
}
function delTask(id){if(!confirm('이 업무를 삭제할까요?'))return;S.tasks=S.tasks.filter(x=>x.id!==id);save();closeModal()}
let CAL_ADD=null;
const CAL_ADD_INFO={md:['일과 스티커를 붙여요','🏷️'],task:['업무를 추가해요','📋'],cs:['상담을 잡아요','💬']};
function calAddMode(k){CAL_ADD=CAL_ADD===k?null:k;render();if(CAL_ADD)toast(`날짜를 누르면 ${CAL_ADD_INFO[CAL_ADD][0]} ${CAL_ADD_INFO[CAL_ADD][1]}`)}
function calOpenAdd(k,ds){ADD_LIMIT=null;if(k==='ck'){calCk(ds);return}if(k==='at'){attDate=ds;ATT_FROM_PICKER=true;openStudentPicker();return}if(k==='ev'){calSel=ds;openEvent(null,'개인')}else if(k==='tr'){calSel=ds;openEvent(null,'연수')}else if(k==='md')openMyDay(ds);else if(k==='task')openTask(null,ds);else{openCounsel(null,'req');setCDate(ds)}}
function calTap(ds){
  calSel=ds;CAL_ADD=null;render();calDay(ds)}
function calDay(ds){
  calSel=ds;
  const ev=eventsOn(ds).slice().sort((a,b)=>(a.cat==='학사'?0:1)-(b.cat==='학사'?0:1)||(a.time||'').localeCompare(b.time||''));
  const evN=ev.filter(e=>e.cat!=='연수'),trN=ev.filter(e=>e.cat==='연수');
  const md=myDaysOn(ds),tk=tasksOn(ds),cs=counselsOn(ds);
  const ck=S.checklists?.[ds]||{};const ckL=k=>(ck[k]||[]).filter(x=>!x.post);
  const at=Object.entries(S.attendance?.[ds]||{}).sort((a,b)=>(+(stu(a[0])?.no)||99)-(+(stu(b[0])?.no)||99));
  const re=`closeModal();setTimeout(()=>{},0);`;
  const sec=(cls,ic,t,n,add,body)=>`<div class="cd-sec ${cls}"><div class="cd-h"><span class="cd-ic">${ic}</span><b>${t}</b>${n?`<em>${n}</em>`:''}<button class="cd-add" onclick="closeModal();${add}">＋ 추가</button></div>${body}</div>`;
  const none=t=>`<div class="cd-none">${t}</div>`;
  const evRow=e=>{const c=CATS[e.cat]||CATS['개인'];const k=e.cat==='학사'?hakNth(e,ds):'';return `<button class="cd-r" onclick="closeModal();openEvent('${e.id}')"><i style="background:${c.color}"></i>${k?`<small class="cd-k">${k}</small>`:''}${e.time?`<b class="evt">${esc(e.time)}</b>`:''}<span>${esc(e.title)}</span><small>${c.label}</small></button>`};
  const hol=holOn(ds);
  openModal(`<div class="cd-top"><h2 style="margin:0">📅 ${kdate(ds)}</h2><span class="agdd ${ds===today()?'today':''}">${ds===today()?'오늘':dday(ds)}</span><span style="margin-left:auto"></span>${hol?'':shortBtn(ds).replace("shortToggle('"+ds+"')","shortToggle('"+ds+"');calDay('"+ds+"')")}</div>
    <div class="cd-hol ${hol?'on':''}">${hol?`<span>🌴 <b>${esc(hol)}</b> · 쉬는 날</span><button onclick="holDel('${ds}')">쉬는 날 해제</button>`:`<button onclick="closeModal();holOpen('${ds}')">🌴 쉬는 날(연휴)로 표시</button>`}</div>
    ${sec('cd-ev',stk('기타'),'일정',evN.length+md.length,`calOpenAdd('ev','${ds}')`,(evN.length||md.length)?evN.map(evRow).join('')+md.map(x=>`<button class="cd-r" onclick="closeModal();openMyDay('${ds}','${x.id}')">${stk(x.type,'cd-stk')}${x.time?`<b class="evt">${esc(x.time)}</b>`:''}<span>${esc(x.name||x.type)}</span><small>내 일과</small></button>`).join(''):none('일정이 없어요'))}
    ${sec('cd-tk',ICONS.clip||'📋','업무',tk.filter(k=>!k.done).length||'',`calOpenAdd('task','${ds}')`,tk.length?tk.map(k=>{const c=TASK_CATS[k.cat]||TASK_CATS['담임'];return `<div class="cd-r ${k.done?'done':''}"><button class="cd-box" style="border-color:${c.color};${k.done?'background:'+c.color:''}" onclick="togTask('${k.id}');calDay('${ds}')">${k.done?'✓':''}</button>${k.time&&!k.title.includes(k.time)?`<b class="evt">${esc(k.time)}</b>`:''}${k.slot?`<small class="cd-k">${slotLabel(k.slot)}</small>`:''}<span onclick="closeModal();openTask('${k.id}')">${esc(k.title)}</span><small style="color:${c.fg}">${c.label.replace(' 업무','')}</small></div>`}).join(''):none('업무가 없어요'))}
    ${sec('cd-ck',ICONS.sunrise||'📝','조·종례',ckL('jo').length+ckL('jong').length||'',`calCk('${ds}')`,(ckL('jo').length||ckL('jong').length)?['jo','jong'].map(k=>ckL(k).length?`<div class="cd-sub">${k==='jo'?'🌅 조회':'🌙 종례'} <small>${ckL(k).filter(x=>x.done).length}/${ckL(k).length}</small></div>`+ckL(k).map(x=>`<div class="cd-r ${x.done?'done':''}"><button class="cd-box" onclick="chkDate='${ds}';toggleChk('${k}','${x.id}');calDay('${ds}')">${x.done?'✓':''}</button><span>${esc(x.text)}</span></div>`).join(''):'').join(''):none('안내할 내용이 없어요'))}
    ${sec('cd-at',ICONS.person||'👤','출결',at.length?at.length+'명':'',`calOpenAdd('at','${ds}')`,at.length?at.map(([sid,r])=>{const m=docsOf(r).filter(z=>!z.done).length;return `<button class="cd-r" onclick="closeModal();attDate='${ds}';ATT_FROM_PICKER=false;openAtt('${sid}')"><span class="cd-nm"><small>${esc(stu(sid)?.no||'')}</small>${esc(stu(sid)?.name||'?')}</span>${reasonTag(r)}${m?`<small class="cd-miss">📎 미제출 ${m}</small>`:''}</button>`}).join(''):none('모두 출석이에요'))}
    ${(()=>{const sb=subsOn(ds);return sec('cd-sb',CAL_DOC,'제출물 마감',sb.filter(x=>!x.closed).reduce((a,x)=>a+subStat(x).missing.length,0)?'미제출 '+sb.filter(x=>!x.closed).reduce((a,x)=>a+subStat(x).missing.length,0)+'명':'',`editSubmit(null,'${ds}')`,sb.length?sb.map(x=>{const st=subStat(x);return `<button class="cd-r" onclick="closeModal();openSubmit('${x.id}')"><span>${esc(x.title)}${x.closed?' <small>(마감)</small>':''}</span><small class="${st.missing.length?'cd-miss':''}" style="${st.missing.length?'':'color:#2E8B57;font-weight:600'}">${st.missing.length?'미제출 '+st.missing.length+'명':'모두 제출 ✓'}</small><small>${st.done.length}/${st.total}</small></button>`}).join(''):none('마감인 제출물이 없어요'))})()}
    ${sec('cd-tr',ADD_TR_SVG,'연수',trN.length||'',`calOpenAdd('tr','${ds}')`,trN.length?trN.map(evRow).join(''):none('연수가 없어요'))}
    ${sec('cd-cs',ADD_CS_SVG,'상담',cs.length||'',`calOpenAdd('cs','${ds}')`,cs.length?cs.map(c=>`<button class="cd-r" onclick="closeModal();openCounsel('${c.id}')">${c.time?`<b class="evt">${esc(c.time)}</b>`:''}<span>${esc(sname(c.sid))}</span><small>${esc(c.topic||cStatus(c))}</small></button>`).join(''):none('상담이 없어요'))}
    <button class="btn soft full" style="margin-top:12px" onclick="closeModal()">닫기</button>`);
}
let CALCK_KEY='jo',CALCK_CAT='전달';
function calCk(ds,keep){
  const c=S.checklists?.[ds]||{};const L=k=>(c[k]||[]).filter(x=>!x.post);
  openModal(`<h2>📝 ${kdate(ds)} 조·종례</h2>
    <div class="seg ab-seg" style="margin-top:4px"><button class="${CALCK_KEY==='jo'?'on':''}" onclick="CALCK_KEY='jo';calCk('${ds}',1)">🌅 조회 ${L('jo').length?L('jo').length:''}</button><button class="${CALCK_KEY==='jong'?'on':''}" onclick="CALCK_KEY='jong';calCk('${ds}',1)">🌙 종례 ${L('jong').length?L('jong').length:''}</button></div>
    <div class="ckmini-list">${L(CALCK_KEY).length?L(CALCK_KEY).map(x=>`<div class="ckm-r ${x.done?'done':''}"><span style="color:${(CK_CATS[x.cat]||CK_CATS['기타']).c}">●</span>${esc(x.text)}</div>`).join(''):'<div class="si-none" style="padding:8px 0">아직 안내할 내용이 없어요</div>'}</div>
    <label class="lb">분류</label><div class="chips tkcats calck-c">${Object.entries(CK_CATS).map(([k,v])=>`<button class="chip ${CALCK_CAT===k?'on':''}" onclick="CALCK_CAT='${k}';document.querySelectorAll('.calck-c .chip').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${v.e} ${v.label}</button>`).join('')}</div>
    <label class="lb">안내할 내용</label><input id="calck_t" placeholder="예: 방학식 일정 안내" onkeydown="if(event.key==='Enter'&&!event.isComposing)calCkAdd('${ds}')">
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn soft" style="flex:1" onclick="closeModal();chkDate='${ds}';CHK_TAB='${CALCK_KEY}';go('check')">조·종례 화면 ›</button><button class="btn" style="flex:1" onclick="calCkAdd('${ds}')">추가</button></div>`);
  if(keep)setTimeout(()=>document.getElementById('calck_t')?.focus(),50);
}
function calCkAdd(ds){const v=document.getElementById('calck_t').value.trim();if(!v){toast('안내할 내용을 적어 주세요');return}ensureDay(ds);S.checklists[ds][CALCK_KEY].push({id:uid(),text:v,done:false,cat:CALCK_CAT});save();toast((CALCK_KEY==='jo'?'조회':'종례')+'에 추가했어요 📝');calCk(ds,1)}
function holOpen(ds){
  openModal(`<h2>🌴 쉬는 날 표시</h2><p class="muted" style="margin-top:-4px">달력에 연휴로 표시되고, 다음 등교일·출결 ✓·학사 N일차 계산에서 빠져요</p>
    <label class="lb">이름</label><div class="chips">${['연휴','공휴일','재량휴업일','대체공휴일','방학'].map(n=>`<button class="chip" onclick="document.getElementById('hol_n').value='${n}'">${n}</button>`).join('')}</div>
    <input id="hol_n" value="연휴" maxlength="20" style="margin-top:6px">
    <label class="lb">기간</label><div class="row" style="gap:6px"><input type="date" id="hol_a" value="${ds}" style="flex:1;min-width:0"><span>~</span><input type="date" id="hol_b" value="${ds}" style="flex:1;min-width:0"></div>
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" style="flex:1" onclick="closeModal();calDay('${ds}')">취소</button><button class="btn" style="flex:2" onclick="holSave('${ds}')">표시하기</button></div>`)}
function holSave(ds){const n=document.getElementById('hol_n').value.trim()||'연휴';let a=document.getElementById('hol_a').value||ds,b=document.getElementById('hol_b').value||a;if(b<a)[a,b]=[b,a];
  S.holidays=S.holidays||{};let x=a,c=0;while(x<=b&&c<62){S.holidays[x]=n;x=addDays(x,1);c++}save();toast(`${kdate(a,false)}${a!==b?' ~ '+kdate(b,false):''} ${n}로 표시했어요 🌴`);render();calDay(ds)}
function holDel(ds){const n=holOn(ds);if(!n)return;const H=S.holidays;let a=ds,b=ds;while(H[addDays(a,-1)]===n)a=addDays(a,-1);while(H[addDays(b,1)]===n)b=addDays(b,1);
  const multi=a!==b;if(multi&&confirm(`${kdate(a,false)} ~ ${kdate(b,false)} ${n} 전체를 해제할까요?\n(취소를 누르면 이 날만 해제해요)`)){let x=a;while(x<=b){delete H[x];x=addDays(x,1)}}else delete H[ds];
  save();toast('쉬는 날 표시를 해제했어요');render();calDay(ds)}
function calPick(ds){
  const ckn=(()=>{const c=S.checklists?.[ds];return c?(c.jo||[]).length+(c.jong||[]).length:0})(),atn=Object.keys(S.attendance?.[ds]||{}).length,tr=eventsOn(ds).filter(x=>x.cat==='연수').length,n=myDaysOn(ds).length,e=eventsOn(ds).length-tr,t=tasksOn(ds).length,c=counselsOn(ds).length;
  openModal(`<h2>📅 ${kdate(ds)}</h2><p class="muted" style="margin-top:-4px">무엇을 추가할까요?</p>
    <div class="cpick">
      <button class="cpk cpk-ck" onclick="closeModal();calOpenAdd('ck','${ds}')"><span>${ICONS.sunrise||''}</span><b>조·종례</b><small>안내사항${ckn?' · '+ckn+'개':''}</small></button>
      <button class="cpk cpk-at" onclick="closeModal();calOpenAdd('at','${ds}')"><span>${ICONS.person||''}</span><b>출결</b><small>학생 출결${atn?' · '+atn+'명':''}</small></button>
      <button class="cpk cpk-task" onclick="closeModal();calOpenAdd('task','${ds}')"><span>${ADD_TASK_SVG}</span><b>업무</b><small>할 일${t?' · '+t+'개':''}</small></button>
      <button class="cpk cpk-md" onclick="closeModal();calOpenAdd('ev','${ds}')"><span>${stk('기타')}</span><b>일정</b><small>일정·일과${n+e?' · '+(n+e)+'개':''}</small></button>
      <button class="cpk cpk-tr" onclick="closeModal();calOpenAdd('tr','${ds}')"><span>${ADD_TR_SVG}</span><b>연수</b><small>교육·연수${tr?' · '+tr+'개':''}</small></button>
      <button class="cpk cpk-cs" onclick="closeModal();calOpenAdd('cs','${ds}')"><span>${ADD_CS_SVG}</span><b>상담</b><small>약속${c?' · '+c+'개':''}</small></button>
    </div>
    <button class="btn soft full" style="margin-top:12px" onclick="closeModal()">닫기</button>`)}
const ADD_CS_SVG='<svg viewBox="0 0 40 40"><path d="M5 10a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H18l-7 6v-6a6 6 0 0 1-6-6z" fill="#FAD4E4" stroke="#6E56B0" stroke-width="2.4" stroke-linejoin="round"/><circle cx="14.5" cy="15" r="1.5" fill="#6E56B0"/><circle cx="25.5" cy="15" r="1.5" fill="#6E56B0"/><path d="M17.5 19q2.5 2 5 0" fill="none" stroke="#6E56B0" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="11.5" cy="18.5" rx="1.8" ry="1.1" fill="#F38FB4"/><ellipse cx="28.5" cy="18.5" rx="1.8" ry="1.1" fill="#F38FB4"/><path d="M33 3l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#FFE58F" stroke="#6E56B0" stroke-width="1.4" stroke-linejoin="round"/></svg>';
const ADD_TASK_SVG='<svg viewBox="0 0 40 40"><rect x="8" y="7" width="24" height="29" rx="6" fill="#CDEFE3" stroke="#6E56B0" stroke-width="2.4"/><rect x="14" y="4" width="12" height="7" rx="3" fill="#fff" stroke="#6E56B0" stroke-width="2.2"/><circle cx="16" cy="19" r="1.5" fill="#6E56B0"/><circle cx="24" cy="19" r="1.5" fill="#6E56B0"/><path d="M18 22.5q2 1.6 4 0" fill="none" stroke="#6E56B0" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="13" cy="22.5" rx="1.8" ry="1.1" fill="#F7A8C4"/><ellipse cx="27" cy="22.5" rx="1.8" ry="1.1" fill="#F7A8C4"/><path d="M14 29h12" stroke="#6E56B0" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="32" r="6.5" fill="#F38FB4" stroke="#6E56B0" stroke-width="2"/><path d="M32 29v6M29 32h6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>';
/* 달력 맨 위: 고른 날 업무 · 조·종례 안내 요약 */
function calTop(d){
  const tk=tasksOn(d);const left=tk.filter(k=>!k.done);const c=(S.checklists||{})[d];
  const ck=k=>((c&&c[k])||[]).filter(x=>!x.post);const jo=ck('jo'),jong=ck('jong');
  const ckLeft=[...jo,...jong].filter(x=>!x.done);
  const W=d===today()?'오늘':kdate(d,false);
  const items=agendaItems(d,true);const att=Object.keys(S.attendance[d]||{}).length;const sw=swapsOn(d).length;
  return `<div class="card caltop">
    <div class="ct-head"><b>${kdate(d)}</b><span class="agdd ${d===today()?'today':''}">${d===today()?'오늘':dday(d)}</span>${att?`<button onclick="attDate='${d}';go('att')">출결 ${att}명 ›</button>`:''}${sw?`<button onclick="ttDate='${d}';ttView='day';go('more','timetable')">교체 ${sw} ›</button>`:''}</div>
    ${items?`<div class="ct-items">${items}</div>`:''}
    <div class="ct-row" onclick="CAL_TK_OPEN=!CAL_TK_OPEN;localStorage.setItem('hr_cal_tk',CAL_TK_OPEN?'1':'0');render()"><span class="ct-ic">📋</span><div class="ct-b"><b>${W} 업무 <small>${tk.length?(left.length?left.length+'개 남음':'모두 완료 ✓'):'없음'}</small></b>${left.length?`<span class="ct-p">${left.slice(0,3).map(k=>esc(k.title)).join(' · ')}${left.length>3?' 외 '+(left.length-3):''}</span>`:''}</div>${tk.length?'<span class="tbarrow">'+(CAL_TK_OPEN?'▴':'▾')+'</span>':''}</div>
    ${CAL_TK_OPEN&&tk.length?`<div class="ct-x">${tk.map(k=>taskItem(k,false)).join('')}</div>`:''}
    <div class="ct-row" onclick="CAL_CK_OPEN=!CAL_CK_OPEN;localStorage.setItem('hr_cal_ck',CAL_CK_OPEN?'1':'0');render()"><span class="ct-ic">📝</span><div class="ct-b"><b>${W} 조·종례 <small>${jo.length||jong.length?`조회 ${jo.filter(x=>x.done).length}/${jo.length} · 종례 ${jong.filter(x=>x.done).length}/${jong.length}`:'없음'}</small></b>${ckLeft.length?`<span class="ct-p">${ckLeft.slice(0,3).map(x=>esc(x.text)).join(' · ')}${ckLeft.length>3?' 외 '+(ckLeft.length-3):''}</span>`:''}</div>${jo.length||jong.length?'<span class="tbarrow">'+(CAL_CK_OPEN?'▴':'▾')+'</span>':''}</div>
    ${CAL_CK_OPEN?`<div class="ct-x">${calChk(d,true)}</div>`:''}
  </div>`;
}
/* --- 학사일정 --- */
function hakMonthCard(){
  const ym=`${calY}-${String(calM+1).padStart(2,'0')}`;const s0=ym+'-01',e0=ym+'-31';
  const list=S.events.filter(e=>e.cat==='학사'&&e.date<=e0&&(e.endDate||e.date)>=s0).sort((a,b)=>a.date.localeCompare(b.date));
  return `<div class="card"><h3>🏫 ${calM+1}월 학사일정 <span class="more">${list.length}개</span></h3>
    ${list.length?list.map(e=>`<button class="hakrow ${e.date<=calSel&&(e.endDate||e.date)>=calSel?'on':''}" onclick="calSel='${e.date}';render()"><span class="hd">${kdate(e.date,false).replace('월 ','/').replace('일','')}${e.endDate&&e.endDate!==e.date?'~'+kdate(e.endDate,false).replace('월 ','/').replace('일',''):''}</span><b>${esc(e.title)}</b><span class="muted" style="margin-left:auto;font-size:12px">${(e.endDate||e.date)<today()?'지남':dday(e.date)}</span></button>`).join(''):'<div class="empty">이번 달 학사일정이 없어요</div>'}
    <div class="row" style="gap:6px;margin-top:10px"><button class="btn sm" style="flex:1" onclick="openEvent(null,'학사')">＋ 학사일정</button><button class="btn soft sm" style="flex:1" onclick="openHakBulk()">📋 한 번에 등록</button></div></div>`;
}
function hakYear(m){const t=parse(today());const base=t.getMonth()+1>=3?t.getFullYear():t.getFullYear()-1;return m>=3?base:base+1}
function parseHakDate(str){
  str=str.trim();let m=str.match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);if(m)return fmt(new Date(+m[1],+m[2]-1,+m[3]));
  m=str.match(/^(\d{1,2})\s*[\/.월-]\s*(\d{1,2})\s*일?/);if(m)return fmt(new Date(hakYear(+m[1]),+m[1]-1,+m[2]));
  return null;
}
function openHakBulk(){
  openModal(`<h2>📋 학사일정 한 번에 등록</h2>
    <div class="hakx"><div class="hakx-t">📥 엑셀로 한 번에 넣기</div>
      <div class="row" style="gap:8px"><a class="btn soft sm" style="flex:1;text-decoration:none;text-align:center" href="./templates/학사일정_양식.xlsx" download="학사일정_양식.xlsx">📄 양식 받기</a><label class="btn sm" style="flex:1;text-align:center;cursor:pointer">📤 엑셀 파일 올리기<input type="file" accept=".xlsx,.xls,.csv,.ods" style="display:none" onchange="hakFile(this)"></label></div>
      <div id="imp_st" class="muted" style="font-size:12.5px;margin-top:6px"></div></div>
    <p class="muted">또는 한 줄에 하나씩 "날짜 일정이름" 으로 적어요. 기간은 ~ 로 이어요.<br>3~12월은 올해, 1~2월은 다음 해로 들어가요.</p>
    <textarea id="hak_bulk" rows="9" placeholder="12/22~12/24 2학기 기말고사&#10;12/31 방학식&#10;1/2 겨울방학 보충수업 시작&#10;3/2 2027학년도 입학식"></textarea>
    <div id="hak_prev" class="muted" style="margin-top:8px"></div>
    <div class="row" style="margin-top:14px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn soft" style="flex:1" onclick="hakPreview()">미리보기</button><button class="btn" style="flex:2" onclick="saveHakBulk()">등록</button></div>`);
}
async function hakFile(inp){
  const f=inp.files&&inp.files[0];if(!f)return;
  try{
    const {rows}=await fileRows(f);
    let hi=rows.findIndex(r=>r.some(c=>/시작|날짜|일자/.test(c))&&r.some(c=>/일정|행사|내용|이름/.test(c)));
    let cS=0,cE=1,cT=2;
    if(hi>=0){const h=rows[hi];cS=h.findIndex(c=>/시작|날짜|일자/.test(c));cE=h.findIndex(c=>/종료|끝/.test(c));cT=h.findIndex(c=>/일정|행사|내용|이름/.test(c))}
    const d2=v=>{v=String(v||'').trim();if(!v)return '';const m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);if(m){const y=+m[3]<100?2000+ +m[3]:+m[3];return y+'-'+m[1].padStart(2,'0')+'-'+m[2].padStart(2,'0')}return v.replace(/\s+/g,'')};
    const lines=[];
    rows.slice(hi+1).forEach(r=>{const a=d2(r[cS]),t=String(r[cT]??'').trim();if(!a||!t)return;const b=cE>=0?d2(r[cE]):'';lines.push(a+(b&&b!==a?'~'+b:'')+' '+t)});
    if(!lines.length){impStep('읽을 수 있는 일정이 없어요. 양식의 시작일·일정 이름 칸을 확인해 주세요.',0);return}
    const ta=document.getElementById('hak_bulk');ta.value=(ta.value.trim()?ta.value.trim()+'\n':'')+lines.join('\n');
    impStep(`✓ ${f.name}에서 ${lines.length}줄을 읽었어요. 아래 미리보기를 확인하고 [등록]을 눌러 주세요.`,1);hakPreview();
  }catch(e){impStep('파일을 읽지 못했어요: '+esc(e.message||e),0)}
  inp.value='';
}
function hakParse(){
  return document.getElementById('hak_bulk').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{
    const m=l.match(/^((?:\d{4}[-./])?\d{1,2}\s*[\/.월-]\s*\d{1,2}\s*일?)(?:\s*[~∼-]\s*((?:\d{4}[-./])?(?:\d{1,2}\s*[\/.월-]\s*)?\d{1,2}\s*일?))?\s+(.+)$/);if(!m)return {bad:l};
    const a=parseHakDate(m[1]);let b=m[2]?parseHakDate(/[\/.월]|\d{4}-|-\d/.test(m[2])?m[2]:(m[1].split(/[\/.월-]/)[0]+'/'+m[2])):'';
    if(!a)return {bad:l};if(b&&b<a)b='';return {date:a,endDate:b||'',title:m[3].trim()};
  });
}
function hakPreview(){const r=hakParse();document.getElementById('hak_prev').innerHTML=r.map(x=>x.bad?`<div style="color:#B0476A">⚠️ 못 읽음: ${esc(x.bad)}</div>`:`<div>✓ ${kdate(x.date,false)}${x.endDate?' ~ '+kdate(x.endDate,false):''} · ${esc(x.title)}</div>`).join('')}
function saveHakBulk(){
  const r=hakParse();const ok=r.filter(x=>!x.bad);const bad=r.filter(x=>x.bad);
  if(!ok.length){hakPreview();toast('읽을 수 있는 줄이 없어요');return}
  if(bad.length&&!confirm(`${bad.length}줄은 날짜를 읽지 못했어요. 나머지 ${ok.length}개만 등록할까요?`)){hakPreview();return}
  const dup=x=>S.events.some(e=>e.cat==='학사'&&e.date===x.date&&e.title===x.title);
  const add=ok.filter(x=>!dup(x));
  add.forEach(x=>S.events.push({id:uid(),title:x.title,date:x.date,endDate:x.endDate,time:'',cat:'학사',memo:''}));
  save();toast(`학사일정 ${add.length}개를 등록했어요 🏫`+(ok.length-add.length?` (이미 있는 ${ok.length-add.length}개는 건너뜀)`:''));closeModal();
}
function addChooser(){
  openModal(`<h2>${kdate(calSel)}</h2><p class="muted">무엇을 추가할까요?</p>
    <div class="row" style="gap:10px;margin-top:10px"><button class="btn" style="flex:1;padding:16px" onclick="openTask(null,calSel)">📋 업무</button><button class="btn" style="flex:1;padding:16px;background:#B9A3F0" onclick="openEvent(null,'학사')">🏫 학사일정</button></div>
    <button class="btn soft full" style="margin-top:10px;padding:14px" onclick="openEvent(null,'개인')">🗓️ 다른 일정 (수업·마감·상담·개인)</button>
    <button class="btn soft full" style="margin-top:10px;padding:14px" onclick="openCounsel(null,'req');setTimeout(()=>{const e=document.getElementById('c_date');if(e){e.value=calSel;document.getElementById('c_date_btn').innerHTML=dfLabel(calSel)}},0)">💬 상담 신청 받기</button>`);
}
let HT_OPEN=localStorage.getItem('hr_ht_open')==='1';
function toggleHT(){HT_OPEN=!HT_OPEN;localStorage.setItem('hr_ht_open',HT_OPEN?'1':'0');render()}
function evItem(e){
  const c=CATS[e.cat]||CATS['개인'];
  return `<div class="ev" style="background:${c.bg}" onclick="openEvent('${e.id}')"><span class="bar" style="background:${c.color}"></span>
    <div style="flex:1"><div class="tt">${c.e} ${esc(e.title)}</div>
    <div class="muted">${e.time?e.time+' · ':''}${c.label}${e.endDate&&e.endDate!==e.date?' · ~'+kdate(e.endDate,false):''}${e.cat==='마감'?' · '+dday(e.endDate||e.date):''}</div>
    ${e.memo?`<div class="muted" style="margin-top:3px;white-space:pre-wrap">${esc(e.memo)}</div>`:''}</div></div>`;
}
function openEvent(id,cat){
  const e=id?S.events.find(x=>x.id===id):{date:calSel,cat:cat||'학사'};
  M={cat:e.cat,id:id||null};
  openModal(`${id?'<h2>✏️ 일정 수정</h2>':addTypeSwitch('event')+evKind('ev')}
    <label class="lb">일정 이름</label><input id="ev_title" value="${esc(e.title||'')}" placeholder="예: 2학기 기말고사">
    <label class="lb">종류</label><div class="chips">${Object.entries(CATS).map(([k,c])=>`<button class="chip ${e.cat===k?'on':''}" data-g="cat" data-v="${k}" onclick="chipPick(this)">${c.e} ${c.label}</button>`).join('')}</div>
    <div class="row" style="gap:10px"><div style="flex:1"><label class="lb">시작일</label>${dateField('ev_date',e.date)}</div>
    <div style="flex:1"><label class="lb">종료일 (선택)</label>${dateField('ev_end',e.endDate||'',true)}</div></div>
    <label class="lb">시간 (선택)</label><input type="time" id="ev_time" value="${e.time||''}">
    <label class="lb">메모·준비물</label><textarea id="ev_memo" placeholder="장소, 준비물 등">${esc(e.memo||'')}</textarea>
    <div class="row" style="margin-top:16px;gap:10px">${id?`<button class="btn warn" onclick="delEvent('${id}')">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveEvent()">저장</button></div>`);
}
function saveEvent(){
  const title=document.getElementById('ev_title').value.trim();const date=document.getElementById('ev_date').value;
  if(!title||!date){toast('일정 이름과 날짜를 입력해 주세요');return}
  let end=document.getElementById('ev_end').value;if(end&&end<date)end='';
  const data={title,date,endDate:end,time:document.getElementById('ev_time').value,cat:M.cat||'학사',memo:document.getElementById('ev_memo').value.trim()};
  if(M.id)Object.assign(S.events.find(x=>x.id===M.id),data);else S.events.push({id:uid(),...data});
  calSel=date;const d=parse(date);calY=d.getFullYear();calM=d.getMonth();
  save();toast('일정을 저장했어요 📅');closeModal();
}
function delEvent(id){if(!confirm('이 일정을 삭제할까요?'))return;S.events=S.events.filter(x=>x.id!==id);save();closeModal()}

/* ========== 출결 ========== */
function moveAtt(n,v){attDate=v||addDays(attDate,n);render()}
/* --- 출결 달력: 날짜 → 학생 → 종류·기간 --- */
function attMonthMove(n){const d=parse(attDate);const t=new Date(d.getFullYear(),d.getMonth()+n,1);attDate=fmt(t);render()}
function attCalendar(){
  const d0=parse(attDate);const y=d0.getFullYear(),m=d0.getMonth();const t=today();
  const first=new Date(y,m,1).getDay();const days=new Date(y,m+1,0).getDate();
  let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
  for(let d=1;d<=days;d++){
    const ds=fmt(new Date(y,m,d));const dw=(first+d-1)%7;const recs=Object.values(S.attendance[ds]||{});
    const dots=recs.slice(0,4).map(r=>`<i style="background:${(REASONS[r.reason]||REASONS['기타']).fg}"></i>`).join('');
    cells+=`<button class="ac-d ${dw===0?'sun':dw===6?'sat':''} ${ds===t?'today':''} ${ds===attDate?'sel':''}" onclick="attPickDate('${ds}')"><b>${d}</b>${recs.length?`<span class="ac-n">${recs.length}</span>`:''}<span class="ac-dots">${dots}</span></button>`;
  }
  return `<div class="card attcal">
    <div class="calhead"><button class="btn soft sm" onclick="attMonthMove(-1)">◀</button><span class="t">${y}년 ${m+1}월</span><button class="btn soft sm" onclick="attMonthMove(1)">▶</button></div>
    <div class="ac-grid" data-swipe="att">${DOW.map((w,i)=>`<span class="dow ${i===0?'sun':i===6?'sat':''}">${w}</span>`).join('')}${cells}</div>
    <div class="row between" style="margin-top:10px"><span class="muted" style="font-size:12px">📌 날짜를 누르면 학생을 골라 출결을 입력해요</span><button class="btn soft sm" onclick="attDate=today();render()">오늘</button></div>
    <div class="legend" style="margin-top:6px">${Object.entries(REASONS).map(([k,c])=>`<span class="tag" style="background:${c.bg};color:${c.fg}"><i style="width:7px;height:7px;border-radius:50%;background:${c.fg};display:inline-block"></i>${k}</span>`).join('')}</div>
  </div>`;
}
let ATT_FROM_PICKER=false;
function attPickDate(ds){attDate=ds;render();openStudentPicker()}
function openStudentPicker(){
  const rec=S.attendance[attDate]||{};
  openModal(`<h2>👩‍🎓 누구의 출결인가요?</h2><div class="muted">${kdate(attDate)} · 학생을 누르면 종류와 기간을 골라요</div>
    <div class="spick">${activeStudents().map(s=>{const r=rec[s.id];const c=r?(REASONS[r.reason]||REASONS['기타']):null;
      return `<button class="${r?'has':''}" style="${r?`background:${c.bg};border-color:${c.fg}55`:''}" onclick="ATT_FROM_PICKER=true;openAtt('${s.id}')"><span class="sn">${esc(s.no||'')}</span><b>${esc(s.name)}</b>${r?`<small style="color:${c.fg}">${r.reason} ${r.kind}</small>`:'<small>출석</small>'}</button>`}).join('')}</div>
    <button class="btn soft full" style="margin-top:14px" onclick="closeModal()">닫기</button>`);
}
let ATT_STU_OPEN=localStorage.getItem('hr_att_stu')==='1';
function openAtt(sid){
  const r=(S.attendance[attDate]||{})[sid];const st=stu(sid);
  M={sid,trip:!!r?.trip,reason:r?.reason||'질병',kind:r?.kind||'결석',from:r?.grp?r.from:attDate,to:r?.grp?r.to:attDate,skipWk:r?.grp?r.skipWk!==false:true,grp:r?.grp||'',period:r?.period||'',periods:[...(r?.periods||[])],bogeon:!!r?.bogeon,noDoc:r?!docsOf(r).length:false,done:{},female:st?.gender==='여'};
  docsOf(r||{}).forEach(x=>{if(x.done)M.done[x.name]=x.date||today()});
  openModal(`<h2>${esc(sname(sid))}${M.female?' <span class="tag" style="background:#FDEBF3;color:#B0476A">여</span>':''}</h2><div class="muted">${kdate(attDate)}</div>
    <label class="lb">구분</label><div class="chips">${Object.keys(REASONS).map(k=>`<button class="chip ${M.reason===k?'on':''}" data-g="reason" data-v="${k}" onclick="chipPick(this);attExtra()">${k}</button>`).join('')}</div>
    <label class="lb">종류</label><div class="chips">${KINDS.map(k=>`<button class="chip ${M.kind===k?'on':''}" data-g="kind" data-v="${k}" onclick="chipPick(this);attExtra()">${k}</button>`).join('')}</div>
    <div id="att_period"></div>
    <div id="att_bogeon"></div>
    <div id="att_trip"></div>
    <label class="lb">사유 메모</label><input id="att_memo" value="${esc(r?.memo||'')}" placeholder="예: 병원 진료, 대회 참가">
    ${r&&r.kind==='지각'&&r.reason==='미인정'?`<label class="row" style="gap:10px;padding:10px 0 0"><input type="checkbox" id="att_cleaned" style="width:22px;height:22px" ${r.cleaned?'checked':''}> 🧹 청소 완료${r.cleaned?` <span class="muted">(${kdate(r.cleaned,false)})</span>`:''}</label>`:''}
    <label class="lb">필요한 증빙서류 <span style="font-size:11px">(받으면 체크)</span></label><div id="att_docs"></div>
    <div class="row" style="margin-top:16px;gap:10px">${r?`<button class="btn warn" onclick="clearAtt('${sid}')">출석으로</button>`:''}<button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveAtt()">저장</button></div>`);
  if(r&&r.grp){const first=groupRecs(r.grp)[0];if(first){M.noDoc=!docsOf(first.r).length;M.done={};docsOf(first.r).forEach(x=>{if(x.done)M.done[x.name]=x.date||today()})}}
  attExtra();
}
function absDays(from,to,skipWk){
  const out=[];if(!from||!to||to<from)return from?[from]:[];
  for(let d=from;d<=to;d=addDays(d,1)){const w=parse(d).getDay();if(skipWk&&(w===0||w===6))continue;out.push(d);if(out.length>60)break}
  return out;
}
function groupRecs(grp){
  const out=[];Object.keys(S.attendance).sort().forEach(d=>Object.entries(S.attendance[d]).forEach(([sid,r])=>{if(r.grp===grp)out.push({date:d,sid,r})}));return out;
}
function removeGroup(grp){
  groupRecs(grp).forEach(x=>{delete S.attendance[x.date][x.sid];if(!Object.keys(S.attendance[x.date]).length)delete S.attendance[x.date]});
}
function absRangeUI(px){
  if(M.to<M.from)M.to=M.from;
  const days=absDays(M.from,M.to,M.skipWk);
  const clash=days.filter(d=>{const r=(S.attendance[d]||{})[M.sid];return r&&(!M.grp||r.grp!==M.grp)}).length;
  px.innerHTML=`<label class="lb">📅 결석 기간 <span style="font-size:11px">(하루만이면 그대로 두세요)</span></label>
    <div class="row" style="gap:8px;align-items:center"><div style="flex:1">${dateField('abs_from',M.from,false,'M.from=this.value;if(M.to<M.from)M.to=M.from;attPeriods()')}</div><span class="jua" style="color:var(--p4)">~</span><div style="flex:1">${dateField('abs_to',M.to,false,'M.to=this.value;attPeriods()')}</div></div>
    <div class="chips" style="margin-top:8px">${[1,2,3,5].map(n=>`<button class="chip sm ${days.length===n&&M.to!==M.from||n===1&&M.to===M.from?'on':''}" onclick="absQuick(${n})">${n===1?'하루':n+'일'}</button>`).join('')}
      <label class="row muted" style="gap:6px;font-size:13px;margin-left:auto"><input type="checkbox" style="width:18px;height:18px" ${M.skipWk?'checked':''} onchange="M.skipWk=this.checked;attPeriods()"> 주말 빼기</label></div>
    <div class="absum">${days.length>1?`🗓️ <b>${days.length}일</b> 결석으로 기록해요 · ${days.map(d=>kdate(d,false).replace('월 ','/').replace('일','')).join(', ')}`:`🗓️ ${kdate(M.from)} 하루 결석`}
      ${clash?`<br><span style="color:#B0476A">⚠️ 이미 출결 기록이 있는 ${clash}일은 이 기록으로 바뀌어요</span>`:''}${days.length>1?'<br><span class="muted">증빙서류는 첫날에 한 번만 챙겨요</span>':''}</div>`;
}
function absQuick(n){let d=M.from,c=1;if(n===1){M.to=M.from;attPeriods();return}
  while(c<n){d=addDays(d,1);const w=parse(d).getDay();if(M.skipWk&&(w===0||w===6))continue;c++}M.to=d;attPeriods()}
function attPeriods(){
  const px=document.getElementById('att_period');if(!px)return;
  const k=M.kind;if(k==='결석'){absRangeUI(px);return}
  if(!['지각','조퇴','결과'].includes(k)){px.innerHTML='';return}
  const dow=parse(attDate).getDay();const n=periodsOf(dow)||7;
  const subj=p=>{if(dow<1||dow>5)return '';const r=dayRows(attDate).find(x=>x.p===p);return r&&r.cls.now?r.cls.now.replace(/\s+\S+T$/,''):''};
  const opts=(k==='지각'?['조회']:[]).concat(Array.from({length:n},(_,i)=>String(i+1)));
  const on=v=>k==='결과'?M.periods.includes(v):String(M.period)===v;
  const inr=v=>{if(!M.period||k==='결과')return false;const pv=M.period==='조회'?0:+M.period;const x=v==='조회'?0:+v;return k==='지각'?x<pv:x>pv};
  const label={지각:'몇 교시까지 빠졌나요? (조회부터 그 교시까지 지각)',조퇴:'몇 교시부터 조퇴했나요? (그 교시부터 끝까지)',결과:'빠진 교시를 모두 골라요'}[k];
  const pt=periodText({kind:k,period:M.period,periods:M.periods});
  const sel=k==='결과'?M.periods:(M.period&&M.period!=='조회'?[M.period]:[]);
  px.innerHTML=`<label class="lb">🕘 ${label}</label><div class="seg" style="grid-template-columns:repeat(${opts.length},1fr)">${opts.map(v=>`<button class="sg ${on(v)?'on':inr(v)?'inr':''}" title="${v==='조회'?'조회':v+'교시'}${v!=='조회'&&subj(+v)?' · '+esc(subj(+v)):''}" onclick="pickPeriod('${v}')">${v==='조회'?'조회':v}</button>`).join('')}</div>
    <div class="seg-cap">${pt?`<b>${pt}</b>${sel.length?' · '+sel.map(v=>subj(+v)).filter(Boolean).map(esc).join(', '):''}`:'<span>숫자는 교시예요 · 고르면 기록에 함께 남아요 (선택)</span>'}</div>`;
}
function pickPeriod(v){
  if(M.kind==='결과'){const i=M.periods.indexOf(v);if(i>=0)M.periods.splice(i,1);else M.periods.push(v);M.periods.sort((a,b)=>a-b)}
  else M.period=String(M.period)===v?'':v;
  attPeriods();
}
function attExtra(){
  attPeriods();
  const canB=M.female&&M.reason==='인정'&&['결석','지각','조퇴'].includes(M.kind);
  if(!canB)M.bogeon=false;
  const bx=document.getElementById('att_bogeon');
  if(canB){
    const u=bogeonUse(M.sid,ymOf(attDate),attDate);
    bx.innerHTML=`<div style="margin-top:12px;padding:10px 12px;border-radius:14px;background:#FDEBF3">
      <label class="row" style="gap:10px"><input type="checkbox" id="att_bg" style="width:22px;height:22px" ${M.bogeon?'checked':''} onchange="M.bogeon=this.checked;attExtra()"> <b style="color:#B0476A">🩷 보건(생리) 인정으로 기록</b></label>
      <div class="muted" style="margin-top:4px">${kmonth(ymOf(attDate))} · ${bogeonText(u)}</div></div>`;
  }else bx.innerHTML=M.female&&M.reason!=='인정'?'':'';
  const tx=document.getElementById('att_trip');
  if(tx)tx.innerHTML=M.reason==='인정'?`<label class="row" style="gap:10px;margin-top:12px;padding:10px 12px;border-radius:14px;background:#E6F7F0"><input type="checkbox" style="width:22px;height:22px" ${M.trip?'checked':''} onchange="M.trip=this.checked;if(this.checked){const m=document.getElementById('att_memo');if(m&&!m.value)m.value='교외체험학습'}attExtra()"> <b style="color:#2F6B57">🎒 교외체험학습</b> <span class="muted" style="font-size:12px">신청서 · 결과보고서 · 결석신고서</span></label>`:'';
  if(M.reason!=='인정')M.trip=false;
  const names=ruleDocs(M.reason,M.kind,M.bogeon,M.trip);
  const dx=document.getElementById('att_docs');
  dx.innerHTML=(M.noDoc?'<div class="muted" style="padding:4px 0">이 출결은 증빙서류를 받지 않아요</div>':
    names.map((n,i)=>`<label class="row" style="gap:10px;padding:5px 0"><input type="checkbox" class="att_dk" data-n="${esc(n)}" style="width:22px;height:22px" ${M.done[n]?'checked':''} onchange="if(this.checked)M.done[this.dataset.n]=M.done[this.dataset.n]||today();else delete M.done[this.dataset.n]"> ${esc(n)}</label>`).join(''))+
    `<label class="row muted" style="gap:10px;padding:6px 0;font-size:13px"><input type="checkbox" style="width:18px;height:18px" ${M.noDoc?'checked':''} onchange="M.noDoc=this.checked;attExtra()"> 증빙서류 받지 않음</label>`;
}
function saveAtt(){
  const prevCleaned=(S.attendance[attDate]&&S.attendance[attDate][M.sid]||{}).cleaned;
  const ym=ymOf(attDate);
  const days=M.kind==='결석'?absDays(M.from,M.to,M.skipWk):[attDate];
  if(!days.length){toast('결석 날짜가 없어요 (주말만 골랐어요)');return}
  if(M.bogeon){
    const u=bogeonUse(M.sid,ymOf(days[0]),attDate);const add=M.kind==='결석'?BOGEON_LIMIT*days.length:1;
    if(u.units+add>BOGEON_LIMIT&&!confirm(`${kmonth(ymOf(days[0]))} 보건 인정 한도를 넘어요.\n(${bogeonText(u)})\n\n그래도 보건 인정으로 저장할까요?`))return;
  }
  const docs=M.noDoc?[]:ruleDocs(M.reason,M.kind,M.bogeon,M.trip).map(n=>({name:n,done:!!M.done[n],date:M.done[n]||''}));
  {const pr=M.grp?(groupRecs(M.grp)[0]||{}).r:(S.attendance[attDate]||{})[M.sid];(pr&&pr.docs||[]).filter(x=>x.custom&&!docs.some(y=>y.name===x.name)).forEach(x=>docs.push({...x}));}
  const base={trip:M.reason==='인정'&&!!M.trip,reason:M.reason,kind:M.kind,period:['지각','조퇴'].includes(M.kind)?M.period:'',periods:M.kind==='결과'?M.periods:[],bogeon:!!M.bogeon,memo:document.getElementById('att_memo').value.trim()};
  if(M.grp)removeGroup(M.grp);
  else if(S.attendance[attDate]&&S.attendance[attDate][M.sid]){delete S.attendance[attDate][M.sid]}
  if(days.length>1){
    const grp=uid();
    days.forEach((d,i)=>{S.attendance[d]=S.attendance[d]||{};S.attendance[d][M.sid]={...base,grp,from:days[0],to:days[days.length-1],days:days.length,skipWk:M.skipWk,docs:i===0?docs:[]}});
    toast(`${days.length}일 결석을 저장했어요 ✅`);
  }else{
    const d=days[0];S.attendance[d]=S.attendance[d]||{};const cEl=document.getElementById('att_cleaned');const cl=cEl&&cEl.checked&&M.kind==='지각'&&M.reason==='미인정'?(prevCleaned||today()):undefined;
    S.attendance[d][M.sid]={...base,docs,...(cl?{cleaned:cl}:{})};
    toast('출결을 저장했어요 ✅');
  }
  Object.keys(S.attendance).forEach(d=>{if(!Object.keys(S.attendance[d]).length)delete S.attendance[d]});
  save();closeModal();if(ATT_FROM_PICKER)setTimeout(openStudentPicker,60);
}
function clearAtt(sid){
  const r=S.attendance[attDate]?.[sid];
  if(r&&r.grp){const n=groupRecs(r.grp).length;
    if(confirm(`${kdate(r.from,false)}~${kdate(r.to,false)} 연속 결석 ${n}일을 모두 출석으로 바꿀까요?\n\n[취소]를 누르면 ${kdate(attDate,false)} 하루만 바꿔요.`)){removeGroup(r.grp);save();toast(`${n}일을 출석으로 바꿨어요`);closeModal();if(ATT_FROM_PICKER)setTimeout(openStudentPicker,60);return}
    const rest=groupRecs(r.grp).filter(x=>x.date!==attDate);
    if(rest.length&&docsOf(r).length&&!docsOf(rest[0].r).length)rest[0].r.docs=r.docs;
    rest.forEach(x=>{x.r.days=rest.length;x.r.from=rest[0].date;x.r.to=rest[rest.length-1].date;if(rest.length===1){delete x.r.grp;delete x.r.from;delete x.r.to;delete x.r.days;delete x.r.skipWk}});
  }
  delete S.attendance[attDate][sid];if(!Object.keys(S.attendance[attDate]).length)delete S.attendance[attDate];save();toast('출석으로 바꿨어요');closeModal();if(ATT_FROM_PICKER)setTimeout(openStudentPicker,60)}

/* ========== 👩‍🎓 학생 탭 ========== */
const FACE_M='<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="13" fill="#FFE4D1" stroke="#6E56B0" stroke-width="2"/><path d="M7.5 20c0-8 5.6-12.5 12.5-12.5S32.5 12 32.5 20c-2.5-3-6-4.5-8.5-4.5-1 2-4 3.5-8 3.5-3.5 0-6.5 1-8.5 1z" fill="#7C9BE0" stroke="#6E56B0" stroke-width="2" stroke-linejoin="round"/><circle cx="15.5" cy="24" r="1.6" fill="#5B4A86"/><circle cx="24.5" cy="24" r="1.6" fill="#5B4A86"/><path d="M17.5 28.5q2.5 2 5 0" fill="none" stroke="#5B4A86" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="12.5" cy="27.5" rx="2" ry="1.2" fill="#F7B6CF"/><ellipse cx="27.5" cy="27.5" rx="2" ry="1.2" fill="#F7B6CF"/></svg>';
const FACE_F='<svg viewBox="0 0 40 40"><circle cx="6.5" cy="21" r="4.5" fill="#F38FB4" stroke="#6E56B0" stroke-width="2"/><circle cx="33.5" cy="21" r="4.5" fill="#F38FB4" stroke="#6E56B0" stroke-width="2"/><circle cx="20" cy="22" r="13" fill="#FFE4D1" stroke="#6E56B0" stroke-width="2"/><path d="M7.5 21c0-8.5 5.6-13 12.5-13s12.5 4.5 12.5 13c-3-1-5.5-3.5-6.5-6-2.5 2.5-8.5 4-12 3.5-2.5 1-4.5 2-6.5 2.5z" fill="#B07AD8" stroke="#6E56B0" stroke-width="2" stroke-linejoin="round"/><path d="M24 9.5l3.5-3 1 4.2z" fill="#FFD66B" stroke="#6E56B0" stroke-width="1.5" stroke-linejoin="round"/><circle cx="15.5" cy="24" r="1.6" fill="#5B4A86"/><circle cx="24.5" cy="24" r="1.6" fill="#5B4A86"/><path d="M17.5 28.5q2.5 2 5 0" fill="none" stroke="#5B4A86" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="12.5" cy="27.5" rx="2" ry="1.2" fill="#F7B6CF"/><ellipse cx="27.5" cy="27.5" rx="2" ry="1.2" fill="#F7B6CF"/></svg>';
function face(s){return s&&s.gender==='여'?FACE_F:FACE_M}
let ST_DOC_OPEN=localStorage.getItem('hr_st_doc')==='1';
function stuDocsCard(ym){
  const drs=docRecs(ym);const miss=drs.filter(x=>isPending(x.r));const done=drs.filter(x=>!isPending(x.r));
  const mDocs=miss.reduce((a,x)=>a+docsOf(x.r).filter(y=>!y.done).length,0);
  const row=x=>`<div class="sdr"><div class="sdr-h" onclick="openStuInfo('${x.sid}')"><b>${esc(sname(x.sid))}</b><span class="muted">${kdate(x.date,false)}</span>${reasonTag(x.r)}</div>
    <div class="sdr-d">${docsOf(x.r).map((y,i)=>`<button class="dchip ${y.done?'ok':'no'}" onclick="togDoc('${x.date}','${x.sid}',${i})">${y.done?'✓':'○'} ${esc(y.name)}</button>`).join('')}</div></div>`;
  return `<div class="card taskbox ${ST_DOC_OPEN?'open':''}">
    <button class="tbhead" onclick="ST_DOC_OPEN=!ST_DOC_OPEN;localStorage.setItem('hr_st_doc',ST_DOC_OPEN?'1':'0');render()"><h3 style="margin:0">📎 증빙서류</h3><span class="tbsum"><span style="color:#B0476A">미제출 ${miss.length}</span> · 제출 ${done.length}</span><span class="tbarrow">▾</span></button>
    <div class="tbbody"><div>
      <div class="sdsec no"><div class="sdsh">🔴 미제출 <small>${miss.length}건 · 서류 ${mDocs}장</small></div>${miss.length?miss.map(row).join(''):'<div class="empty" style="padding:8px 0">밀린 서류가 없어요 👏</div>'}</div>
      <div class="sdsec ok"><div class="sdsh">🟢 제출 <small>${done.length}건</small></div>${done.length?done.map(row).join(''):'<div class="empty" style="padding:8px 0">아직 받은 서류가 없어요</div>'}</div>
      <p class="muted" style="font-size:12px;margin:8px 0 0">서류를 누르면 제출 ↔ 미제출이 바뀌어요 · 이름을 누르면 학생 정보가 열려요</p>
      <button class="btn soft sm full" style="margin-top:8px" onclick="docYM='${ym}';go('more','monthdoc')">📎 월말 증빙 점검 ›</button>
    </div></div></div>`;
}
function stuGrid(){
  const ACT=activeStudents();const rec=S.attendance[attDate]||{};const ym=ymOf(attDate);
  return `<div class="card"><h3>👩‍🎓 학생별 체크 <span class="more">${kdate(attDate,false)} · 기록 ${Object.keys(rec).length}명</span></h3>
    <div class="sgrid">${ACT.map(s=>{const r=rec[s.id];const c=r?(REASONS[r.reason]||REASONS['기타']):null;const pend=docRecs(ym).some(x=>x.sid===s.id&&isPending(x.r));
      return `<button class="sgc ${s.gender==='여'?'f':'m'} ${r?'has':''}" style="${r?`background:${c.bg};border-color:${c.fg}66`:''}" onclick="openStuInfo('${s.id}')"><span class="sface">${face(s)}</span><small class="sno">${esc(s.no||'')}</small><b class="snm">${esc(s.name)}</b>${r?`<i class="sbadge" style="background:${c.fg}">${r.kind}</i>`:''}${pend?'<i class="sdot" title="서류 미제출"></i>':''}</button>`}).join('')}</div>
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn soft sm" style="flex:1" onclick="go('more','students')">📋 명단 관리</button><button class="btn soft sm" style="flex:1" onclick="openStudent()">＋ 학생 추가</button></div>
  </div>`;
}
function viewAtt(){
  if(!activeStudents().length)return `<div class="card"><div class="empty" style="padding:20px">아직 등록된 학생이 없어요 🐾<br><br><button class="btn" onclick="go('more','students')">학생 명단 등록하기</button></div></div>`;
  const rec=S.attendance[attDate]||{};const recs=Object.values(rec);
  const cnt=k=>recs.filter(r=>r.kind===k).length;
  const ym=ymOf(attDate);const mr=monthRecs(ym);const mcnt=k=>mr.filter(x=>x.r.kind===k).length;
  const bogeonN=new Set(mr.filter(x=>x.r.bogeon).map(x=>x.sid)).size;
  const mMiss=mr.reduce((a,x)=>a+docsOf(x.r).filter(y=>!y.done).length,0);
  const ACT=activeStudents();
  const month=`<div class="card"><h3>📅 ${kmonth(ym)} 집계 <span class="more">매달 1일 새로 시작</span></h3><div class="sumchips">
    ${KINDS.map(k=>`<div class="statbox"><b>${mcnt(k)}</b><span class="muted">${k}</span></div>`).join('')}
    <div class="statbox" style="background:#FDEBF3"><b style="color:#B0476A">${bogeonN}</b><span class="muted">보건</span></div></div>
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn soft sm" style="flex:1" onclick="ABYM='${ym}';go('more','attboard')">🗓️ 날짜별 현황</button><button class="btn soft sm" style="flex:1" onclick="statYM='${ym}';go('more','stats')">📊 학생별 통계</button><button class="btn ${mMiss?'warn':'mint'} sm" style="flex:1" onclick="docYM='${ym}';go('more','monthdoc')">📎 증빙 점검${mMiss?' ('+mMiss+')':''}</button></div>
  </div>`;
  const day=`${datenav(attDate,'moveAtt')}<div class="card homeatt"><div class="row" style="gap:8px;align-items:center"><h3 style="margin:0">📒 ${dayWord(attDate)==='오늘'?'오늘':kdate(attDate,false)} 출결</h3><button class="btn sm" style="margin-left:auto" onclick="openStudentPicker()">＋ 출결 입력</button></div>
    <div class="sumchips" style="margin-top:10px"><div class="statbox"><b>${ACT.length-recs.filter(r=>r.kind==='결석').length}</b><span class="muted">출석</span></div>${KINDS.map(k=>`<div class="statbox"><b>${cnt(k)}</b><span class="muted">${k}</span></div>`).join('')}</div>
    ${Object.keys(rec).length?`<div style="margin-top:10px">${Object.entries(rec).sort((a,b)=>(+(stu(a[0])?.no)||99)-(+(stu(b[0])?.no)||99)).map(([sid,r])=>`<button class="row" style="gap:6px;margin-bottom:6px;width:100%;text-align:left;flex-wrap:wrap" onclick="ATT_FROM_PICKER=false;openAtt('${sid}')"><b style="font-weight:normal">${esc(sname(sid))}</b>${reasonTag(r)}${docsOf(r).length?(isPending(r)?' 📎':' 📎✅'):''}${r.memo?`<span class="muted">· ${esc(r.memo)}</span>`:''}</button>`).join('')}</div>`:`<div class="empty" style="padding:8px 0 0">전원 출석이에요 🎉 (${ACT.length}명)</div>`}
  </div>`;
  return month+day+stuDocsCard(ym)+stuGrid();
}
/* 학생 한 명 정보 · 관련 기록 */
function openStuInfo(id){
  const s=stu(id);if(!s)return;M={stuInfo:id};
  const ym=ymOf(attDate);const all=[];Object.keys(S.attendance).sort().reverse().forEach(d=>{const r=S.attendance[d][id];if(r)all.push({date:d,sid:id,r})});
  const mon=all.filter(x=>x.date.startsWith(ym));
  const tot={};all.forEach(x=>{const k=x.r.reason+(x.r.bogeon?'(보건)':'')+' '+x.r.kind;tot[k]=(tot[k]||0)+1});
  const docs=all.filter(x=>docsOf(x.r).length&&(isPending(x.r)||x.date.startsWith(ym)));
  const subs=(S.submissions||[]).filter(x=>!x.closed&&!(x.ex||{})[id]);const subMiss=subs.filter(x=>!(x.done||{})[id]);const subDone=subs.filter(x=>(x.done||{})[id]);
  const lates=Object.entries(JL()).filter(([d,o])=>o[id]).map(([d,o])=>({d,r:o[id]})).sort((a,b)=>b.d.localeCompare(a.d));
  const cs=(S.counsel||[]).filter(c=>c.sid===id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const ck=chkForStudent(id).slice(0,5);
  const roles=allRoles().filter(r=>(r.sids||[r.sid]).includes(id)).map(r=>r.role);
  const sec=(t,body)=>`<div class="si-sec"><div class="si-st">${t}</div>${body}</div>`;
  openModal(`<div class="si-head"><span class="si-face">${face(s)}</span><div style="flex:1;min-width:0"><div class="si-name"><small>${esc(s.no||'')}번</small> ${esc(s.name)}</div><div class="si-tags">${statusTag(s)}${leaderTag(id)}${roles.map(r=>`<span class="tag ldt">🙋 ${esc(r)}</span>`).join('')}${s.gender==='여'?bogeonBadge(id,ym):''}</div></div></div>
    <div class="si-btns">${s.phone?`<a class="btn soft sm callx" href="tel:${esc(s.phone)}">📞 학생</a>`:''}${s.parent?`<a class="btn soft sm callx" href="tel:${esc(s.parent)}">📞 보호자</a>`:''}<button class="btn soft sm" onclick="openStuDetail('${id}')">👤 정보</button></div>
    ${s.memo?`<div class="si-memo">📝 ${esc(s.memo)}</div>`:''}
    ${sec(`📮 제출물`,subs.length?`${subMiss.map(x=>`<div class="si-row"><span style="flex:1">${esc(x.title)} ${subDdayTag(x)}</span><button class="btn sm" onclick="stuSubDone('${x.id}','${id}')">제출 ✓</button></div>`).join('')}${subDone.length?`<div class="si-chips" style="margin-top:4px">${subDone.map(x=>`<span class="tag" style="background:#E6F7F0;color:#2F6B57">✓ ${esc(x.title)}</span>`).join('')}</div>`:''}`:'<div class="si-none">걷는 제출물이 없어요</div>')}
    ${Object.keys(tot).length?sec('📊 누적 출결',`<div class="si-chips">${Object.entries(tot).map(([k,n])=>{const c=REASONS[Object.keys(REASONS).find(x=>k.startsWith(x))]||REASONS['기타'];return `<span class="tag" style="background:${c.bg};color:${c.fg}">${esc(k)} ${n}</span>`}).join('')}</div>`):''}
    ${sec(`📒 ${kmonth(ym)} 출결`,mon.length?mon.map(x=>`<button class="si-row" onclick="attDate='${x.date}';ATT_FROM_PICKER=false;openAtt('${id}')"><span class="muted">${kdate(x.date,false)}</span>${reasonTag(x.r)}${x.r.memo?`<span class="muted">· ${esc(x.r.memo)}</span>`:''}</button>`).join(''):'<div class="si-none">이번 달은 출결 특이사항이 없어요 💜</div>')}
    ${sec(`📎 증빙서류`,(()=>{const pend=[],done=[];docs.forEach(x=>docsOf(x.r).forEach((y,i)=>(y.done?done:pend).push({x,y,i})));
      if(!pend.length&&!done.length)return '<div class="si-none">챙길 서류가 없어요</div>';
      const ch=(o,ok)=>`<label class="si-dck ${ok?'ok':''}"><input type="checkbox" ${ok?'checked':''} onchange="stuDocTog('${o.x.date}','${id}',${o.i})"><span class="si-dn">${esc(o.y.name)}</span><small>${kdate(o.x.date,false)} · ${esc(o.x.r.reason||'')} ${esc(o.x.r.kind||'')}</small><em>${ok?'제출':'미제출'}</em></label>`;
      return `<div class="si-dhint">체크하면 바로 제출로 바뀌어요</div>${pend.map(o=>ch(o,false)).join('')}${done.map(o=>ch(o,true)).join('')}`})())}
    ${lates.length?sec(`⏰ 조회 지각 ${lates.length}번`,`<div class="si-chips">${lates.slice(0,10).map(x=>`<span class="tag" style="background:${x.r.cleaned?'#E6F7F0':'#FFF0F2'};color:${x.r.cleaned?'#2F6B57':'#B0476A'}">${kdate(x.d,false)} ${x.r.cleaned?'🧹 '+esc(x.r.cleanTask||'클리어'):'청소 대기'}</span>`).join('')}</div>`):''}
    ${cs.length?sec('💬 상담',cs.slice(0,5).map(c=>`<button class="si-row" onclick="openCounsel('${c.id}')"><span class="muted">${kdate(c.date,false)}</span><span class="tag">${cStatus(c)}</span><span style="flex:1;text-align:left">${esc(c.topic||c.content||'')}</span></button>`).join('')):''}
    ${ck.length?sec('📝 관련 조·종례',ck.map(c=>`<button class="si-row" onclick="chkDate='${c.d}';closeModal();go('check')"><span class="muted">${kdate(c.d,false)} ${c.k==='jo'?'조회':'종례'}</span><span style="flex:1;text-align:left">${esc(c.x.text)}</span>${c.x.done?'✓':''}</button>`).join('')):''}
    <button class="btn full" style="margin-top:14px" onclick="closeModal()">닫기</button>`);
}
function openStuDetail(id){
  const s=stu(id);if(!s)return;const roles=allRoles().filter(r=>(r.sids||[r.sid]).includes(id)).map(r=>r.role);
  const row=(k,v)=>`<div class="sd-row"><span>${k}</span><div>${v}</div></div>`;
  openModal(`<div class="si-head"><span class="si-face">${face(s)}</span><div><div class="si-name"><small>${esc(s.no||'')}번</small> ${esc(s.name)}</div><div class="muted" style="font-size:12px">학생 상세 정보</div></div></div>
    <div class="sd-box">
      ${row('번호',esc(s.no||'-'))}${row('이름',esc(s.name))}${row('성별',s.gender==='여'?'👧 여학생':'👦 남학생')}
      ${row('학적',`${esc(s.status||'재학')}${s.statusDate&&s.status!=='재학'?' · '+kdate(s.statusDate,false):''}`)}
      ${row('학생 연락처',s.phone?`<a href="tel:${esc(s.phone)}">${esc(s.phone)}</a>`:'<span class="muted">없음</span>')}
      ${row('보호자 연락처',s.parent?`<a href="tel:${esc(s.parent)}">${esc(s.parent)}</a>`:'<span class="muted">없음</span>')}
      ${row('역할',roles.length||leaderTag(id)?leaderTag(id)+roles.map(r=>`<span class="tag ldt">🙋 ${esc(r)}</span>`).join(''):'<span class="muted">없음</span>')}
      ${row('메모',s.memo?esc(s.memo).replace(/\n/g,'<br>'):'<span class="muted">없음</span>')}
    </div>
    <div class="row" style="gap:10px;margin-top:14px"><button class="btn soft" style="flex:1" onclick="openStuInfo('${id}')">‹ 닫기</button><button class="btn" style="flex:1" onclick="openStudent('${id}',true)">✏️ 수정</button></div>`);
}
function stuDocTog(d,sid,i){const r=S.attendance[d]?.[sid];if(!r)return;const x=docsOf(r)[i];x.done=!x.done;x.date=x.done?today():'';save();openStuInfo(sid)}
function stuSubDone(subId,sid){const s=S.submissions.find(x=>x.id===subId);if(!s)return;s.done=s.done||{};s.done[sid]=true;save();toast(`${s.title} 제출로 표시했어요 📮`);openStuInfo(sid)}

/* ========== 더보기 ========== */
function viewMore(){
  const pages={monthdoc:pMonthDoc,timetable:pTimetable,students:pStudents,counsel:pCounsel,submit:pSubmit,notice:pNotice,duty:pDuty,stats:pStats,attboard:pAttBoard,settings:pSettings,notif:()=>nfCard()+widgetCard()};
  if(sub&&pages[sub])return `<button class="back" onclick="go('more')">‹ 더보기</button>`+pages[sub]();
  const G=[
    ['👩‍🎓','학생 관리','명단·상담·제출물·역할',[
      ['students','👩‍🎓','학생 명단',`재적 ${activeStudents().length}명${S.students.length-activeStudents().length?' · 전출·자퇴 '+(S.students.length-activeStudents().length):''}`],
      ['counsel','💬','학생 상담',`예정 ${plannedCounsels().length} · 완료 ${(S.counsel||[]).filter(c=>cStatus(c)==='완료').length}`],
      ['submit','📮','제출물 체크','동의서·회신·과제'],
      ['duty','🧹','임원·주번·1인1역','회장·부회장·주번·청소']]],
    ['📒','출결 관리','통계·증빙서류',[
      ['attboard','🗓️','날짜별 출결 현황','한 달 한눈에'],
      ['stats','📊','출결 통계','학생별 누적 출결'],
      ['monthdoc','📎','월말 증빙 점검','이달 필요한 서류 확인']]],
    ['🕘','시간표 관리','우리반·내 수업·교체',[
      ['timetable','🕘','시간표','우리반·내 수업·수업 교체'],
      ['ttimport','📥','시간표 가져오기','사진·엑셀·PDF'],['hakimport','🏫','학사일정 가져오기','엑셀 양식'],['examtt','📝','시험 시간표','시험 기간 표시']]],
    ['⚙️','앱 설정','알림·테마·연동',[
      ['notif','🔔','알림·위젯',nfDevOn()?'알림 켜짐':'조·종례 시간 알림'],
      ['settings','⚙️','설정','테마·비밀번호·연동·백업']]]
  ];
  const tile=t=>`<button class="tile" onclick="${t[0]==='ttimport'?"openImport('tt')":t[0]==='hakimport'?'openHakBulk()':t[0]==='examtt'?'openExam()':`go('more','${t[0]}')`}"><div class="e">${TILE_IC[t[0]]||`<span style="font-size:30px">${t[1]}</span>`}</div><div class="t">${t[2]}</div><div class="d">${t[3]}</div></button>`;
  return G.map(([e,t,d,L])=>`<div class="msec">${e} ${t} <small>${d}</small></div><div class="tiles">${L.map(tile).join('')}</div>`).join('');
}

/* --- 학생 명단 --- */
function pStudents(){
  const all=sortedStudents();const act=all.filter(isActive);const gone=all.filter(x=>!isActive(x));
  const cnt=k=>all.filter(x=>(x.status||'재학')===k).length;
  const row=s=>`<button class="stu" style="width:100%;text-align:left;${isActive(s)?'':'opacity:.6'}" onclick="openStuInfo('${s.id}')"><span class="no">${esc(s.no||'·')}</span>
      <span class="nm">${esc(s.name)} ${statusTag(s)}${leaderTag(s.id)}${s.memo?`<br><span class="muted">${esc(s.memo)}</span>`:''}${!s.phone&&!s.parent&&isActive(s)?`<br><span class="muted">연락처 없음</span>`:''}</span>
      <span class="callbtns">${s.phone?`<a class="callb" href="tel:${esc(s.phone)}" onclick="event.stopPropagation()" title="학생에게 전화">${ICONS.call}<small>학생</small></a>`:''}${s.parent?`<a class="callb p" href="tel:${esc(s.parent)}" onclick="event.stopPropagation()" title="보호자에게 전화">${ICONS.call}<small>보호자</small></a>`:''}</span></button>`;
  return `<div class="card"><h3>👩‍🎓 학생 명단 <span class="more">재적 ${act.length}명</span></h3>
    ${all.length?`<div class="sumchips" style="margin-bottom:12px">${['재학','전입','전출','자퇴'].map(k=>`<div class="statbox"><b>${cnt(k)}</b><span class="muted">${k}</span></div>`).join('')}</div>`:''}
    ${act.length?act.map(row).join(''):'<div class="empty">학생을 추가해 주세요</div>'}
    ${gone.length?`<div class="jua" style="color:var(--sub);margin:14px 0 6px">전출·자퇴 학생</div>${gone.map(row).join('')}`:''}
    <div class="row" style="gap:10px;margin-top:10px"><button class="btn soft" style="flex:1" onclick="openBulk()">📋 한 번에 등록</button><button class="btn" style="flex:1" onclick="openStudent()">＋ 학생 추가</button></div>
    <button class="btn soft full" style="margin-top:8px" onclick="openImport('st')">📷 사진·엑셀·PDF로 가져오기</button>
  </div>
  <div class="card"><h3>📇 휴대폰 연락처에서 번호 가져오기</h3>
    <p class="muted" style="margin-top:-4px">연락처 이름이 학생 이름과 같으면 <b>학생 번호</b>로, 이름 뒤에 엄마·아빠·어머니·아버지·보호자·학부모가 붙어 있으면 <b>보호자 번호</b>로 자동으로 채워요.<br>예) 김미산 → 학생 / 김미산 엄마 → 보호자</p>
    <label class="row" style="gap:10px;padding:6px 0"><input type="checkbox" id="cf_over" style="width:22px;height:22px"> 이미 입력된 번호도 새 번호로 바꾸기</label>
    ${HAS_CONTACTS?`<button class="btn full" style="margin-top:6px" onclick="pickContactsBulk()">📇 연락처에서 여러 명 고르기</button>`:''}
    <button class="btn ${HAS_CONTACTS?'soft':''} full" style="margin-top:10px" onclick="document.getElementById('vcf_in').click()">📂 연락처 파일(.vcf)로 가져오기</button>
    <input type="file" id="vcf_in" accept=".vcf,text/vcard,text/x-vcard" style="display:none" onchange="importVcf(this)">
    <details style="margin-top:10px"><summary class="muted">연락처 파일(.vcf)은 어떻게 만들어요?</summary>
      <div class="muted" style="margin-top:6px;line-height:1.7">
      <b>아이폰</b>: 연락처 앱 › 왼쪽 위 '목록' › 연락처 목록(또는 학생 목록)을 길게 누르기 › '내보내기' › '파일에 저장'<br>
      <b>갤럭시</b>: 연락처 앱 › ≡ 메뉴 › 연락처 관리 › 연락처 가져오기/내보내기 › 내보내기 › 내 파일에 저장<br>
      저장한 파일을 위 버튼으로 선택하면 돼요. 파일은 이 휴대폰 안에서만 읽고 어디에도 올리지 않아요.</div></details>
  </div>`;
}
function openStudent(id,back){
  const s=id?stu(id):{no:String((Math.max(0,...S.students.map(x=>+x.no||0)))+1),status:'재학'};
  M={id:id||null,status:s.status||'재학',gender:s.gender||'남',back:!!back};
  const pick=t=>HAS_CONTACTS?`<button class="btn soft sm" onclick="pickContact('${t}')">📇 연락처</button>`:'';
  openModal(`<h2>${id?'✏️ 학생 정보':'🐾 학생 추가'}</h2>
    <div class="row" style="gap:10px"><div style="flex:1"><label class="lb">번호</label><input id="s_no" inputmode="numeric" value="${esc(s.no||'')}"></div><div style="flex:2"><label class="lb">이름</label><input id="s_name" value="${esc(s.name||'')}"></div></div>
    <label class="lb">성별</label><div class="chips">${['남','여'].map(k=>`<button class="chip ${M.gender===k?'on':''}" data-g="gender" data-v="${k}" onclick="chipPick(this)">${k==='여'?'👧 여':'👦 남'}</button>`).join('')}</div>
    <label class="lb">학적 상태</label><div class="chips">${Object.keys(STATUS).map(k=>`<button class="chip ${M.status===k?'on':''}" data-g="status" data-v="${k}" onclick="chipPick(this);document.getElementById('s_dwrap').style.display=M.status==='재학'?'none':''">${k}</button>`).join('')}</div>
    <div id="s_dwrap" style="${M.status==='재학'?'display:none':''}"><label class="lb">전입·전출·자퇴 날짜</label>${dateField('s_sdate',s.statusDate||today())}
      <p class="muted" style="margin:6px 0 0">전출·자퇴 학생은 출결·제출물·당번 목록에서 빠지고, 지난 기록은 그대로 남아요.</p></div>
    <label class="lb">학생 연락처</label><div class="row"><input id="s_phone" type="tel" value="${esc(s.phone||'')}" placeholder="010-0000-0000">${pick('s_phone')}</div>
    <label class="lb">보호자 연락처</label><div class="row"><input id="s_parent" type="tel" value="${esc(s.parent||'')}" placeholder="010-0000-0000">${pick('s_parent')}</div>
    ${HAS_CONTACTS?'':'<p class="muted" style="margin:6px 0 0">이 휴대폰에서는 연락처를 한 명씩 고를 수 없어요. 학생 명단 화면의 \'연락처 파일로 가져오기\'를 써 주세요.</p>'}
    <label class="lb">특이사항 메모</label><textarea id="s_memo">${esc(s.memo||'')}</textarea>
    ${id&&chkForStudent(id).length?`<label class="lb">📝 관련 조회·종례 <span style="font-size:11px">${chkForStudent(id).length}건</span></label><div class="linked">${chkForStudent(id).slice(0,10).map(c=>`<button onclick="chkDate='${c.d}';closeModal();go('check')"><span class="muted">${kdate(c.d,false)} ${c.k==='jo'?'☀️ 조회':'🌙 종례'}</span><br>${c.x.done?'✅':'⬜'} ${esc(c.x.text)}</button>`).join('')}</div>`:''}
    <div class="row" style="margin-top:16px;gap:10px">${id?`<button class="btn warn" onclick="delStudent('${id}')">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="${back?`openStuDetail('${id}')`:'closeModal()'}">취소</button><button class="btn" style="flex:2" onclick="saveStudent()">저장</button></div>`);
}
function saveStudent(){
  const name=document.getElementById('s_name').value.trim();if(!name){toast('이름을 입력해 주세요');return}
  const st=M.status||'재학';
  const data={no:document.getElementById('s_no').value.trim(),name,gender:M.gender||'남',status:st,statusDate:st==='재학'?'':(document.getElementById('s_sdate').value||today()),
    phone:fmtTel(document.getElementById('s_phone').value),parent:fmtTel(document.getElementById('s_parent').value),memo:document.getElementById('s_memo').value.trim()};
  if(M.id)Object.assign(stu(M.id),data);else S.students.push({id:uid(),...data});
  save();toast('저장했어요');if(M.back&&M.id){const id=M.id;openStuDetail(id)}else closeModal();
}
function delStudent(id){if(!confirm('이 학생을 명단에서 삭제할까요?\n(전출·자퇴라면 삭제 대신 학적 상태를 바꾸면 기록이 깔끔하게 남아요)'))return;S.students=S.students.filter(s=>s.id!==id);save();closeModal()}

/* --- 휴대폰 연락처 연동 --- */
const HAS_CONTACTS=('contacts' in navigator)&&('ContactsManager' in window);
const PARENT_RE=/(엄마|어머니|어머님|아빠|아버지|아버님|보호자|학부모|부모|모친|부친|맘|母|父|할머니|할아버지)/;
function fmtTel(t){
  t=String(t||'').trim();if(!t)return '';let d=t.replace(/\D/g,'');
  if(d.startsWith('82'))d='0'+d.slice(2);
  if(d.length===11)return d.replace(/(\d{3})(\d{4})(\d{4})/,'$1-$2-$3');
  if(d.length===10)return d.startsWith('02')?d.replace(/(\d{2})(\d{4})(\d{4})/,'$1-$2-$3'):d.replace(/(\d{3})(\d{3})(\d{4})/,'$1-$2-$3');
  if(d.length===9&&d.startsWith('02'))return d.replace(/(\d{2})(\d{3})(\d{4})/,'$1-$2-$3');
  return t;
}
function bestTel(tels){tels=(tels||[]).filter(Boolean);return tels.find(t=>/^(\+?82|0)1[016789]/.test(t.replace(/[^\d+]/g,'')))||tels[0]||''}
async function pickContact(target){
  try{
    const r=await navigator.contacts.select(['name','tel'],{multiple:false});if(!r||!r.length)return;
    const c=r[0];const tel=bestTel(c.tel);if(!tel){toast('전화번호가 없는 연락처예요');return}
    document.getElementById(target).value=fmtTel(tel);
    const nm=document.getElementById('s_name');const cname=(c.name&&c.name[0]||'').trim();
    if(target==='s_phone'&&!nm.value.trim()&&cname)nm.value=cname;
    toast('번호를 가져왔어요 📇');
  }catch(e){toast('연락처를 가져오지 못했어요')}
}
async function pickContactsBulk(){
  try{
    const r=await navigator.contacts.select(['name','tel'],{multiple:true});if(!r||!r.length)return;
    applyContacts(r.map(c=>({name:(c.name&&c.name[0])||'',tel:bestTel(c.tel)})));
  }catch(e){toast('연락처를 가져오지 못했어요')}
}
function applyContacts(list){
  const over=document.getElementById('cf_over')?.checked;
  const norm=x=>String(x||'').replace(/\s/g,'');
  const studs=S.students.filter(s=>norm(s.name).length>=2).sort((a,b)=>norm(b.name).length-norm(a.name).length);
  let ns=0,np=0;const used=new Set();
  list.forEach(c=>{
    const cn=norm(c.name);if(!cn||!c.tel)return;
    const s=studs.find(x=>cn.includes(norm(x.name)));if(!s)return;
    const rest=cn.replace(norm(s.name),'');const tel=fmtTel(c.tel);
    if(PARENT_RE.test(rest)){if(over||!s.parent){if(s.parent!==tel)np++;s.parent=tel}}
    else if(!used.has(s.id)){used.add(s.id);if(over||!s.phone){if(s.phone!==tel)ns++;s.phone=tel}}
  });
  save();render();
  toast(ns+np?`학생 ${ns}명, 보호자 ${np}명 번호를 채웠어요 📇`:'새로 채울 번호가 없어요. 이름이 같은지 확인해 주세요');
}
function decodeQP(str){
  str=str.replace(/=\r?\n/g,'');const bytes=[];
  for(let i=0;i<str.length;i++){if(str[i]==='='&&/^[0-9A-Fa-f]{2}$/.test(str.substr(i+1,2))){bytes.push(parseInt(str.substr(i+1,2),16));i+=2}else bytes.push(str.charCodeAt(i))}
  try{return new TextDecoder('utf-8').decode(new Uint8Array(bytes))}catch(e){return str}
}
function parseVcf(text){
  text=text.replace(/=\r?\n/g,'=SOFTBREAK').replace(/\r?\n[ \t]/g,'').replace(/=SOFTBREAK/g,'=\n');
  const out=[];
  text.split(/BEGIN:VCARD/i).slice(1).forEach(card=>{
    let name='',nField='';const tels=[];
    card.split(/\r?\n(?!=)/).forEach(line=>{
      const i=line.indexOf(':');if(i<0)return;
      const key=line.slice(0,i);let val=line.slice(i+1).trim();
      if(/ENCODING=QUOTED-PRINTABLE/i.test(key))val=decodeQP(val);
      const k=key.split(';')[0].toUpperCase().replace(/^ITEM\d+\./,'');
      if(k==='FN')name=val;
      else if(k==='N')nField=val.split(';').slice(0,2).join('').trim();
      else if(k==='TEL')tels.push(val.replace(/^tel:/i,''));
    });
    out.push({name:name||nField,tel:bestTel(tels)});
  });
  return out;
}
function importVcf(inp){
  const f=inp.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{const list=parseVcf(String(rd.result));if(!list.length){toast('연락처를 찾지 못했어요');return}applyContacts(list)};
  rd.readAsText(f,'utf-8');inp.value='';
}
function openBulk(){
  openModal(`<h2>📋 한 번에 등록</h2><p class="muted">한 줄에 한 명씩 "번호 이름 성별" 형식으로 붙여넣어 주세요. 성별을 안 쓰면 남학생으로 등록돼요.<br>엑셀에서 번호·이름 두 칸을 복사해 붙여도 돼요.</p>
    <textarea id="bulk" rows="10" placeholder="1 김미산 여&#10;2 이보라 여&#10;3 박하늘 남"></textarea>
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveBulk()">등록</button></div>`);
}
function saveBulk(){
  let next=Math.max(0,...S.students.map(x=>+x.no||0))+1;let n=0;
  document.getElementById('bulk').value.split('\n').map(l=>l.trim()).filter(Boolean).forEach(l=>{
    const m=l.match(/^(\d+)[\s,\t.]+(.+)$/);
    const no=m?m[1]:String(next);let name=(m?m[2]:l).trim();let gender='남';
    const g=name.match(/^(.+?)[\s,\t]+(남|여)$/);if(g){name=g[1].trim();gender=g[2]}
    if(m)next=Math.max(next,+m[1]+1);else next++;
    S.students.push({id:uid(),no,name,gender,status:'재학',statusDate:'',phone:'',parent:'',memo:''});n++;
  });
  save();toast(n+'명을 등록했어요 🎉');closeModal();
}

/* --- 출결 통계 --- */

/* ===== 날짜별 출결 현황 ===== */
let ABYM=null, ABV=localStorage.getItem('hr_ab_view')||'list';
function abSet(v){ABV=v;localStorage.setItem('hr_ab_view',v);render()}
function abMove(n){const [y,m]=(ABYM||ymOf(today())).split('-').map(Number);const t=new Date(y,m-1+n,1);ABYM=fmt(t).slice(0,7);render()}
function abOpen(d,sid){attDate=d;ATT_FROM_PICKER=false;M={};if(sid&&S.attendance[d]?.[sid])openAtt(sid);else{go('att')}}
function abShort(r){return r.trip?'체':({'결석':'결','지각':'지','조퇴':'조','결과':'과'}[r.kind]||'·')}
function pAttBoard(){
  const ym=ABYM||ymOf(attDate||today());ABYM=ym;
  const [y,mo]=ym.split('-').map(Number);const last=new Date(y,mo,0).getDate();
  const days=[];for(let i=1;i<=last;i++){const d=ym+'-'+String(i).padStart(2,'0');const w=parse(d).getDay();if(w>0&&w<6)days.push(d)}
  const recDays=Object.keys(S.attendance).filter(d=>d.startsWith(ym)&&Object.keys(S.attendance[d]).length).sort();
  const mr=monthRecs(ym);const kc=k=>mr.filter(x=>x.r.kind===k).length;const miss=mr.reduce((a,x)=>a+docsOf(x.r).filter(z=>!z.done).length,0);
  const head=`<div class="card ab-top"><div class="ab-nav"><button onclick="abMove(-1)" aria-label="이전 달">‹</button><b>${kmonth(ym)} 출결 현황</b><button onclick="abMove(1)" aria-label="다음 달">›</button></div>
    <div class="ab-sum">${KINDS.map(k=>`<span><b>${kc(k)}</b>${k}</span>`).join('')}<span class="${miss?'warn':''}"><b>${miss}</b>증빙 미제출</span></div>
    <div class="seg ab-seg"><button class="${ABV==='list'?'on':''}" onclick="abSet('list')">📋 날짜별 목록</button><button class="${ABV==='grid'?'on':''}" onclick="abSet('grid')">📒 출석부 표</button></div></div>`;
  if(ABV==='grid'){
    setTimeout(()=>{const sc=document.querySelector('.ab-scroll'),th=sc&&sc.querySelector('th.td-today');if(sc&&th)sc.scrollLeft=Math.max(0,th.offsetLeft-sc.clientWidth/2)},30);
    const ST=sortedStudents().filter(s=>isActive(s)||mr.some(x=>x.sid===s.id));
    const cell=(s,d)=>{const r=S.attendance[d]?.[s.id];if(!r)return `<td class="${d===today()?'td-today':''}"></td>`;const c=REASONS[r.reason]||REASONS['기타'];const m=docsOf(r).some(z=>!z.done);
      return `<td class="${d===today()?'td-today':''}"><button style="background:${c.bg};color:${c.fg}" onclick="abOpen('${d}','${s.id}')" title="${esc(s.name)} ${esc(r.reason)} ${esc(r.kind)}">${abShort(r)}${m?'<i></i>':''}</button></td>`};
    const tot=s=>mr.filter(x=>x.sid===s.id).length;
    return head+`<div class="card ab-gridc"><div class="ab-legend">${Object.entries(REASONS).map(([k,c])=>`<span style="background:${c.bg};color:${c.fg}">${k}</span>`).join('')}<span class="muted">결·지·조·과 = 결석·지각·조퇴·결과 · 빨간 점 = 증빙 미제출</span></div>
      <div class="ab-scroll"><table class="ab-t"><thead><tr><th class="ab-n">학생</th>${days.map(d=>`<th class="${d===today()?'td-today':''}"><small>${DOW[parse(d).getDay()]}</small>${+d.slice(8)}</th>`).join('')}<th>계</th></tr></thead>
      <tbody>${ST.map(s=>`<tr><th class="ab-n"><small>${esc(s.no||'')}</small> ${esc(s.name)}</th>${days.map(d=>cell(s,d)).join('')}<td class="ab-tot">${tot(s)||''}</td></tr>`).join('')}</tbody></table></div></div>`;
  }
  if(!recDays.length)return head+`<div class="card"><div class="empty" style="padding:20px">${kmonth(ym)}에는 출결 기록이 없어요 💜<br>모두 출석!</div></div>`;
  return head+recDays.slice().reverse().map(d=>{const rec=S.attendance[d];const E=Object.entries(rec).sort((a,b)=>(+(stu(a[0])?.no)||99)-(+(stu(b[0])?.no)||99));
    const ab=E.filter(([,r])=>r.kind==='결석').length;
    return `<div class="card ab-day"><div class="ab-dh" onclick="abOpen('${d}')"><b>${kdate(d)}</b>${d===today()?'<span class="agdd today">오늘</span>':''}<span class="muted">${E.length}명${ab?` · 결석 ${ab}`:''}</span><span class="htt-more">›</span></div>
      <div class="ab-rows">${E.map(([sid,r])=>{const c=REASONS[r.reason]||REASONS['기타'];const ds=docsOf(r);const m=ds.filter(z=>!z.done).length;
        return `<button class="ab-r" onclick="abOpen('${d}','${sid}')"><span class="ab-nm"><small>${esc(stu(sid)?.no||'')}</small>${esc(stu(sid)?.name||'?')}</span><span class="ab-k" style="background:${c.bg};color:${c.fg}">${r.trip?'체험학습':esc(r.reason)+(r.bogeon?'(보건)':'')} ${esc(r.kind)}</span>${r.memo?`<small class="ab-memo">${esc(r.memo)}</small>`:'<span style="flex:1"></span>'}${ds.length?`<span class="ab-doc ${m?'no':'ok'}">${m?'📎 미제출 '+m:'📎 제출'}</span>`:''}</button>`}).join('')}</div></div>`}).join('');
}
function pStats(){
  const all=statYM==='all';
  const dates=Object.keys(S.attendance).filter(d=>all||d.startsWith(statYM));
  const by={};
  dates.forEach(d=>Object.entries(S.attendance[d]).forEach(([sid,r])=>{by[sid]=by[sid]||{};const k=r.reason+(r.bogeon?'(보건)':'')+r.kind;by[sid][k]=(by[sid][k]||0)+1}));
  const rows=sortedStudents().filter(s=>isActive(s)||by[s.id]).map(s=>{
    const c=by[s.id]||{};const keys=Object.keys(c);
    const warn=(c['미인정결석']||0)>0;
    return `<div class="stu" style="${warn?'box-shadow:inset 0 0 0 2px #FFC0C8;background:#FFF6F7':''}"><span class="no">${esc(s.no||'·')}</span>
      <span class="nm">${esc(s.name)} ${statusTag(s)} ${warn?'⚠️':''}${!all&&s.gender==='여'?bogeonBadge(s.id,statYM):''}<br>${keys.length?keys.map(k=>{const rs=Object.keys(REASONS).find(x=>k.startsWith(x));const cc=REASONS[rs];return `<span class="tag" style="background:${cc.bg};color:${cc.fg};margin:3px 3px 0 0">${k} ${c[k]}</span>`}).join(''):`<span class="muted">${all?'개근 중 🌟':'이번 달 개근 🌟'}</span>`}</span></div>`;
  }).join('');
  const ym=all?today().slice(0,7):statYM;
  return `<div class="card"><h3>📊 출결 통계</h3>
    <div class="datenav" style="box-shadow:none;background:var(--p0)"><button class="arr" onclick="statYM=addMonth('${ym}',-1);render()">◀</button><div class="d">${all?'전체 기간':kmonth(statYM)}<small>${all?'모든 달 합계':'매달 1일 새로 집계'}</small></div><button class="arr" onclick="statYM=addMonth('${ym}',1);render()">▶</button></div>
    <div class="chips" style="margin-bottom:12px"><button class="chip ${!all&&statYM===today().slice(0,7)?'on':''}" onclick="statYM=today().slice(0,7);render()">이번 달</button><button class="chip ${all?'on':''}" onclick="statYM='all';render()">전체 기간</button></div>
    ${S.students.length?rows:'<div class="empty">학생을 먼저 등록해 주세요</div>'}
    <p class="muted" style="margin-top:10px">⚠️ 미인정 결석이 있는 학생 · 🩷 여학생 보건 인정 사용(한 달에 결석 1회 또는 지각·조퇴 3회)<br>학교 출결 규정(예: 미인정 지각·조퇴·결과 환산)은 학교 기준을 확인해 주세요.</p>
  </div>`;
}

/* --- 월말 증빙서류 점검 --- */
const MD_OPEN=new Set();
function pMonthDoc(){
  const recs=monthRecs(docYM);const withDocs=recs.filter(x=>docsOf(x.r).length);
  const total=withDocs.reduce((a,x)=>a+docsOf(x.r).length,0);const done=withDocs.reduce((a,x)=>a+docsOf(x.r).filter(y=>y.done).length,0);
  const pct=total?Math.round(done/total*100):100;
  const by={};recs.forEach(x=>{(by[x.sid]=by[x.sid]||[]).push(x)});
  const order=Object.keys(by).sort((a,b)=>(+(stu(a)?.no)||999)-(+(stu(b)?.no)||999));
  const cards=order.map(sid=>{
    const list=by[sid];const need={};
    list.forEach(x=>docsOf(x.r).forEach(d=>{need[d.name]=need[d.name]||{n:0,miss:0};need[d.name].n++;if(!d.done)need[d.name].miss++}));
    const miss=Object.values(need).reduce((a,v)=>a+v.miss,0);
    const op=MD_OPEN.has(sid);
    return `<div class="card mdcard ${op?'open':''}" style="${miss?'box-shadow:inset 0 0 0 2px #FFC0C8,var(--shadow)':''}"><h3 class="mdh" onclick="MD_OPEN.has('${sid}')?MD_OPEN.delete('${sid}'):MD_OPEN.add('${sid}');render()">${esc(sname(sid))} ${miss?`<span class="tag" style="background:#FFC0C8;color:#9B3B4E;font-family:'Gowun Dodum'">미제출 ${miss}</span>`:'<span class="tag" style="background:var(--mint);color:#2F6B57;font-family:\'Gowun Dodum\'">완료</span>'}<span class="tbsum" style="margin-left:auto;font-family:'Gowun Dodum'">${list.length}건</span><span class="tbarrow">▾</span></h3>
      ${op?`
      ${Object.keys(need).length?`<div style="background:var(--p0);border-radius:12px;padding:8px 10px;margin-bottom:8px"><div class="muted">필요한 서류</div>${Object.entries(need).map(([n,v])=>`<div>· ${esc(n)} <b>${v.n}장</b>${v.miss?` <span style="color:#B0476A">(미제출 ${v.miss})</span>`:' ✅'}</div>`).join('')}</div>`:''}
      ${list.map(x=>`<div style="padding:7px 0;border-top:1.5px dashed var(--p2)"><div class="row between"><span>${kdate(x.date)} ${reasonTag(x.r)}</span>${docsOf(x.r).some(d=>!d.done)?`<button class="btn mint sm" onclick="markDoc('${x.date}','${x.sid}',event)">모두 제출</button>`:''}</div>
        ${x.r.memo?`<div class="muted">${esc(x.r.memo)}</div>`:''}
        ${docsOf(x.r).length?docsOf(x.r).map((d,i)=>`<label class="row" style="gap:8px;padding:3px 0"><input type="checkbox" style="width:20px;height:20px" ${d.done?'checked':''} onchange="togDoc('${x.date}','${x.sid}',${i})"> <span style="${d.done?'color:var(--sub);text-decoration:line-through':''}">${esc(d.name)}</span>${d.custom?'<span class="dctag">추가</span>':''}${d.done&&d.date?`<span class="muted" style="font-size:11px">${kdate(d.date,false)}</span>`:''}<button class="dcx" onclick="event.preventDefault();delDoc('${x.date}','${x.sid}',${i})" title="서류 빼기">✕</button></label>`).join(''):'<div class="muted">증빙서류 없음</div>'}${docAddBtn(x.date,x.sid)}</div>`).join('')}`:''}
    </div>`;
  }).join('');
  return `<div class="datenav"><button class="arr" onclick="docYM=addMonth(docYM,-1);render()">◀</button><div class="d">${kmonth(docYM)}<small>월말 증빙서류 점검</small></div><button class="arr" onclick="docYM=addMonth(docYM,1);render()">▶</button></div>
  <div class="card"><h3>📎 ${(+docYM.slice(5))}월 서류 현황</h3>
    ${recs.length?`<div class="row between"><span>제출 ${done} / 필요 ${total}장</span><span class="jua" style="color:var(--p5)">${pct}%</span></div><div class="prog"><i style="width:${pct}%"></i></div>
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn soft sm" style="flex:1" onclick="copyMonthDoc()">📋 목록 복사</button><button class="btn soft sm" style="flex:1" onclick="go('more','settings')">⚙️ 서류 종류 바꾸기</button></div>`:'<div class="empty">이 달에는 출결 기록이 없어요 🌟</div>'}
  </div>${cards}`;
}
function copyMonthDoc(){
  const recs=monthRecs(docYM);const by={};recs.forEach(x=>{(by[x.sid]=by[x.sid]||[]).push(x)});
  let txt=`[${kmonth(docYM)} 출결 증빙서류]\n`;
  Object.keys(by).sort((a,b)=>(+(stu(a)?.no)||999)-(+(stu(b)?.no)||999)).forEach(sid=>{
    txt+=`\n${sname(sid)}\n`;
    by[sid].forEach(x=>{const r=x.r;const miss=docsOf(r).filter(d=>!d.done).map(d=>d.name);
      txt+=`- ${kdate(x.date,false)} ${r.reason}${r.bogeon?'(보건)':''} ${r.kind}${periodText(r)?' ['+periodText(r)+']':''}${r.memo?' ('+r.memo+')':''} : ${docsOf(r).length?(miss.length?'미제출 '+miss.join(', '):'제출 완료'):'서류 없음'}\n`});
  });
  const done=()=>toast('목록을 복사했어요 📋');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,()=>fallbackCopy(txt,done));else fallbackCopy(txt,done);
}
function fallbackCopy(txt,cb){const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');cb()}catch(e){toast('복사하지 못했어요')}ta.remove()}

/* --- 상담 (신청 → 상담 → 기록) --- */
let counselTab='plan';
const C_TIMES=['아침','점심시간','방과후','1교시','2교시','3교시','4교시','5교시','6교시','7교시'];
const C_TOPICS=['진로','학업','교우관계','가정','건강','생활','기타'];
const C_SLOTS=[['조회','☀️'],['1교시','1'],['2교시','2'],['3교시','3'],['4교시','4'],['점심시간','🍚'],['5교시','5'],['6교시','6'],['7교시','7'],['방과후','🌙']];
const C_CATS=[['진로','🧭'],['진학','🎓'],['학업','📚'],['교우관계','🤝'],['가정','🏠'],['건강','🩺'],['정서·마음','💗'],['생활','🌱'],['학교생활','🏫'],['기타','💬']];
function cSlotUI(){const el=document.getElementById('c_slots');if(!el)return;
  el.innerHTML=C_SLOTS.map(([v,ic])=>`<button class="cslot ${M.cslot===v?'on':''} ${/^\d/.test(ic)?'n':''}" onclick="M.cslot=M.cslot==='${v}'?'':'${v}';cSlotUI()"><b>${ic}</b><small>${v==='점심시간'?'점심':v}</small></button>`).join('')}
function cCatUI(){const el=document.getElementById('c_cats');if(!el)return;
  el.innerHTML=C_CATS.map(([v,ic])=>`<button class="ccat ${M.tcats.includes(v)?'on':''}" onclick="const i=M.tcats.indexOf('${v}');if(i>=0)M.tcats.splice(i,1);else M.tcats.push('${v}');cCatUI()"><span>${ic}</span>${v}</button>`).join('')}
function cStatus(c){return c.status||'완료'}
function plannedCounsels(){return (S.counsel||[]).filter(c=>cStatus(c)==='예정').sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')))}
function counselsOn(d){return (S.counsel||[]).filter(c=>c.date===d&&cStatus(c)!=='취소')}
function cDday(c){const n=diff(today(),c.date);return n===0?'오늘':n>0?'D-'+n:Math.abs(n)+'일 지남'}
function counselCard(c){
  const st=cStatus(c);const n=diff(today(),c.date);
  if(st==='예정')return `<div class="ev" style="background:${n<0?'#FFF6F7':n===0?'#FFF7DB':'var(--p0)'}"><span class="bar" style="background:${n<0?'#F5A3A3':'#F2A7C8'}"></span>
    <div style="flex:1" onclick="openCounsel('${c.id}')"><div class="row between"><b>${esc(sname(c.sid))}</b><span class="tag" style="background:${n<0?'#FFC0C8':n===0?'#FFE58F':'var(--p2)'};font-family:Jua">${cDday(c)}</span></div>
      <div class="muted">📅 ${kdate(c.date)}${c.time?' · '+esc(c.time):''}${c.reqDate?' · '+kdate(c.reqDate,false)+' 신청':''}</div>
      ${c.topic?`<div style="margin-top:3px">💭 ${esc(c.topic)}</div>`:''}</div>
    <button class="btn sm" style="align-self:center" onclick="openCounsel('${c.id}','rec')">기록하기</button></div>`;
  return `<div class="ev" style="background:var(--p0)" onclick="openCounsel('${c.id}')"><span class="bar" style="background:${c.followDone||!c.follow?'#CDEFE3':'#F2A7C8'}"></span>
    <div style="flex:1"><div class="row between"><b>${esc(sname(c.sid))}</b><span class="muted">${kdate(c.date,false)}${c.time?' '+esc(c.time):''}</span></div>
    ${c.topic?`<div class="muted">💭 ${esc(c.topic)}</div>`:''}
    <div style="white-space:pre-wrap;margin-top:4px">${esc(c.content||'')}</div>
    ${c.follow?`<div class="muted" style="margin-top:4px">${c.followDone?'✅':'🔔'} 후속: ${esc(c.follow)}</div>`:''}</div></div>`;
}
function pCounsel(){
  const all=(S.counsel||[]).filter(c=>!counselFilter||c.sid===counselFilter);
  const plan=all.filter(c=>cStatus(c)==='예정').sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
  const done=all.filter(c=>cStatus(c)==='완료').sort((a,b)=>b.date.localeCompare(a.date));
  const follow=done.filter(c=>c.follow&&!c.followDone);
  const list=counselTab==='plan'?plan:counselTab==='follow'?follow:done;
  return `<div class="card"><h3>💬 학생 상담</h3>
    <select onchange="counselFilter=this.value;render()"><option value="">전체 학생</option>${sortedStudents().map(s=>`<option value="${s.id}" ${counselFilter===s.id?'selected':''}>${esc(sname(s.id))}</option>`).join('')}</select>
    <div class="chips" style="margin-top:12px">
      <button class="chip ${counselTab==='plan'?'on':''}" onclick="counselTab='plan';render()">📅 예정 ${plan.length}</button>
      <button class="chip ${counselTab==='done'?'on':''}" onclick="counselTab='done';render()">✅ 완료 ${done.length}</button>
      <button class="chip ${counselTab==='follow'?'on':''}" onclick="counselTab='follow';render()">🔔 후속 조치 ${follow.length}</button></div>
    <div style="margin-top:12px">${list.length?list.map(counselCard).join(''):`<div class="empty">${counselTab==='plan'?'예정된 상담이 없어요':counselTab==='follow'?'남은 후속 조치가 없어요 👏':'상담 기록이 없어요'}</div>`}</div>
    <div class="row" style="gap:10px;margin-top:10px"><button class="btn" style="flex:1" onclick="openCounsel(null,'req')">📝 상담 신청 받기</button><button class="btn soft" style="flex:1" onclick="openCounsel(null,'rec')">✏️ 바로 기록</button></div>
  </div>`;
}
function openCounsel(id,mode){
  const c=id?S.counsel.find(x=>x.id===id):{date:today(),reqDate:today(),sid:counselFilter||'',status:mode==='req'?'예정':'완료'};
  const st=cStatus(c);
  if(!mode)mode=st==='예정'?'req':'rec';
  // 예전 기록: 시간·주제 글에서 칸을 찾아 채워요
  let cslot=c.slot||'',tdet=c.tdet??'',tcats=c.tcats?[...c.tcats]:[],tnote=c.tnote??'';
  if(!c.slot&&c.time){const f=C_SLOTS.find(([v])=>c.time.startsWith(v))||(c.time.startsWith('아침')?['조회']:null);if(f){cslot=f[0];tdet=c.time.slice((f[0]==='조회'&&c.time.startsWith('아침'))?2:f[0].length).trim()}else tdet=c.time}
  if(!c.tcats&&c.topic){const parts=c.topic.split(/\s*[,·]\s*/);tcats=parts.filter(x=>C_CATS.some(([v])=>v===x));tnote=parts.filter(x=>!C_CATS.some(([v])=>v===x)).join(', ')}
  M={id:id||null,mode,cslot,tcats};
  const title=!id?(mode==='req'?'📝 상담 신청 받기':'✏️ 상담 기록'):(st==='예정'&&mode==='rec'?'✏️ 상담 내용 기록':st==='예정'?'📅 예정된 상담':'✏️ 상담 기록 수정');
  const recPart=`<div class="cbox"><div class="jua" style="color:var(--p5);margin-bottom:2px">📝 상담 후 기록</div>
    <label class="lb">상담 내용</label><textarea id="c_content" rows="5" placeholder="학생이 이야기한 내용, 선생님의 조언 등">${esc(c.content||'')}</textarea>
    <label class="lb">후속 조치 (선택)</label><input id="c_follow" value="${esc(c.follow||'')}" placeholder="예: 보호자 통화, 2주 후 재상담">
    <label class="row" style="gap:10px;padding:8px 0 0"><input type="checkbox" id="c_fdone" style="width:22px;height:22px" ${c.followDone?'checked':''}> 후속 조치 완료</label></div>`;
  openModal(`${!id&&mode==='req'?addTypeSwitch('counsel'):'<h2>'+title+'</h2>'}
    <label class="lb">학생</label><select id="c_sid" onchange="document.getElementById('c_obox').style.display=this.value==='__x'?'':'none'"><option value="__x" ${String(c.sid||'').startsWith('x:')||!activeStudents().length?'selected':''}>✏️ 기타 (우리 반이 아닌 학생)</option>${sortedStudents().filter(s=>isActive(s)||s.id===c.sid).map((s,i)=>`<option value="${s.id}" ${c.sid===s.id||(!c.sid&&i===0)?'selected':''}>${esc(sname(s.id))}</option>`).join('')}</select>
    <div id="c_obox" style="display:${String(c.sid||'').startsWith('x:')||!activeStudents().length?'':'none'}"><input id="c_oname" value="${esc(String(c.sid||'').startsWith('x:')?c.sid.slice(2):'')}" placeholder="학생 이름·반 (예: 2-3 김하늘)" maxlength="30" style="margin-top:8px"></div>
    <div class="row" style="gap:10px"><div style="flex:1"><label class="lb">상담 날짜</label>${dateField('c_date',c.date)}</div>
      <div style="flex:1"><label class="lb">신청한 날</label>${dateField('c_req',c.reqDate||'',true)}</div></div>
    <label class="lb">🕘 시간 <span style="font-size:11px">(누르면 고르고, 한 번 더 누르면 빼요)</span></label><div class="cslots" id="c_slots"></div>
    <input id="c_tdet" value="${esc(tdet)}" placeholder="상세 시간 (예: 12:40, 4시 10분, 교무실)" style="margin-top:8px">
    <label class="lb">💭 상담 주제 <span style="font-size:11px">(여러 개 고를 수 있어요)</span></label><div class="ccats" id="c_cats"></div>
    <textarea id="c_topic" rows="2" placeholder="추가 내용 (예: 문과·이과 선택 고민, 짝꿍과 다툼)" style="margin-top:8px">${esc(tnote)}</textarea>
    ${mode==='rec'?recPart:`${id?`<button class="btn mint full" style="margin-top:16px" onclick="saveCounsel(false);openCounsel('${id}','rec')">✏️ 상담 끝! 내용 기록하기</button>`:'<p class="muted" style="margin-top:12px">상담이 끝나면 예정 목록에서 \'기록하기\'를 눌러 내용을 적어요.</p>'}`}
    <div class="row" style="margin-top:16px;gap:10px">${id?`<button class="btn warn" onclick="delCounsel('${id}')">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveCounsel(true)">${mode==='rec'?'상담 완료로 저장':'예정으로 저장'}</button></div>`);
  cSlotUI();cCatUI();
}
function saveCounsel(close){
  const date=document.getElementById('c_date').value||today();
  let sid=document.getElementById('c_sid').value;
  if(sid==='__x'){const on=document.getElementById('c_oname').value.trim();if(!on){toast('학생 이름을 적어 주세요');return false}sid='x:'+on}
  const data={sid,date,reqDate:document.getElementById('c_req').value,
    slot:M.cslot||'',tdet:document.getElementById('c_tdet').value.trim(),tcats:[...(M.tcats||[])],tnote:document.getElementById('c_topic').value.trim()};
  data.time=[data.slot,data.tdet].filter(Boolean).join(' ');
  data.topic=[data.tcats.join('·'),data.tnote].filter(Boolean).join(' · ');
  if(M.mode==='rec'){
    const content=document.getElementById('c_content').value.trim();if(!content){toast('상담 내용을 입력해 주세요');return false}
    Object.assign(data,{content,follow:document.getElementById('c_follow').value.trim(),followDone:document.getElementById('c_fdone').checked,status:'완료'});
  }else data.status='예정';
  if(M.id)Object.assign(S.counsel.find(x=>x.id===M.id),data);else{const n={id:uid(),...data};S.counsel.push(n);M.id=n.id}
  save();
  if(close){toast(data.status==='완료'?'상담 기록을 저장했어요 💬':`${kdate(date,false)} 상담을 예정에 넣었어요 📅`);counselTab=data.status==='완료'?'done':'plan';closeModal()}
  return true;
}
function homeCounsel(t){
  t=t||today();const list=plannedCounsels().filter(c=>diff(t,c.date)<=7);
  if(!list.length)return '';
  return `<div class="card"><h3>💬 다가오는 상담 <span class="more" onclick="counselTab='plan';go('more','counsel')">상담 ›</span></h3>${list.map(counselCard).join('')}</div>`;
}
function delCounsel(id){if(!confirm('이 상담 기록을 삭제할까요?'))return;S.counsel=S.counsel.filter(x=>x.id!==id);save();closeModal()}

/* --- 제출물 체크 (쉽게 관리) --- */
let subTab='open', subFilter='all', subMode='done';
function subStat(s){
  s.done=s.done||{};s.ex=s.ex||{};
  const ACT=activeStudents();const ex=ACT.filter(a=>s.ex[a.id]);const tgt=ACT.filter(a=>!s.ex[a.id]);
  const done=tgt.filter(a=>s.done[a.id]);const missing=tgt.filter(a=>!s.done[a.id]);
  return {total:tgt.length,done,missing,ex,pct:tgt.length?Math.round(done.length/tgt.length*100):100};
}
function subDdayTag(s){
  if(!s.due)return '';const n=diff(today(),s.due);
  const bg=n<0?'#FFC0C8':n<=1?'#FFE58F':'var(--p2)';const fg=n<0?'#9B3B4E':n<=1?'#6B5212':'var(--p5)';
  return `<span class="tag" style="background:${bg};color:${fg};font-family:Jua">${n<0?Math.abs(n)+'일 지남':n===0?'오늘 마감':'D-'+n}</span>`;
}
function pSubmit(){
  const all=[...S.submissions].reverse();
  const isDone=s=>s.closed||!subStat(s).missing.length;
  const open=all.filter(s=>!isDone(s)).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
  const done=all.filter(isDone);
  const list=subTab==='open'?open:done;
  return `<div class="seg2"><button class="${subTab==='open'?'on':''}" onclick="subTab='open';render()">📮 걷는 중 ${open.length}</button><button class="${subTab==='done'?'on':''}" onclick="subTab='done';render()">✅ 다 걷음 ${done.length}</button></div>
    ${!activeStudents().length?`<div class="card"><div class="empty">학생 명단을 먼저 등록해 주세요<br><br><button class="btn" onclick="go('more','students')">학생 명단 등록하기</button></div></div>`:''}
    ${list.length?list.map(s=>{const st=subStat(s);
      return `<div class="card subcard ${s.closed?'closed':''}" onclick="openSubmit('${s.id}')">
        <div class="row" style="gap:8px"><b class="jua" style="font-size:17px;color:var(--p5);flex:1">${esc(s.title)}</b>${subDdayTag(s)}<button class="subedit" onclick="event.stopPropagation();editSubmit('${s.id}')">✏️</button></div>
        ${s.memo?`<div class="muted" style="margin-top:2px">${esc(s.memo)}</div>`:''}
        <div class="row between" style="margin-top:8px"><span style="font-size:14px">제출 <b>${st.done.length}</b> / ${st.total}명${st.ex.length?` <span class="muted">· 면제 ${st.ex.length}</span>`:''}</span><span class="jua" style="color:var(--p5)">${st.pct}%</span></div>
        <div class="prog"><i style="width:${st.pct}%"></i></div>
        ${st.missing.length&&!s.closed?`<div class="missing">미제출 ${st.missing.length}명 · ${st.missing.slice(0,6).map(a=>esc(a.name)).join(', ')}${st.missing.length>6?' 외':''}</div>`:s.closed&&st.missing.length?`<div class="muted" style="margin-top:6px">마감함 · 미제출 ${st.missing.length}명</div>`:'<div class="muted" style="margin-top:6px;color:#3C7A66">모두 냈어요 🎉</div>'}
      </div>`}).join(''):`<div class="card"><div class="empty">${subTab==='open'?'걷고 있는 제출물이 없어요':'다 걷은 제출물이 없어요'}</div></div>`}
    <button class="fab" onclick="editSubmit()">＋</button>`;
}
function editSubmit(id,due){
  const s=id?S.submissions.find(x=>x.id===id):{title:'',due:due||'',memo:''};M={id:id||null,back:document.getElementById('modal').classList.contains('show')&&id};
  openModal(`<h2>${id?'✏️ 제출물 수정':'📮 새 제출물'}</h2>
    <label class="lb">제출물 이름</label><input id="sb_title" value="${esc(s.title)}" placeholder="예: 진로희망서, 체험학습 동의서">
    <div class="chips" style="margin-top:6px">${['가정통신문 회신','동의서','진로희망서','과제','설문지'].map(t=>`<button class="chip sm" onclick="document.getElementById('sb_title').value='${t}'">${t}</button>`).join('')}</div>
    <label class="lb">마감일 (선택)</label>${dateField('sb_due',s.due||'',true)}
    <label class="lb">메모 (선택)</label><input id="sb_memo" value="${esc(s.memo||'')}" placeholder="예: 담임에게 직접 제출, 원본 필요">
    <div class="row" style="margin-top:16px;gap:10px">${id?`<button class="btn warn" onclick="delSubmit('${id}')">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="${id?`openSubmit('${id}')`:'closeModal()'}">취소</button><button class="btn" style="flex:2" onclick="saveSubmit()">저장</button></div>`);
  if(!id)setTimeout(()=>document.getElementById('sb_title')?.focus(),80);
}
function saveSubmit(){
  const title=document.getElementById('sb_title').value.trim();if(!title){toast('제출물 이름을 입력해 주세요');return}
  const data={title,due:document.getElementById('sb_due').value,memo:document.getElementById('sb_memo').value.trim()};
  let id=M.id;
  if(id)Object.assign(S.submissions.find(x=>x.id===id),data);
  else{id=uid();S.submissions.push({id,...data,done:{},ex:{},created:today()});subTab='open'}
  save();toast(M.id?'수정했어요 ✏️':'제출물을 만들었어요 📮');openSubmit(id);
}
function openSubmit(id){
  const s=S.submissions.find(x=>x.id===id);if(!s)return;
  const sh=document.getElementById('sheet');const keep=M&&M.id===id&&document.getElementById('modal').classList.contains('show')?[sh.scrollTop,(sh.querySelector('.subgrid2')||{}).scrollTop||0]:null;
  M={id};
  const st=subStat(s);
  const show=activeStudents().filter(a=>subFilter==='all'||(subFilter==='miss'?!s.done[a.id]&&!s.ex[a.id]:s.done[a.id]));
  openModal(`<div class="row" style="gap:8px"><h2 style="flex:1;margin:0">📮 ${esc(s.title)}</h2>${subDdayTag(s)}<button class="subedit" onclick="editSubmit('${id}')">✏️ 수정</button></div>
    ${s.due||s.memo?`<div class="muted" style="margin-top:4px">${s.due?'마감 '+kdate(s.due):''}${s.due&&s.memo?' · ':''}${esc(s.memo||'')}</div>`:''}
    <div class="sumchips" style="margin-top:12px"><div class="statbox" style="background:#E6F7F0"><b style="color:#2F6B57">${st.done.length}</b><span class="muted">제출</span></div><div class="statbox" style="background:#FFF0F2"><b style="color:#B0476A">${st.missing.length}</b><span class="muted">미제출</span></div><div class="statbox"><b>${st.ex.length}</b><span class="muted">면제</span></div></div>
    <div class="prog" style="margin-top:8px"><i style="width:${st.pct}%"></i></div>
    <div class="row" style="gap:8px;margin-top:12px">
      <div class="seg2 small" style="flex:1;margin:0"><button class="${subFilter==='all'?'on':''}" onclick="subFilter='all';openSubmit('${id}')">전체</button><button class="${subFilter==='miss'?'on':''}" onclick="subFilter='miss';openSubmit('${id}')">미제출</button><button class="${subFilter==='done'?'on':''}" onclick="subFilter='done';openSubmit('${id}')">제출</button></div>
      <div class="seg2 small" style="margin:0"><button class="${subMode==='done'?'on':''}" style="padding:8px 10px" onclick="subMode='done';openSubmit('${id}')">✓ 체크</button><button class="${subMode==='ex'?'on':''}" style="padding:8px 10px" onclick="subMode='ex';openSubmit('${id}')">면제</button></div></div>
    <p class="muted" style="font-size:12px;margin:8px 0 0">${subMode==='done'?'이름을 누르면 제출 ↔ 미제출이 바뀌어요':'이름을 누르면 면제(전학·해당 없음 등) ↔ 해제가 바뀌어요'}</p>
    <div class="subgrid2">${show.length?show.map(a=>`<button class="${s.ex[a.id]?'ex':s.done[a.id]?'on':''}" onclick="togSub('${a.id}')"><span class="sn">${esc(a.no||'')}</span>${esc(a.name)}${s.done[a.id]&&!s.ex[a.id]?'<i>✓</i>':''}</button>`).join(''):'<div class="empty" style="grid-column:1/-1">해당 학생이 없어요</div>'}</div>
    ${st.missing.length?`<div class="row" style="gap:8px;margin-top:12px"><button class="btn soft sm" style="flex:1" onclick="subToJong('${id}')">📢 미제출 학생 종례에 안내</button><button class="btn soft sm" style="flex:1" onclick="subCopy('${id}')">📋 미제출 명단 복사</button></div>`:''}
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn soft sm" style="flex:1" onclick="allSub()">전원 제출</button><button class="btn soft sm" style="flex:1" onclick="toggleClose('${id}')">${s.closed?'다시 걷기':'마감하기'}</button></div>
    <button class="btn full" style="margin-top:12px" onclick="closeModal()">완료</button>`);
  if(keep){sh.scrollTop=keep[0];const g=sh.querySelector('.subgrid2');if(g)g.scrollTop=keep[1]}
}
function togSub(sid){
  const s=S.submissions.find(x=>x.id===M.id);s.done=s.done||{};s.ex=s.ex||{};
  if(subMode==='ex'){s.ex[sid]=!s.ex[sid];if(s.ex[sid])delete s.done[sid]}
  else{if(s.ex[sid])delete s.ex[sid];s.done[sid]=!s.done[sid]}
  save();const st=subStat(s);if(!st.missing.length&&subMode==='done')toast('모두 냈어요 🎉');openSubmit(M.id);
}
function allSub(){const s=S.submissions.find(x=>x.id===M.id);activeStudents().forEach(st=>{if(!s.ex||!s.ex[st.id])s.done[st.id]=true});save();openSubmit(M.id)}
function toggleClose(id){const s=S.submissions.find(x=>x.id===id);s.closed=!s.closed;save();toast(s.closed?'마감했어요 · 다 걷음으로 옮겼어요':'다시 걷는 중으로 옮겼어요');openSubmit(id)}
function subToJong(id){
  const s=S.submissions.find(x=>x.id===id);const st=subStat(s);const cl=ensureDay(today());
  cl.jong.push({id:uid(),text:`📮 ${s.title} 미제출 ${st.missing.length}명 확인${s.due?' (마감 '+kdate(s.due,false)+')':''}`,done:false,sids:st.missing.map(a=>a.id)});
  save();toast('오늘 종례 할 일에 넣었어요 (미제출 학생 연결) 🌙');
}
function subCopy(id){
  const s=S.submissions.find(x=>x.id===id);const st=subStat(s);
  const txt=`[${s.title}] 미제출 ${st.missing.length}명${s.due?' · 마감 '+kdate(s.due,false):''}\n${st.missing.map(a=>(a.no?a.no+'번 ':'')+a.name).join(', ')}`;
  const ok=()=>toast('미제출 명단을 복사했어요 📋');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,()=>fallbackCopy(txt,ok));else fallbackCopy(txt,ok);
}
function delSubmit(id){if(!confirm('이 제출물을 삭제할까요?'))return;S.submissions=S.submissions.filter(x=>x.id!==id);save();closeModal()}

/* --- 전달사항 --- */
function pNotice(){
  return `<div class="card"><h3>📢 전달사항 모아두기</h3><p class="muted" style="margin-top:-4px">생각날 때 적어두고, 버튼 하나로 오늘 조회·종례 할 일에 넣어요.</p>
    ${S.notices.length?[...S.notices].reverse().map(n=>`<div style="padding:10px;border-radius:14px;background:var(--p0);margin-bottom:8px">
      <div style="white-space:pre-wrap">${esc(n.text)}</div><div class="muted">${kdate(n.date,false)}${n.sent?' · '+n.sent+'에 추가됨':''}</div>
      <div class="row" style="gap:6px;margin-top:8px"><button class="btn soft sm" onclick="noticeTo('${n.id}','jo')">☀️ 조회에</button><button class="btn soft sm" onclick="noticeTo('${n.id}','jong')">🌙 종례에</button><button class="btn warn sm" style="margin-left:auto" onclick="delNotice('${n.id}')">삭제</button></div></div>`).join(''):'<div class="empty">전달할 내용을 적어 보세요</div>'}
    <label class="lb">새 전달사항</label><textarea id="nt_text" rows="3" placeholder="예: 금요일까지 진로희망서 제출"></textarea>
    <button class="btn full" style="margin-top:10px" onclick="addNotice()">추가</button></div>`;
}
function addNotice(){const t=document.getElementById('nt_text').value.trim();if(!t)return;S.notices.push({id:uid(),text:t,date:today()});save();render()}
function noticeTo(id,key){const n=S.notices.find(x=>x.id===id);const cl=ensureDay(today());cl[key].push({id:uid(),text:'📢 '+n.text,done:false});n.sent=(key==='jo'?'조회':'종례');save();toast(`오늘 ${n.sent} 할 일에 추가했어요`);render()}
function delNotice(id){S.notices=S.notices.filter(x=>x.id!==id);save();render()}

/* --- 1인1역·청소 --- */
/* --- 학급 임원·주번 --- */
function LD(){const D=S.duties;D.leaders=D.leaders||{pres:'',vice:''};D.weekly=D.weekly||{};D.wAuto=D.wAuto||{on:false,start:weekStart(today()),idx:0};return D}
/* 주번 제외: 회장·부회장, '주번 제외'로 표시한 1인1역(청소도구함 당번 등) */
function roleNoWeekly(r){return r.noWeekly!==undefined?r.noWeekly:/청소도구함/.test(r.role||'')}
function weeklyExcluded(){
  const D=LD();const ex={};
  if(D.leaders.pres)ex[D.leaders.pres]='회장';if(D.leaders.vice)ex[D.leaders.vice]='부회장';
  (D.roles||[]).forEach(r=>{if(roleNoWeekly(r))roleSids(r).forEach(x=>{ex[x]=r.role})});
  return ex;
}
function weeklyPool(){const ex=weeklyExcluded();return activeStudents().filter(a=>!ex[a.id])}
function setRoleNoWeekly(id,v){const r=S.duties.roles.find(x=>x.id===id);r.noWeekly=v;save();render()}
function weeklyOf(d){
  const D=LD();const wk=weekStart(d||today());
  if(D.weekly[wk])return D.weekly[wk].filter(Boolean);
  if(D.wAuto.on){const A=weeklyPool();if(!A.length)return [];const n=Math.floor(diff(D.wAuto.start,wk)/7);if(n<0)return [];
    const i=((D.wAuto.idx+n*2)%A.length+A.length)%A.length;return [A[i].id,A[(i+1)%A.length].id].filter((v,j,a)=>a.indexOf(v)===j)}
  return [];
}
function leaderTag(sid){const D=LD();const w=weeklyOf();return (D.leaders.pres===sid?'<span class="tag ldt">👑 회장</span>':'')+(D.leaders.vice===sid?'<span class="tag ldt">🎖️ 부회장</span>':'')+(w.includes(sid)?'<span class="tag ldt wk">📅 주번</span>':'')}
function setLeader(k,v){LD().leaders[k]=v;save();render()}
function setWeekly(i,v){const D=LD();const wk=weekStart(WK_VIEW);const cur=(D.weekly[wk]||weeklyOf(WK_VIEW)).slice(0,2);while(cur.length<2)cur.push('');cur[i]=v;D.weekly[wk]=cur;save();render()}
function clearWeekly(){const D=LD();delete D.weekly[weekStart(WK_VIEW)];save();render()}
let WK_VIEW=today();
function setWAuto(on){const D=LD();D.wAuto.on=on;if(on){const A=weeklyPool();const cur=weeklyOf(WK_VIEW);const i=Math.max(0,A.findIndex(a=>a.id===cur[0]));D.wAuto.start=weekStart(WK_VIEW);D.wAuto.idx=i}save();render()}
function pDuty(){
  const D=S.duties;
  const opts=sel=>`<option value="">— 선택 —</option>`+activeStudents().map(s=>`<option value="${s.id}" ${sel===s.id?'selected':''}>${esc(sname(s.id))}</option>`).join('');
  const L=LD();const wk=weekStart(WK_VIEW);const wl=weeklyOf(WK_VIEW);const manual=!!L.weekly[wk];const EXW=weeklyExcluded();
  const optsW=sel=>`<option value="">— 선택 —</option>`+activeStudents().map(s=>`<option value="${s.id}" ${sel===s.id?'selected':''} ${EXW[s.id]&&sel!==s.id?'disabled':''}>${esc(sname(s.id))}${EXW[s.id]?' · '+esc(EXW[s.id])+'(주번 제외)':''}</option>`).join('');
  const lead=`<div class="card"><h3>👑 학급 임원</h3>
    <table class="t"><tr><td style="width:40%">👑 회장</td><td><select onchange="setLeader('pres',this.value)" style="padding:6px 8px">${opts(L.leaders.pres)}</select></td></tr>
    <tr><td>🎖️ 부회장</td><td><select onchange="setLeader('vice',this.value)" style="padding:6px 8px">${opts(L.leaders.vice)}</select></td></tr></table></div>
  <div class="card"><h3>📅 주번 <span class="more">2명 · 매주 월요일 바뀜</span></h3>
    <div class="datenav" style="box-shadow:none;background:var(--p0);margin-bottom:10px"><button class="arr" onclick="WK_VIEW=addDays(WK_VIEW,-7);render()">◀</button><div class="d">${kdate(wk,false)} ~ ${kdate(addDays(wk,4),false)}<small>${wk===weekStart(today())?'이번 주':wk===weekStart(addDays(today(),7))?'다음 주':'주'}${manual?' · 직접 정함':L.wAuto.on?' · 번호 순서 자동':''}</small></div><button class="arr" onclick="WK_VIEW=addDays(WK_VIEW,7);render()">▶</button></div>
    <table class="t"><tr><td style="width:40%">주번 1</td><td><select onchange="setWeekly(0,this.value)" style="padding:6px 8px">${optsW(wl[0]||'')}</select></td></tr>
    <tr><td>주번 2</td><td><select onchange="setWeekly(1,this.value)" style="padding:6px 8px">${optsW(wl[1]||'')}</select></td></tr></table>
    ${Object.keys(EXW).length?`<div class="muted" style="font-size:12px;margin-top:6px">🚫 주번 안 하는 학생: ${Object.entries(EXW).map(([sid,why])=>esc(stu(sid)?.name||'')+'('+esc(why)+')').join(', ')}</div>`:''}
    ${wl.some(x=>EXW[x])?`<div style="color:#B0476A;font-size:13px;margin-top:4px">⚠️ 이 주 주번에 주번을 안 하는 학생이 있어요</div>`:''}
    <label class="row" style="gap:10px;padding:10px 0 0"><input type="checkbox" style="width:22px;height:22px" ${L.wAuto.on?'checked':''} onchange="setWAuto(this.checked)"> <span>번호 순서대로 2명씩 자동으로 돌리기<br><span class="muted" style="font-size:12px">이 주의 주번 1부터 시작해요 · 회장·부회장·주번 제외 역할은 건너뛰어요 · 직접 고른 주는 그대로 둬요</span></span></label>
    ${manual&&L.wAuto.on?`<button class="btn soft sm" style="margin-top:8px" onclick="clearWeekly()">이 주는 자동 순서로 되돌리기</button>`:''}
  </div>`;
  return lead+`<div class="card"><h3>🙋 1인1역</h3>
    ${D.roles.length?D.roles.map(r=>{const a=roleSids(r);return `<div class="carow"><div style="flex:1;min-width:0"><b>${esc(r.role)}</b>${a.length>1?` <span class="pairtag">${a.length}명</span>`:''}<div class="muted" style="font-size:12.5px">${a.length?a.map(x=>'👤 '+esc(stu(x)?.name||'')).join(' · '):'<span style="color:#B0476A">담당 학생 없음</span>'}</div><label class="nwk"><input type="checkbox" ${roleNoWeekly(r)?'checked':''} onchange="setRoleNoWeekly('${r.id}',this.checked)"> 주번 제외</label></div><button class="btn soft sm" onclick="openRoleStu('${r.id}')">학생 고르기</button><button onclick="delRole('${r.id}')" style="color:#C7BCDD;padding:0 4px">✕</button></div>`}).join(''):'<div class="empty">역할을 추가해 보세요 (예: 칠판 정리, 우유 당번)</div>'}
    <div class="addline"><input id="role_in" placeholder="역할 이름" onkeydown="if(event.key==='Enter'&&!event.isComposing)addRole()"><button class="btn sm" onclick="addRole()">추가</button></div></div>

  <div class="card"><h3>🧹 청소 구역 <span class="more">구역마다 학생을 정해요</span></h3>
    ${CA().length?CA().map(a=>`<div class="carow"><div style="flex:1;min-width:0"><b>${esc(a.name)}</b><div class="muted" style="font-size:12.5px">${(a.sids||[]).length?(a.sids||[]).map(x=>'👤 '+esc(stu(x)?.name||'')).join(' · '):'<span style="color:#B0476A">담당 학생 없음</span>'}</div></div><button class="btn soft sm" onclick="openCleanArea('${a.id}')">학생 고르기</button><button onclick="delCleanArea('${a.id}')" style="color:#C7BCDD;padding:0 4px">✕</button></div>`).join(''):'<div class="empty">청소 구역을 추가해 보세요 (예: 교실 바닥, 칠판, 복도, 분리수거)</div>'}
    <div class="addline"><input id="ca_in" placeholder="청소 구역 이름" onkeydown="if(event.key==='Enter'&&!event.isComposing)addCleanArea()"><button class="btn sm" onclick="addCleanArea()">추가</button></div></div>`;
}
function addRole(){const v=document.getElementById('role_in').value.trim();if(!v)return;S.duties.roles.push({id:uid(),role:v,sid:'',sids:[]});save();render();setTimeout(()=>document.getElementById('role_in')?.focus(),0)}
function setRole(id,sid){const r=S.duties.roles.find(r=>r.id===id);r.sid=sid;r.sids=sid?[sid]:[];save()}
function openRoleStu(id){
  const r=S.duties.roles.find(x=>x.id===id);M={roleid:id,sids:roleSids(r)};
  openModal(`<h2>🙋 ${esc(r.role)}</h2><div class="muted">이 역할을 맡을 학생을 골라요 (여러 명 가능)</div>
    <div class="spick ckp" id="ck_stu">${ckStuButtons()}</div>
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveRoleStu()">저장</button></div>`);
}
function saveRoleStu(){const r=S.duties.roles.find(x=>x.id===M.roleid);r.sids=[...M.sids];r.sid=M.sids[0]||'';save();toast('1인1역 담당을 저장했어요 🙋');closeModal()}
function delRole(id){S.duties.roles=S.duties.roles.filter(r=>r.id!==id);save();render()}
/* --- 청소 구역 (조 없이 학생 직접 지정) --- */
function CA(){const D=S.duties;if(!D.cleanAreas){D.cleanAreas=(D.areas||[]).map(n=>({id:uid(),name:n,sids:[]}))}return D.cleanAreas}
function addCleanArea(){const v=document.getElementById('ca_in').value.trim();if(!v)return;CA().push({id:uid(),name:v,sids:[]});save();render();setTimeout(()=>document.getElementById('ca_in')?.focus(),0)}
function delCleanArea(id){if(!confirm('이 청소 구역을 지울까요?'))return;S.duties.cleanAreas=CA().filter(a=>a.id!==id);save();render()}
function openCleanArea(id){
  const a=CA().find(x=>x.id===id);M={caid:id,sids:[...(a.sids||[])]};
  openModal(`<h2>🧹 ${esc(a.name)}</h2><div class="muted">담당 학생을 골라요 (여러 명)</div>
    <div class="spick ckp" id="ck_stu">${ckStuButtons()}</div>
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveCleanArea()">저장</button></div>`);
}
function saveCleanArea(){const a=CA().find(x=>x.id===M.caid);a.sids=M.sids;save();toast('청소 담당을 저장했어요 🧹');closeModal()}
function cleanRoles(){return CA().filter(a=>(a.sids||[]).length).map(a=>({id:'cl_'+a.id,role:'🧹 '+a.name,sid:a.sids[0],sids:a.sids.length>1?a.sids:null}))}
function saveDuty(){
  S.duties.areas=document.getElementById('d_areas').value.split('\n').map(s=>s.trim()).filter(Boolean);
  S.duties.groups=document.getElementById('d_groups').value.split('\n').map(s=>s.trim()).filter(Boolean).map(l=>{const i=l.indexOf(':');return i>0?{name:l.slice(0,i).trim(),members:l.slice(i+1).trim()}:{name:l,members:''}});
  S.duties.startDate=weekStart(today());save();toast('청소 당번을 저장했어요 🧹');render();
}

/* --- 시간표 --- */
let ttDate=today(), ttView='day';
const WD=['월','화','수','목','금'];
function TT(){const t=S.timetable;t.cls=t.cls||{};t.my=t.my||{};t.swaps=t.swaps||[];t.times=t.times||[];t.periods=t.periods||7;if(!t.dayP){t.dayP={1:6,2:7,3:7,4:7,5:6};if(t.periods<7)t.periods=7}return t}
/* 요일별 교시 수: 월·금 6교시, 화·수·목 7교시 */
function periodsOf(dow){const t=TT();return (dow>=1&&dow<=5&&t.dayP&&t.dayP[dow])||t.periods}
function setDayP(dow,n){const t=TT();t.dayP[dow]=n;if(n>t.periods)t.periods=n;save();render()}
function baseCell(which,dow,p){return ((TT()[which][dow])||[])[p-1]||''}

/* ===== 단축수업: 날짜·요일별 교시 시간 바꾸기 ===== */
const SHORT_DEF={v:2,dates:['2026-12-30','2026-12-31'],on:false,start:'2026-12-30',end:'',dows:[2,3,4],times:['08:30-08:55','09:05-09:30','09:40-10:05','10:15-10:40','10:50-11:15','11:25-11:50','12:00-12:25'],lunch:'12:25-13:25',jong:'13:25'};
function SHORT(){const t=TT();if(!t.short)t.short=JSON.parse(JSON.stringify(SHORT_DEF));const x=t.short;if(!x.sets){x.sets={7:{times:x.times||SHORT_DEF.times,lunch:x.lunch||SHORT_DEF.lunch,jong:x.jong||SHORT_DEF.jong},6:{times:['08:30-09:05','09:15-09:50','10:00-10:35','10:45-11:20','11:30-12:05','12:15-12:50'],lunch:'12:50-13:50',jong:'13:50'}}}if(x.v!==2){x.v=2;x.dates=x.on?['2026-12-30','2026-12-31']:[];x.on=false}x.dates=x.dates||[];return x}
function shortSetFor(d){const x=SHORT();const n=(TT().dayN&&TT().dayN[d])||periodsOf(parse(d).getDay());return n<=6?x.sets[6]:x.sets[7]}
function shortOn(d){const x=SHORT();if(!d)return null;let on=x.dates.includes(d);if(!on&&x.on&&d>=x.start&&(!x.end||d<=x.end)&&x.dows.includes(parse(d).getDay()))on=true;return on?shortSetFor(d):null}
function shortToggle(d){const x=SHORT();const i=x.dates.indexOf(d);const on=!!shortOn(d);
  if(on&&i<0){toast('이 날은 아래 기간 설정으로 단축수업이에요. 더보기 → 교시 설정에서 바꿔요');return}
  if(i<0){x.dates.push(d);x.dates.sort();toast(`${kdate(d,false)} 단축수업으로 바꿨어요 ⏱️`)}else{x.dates.splice(i,1);toast(`${kdate(d,false)} 원래 시간표로 돌렸어요`)}
  save();render()}
function shortBtn(d){const w=parse(d).getDay();if(w<1||w>5)return '';const on=!!shortOn(d);return `<button class="sh-btn ${on?'on':''}" onclick="event.stopPropagation();shortToggle('${d}')">⏱️ ${on?'단축수업 중':'단축수업'}</button>`}
function timesOn(d){const sh=shortOn(d);return sh?sh.times:TT().times}
let SHK=7;
function shortCard(){const X=SHORT();const x=X.sets[SHK];
  const up=X.dates.filter(d=>d>=today());
  return `<div class="card"><h3 style="margin:0">⏱️ 단축수업</h3>
    <p class="muted" style="font-size:12.5px;margin:4px 0 8px">홈 시간표나 달력 날짜 창의 <b>⏱️ 단축수업</b> 버튼을 누르면 그날만 아래 시간으로 바뀌어요</p>
    <div class="chips">${up.length?up.map(d=>`<button class="chip on" onclick="shortToggle('${d}')">${kdate(d,false)} ✕</button>`).join(''):'<span class="muted" style="font-size:12.5px">지정한 날이 없어요</span>'}<button class="chip" onclick="pickDate(today(),v=>{if(!SHORT().dates.includes(v))shortToggle(v)})">＋ 날짜 지정</button></div>
    <div class="row between" style="margin-top:12px"><b style="font-size:13.5px;color:var(--p5)">기간·요일로 자동 적용</b><label class="nfsw"><input type="checkbox" ${X.on?'checked':''} onchange="SHORT().on=this.checked;save();render()"><span></span></label></div>
    <div class="row" style="gap:6px"><input type="date" value="${X.start}" onchange="SHORT().start=this.value;save();render()" style="flex:1;min-width:0"><span>~</span><input type="date" value="${X.end}" onchange="SHORT().end=this.value;save();render()" style="flex:1;min-width:0"></div>
    <div class="muted" style="font-size:11.5px;margin-top:2px">끝나는 날을 비워 두면 끌 때까지 계속 적용돼요</div>
    <div class="chips" style="margin-top:8px">${WD.map((w,i)=>`<button class="chip ${X.dows.includes(i+1)?'on':''}" onclick="const a=SHORT().dows;const k=a.indexOf(${i+1});k<0?a.push(${i+1}):a.splice(k,1);save();render()">${w}</button>`).join('')}</div>
    <div class="seg ab-seg" style="margin-top:12px"><button class="${SHK===7?'on':''}" onclick="SHK=7;render()">7교시 · 25분 (화수목)</button><button class="${SHK===6?'on':''}" onclick="SHK=6;render()">6교시 · 35분 (월금)</button></div>
    <div class="muted" style="font-size:11.5px;margin-top:4px">그날 교시 수에 맞춰 자동으로 골라요 — 화요일에 금요일 시간표로 바꾸면 6교시 단축 시간이 적용돼요</div>
    ${x.times.map((v,i)=>`<div class="row" style="margin-top:6px"><span class="jua" style="width:48px;color:var(--p5)">${i+1}교시</span><input class="stime" data-i="${i}" value="${esc(v)}" placeholder="08:30-08:55" style="flex:1"></div>`).join('')}
    <div class="row" style="margin-top:6px"><span class="jua" style="width:48px;color:var(--p5)">점심</span><input id="st_lunch" value="${esc(x.lunch)}" style="flex:1"></div>
    <div class="row" style="margin-top:6px"><span class="jua" style="width:48px;color:var(--p5)">종례</span><input id="st_jong" value="${esc(x.jong)}" style="flex:1"></div>
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn soft sm" onclick="SHORT().sets[SHK].times.push('');save();render()">＋ 교시</button>${x.times.length>1?`<button class="btn soft sm" onclick="SHORT().sets[SHK].times.pop();save();render()">－ 교시</button>`:''}<button class="btn sm" style="flex:1" onclick="saveShort()">저장</button></div></div>`}
function saveShort(){const x=SHORT().sets[SHK];x.times=[...document.querySelectorAll('.stime')].map(e=>e.value.trim());x.lunch=document.getElementById('st_lunch').value.trim();x.jong=document.getElementById('st_jong').value.trim();save();toast('단축수업 시간을 저장했어요 ⏱️');render()}
function swapsOn(d){return TT().swaps.filter(w=>w.date===d)}
function dayRows(d){
  const t=TT();const dow=parse(d).getDay();const rows=[];
  for(let p=1;p<=((t.dayN&&t.dayN[d])||periodsOf(dow));p++){
    const r={p,time:timesOn(d)[p-1]||''};
    ['cls','my'].forEach(w=>{const base=(dow>=1&&dow<=5)?baseCell(w,dow,p):'';const sw=t.swaps.find(x=>x.date===d&&x.which===w&&x.period===p);r[w]={base,now:sw?sw.text:base,sw}});
    rows.push(r);
  }
  return rows;
}
/* 지금이 조회 시간인지 종례 시간인지: 교시 시간이 있으면 그걸로, 없으면 07:00~08:50 조회 / 15:00~18:00 종례 */
function hm(str){const m=String(str||'').match(/(\d{1,2}):(\d{2})/g);return m?m.map(x=>{const [h,mm]=x.split(':');return +h*60+ +mm}):null}
const PH_JO=[450,500],PH_JONG=[930,1020];
function chkPhase(){
  const n=new Date();if(fmt(n)!==baseDay())return null;
  const m=n.getHours()*60+n.getMinutes();const t=TT();
  const first=hm(t.times[0]);let lastEnd=null;for(let i=t.periods-1;i>=0;i--){const x=hm(t.times[i]);if(x&&x[1]){lastEnd=x[1];break}}
  // 조회 07:30~08:20 · 종례 15:30~17:00
  if(m>=PH_JO[0]&&m<PH_JO[1])return 'jo';
  {const sh=shortOn(fmt(n));const j=sh&&t2m(sh.jong);if(j!=null){if(m>=j&&m<j+60)return 'jong';return null}}
  if(m>=PH_JONG[0]&&m<PH_JONG[1])return 'jong';
  return null;
}
/* 홈 조·종례 카드: 조회 시간엔 조회, 종례 시간엔 종례, 그 밖엔 오전 조회·오후 종례 */
let HC_TAB=null;
/* --- ⏰ 조회 지각생 빠르게 체크 --- */
/* ========== ⏰ 조회 지각 (간단) ==========
   조회에 늦은 학생을 고르기만 하면 돼요. 청소를 하면 '청소 완료'로 클리어돼요.
   출결(나이스) 기록과는 따로예요. 공식 지각은 출결 탭에서 입력해요. */
function JL(){S.joLate=S.joLate||{};return S.joLate}
function lateList(d){return Object.entries(JL()[d]||{})}
function cleanQueue(){
  const out=[];Object.keys(JL()).sort().forEach(d=>{if(d>today())return;Object.entries(JL()[d]).forEach(([sid,r])=>{if(!r.cleaned&&stu(sid)&&isActive(stu(sid)))out.push({d,sid,r})})});
  return out;
}
function cleanCard(){
  const q=cleanQueue();if(!q.length)return '';
  const by={};q.forEach(x=>{(by[x.sid]=by[x.sid]||[]).push(x)});
  const ids=Object.keys(by).sort((a,b)=>(+(stu(a)?.no)||99)-(+(stu(b)?.no)||99));
  return `<div class="card cleanq"><h3>🧹 조회 지각 · 청소 대기 <span class="tbsum" style="font-family:'Gowun Dodum'">${ids.length}명</span></h3>
    <p class="muted" style="margin:-4px 0 6px;font-size:12px">청소를 시키면 <b>🧹 청소</b>를 눌러 어떤 청소였는지 적고 클리어해요</p>
    ${ids.map(sid=>{const L=by[sid];return `<div class="cqrow"><span class="rn"><b>${esc(sname(sid))}</b><small>${L.map(x=>kdate(x.d,false).replace('월 ','/').replace('일','')).join(' · ')}${L.length>1?` · <b style="color:#B0476A">${L.length}번</b>`:''}</small></span><button class="btn sm cqbtn" onclick="openCleanClear(['${sid}'])">🧹 청소</button></div>`}).join('')}
    ${ids.length>1?`<button class="btn full cqall" style="margin-top:10px" onclick="openCleanClear(${JSON.stringify(ids).replace(/"/g,"'")})">🧹 ${ids.length}명 한 번에 청소 · 클리어</button>`:''}
  </div>`;
}
/* 청소 시키고 클리어: 어떤 청소였는지 기록 */
function openCleanClear(sids){
  const qids=[...new Set(cleanQueue().map(x=>x.sid))];M={cc:[...sids]};
  const tasks=[...new Set(['교실 바닥','칠판','복도','분리수거','창문·창틀','신발장','화장실',...CA().map(a=>a.name)])];
  openModal(`<h2>🧹 어떤 청소를 시켰나요?</h2><div class="muted">기록하면 조회 지각이 클리어돼요</div>
    <label class="lb">청소 내용</label><input id="cc_text" placeholder="예: 복도 쓸기, 분리수거">
    <div class="chips" style="margin-top:6px">${tasks.map(t=>`<button class="chip sm" onclick="const e=document.getElementById('cc_text');e.value=e.value?e.value+', ${t}':'${t}'">${esc(t)}</button>`).join('')}</div>
    <label class="lb">청소한 학생 <span style="font-size:11px">(누르면 빼거나 넣어요)</span></label>
    <div class="spick ckp" id="cc_stu">${ccButtons(qids)}</div>
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveCleanClear()">🧹 클리어</button></div>`);
  setTimeout(()=>document.getElementById('cc_text')?.focus(),80);
}
function ccButtons(qids){return qids.map(id=>{const n=cleanQueue().filter(x=>x.sid===id).length;return `<button class="${M.cc.includes(id)?'pick':''}" onclick="ccTog('${id}')"><span class="sn">${esc(stu(id)?.no||'')}</span><b>${esc(stu(id)?.name||'')}</b><small>${n>1?n+'번':''}</small></button>`}).join('')}
function ccTog(id){const i=M.cc.indexOf(id);if(i>=0)M.cc.splice(i,1);else M.cc.push(id);document.getElementById('cc_stu').innerHTML=ccButtons([...new Set(cleanQueue().map(x=>x.sid))])}
function saveCleanClear(){
  const task=document.getElementById('cc_text').value.trim();
  if(!task){toast('어떤 청소를 시켰는지 적어 주세요');return}
  if(!M.cc.length){toast('청소한 학생을 골라 주세요');return}
  let n=0;cleanQueue().forEach(x=>{if(M.cc.includes(x.sid)){x.r.cleaned=today();x.r.cleanTask=task;n++}});
  save();toast(`${M.cc.length}명 클리어 · ${task} 🧹`);closeModal();
}
function markCleaned(sid,ev){
  const q=cleanQueue().filter(x=>x.sid===sid);const n=q.length;
  if(n>1&&!confirm(`${stu(sid)?.name} 조회 지각 ${n}번을 모두 클리어할까요?\n[취소]를 누르면 가장 오래된 1번만 클리어해요.`)){q[0].r.cleaned=today()}
  else q.forEach(x=>x.r.cleaned=today());
  save();if(ev)celebrate(ev.clientX,ev.clientY);toast(`${stu(sid)?.name} 청소 완료 · 클리어 🧹`);render();
}
function lateBar(d){
  const L=lateList(d);
  return `<div class="latebar"><button class="btn sm latebtn" onclick="openLateCheck('${d}')">⏰ 조회 지각</button>
    <span class="latesum">${L.length?`<b>${L.length}</b>명 · ${L.map(([sid,r])=>esc(stu(sid)?.name||'')+(r.cleaned?` ✓${r.cleanTask?'('+esc(r.cleanTask)+')':''}`:'')).join(', ')}`:'<span class="muted">조회 지각한 학생을 골라요</span>'}</span></div>`;
}
function openLateCheck(d){
  M={lateDate:d};const day=JL()[d]||{};const att=S.attendance[d]||{};
  openModal(`<h2>⏰ 조회 지각</h2><div class="muted">${kdate(d)} · 늦은 학생을 눌러요 (다시 누르면 취소)</div>
    <div class="spick" style="grid-template-columns:repeat(4,minmax(0,1fr))">${activeStudents().map(a=>{const r=day[a.id];const abs=att[a.id]&&att[a.id].kind==='결석';
      return `<button class="${r?'late':abs?'other':''}" ${abs?'disabled':''} onclick="toggleLate('${a.id}')"><span class="sn">${esc(a.no||'')}</span><b>${esc(a.name)}</b><small>${r?(r.cleaned?'🧹 '+esc(r.cleanTask||'클리어'):'⏰ 지각'):abs?'결석':''}</small></button>`}).join('')}</div>
    <button class="btn full" style="margin-top:12px" onclick="closeModal()">완료 (${lateList(d).length}명)</button>`);
}
function toggleLate(sid){
  const d=M.lateDate;const day=JL()[d]=JL()[d]||{};
  if(day[sid]){if(day[sid].cleaned&&!confirm('이미 청소로 클리어한 기록이에요. 지울까요?'))return;delete day[sid];if(!Object.keys(day).length)delete JL()[d]}
  else day[sid]={at:new Date().toTimeString().slice(0,5)};
  save();openLateCheck(d);
}
/* 🕘 홈 맨 위: 지금 우리반 시간표 */
function splitSubj(x){const m=String(x||'').match(/^(.*?)\s*(\S+T)$/);return m?[m[1],m[2]]:[String(x||''),'']}

/* ===== 시험 기간: 시간표 대신 오늘 시험 ===== */
const EXAM_COLS=[['1학년','메이커창작'],['1학년','컴퓨터미디어'],['1학년','인공지능'],['1학년','웹툰디자인'],['2학년','메이커창작'],['2학년','컴퓨터미디어'],['2학년','인공지능'],['2학년','웹툰디자인'],['3학년','메이커창작'],['3학년','컴퓨터특허'],['3학년','인공지능'],['3학년','시각디자인']];
const EXAM_PRESET={title:'2학기 기말고사',start:'2026-12-21',end:'2026-12-24',times:{1:['08:35','08:40','09:30'],2:['09:45','09:50','10:40']},
  days:{'2026-12-21':{1:['공통국어2','공통국어2','공통국어2','공통국어2','영어Ⅰ','영어Ⅰ','영어Ⅰ','영어Ⅰ'],2:['통합사회2','통합사회2','통합사회2','통합사회2']},
  '2026-12-22':{1:['공통영어1','공통영어1','공통영어1','공통영어1','독서와 작문','독서와 작문','독서와 작문','독서와 작문'],2:['','','','','','','기하','']},
  '2026-12-23':{1:['공통수학2','공통수학2','공통수학2','공통수학2','한국사2','한국사2','한국사2','한국사2'],2:['','','인공지능 수학','','성공적인 직업생활','성공적인 직업생활','성공적인 직업생활','성공적인 직업생활']},
  '2026-12-24':{1:['통합과학2','통합과학2','통합과학2','통합과학2','통합과학2','통합과학2','통합과학2','통합과학2'],2:['','','','','미적분1','미적분1','미적분1','미적분1']}}};
function examApplyPreset(ci){const P=EXAM_PRESET;const days={};
  Object.entries(P.days).forEach(([d,o])=>{days[d]=Object.entries(o).map(([pp,arr])=>({p:+pp,pre:P.times[pp][0],start:P.times[pp][1],end:P.times[pp][2],subj:arr[ci]||''})).filter(x=>x.subj)});
  S.exam={title:P.title,start:P.start,end:P.end,cls:EXAM_COLS[ci].join(' '),days};save();toast('시험 시간표를 넣었어요 📝');openExam()}
function examDay(d){const x=S.exam;if(!x||!x.start||d<x.start||d>(x.end||x.start))return null;const w=parse(d).getDay();if(w<1||w>5)return null;return x.days?.[d]||[]}
function examNth(d){const x=S.exam;return {k:schoolDays(x.start,d),n:schoolDays(x.start,x.end||x.start)}}
function examState(d){const L=(examDay(d)||[]).slice().sort((a,b)=>a.p-b.p);const isT=d===today();const n=new Date();const m=n.getHours()*60+n.getMinutes();
  let cur=null,next=null;if(isT)L.forEach(e=>{const a=t2m(e.start),b=t2m(e.end),pr=t2m(e.pre||e.start);if(a!=null&&b!=null&&m>=(pr??a)&&m<b&&!cur)cur=e;else if(a!=null&&m<(pr??a)&&!next)next=e});
  const done=isT&&L.length&&L.every(e=>{const b=t2m(e.end);return b!=null&&m>=b});return {L,cur,next,done,m}}
function homeExam(t){const st=examState(t);const {k,n}=examNth(t);const x=S.exam;
  const head=st.cur?`<span class="htt-live">● 시험 중</span><b>${st.cur.p}교시 ${esc(st.cur.subj)}</b><small class="htt-end">~${esc(st.cur.end)}</small>`:st.next?`<span class="htt-live soft">다음 시험</span><b>${st.next.p}교시 ${esc(st.next.subj)}</b><small class="htt-end">예비령 ${esc(st.next.pre||st.next.start)}</small>`:st.done?`<span class="htt-live soft">오늘 시험 끝</span><b>모두 수고했어요 💜</b>`:`<b>${t===today()?'오늘':dayWord(t)} 시험</b>`;
  return `<div class="card htt exm" onclick="openExam()"><div class="htt-h"><span class="exm-tag">📝 ${esc(x.title||'시험')} ${k}일차/${n}일</span><span class="htt-more">›</span></div><div class="htt-h" style="margin-top:4px">${head}</div>
    ${st.L.length?`<div class="exm-list">${st.L.map(e=>{const past=t===today()&&t2m(e.end)!=null&&st.m>=t2m(e.end);return `<div class="exm-r ${st.cur===e?'now':''} ${past?'past':''}"><span class="exm-p">${e.p}교시</span><b>${esc(e.subj)}</b><small>${esc(e.start)}~${esc(e.end)}${e.pre?` · 예비령 ${esc(e.pre)}`:''}</small></div>`}).join('')}</div>`:'<div class="si-none" style="margin-top:6px">오늘은 우리 반 시험이 없어요</div>'}</div>`}
function openExam(){const x=S.exam;
  if(!x){openModal(`<h2>📝 시험 시간표</h2><p class="muted" style="margin-top:-4px">2026학년도 2학기 기말고사 (12/21~12/24) 시간표가 준비돼 있어요.<br>우리 반 학년·학과를 골라 주세요.</p>
    ${['1학년','2학년','3학년'].map(g=>`<div class="exm-g"><b>${g}</b><div class="chips">${EXAM_COLS.map((c,i)=>c[0]===g?`<button class="chip" onclick="examApplyPreset(${i})">${c[1]}</button>`:'').join('')}</div></div>`).join('')}
    <button class="btn soft full" style="margin-top:12px" onclick="examNew()">직접 입력할게요</button><button class="btn full" style="margin-top:8px" onclick="closeModal()">닫기</button>`);return}
  const ds=Object.keys(x.days||{}).sort();
  openModal(`<h2>📝 ${esc(x.title)}</h2><p class="muted" style="margin-top:-4px">${esc(x.cls||'')} · ${kdate(x.start,false)} ~ ${kdate(x.end,false)} · 이 기간엔 홈·위젯에 시간표 대신 시험이 나와요</p>
    <div class="row" style="gap:8px"><input id="ex_title" value="${esc(x.title)}" placeholder="시험 이름" style="flex:1"></div>
    <div class="row" style="gap:8px;margin-top:6px"><input type="date" id="ex_s" value="${x.start}" style="flex:1"><span>~</span><input type="date" id="ex_e" value="${x.end}" style="flex:1"></div>
    ${ds.map(d=>`<div class="exm-ed"><div class="exm-edh">${kdate(d)}</div>${(x.days[d]||[]).map((e,i)=>`<div class="exm-edr"><span>${e.p}교시</span><input data-d="${d}" data-i="${i}" data-f="subj" value="${esc(e.subj)}" placeholder="과목"><input data-d="${d}" data-i="${i}" data-f="start" value="${esc(e.start)}" style="width:62px"><b>~</b><input data-d="${d}" data-i="${i}" data-f="end" value="${esc(e.end)}" style="width:62px"><button class="x" onclick="examDelRow('${d}',${i})">✕</button></div>`).join('')}<button class="btn soft sm" onclick="examAddRow('${d}')">＋ 교시 추가</button></div>`).join('')}
    <button class="btn soft sm" style="margin-top:8px" onclick="examAddDay()">＋ 시험 날짜 추가</button>
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn soft" style="flex:1" onclick="examDel()">🗑️ 시험 지우기</button><button class="btn" style="flex:2" onclick="examSave()">저장</button></div>`)}
function examCollect(){const x=S.exam;x.title=document.getElementById('ex_title').value.trim()||'시험';x.start=document.getElementById('ex_s').value||x.start;x.end=document.getElementById('ex_e').value||x.start;
  document.querySelectorAll('.exm-edr input').forEach(el=>{const r=x.days[el.dataset.d]?.[+el.dataset.i];if(r)r[el.dataset.f]=el.value.trim()})}
function examSave(){examCollect();Object.keys(S.exam.days).forEach(d=>S.exam.days[d]=S.exam.days[d].filter(e=>e.subj));save();closeModal();toast('저장했어요 📝')}
function examAddRow(d){examCollect();const L=S.exam.days[d];const p=(L.reduce((a,e)=>Math.max(a,e.p),0))+1;const T=EXAM_PRESET.times[p]||['','',''];L.push({p,pre:T[0],start:T[1],end:T[2],subj:''});openExam()}
function examDelRow(d,i){examCollect();S.exam.days[d].splice(i,1);openExam()}
function examAddDay(){examCollect();pickDate(S.exam.end||today(),v=>{if(!S.exam.days[v])S.exam.days[v]=[];if(v>S.exam.end)S.exam.end=v;if(v<S.exam.start)S.exam.start=v;openExam()})}
function examNew(){S.exam={title:'시험',start:today(),end:today(),cls:'',days:{[today()]:[]}};openExam()}
function examDel(){if(!confirm('시험 시간표를 지울까요? 홈과 위젯에 다시 시간표가 나와요.'))return;delete S.exam;save();closeModal();toast('지웠어요')}
function homeTT(t){
  if(holOn(t))return `<div class="card htt"><div class="htt-h"><b>🌴 ${t===today()?'오늘':dayWord(t)}은 ${esc(holOn(t))}</b><span class="muted" style="margin-left:6px;font-size:13px">쉬는 날이에요</span></div></div>`;
  if(S.exam&&examDay(t))return homeExam(t);
  if(!S.exam&&t>=EXAM_PRESET.start&&t<=EXAM_PRESET.end&&!localStorage.getItem('hr_exam_skip'))return `<div class="card htt exm" onclick="openExam()"><div class="htt-h"><span class="exm-tag">📝 기말고사 기간이에요</span><span class="htt-more">›</span></div><div class="htt-h" style="margin-top:4px"><b>우리 반 시험 시간표를 넣어 주세요</b></div><div class="muted" style="font-size:12.5px;margin-top:4px">학년·학과만 고르면 시간표 대신 오늘 시험이 보여요</div></div>`;
  const dow=parse(t).getDay();if(dow<1||dow>5)return '';
  const rows=dayRows(t);if(!rows.some(r=>r.cls.now))return '';
  const isT=t===today();const cp=isT?curPeriod(t):0;const n=new Date();const m=n.getHours()*60+n.getMinutes();
  const st=i=>{const x=hm(rows[i].time);return x?x[0]:null};const en=i=>{const x=hm(rows[i].time);return x&&x[1]?x[1]:null};
  let head='';
  const shT=shortOn(t);
  if(!isT||!rows.some((r,i)=>st(i)!=null))head=`<b>${isT?'오늘':dayWord(t)} 시간표</b>`;
  else if(cp){const [a,b]=splitSubj(rows[cp-1].cls.now);head=`<span class="htt-live">● ${cp}교시</span><b>${esc(a||'수업 없음')}</b>${b?`<small>${esc(b)}</small>`:''}${en(cp-1)!=null?`<small class="htt-end">~${m2t(en(cp-1))}</small>`:''}`}
  else{let nx=-1;for(let i=0;i<rows.length;i++){if(st(i)!=null&&st(i)>m&&rows[i].cls.now){nx=i;break}}
    if(nx>=0){const [a]=splitSubj(rows[nx].cls.now);const lunch=!shT&&nx===4&&m>=(en(3)||0);head=`<span class="htt-live soft">${m<(st(0)||0)?'수업 전':lunch?'🍚 점심시간':'쉬는 시간'}</span><b>다음 ${nx+1}교시 ${esc(a)}</b><small class="htt-end">${m2t(st(nx))}</small>`}
    else head=`<span class="htt-live soft">오늘 수업 끝</span><b>수고하셨어요 💜</b>`}
  return `<div class="card htt" onclick="openTTSheet('${t}')">
    <div class="htt-h">${head}<span style="margin-left:auto"></span>${shortBtn(t)}<span class="htt-more" style="margin-left:4px">›</span></div>
    <div class="htt-g" style="grid-template-columns:repeat(${rows.length},minmax(0,1fr))">${rows.map((r,i)=>{const [a,b]=splitSubj(r.cls.now);const past=isT&&en(i)!=null&&en(i)<=m;
      return `<div class="htt-c ${cp===r.p?'now':''} ${past?'past':''} ${r.cls.sw?'sw':''}"><small>${r.p}</small><b>${esc(a||'-')}</b>${b?`<i>${esc(b.replace(/T$/,''))}</i>`:''}</div>`}).join('')}</div>
  </div>`;
}
/* ========== 🏠 홈 (출결 요약 · 조·종례 · 오늘 업무) ========== */
function inClassTime(){
  const n=new Date();if(fmt(n)!==baseDay())return false;const m=n.getHours()*60+n.getMinutes();const t={times:timesOn(fmt(n)),periods:timesOn(fmt(n)).length||TT().periods};
  const first=hm(t.times[0]);let lastEnd=null;for(let i=t.periods-1;i>=0;i--){const x=hm(t.times[i]);if(x&&x[1]){lastEnd=x[1];break}}
  const a=first?first[0]:530,b=lastEnd?lastEnd-10:900;return m>=a&&m<b;
}
function homeAttSum(t){
  const ACT=activeStudents();const W=dayWord(t);
  if(!ACT.length)return `<div class="card hatt2" onclick="go('att')"><b>📒 출결</b><span class="muted">학생 탭에서 학생을 먼저 등록해 주세요</span></div>`;
  const att=Object.entries(S.attendance[t]||{}).sort((a,b)=>(+(stu(a[0])?.no)||99)-(+(stu(b[0])?.no)||99));
  const absN=att.filter(([,r])=>r.kind==='결석').length;
  const kinds=KINDS.map(k=>[k,att.filter(([,r])=>r.kind===k).length]).filter(x=>x[1]);
  return `<div class="card hatt2">
    <div class="ha2-top" onclick="attDate='${t}';go('att')"><b>📒 ${W==='오늘'?'오늘':kdate(t,false)} 출결</b><span class="ha2-n"><em class="ok">출석 ${ACT.length-absN}</em>${kinds.map(([k,n])=>`<em class="k${KINDS.indexOf(k)}">${k} ${n}</em>`).join('')}</span></div>
    <div class="ha2-l">${att.length?att.map(([sid,r])=>{const c=REASONS[r.reason]||REASONS['기타'];return `<button style="color:${c.fg}" onclick="attDate='${t}';ATT_FROM_PICKER=false;openAtt('${sid}')"><b>${esc(stu(sid)?.name||'')}</b>${r.trip?'체험':r.reason}${r.kind}</button>`}).join(''):'<span class="ha2-all">전원 출석 🎉</span>'}<button class="ha2-add" onclick="attDate='${t}';go('att');setTimeout(openStudentPicker,30)">＋</button></div>
  </div>`;
}
/* 조·종례 안의 조회 지각 · 청소 대기 버튼 */
function lateCleanBtns(d){
  const L=lateList(d);const q=cleanQueue();const qn=new Set(q.map(x=>x.sid)).size;const sn=(S.submissions||[]).filter(x=>!x.closed&&activeStudents().length&&subStat(x).missing.length).length;
  return `<div class="lcbtns"><button class="lcb late ${L.length?'has':''}" onclick="openLateCheck('${d}')"><span>⏰</span>조회 지각<b>${L.length||''}</b></button><button class="lcb clean ${qn?'has':''}" onclick="openCleanModal()"><span>🧹</span>청소 대기<b>${qn||''}</b></button><button class="lcb sub ${sn?'has':''}" onclick="openSubSum()"><span>📮</span>제출물<b>${sn||''}</b></button></div>`;
}
function openCleanModal(){
  const h=cleanCard();
  openModal(h?h.replace('<div class="card cleanq">','<div class="cleanq">')+'<button class="btn soft full" style="margin-top:12px" onclick="closeModal()">닫기</button>':`<h2>🧹 청소 대기</h2><div class="empty" style="padding:20px">청소할 학생이 없어요 ✨<br><span class="muted" style="font-size:12px">조회 지각한 학생이 여기에 모여요</span></div><button class="btn soft full" onclick="closeModal()">닫기</button>`);
}
function chkOpenList(key,d){
  const cl=ensureDay(d);const list=cl[key];
  const sw=swapsOn(key==='jong'?nextSchoolDay(d):d).filter(w=>w.which==='cls').sort((a,b)=>a.period-b.period);
  const pri=list.filter(x=>x.pri).sort((a,b)=>a.done-b.done);let h='';
  if(pri.length)h+=`<div class="ckg prig"><div class="ckgh"><span class="ckgt"><i>${ICONS.star}</i>중요</span></div>${pri.map(x=>chkRow(key,x,d,false)).join('')}</div>`;
  Object.entries(CK_CATS).forEach(([c,info])=>{
    const items=list.filter(x=>!x.pri&&chkCat(x)===c);const auto=c==='교체'?sw:[];if(!items.length&&!auto.length)return;
    h+=`<div class="ckg" style="--gc:${info.c};--gb:${info.bg}"><div class="ckgh"><span class="ckgt"><i>${CK_ICON[c]}</i>${info.label}</span>${items.filter(x=>!x.post).length?`<small>${items.filter(x=>x.done&&!x.post).length}/${items.filter(x=>!x.post).length}</small>`:''}</div>
      ${auto.map(w=>{const base=swapCell('cls',w.date,w.period);return `<div class="ckauto" onclick="ttDate='${w.date}';ttView='day';go('more','timetable')">🕘 <b>${w.date!==d?dayWord(w.date)+' ':''}${w.period}교시</b> ${base?`<s>${esc(base)}</s> → `:''}<b>${w.text?esc(w.text):(w.which==='my'?'공강':'수업 없음')}</b></div>`}).join('')}
      ${items.map(x=>chkRow(key,x,d,false)).join('')}</div>`;
  });
  return h||`<div class="empty" style="padding:10px 0">${key==='jo'?'조회':'종례'} 할 일이 없어요</div>`;
}
let HCK_OPEN=false;
function homeChk(t){
  const ph=t===baseDay()?chkPhase():null;const cls=false;
  if(!ph&&!HCK_OPEN){const c=ensureDay(t);const L=k=>c[k].filter(i=>!i.post);const left=k=>L(k).filter(i=>!i.done).length;const late=lateList(t).length;const q=new Set(cleanQueue().map(x=>x.sid)).size;
    const pill=(k,ic,nm)=>{const n=L(k).length,l=left(k);return `<span class="hckp ${k}"><i>${ic}</i><b>${nm}</b><small>${n?(l?l+'개 남음':'완료 ✓'):'없음'}</small></span>`};
    return `<div class="card hck fold" onclick="HCK_OPEN=true;render()"><div class="hckf"><b>📝 조·종례</b><span class="hckf-s">${late?`<em class="w">⏰ 지각 ${late}</em>`:''}${q?`<em class="g">🧹 청소 ${q}</em>`:''}${(()=>{const sn=(S.submissions||[]).filter(x=>!x.closed&&activeStudents().length&&subStat(x).missing.length).length;return sn?`<em class="p" onclick="event.stopPropagation();openSubSum()">📮 제출물 ${sn}</em>`:''})()}</span><span class="tbarrow">▾</span></div><div class="hckg">${pill('jo','☀️','조회')}${pill('jong','🌙','종례')}</div></div>`}
  const cl=ensureDay(t);const cnt=x=>{const L=cl[x].filter(i=>!i.post);return `${L.filter(i=>i.done).length}/${L.length}`};
  const head=(k,now)=>`<div class="hck-h ${k}"><span>${k==='jo'?'☀️ 조회':'🌙 종례'}</span><small>${cnt(k)}</small>${now?'<span class="nowtag">지금</span>':''}</div>`;
  let body,mode;
  if(ph){mode='지금은 '+(ph==='jo'?'조회':'종례')+' 시간';body=head(ph,true)+chkOpenList(ph,t)+chkAddLine(ph,t)}
  else if(cls){const cp=curPeriod(t);mode=cp?cp+'교시 수업 중':'일과 중';body=head('jo')+chkOpenList('jo',t)+head('jong')+chkOpenList('jong',t)+chkAddLine('jong',t)}
  else{const auto=new Date().getHours()<12&&t===today()?'jo':t===today()?'jong':'jo';const k=HC_TAB||auto;mode='';
    body=`<div class="seg2 small" style="margin:0 0 4px"><button class="${k==='jo'?'on':''}" onclick="HC_TAB='jo';render()">☀️ 조회 <small>${cnt('jo')}</small></button><button class="${k==='jong'?'on':''}" onclick="HC_TAB='jong';render()">🌙 종례 <small>${cnt('jong')}</small></button></div>${chkGroups(k,t,false)}${chkAddLine(k,t)}`}
  return `<div class="card hck ${ph?'phase '+ph:''}">
    <div class="row" style="gap:8px;align-items:center;margin-bottom:8px"><h3 style="margin:0">📝 조·종례</h3>${mode?`<span class="tbsum">${mode}</span>`:''}<button class="btn soft sm" style="margin-left:auto" onclick="chkDate='${t}';go('check')">전체 ›</button>${!ph?`<button class="btn soft sm" onclick="HCK_OPEN=false;render()" title="접기">▴</button>`:''}</div>
    ${lateCleanBtns(t)}
    ${body}
  </div>`;
}
let ADD_LIMIT=null;
function homeAdd(kind,t){ADD_LIMIT=['task','counsel'];if(kind==='task')openTask(null,t);else{openCounsel(null,'req');setCDate(t)}}
function setCDate(d){const e=document.getElementById('c_date');if(e){e.value=d;document.getElementById('c_date_btn').innerHTML=dfLabel(d)}}
let HT_DONE=false;
function homeTasks(t){
  t=t||today();const W=dayWord(t);const list=(S.tasks||[]).filter(k=>k.date===t);
  const late=(S.tasks||[]).filter(k=>!k.done&&k.date<t);
  const moved=(S.tasks||[]).filter(k=>k.date!==t&&(k.postPrev===t)&&!k.done);
  const cs=counselsOn(t).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const dn=list.filter(k=>k.done).length;const left=list.length-dn;const csLeft=cs.filter(c=>cStatus(c)==='예정').length;
  const so=v=>v?TASK_SLOTS.indexOf(v):99;
  const groups=Object.entries(TASK_CATS).map(([c,info])=>({c,info,items:list.filter(k=>(k.cat||'담임')===c).sort((a,b)=>(a.done-b.done)||(so(a.slot)-so(b.slot)))})).filter(g=>g.items.length);
  const sum=[list.length?(left?`업무 ${left}개 남음`:'업무 완료 ✓'):'',cs.length?`상담 ${csLeft?csLeft+'건 예정':'완료 ✓'}`:''].filter(Boolean).join(' · ')||'없음';
  return `<div class="card htk">
    <div class="row" style="gap:6px;align-items:center;margin-bottom:6px;flex-wrap:wrap"><h3 style="margin:0">📋 ${W} 업무 및 상담</h3><span class="tbsum">${sum}</span>
      <span class="htk-add"><button class="btn sm" onclick="homeAdd('task','${t}')">＋ 업무</button><button class="btn sm pink" onclick="homeAdd('counsel','${t}')">＋ 상담</button></span></div>
    ${cs.length?`<div class="tkg" style="--gc:#F2A7C8;--gb:#FFF0F6;--gf:#B0476A"><div class="tkgh"><span>💬 상담</span><small>${cs.length-csLeft}/${cs.length}</small></div>${cs.map(c=>{const st=cStatus(c);return `<div class="chk ${st==='완료'?'done':''}"><span class="box" style="border-color:#F2A7C8;${st==='완료'?'background:#F2A7C8':''}">${st==='완료'?'✓':''}</span><span class="tx" onclick="openCounsel('${c.id}')"><b style="font-weight:normal">${esc(sname(c.sid))}</b>${c.time?` <span class="slotb">${esc(c.time)}</span>`:''}${c.topic?`<br><span class="muted" style="font-size:12px">${esc(c.topic)}</span>`:''}</span>${st==='예정'?`<button class="btn sm soft" onclick="openCounsel('${c.id}','rec')">기록</button>`:''}</div>`}).join('')}</div>`:''}
    ${(()=>{const U=list.filter(k=>!k.done).sort((a,b)=>tkMin(a)-tkMin(b));if(!U.length)return '';const n=new Date(),nm=n.getHours()*60+n.getMinutes();const ni=t===today()?U.findIndex(k=>tkMin(k)!==9999&&tkMin(k)>=nm-30):-1;
      return `<div class="tkg htl" style="--gc:#B9A3F0;--gb:#F7F3FD;--gf:#6E56B0"><div class="tkgh"><span>⏰ 시간순 할 일</span><small>${dn}/${list.length}</small></div>${U.map((k,i)=>`<div class="htl-r ${i===ni?'next':''} ${t===today()&&tkMin(k)!==9999&&tkMin(k)<nm-30?'pastt':''}">${i===ni?'<span class="htl-now">다음 할 일</span>':''}${taskItem(k,false)}</div>`).join('')}</div>`})()}
    ${dn?`<button class="tkdone-h" onclick="HT_DONE=!HT_DONE;render()">✓ 끝난 업무 ${dn}개 <span>${HT_DONE?'접기 ▴':'펼치기 ▾'}</span></button>${HT_DONE?`<div class="tkdone">${list.filter(k=>k.done).map(k=>taskItem(k,false)).join('')}</div>`:''}`:''}
    ${!groups.length&&!cs.length&&!moved.length?`<div class="empty" style="padding:10px 0">${W} 업무와 상담이 없어요 ☕</div>`:''}
    ${moved.length?`<div class="tkmoved">${moved.map(k=>`<div class="chk done post"><span class="box pbox">↪</span><span class="tx">${esc(k.title)}<span class="posttag">↪ ${kdate(k.date,false)}로 미룸</span></span><button class="x ppu" onclick="unpostponeTask('${k.id}')" title="미루기 취소">취소</button></div>`).join('')}</div>`:''}
    ${late.length?`<button class="tklate" onclick="setCalMode('list');go('cal')">⏳ 밀린 업무 ${late.length}개 · 달력에서 보기 ›</button>`:''}
  </div>`;
}
/* 홈: 📮 제출물 요약 창 */
function openSubSum(){
  const all=(S.submissions||[]).filter(x=>!x.closed);
  const open=all.filter(x=>subStat(x).missing.length).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
  const fin=all.filter(x=>!subStat(x).missing.length);
  openModal(`<h2>📮 제출물 요약</h2><div class="muted">걷는 중 ${open.length}개${fin.length?` · 다 걷음 ${fin.length}개`:''}</div>
    ${open.length?open.map(x=>{const st=subStat(x);return `<button class="subrow" onclick="openSubmit('${x.id}')"><div class="row" style="gap:6px"><b style="flex:1;text-align:left">${esc(x.title)}</b>${subDdayTag(x)}<span class="subn">${st.done.length}/${st.total}</span></div><div class="prog"><i style="width:${st.pct}%"></i></div><div class="submiss">미제출 ${st.missing.length}명 · ${st.missing.slice(0,6).map(a=>esc(a.name)).join(', ')}${st.missing.length>6?' 외':''}</div></button>`}).join(''):'<div class="empty" style="padding:18px">걷고 있는 제출물이 없어요 ✨</div>'}
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn soft" style="flex:1" onclick="editSubmit()">＋ 새 제출물</button><button class="btn soft" style="flex:1" onclick="closeModal();go('more','submit')">전체 보기 ›</button></div>
    <button class="btn full" style="margin-top:8px" onclick="closeModal()">닫기</button>`);
}
/* 조·종례 탭: 📮 제출물 체크 */
function subCheckCard(){
  if(!activeStudents().length)return '';
  const open=(S.submissions||[]).filter(s=>!s.closed&&subStat(s).missing.length).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
  return `<div class="card subck"><h3>📮 제출물 체크 <span class="more" onclick="go('more','submit')">전체 ›</span></h3>
    ${open.length?open.map(s=>{const st=subStat(s);return `<button class="subrow" onclick="openSubmit('${s.id}')">
      <div class="row" style="gap:6px"><b style="flex:1;text-align:left">${esc(s.title)}</b>${subDdayTag(s)}<span class="subn">${st.done.length}/${st.total}</span></div>
      <div class="prog"><i style="width:${st.pct}%"></i></div>
      <div class="submiss">미제출 ${st.missing.length}명 · ${st.missing.slice(0,8).map(a=>esc(a.name)).join(', ')}${st.missing.length>8?' 외':''}</div></button>`}).join(''):'<div class="empty" style="padding:10px 0">걷고 있는 제출물이 없어요</div>'}
    <button class="btn soft full" style="margin-top:8px" onclick="editSubmit()">＋ 새 제출물</button>
  </div>`;
}

/* 다음 날 일정 알림 */
function holOn(d){return (S.holidays||{})[d]||''}
function nextSchoolDay(d){let x=addDays(d,1);let w=parse(x).getDay();let g=0;while((w===0||w===6||holOn(x))&&g++<60){x=addDays(x,1);w=parse(x).getDay()}return x}
function schoolDays(a,b){let n=0,x=a;while(x<=b){const w=parse(x).getDay();if(w&&w<6&&!holOn(x))n++;x=addDays(x,1)}return n}
function hakNth(e,d){if(!e.endDate||e.endDate===e.date)return '';const tot=schoolDays(e.date,e.endDate)||diff(e.date,e.endDate)+1;const k=schoolDays(e.date,d)||diff(e.date,d)+1;return `${k}일차${tot>1?'/'+tot+'일':''}`}
function homeAlert(t){
  const n=t;
  const evs=eventsOn(n).filter(e=>e.cat==='학사');
  if(!evs.length)return '';
  const key='hr_hak_hide_'+n+'_'+evs.map(e=>e.id).join('.');
  if(localStorage.getItem(key)==='1')return '';
  const w=DOW[parse(n).getDay()];
  const label='오늘';
  return `<div class="alertbar hakbar"><span class="bell">🔔</span><div style="flex:1;min-width:0" onclick="calSel='${n}';const x=parse('${n}');calY=x.getFullYear();calM=x.getMonth();go('cal')"><b>${label} 학사 일정 ${evs.length}개</b> <span class="muted" style="font-size:12px">${kdate(n,false)} (${w})</span><div class="alist">${evs.map(e=>{const k=hakNth(e,n);return `<span class="now">${k?`<i>${k}</i> `:''}${e.time?`<b class="evt">${esc(e.time)}</b> `:''}${esc(e.title)}</span>`}).join('')}</div></div><button class="dp-x" onclick="localStorage.setItem('${key}','1');render()">✕</button></div>`;
}
function openTTSheet(t){
  const sw=swapsOn(t);
  openModal(`<div class="row" style="gap:8px"><h2 style="flex:1;margin:0">🕘 ${dayWord(t)} 시간표</h2>${sw.length?`<span class="tag swaptag">교체 ${sw.length}</span>`:''}</div><div class="muted">${kdate(t)}</div>
    <div style="margin-top:10px">${dayTable(t)}</div>
    <div class="row" style="gap:10px;margin-top:14px"><button class="btn soft" style="flex:1" onclick="closeModal();ttDate='${t}';ttView='day';go('more','timetable')">시간표 관리 ›</button><button class="btn" style="flex:1" onclick="closeModal()">닫기</button></div>`);
}
function homePhase(t){
  const ph=chkPhase();if(!ph)return '';
  const cl=ensureDay(t);const list=cl[ph].filter(x=>!x.post);const dn=list.filter(x=>x.done).length;const name=ph==='jo'?'조회':'종례';
  return `<div class="card phase ${ph}">
    <div class="row" style="gap:8px;align-items:center"><h3 style="margin:0">${ph==='jo'?'☀️':'🌙'} 지금은 ${name} 시간</h3><span class="tbsum">${dn}/${list.length}</span><button class="btn soft sm" style="margin-left:auto" onclick="chkDate='${t}';go('check')">전체 ›</button></div>
    <div style="margin-top:6px">${list.length?list.map(x=>`<div class="chk ${x.done?'done':''}"><button class="box" onclick="chkDate='${t}';toggleChk('${ph}','${x.id}',event)">${x.done?'✓':''}</button><span class="tx" onclick="chkDate='${t}';openChk('${ph}','${x.id}')">${esc(x.text)}${(x.sids||[]).length?`<span class="stuts">${x.sids.map(id=>`<span class="stut">👤 ${esc(stu(id)?stu(id).name:'')}</span>`).join('')}</span>`:''}</span></div>`).join(''):`<div class="empty">${name} 할 일이 없어요</div>`}</div>
    <div class="addline"><input id="add_${ph}" placeholder="${name} 할 일 추가" onkeydown="if(event.key==='Enter'&&!event.isComposing){chkDate='${t}';addChk('${ph}')}"><button class="btn sm" onclick="chkDate='${t}';addChk('${ph}')">추가</button></div>
  </div>`;
}
function curPeriod(d){
  if(d!==today())return 0;const n=new Date();const m=n.getHours()*60+n.getMinutes();
  const t={times:timesOn(d)};const pn=(TT().dayN&&TT().dayN[d])||periodsOf(parse(d).getDay());for(let i=0;i<pn;i++){const x=(t.times[i]||'').match(/(\d{1,2}):(\d{2})\s*[-~]\s*(\d{1,2}):(\d{2})/);if(x){const a=+x[1]*60+ +x[2],b=+x[3]*60+ +x[4];if(m>=a&&m<b)return i+1}}
  return 0;
}
function ttCell(c,mine){
  if(c.sw)return `<b>${c.now?esc(c.now):'수업 없음'}</b> <span class="tag swaptag">교체</span>${c.base?`<br><s class="muted">${esc(c.base)}</s>`:''}${c.sw.memo?`<br><span class="muted">${esc(c.sw.memo)}</span>`:''}`;
  return c.now?esc(c.now):`<span class="muted">${mine?'공강':'-'}</span>`;
}
function dayTable(d){
  const rows=dayRows(d);const cp=curPeriod(d);
  const any=rows.some(r=>r.cls.now||r.my.now||r.cls.sw||r.my.sw);
  if(!any){const dw=parse(d).getDay();return `<div class="empty">${dw===0||dw===6?'주말이에요 ☕':'시간표가 비어 있어요. 더보기 › 시간표에서 기본 시간표를 입력해 주세요'}</div>`}
  return `<table class="t tt"><tr><th style="width:52px">교시</th><th>우리반</th><th>내 수업</th></tr>
    ${rows.map(r=>`<tr class="${r.p===cp?'nowp':''}"><td><span class="jua" style="color:var(--p5)">${r.p}</span>${r.p===cp?' 🐾':''}${r.time?`<br><span class="muted" style="font-size:11px">${esc(r.time)}</span>`:''}</td>
      <td class="${r.cls.sw?'swp':''} ttap" onclick="${r.cls.sw&&r.cls.sw.grp!=='day'?`openSwap('${r.cls.sw.id}')`:`swapAt('cls','${d}',${r.p})`}">${ttCell(r.cls)}</td><td class="${r.my.sw?'swp':''} ttap" onclick="${r.my.sw&&r.my.sw.grp!=='day'?`openSwap('${r.my.sw.id}')`:`swapAt('my','${d}',${r.p})`}">${ttCell(r.my,true)}</td></tr>`).join('')}</table>
    <div class="muted" style="font-size:11.5px;margin-top:6px;text-align:center">칸을 누르면 그 수업을 교체하거나, 교체된 수업을 고칠 수 있어요</div>`;
}
let TT_OPEN=localStorage.getItem('hr_tt_open')==='1';
function toggleTT(){TT_OPEN=!TT_OPEN;localStorage.setItem('hr_tt_open',TT_OPEN?'1':'0');render()}
function homeTimetable(t){
  t=t||today();const sw=swapsOn(t);const rows=dayRows(t);const cp=curPeriod(t);
  const myN=rows.filter(r=>r.my.now).length;const any=rows.some(r=>r.cls.now||r.my.now);
  const sum=any?`내 수업 ${myN}시간${cp?' · 지금 '+cp+'교시':''}`:'시간표 없음';
  return `<div class="card taskbox ${TT_OPEN?'open':''}">
    <button class="tbhead" onclick="toggleTT()"><h3 style="margin:0">🕘 ${dayWord(t)} 시간표</h3>${sw.length?`<span class="tag swaptag" style="font-family:'Gowun Dodum'">교체 ${sw.length}</span>`:''}<span class="tbsum">${sum}</span><span class="tbarrow">▾</span></button>
    <div class="tbbody"><div>${dayTable(t)}<div style="text-align:right;margin-top:8px"><button class="btn soft sm" onclick="ttDate='${t}';ttView='day';go('more','timetable')">시간표 관리 ›</button></div></div></div>
  </div>`;
}
function moveTT(n,v){ttDate=v||addDays(ttDate,n);render()}
function pTimetable(){
  const tabs=[['day','📅 날짜별'],['cls','🏫 우리반 기본'],['my','👩‍🏫 내 수업 기본'],['set','⚙️ 교시 설정']];
  const head=`<div class="chips" style="margin-bottom:14px">${tabs.map(([k,l])=>`<button class="chip ${ttView===k?'on':''}" onclick="ttView='${k}';render()">${l}</button>`).join('')}</div>`;
  if(ttView==='cls'||ttView==='my')return head+baseGrid(ttView);
  if(ttView==='set')return head+`<div class="card"><button class="btn full" onclick="openImport('tt')">📷 사진·엑셀·PDF로 시간표 가져오기</button></div>`+ttSettings();
  const t=today();
  const seen={};const up=TT().swaps.filter(w=>w.date>=t).sort((a,b)=>(a.date+String(a.period).padStart(2,'0')).localeCompare(b.date+String(b.period).padStart(2,'0'))).filter(w=>{if(w.grp!=='day')return true;const k=w.pair+w.date;if(seen[k])return false;seen[k]=1;return true});
  const past=TT().swaps.filter(w=>w.date<t).length;
  return head+datenav(ttDate,'moveTT')+`
  <div class="card"><div class="row between"><h3 style="margin:0">🕘 ${kdate(ttDate)} 시간표</h3>${shortBtn(ttDate)}</div>${dayTable(ttDate)}
    <button class="btn full" style="margin-top:12px" onclick="openSwap()">🔄 수업 교체 등록</button></div>
  <div class="card"><h3>🔄 예정된 수업 교체 <span class="more">${up.length}건</span></h3>
    ${up.length?(()=>{const isBoth=w=>w.grp==='day'&&new Set(TT().swaps.filter(x=>x.pair===w.pair).map(x=>x.which)).size>1;
      const G=[['both',`<i class="swg-ic">${SWG_CAL}</i>둘 다`,up.filter(isBoth)],['cls',`<i class="swg-ic">${ICONS.school}</i>우리반`,up.filter(w=>!isBoth(w)&&w.which==='cls')],['my',`<i class="swg-ic">${SWG_ME}</i>내 수업`,up.filter(w=>!isBoth(w)&&w.which==='my')]];
      return G.map(([k,t,L])=>{if(!L.length)return '';const f=localStorage.getItem('hr_swf_'+k)==='1';return `<div class="swg ${f?'fold':''}"><button class="swg-h swg-${k}" onclick="localStorage.setItem('hr_swf_${k}',${f?"'0'":"'1'"});render()"><em class="swg-tg" aria-label="${f?'펼치기':'접기'}">${f?'▸':'▾'}</em>${t}<span>${L.length}</span></button>${f?'':L.map(swapRow).join('')}</div>`}).join('')})():'<div class="empty">예정된 교체가 없어요</div>'}
    ${past?`<div style="text-align:right;margin-top:8px"><button class="btn soft sm" onclick="clearPastSwaps()">지난 교체 ${past}건 정리</button></div>`:''}
  </div>`;
}
const SWG_CAL='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="3.5" y="5" width="17" height="15.5" rx="3.5" fill="#fff" stroke="#6E56B0" stroke-width="1.6"/><path d="M3.5 9.5h17v-1A3.5 3.5 0 0 0 17 5H7a3.5 3.5 0 0 0-3.5 3.5z" fill="#FFD3E0" stroke="#6E56B0" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 3.2v3.4M16 3.2v3.4" stroke="#6E56B0" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="13" r="1.1" fill="#B9A3F0"/><circle cx="12" cy="13" r="1.1" fill="#FFD866"/><circle cx="16" cy="13" r="1.1" fill="#9FDCC6"/><circle cx="8" cy="16.8" r="1.1" fill="#A9D2F2"/><path d="M11 16.9l1.2 1.1 2.4-2.4" fill="none" stroke="#E0708A" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SWG_ME='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 21c.6-4 3.6-6.3 7.5-6.3s6.9 2.3 7.5 6.3z" fill="#C8E9DA" stroke="#6E56B0" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="9" r="5.6" fill="#FFF1E6" stroke="#6E56B0" stroke-width="1.5"/><path d="M6.5 8.4C7 5 9.2 3.4 12 3.4s5 1.6 5.5 5c-1.2-1-2.7-1.6-4-1.6-.5.8-1.5 1.3-2.7 1.3-1.6 0-2.9-.4-4.3.3z" fill="#7A5B44" stroke="#6E56B0" stroke-width="1.2" stroke-linejoin="round"/><circle cx="10" cy="9.8" r=".8" fill="#6E56B0"/><circle cx="14" cy="9.8" r=".8" fill="#6E56B0"/><ellipse cx="8.6" cy="11.4" rx="1.1" ry=".7" fill="#F7A8C4"/><ellipse cx="15.4" cy="11.4" rx="1.1" ry=".7" fill="#F7A8C4"/><path d="M11 11.6q1 .8 2 0" fill="none" stroke="#6E56B0" stroke-width="1" stroke-linecap="round"/><path d="M17.6 4.2l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill="#FFD866"/></svg>';
function swapRow(w){
  if(w.grp==='day'){const n=TT().swaps.filter(x=>x.pair===w.pair&&x.date===w.date&&x.which===w.which).length;const ws=[...new Set(TT().swaps.filter(x=>x.pair===w.pair).map(x=>x.which))];
    return `<button class="ev" style="background:var(--p0);width:100%;text-align:left" onclick="openSwap('${w.id}')"><span class="bar" style="background:#B9A3F0"></span><div style="flex:1"><div class="row between"><b>${kdate(w.date)} 하루 전체</b><span class="tag" style="background:#FFF3DF">${ws.length>1?'우리반+내 수업':ws[0]==='cls'?'우리반':'내 수업'}</span></div><div><b>${esc((w.memo||'').split(' · ')[0])}</b> <span class="muted">${n}교시</span></div>${w.note?`<div class="muted">${esc(w.note)}</div>`:''}</div></button>`}
  const dow=parse(w.date).getDay();const base=(dow>=1&&dow<=5)?baseCell(w.which,dow,w.period):'';
  return `<button class="ev" style="background:var(--p0);width:100%;text-align:left" onclick="openSwap('${w.id}')"><span class="bar" style="background:#F2A7C8"></span>
    <div style="flex:1"><div class="row between"><b>${kdate(w.date)} ${w.period}교시</b><span class="tag" style="background:${w.which==='cls'?'#F1EBFB':'#E6F7F0'}">${w.which==='cls'?'우리반':'내 수업'}</span></div>
    <div>${base?`<s class="muted">${esc(base)}</s> → `:''}<b>${w.text?esc(w.text):(w.which==='my'?'공강':'수업 없음')}</b></div>${w.memo?`<div class="muted">${esc(w.memo)}</div>`:''}</div></button>`;
}
function baseGrid(which){
  const t=TT();
  let h=`<div class="card"><h3>${which==='cls'?'🏫 우리반 기본 시간표':'👩‍🏫 내 수업 기본 시간표'}</h3>
    <p class="muted" style="margin-top:-4px">칸을 눌러 입력해요. 요일 이름을 누르면 그날을 한 번에 입력할 수 있어요.${which==='my'?'<br>예) 2-3 정보보호관리':''}</p>
    <table class="t ttg"><tr><th></th>${WD.map((w,i)=>`<th><button class="dayh" onclick="openDayBulk('${which}',${i+1})">${w}</button></th>`).join('')}</tr>`;
  for(let p=1;p<=t.periods;p++){
    h+=`<tr><td class="jua" style="color:var(--p5);text-align:center">${p}</td>${WD.map((w,i)=>{if(p>periodsOf(i+1))return '<td><span class="ttc off">·</span></td>';const v=baseCell(which,i+1,p);return `<td><button class="ttc ${v?'':'emp'}" onclick="openCell('${which}',${i+1},${p})">${v?esc(v):'＋'}</button></td>`}).join('')}</tr>`;
  }
  return h+`</table>${which==='cls'?`<button class="btn soft full" style="margin-top:12px" onclick="if(confirm('우리반 기본 시간표를 학교 시간표(2학기 임시, 08.18)로 되돌릴까요?\\n수업 교체 기록은 그대로 남아요.')){applyClsPreset(true);toast('학교 시간표로 되돌렸어요');render()}">📋 학교 시간표로 되돌리기</button>`:''}</div>`;
}
function openCell(which,dow,p){
  M={which,dow,p};
  openModal(`<h2>${WD[dow-1]}요일 ${p}교시</h2><div class="muted">${which==='cls'?'우리반 기본 시간표':'내 수업 기본 시간표'}</div>
    <label class="lb">${which==='cls'?'과목 (선생님 이름도 적을 수 있어요)':'반·과목'}</label><input id="cell_v" value="${esc(baseCell(which,dow,p))}" placeholder="${which==='cls'?'예: 국어 김미산T':'예: 2-3 정보보호관리'}" onkeydown="if(event.key==='Enter'&&!event.isComposing)saveCell()">
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn warn" onclick="document.getElementById('cell_v').value='';saveCell()">비우기</button><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveCell()">저장</button></div>`);
  setTimeout(()=>document.getElementById('cell_v')?.focus(),50);
}
function saveCell(){
  const t=TT();const arr=t[M.which][M.dow]=t[M.which][M.dow]||[];
  arr[M.p-1]=document.getElementById('cell_v').value.trim();save();closeModal();
}
function openDayBulk(which,dow){
  M={which,dow};const t=TT();const lines=[];for(let p=1;p<=t.periods;p++)lines.push(baseCell(which,dow,p));
  openModal(`<h2>${WD[dow-1]}요일 한 번에 입력</h2><p class="muted">1교시부터 한 줄에 하나씩 적어요. 수업이 없는 교시는 빈 줄로 두세요.</p>
    <textarea id="day_bulk" rows="${t.periods+1}">${esc(lines.join('\n'))}</textarea>
    <div class="row" style="margin-top:16px;gap:10px"><button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveDayBulk()">저장</button></div>`);
}
function saveDayBulk(){
  const t=TT();const v=document.getElementById('day_bulk').value.split('\n').map(x=>x.trim());
  t[M.which][M.dow]=Array.from({length:Math.max(t.periods,v.length)},(_,i)=>v[i]||'');
  if(v.filter(Boolean).length&&v.length>t.periods&&v.slice(t.periods).some(Boolean))t.periods=Math.min(10,v.length);
  save();toast(WD[M.dow-1]+'요일 시간표를 저장했어요');closeModal();
}
function ttSettings(){return shortCard()+ttSettings0()}
function ttSettings0(){
  const t=TT();
  return `<div class="card"><h3>⚙️ 교시 설정</h3>
    <label class="lb">요일별 교시 수</label><div class="dayp">${WD.map((w,i)=>`<div class="dayp-r"><b>${w}</b>${[5,6,7,8].map(n=>`<button class="chip sm ${periodsOf(i+1)===n?'on':''}" onclick="setDayP(${i+1},${n})">${n}</button>`).join('')}</div>`).join('')}</div>
    <label class="lb">교시별 시간 (선택) — 넣어 두면 지금 몇 교시인지 🐾로 알려줘요</label>
    ${Array.from({length:t.periods},(_,i)=>`<div class="row" style="margin-bottom:6px"><span class="jua" style="width:48px;color:var(--p5)">${i+1}교시</span><input class="ptime" value="${esc(t.times[i]||'')}" placeholder="예: 09:00-09:50"></div>`).join('')}
    <button class="btn full" style="margin-top:10px" onclick="saveTimes()">시간 저장</button></div>`;
}
function saveTimes(){TT().times=[...document.querySelectorAll('.ptime')].map(x=>x.value.trim());save();toast('교시 시간을 저장했어요');render()}
/* --- 수업 교체: 다른 날·다른 교시 수업과 맞바꾸기 (양쪽에 자동 반영) --- */
function swapCell(which,d,p){if(which==='both')which='cls';const dow=parse(d).getDay();return (dow>=1&&dow<=5)?baseCell(which,dow,+p):''}
function curCell(which,d,p,skipId){if(which==='both')which='cls';const sw=TT().swaps.find(x=>x.date===d&&x.which===which&&x.period===+p&&x.id!==skipId&&!(skipId&&x.pair&&TT().swaps.find(y=>y.id===skipId)?.pair===x.pair));return sw?sw.text:swapCell(which,d,p)}
function swapAt(which,d,p){openSwap();Object.assign(M,{which,mode:'one',aD:d,aP:String(p),aE:String(p),bD:d,bP:String(p===1?2:1),text:curCell(which,d,p)});renderSwap();setTimeout(()=>{const el=document.getElementById('sw_text');if(el){el.focus();el.select()}},80)}
function openSwap(id){
  const t=TT();const w=id?t.swaps.find(x=>x.id===id):null;
  const pair=w&&w.pair?t.swaps.find(x=>x.id!==w.id&&x.pair===w.pair):null;
  if(w&&w.grp==='day'){const g=t.swaps.filter(x=>x.pair===w.pair);M={id,which:g.some(x=>x.which!==w.which)?'both':w.which,mode:'day',dm:w.dm||'dow',aD:w.date,src:String(w.src||5),bD:w.bD||addDays(w.date,1),memo:w.note||'',aP:'1',bP:'2',text:''};renderSwap();return}
  M={id:id||null,which:w?w.which:'cls',mode:w&&!w.pair?'one':w&&w.mv?'move':'pair',
     aD:w?w.date:ttDate,aP:String(w?w.period:1),bD:pair?pair.date:(w?w.date:ttDate),bP:String(pair?pair.period:2),
     text:w&&!w.pair?w.text:'',memo:w?(w.pair?(w.note||''):(w.memo||'')):''};
  if(w&&w.mv&&pair){const src=String(w.memo||'').startsWith('➡')?w:pair,dst=src===w?pair:w;Object.assign(M,{aD:src.date,aP:String(src.period),bD:dst.date,bP:String(dst.period)})}
  renderSwap();
}
function swN(d){const w=parse(d).getDay();return (TT().dayN&&TT().dayN[d])||((w>=1&&w<=5)?periodsOf(w):TT().periods)}
function swRange(k){const a=+M[k+'P'];let e=k==='a'?+(M.aE||M.aP):(+M.bP)+((+(M.aE||M.aP))-(+M.aP));return [a,Math.max(a,e)]}
function swPick(k,p,ev){
  if(k==='a'){
    if((ev&&ev.shiftKey&&M.aP)||(M.rngOn&&M.rngStart)){let a=+M.aP,b=p;if(b<a)[a,b]=[b,a];M.aP=String(a);M.aE=String(b);M.rngOn=false;M.rngStart=false}
    else{M.aP=String(p);M.aE=String(p);M.rngStart=true;if(M.mode==='one'&&!(ev&&ev.shiftKey))M.text=curCell(M.which,M.aD,p,M.id)}}
  else M.bP=String(p);
  renderSwap();
  if(M.mode==='one'&&k==='a')setTimeout(()=>{const el=document.getElementById('sw_text');if(el){el.focus();el.select()}},60);
}
function swGrid(k){const d=M[k+'D'];const n=swN(d);const [a,b]=swRange(k);const none=M.which==='my'?'공강':'-';
  return `<div class="swtt" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${Array.from({length:n},(_,i)=>{const p=i+1;const t=curCell(M.which,d,p,M.id);const on=p>=a&&p<=b;const sw=TT().swaps.some(x=>x.date===d&&x.which===(M.which==='both'?'cls':M.which)&&x.period===p&&x.id!==M.id);
    return `<button class="swc ${on?'on':''} ${sw?'was':''}" onclick="swPick('${k}',${p},event)"><small>${p}</small><b>${esc(splitSubj(t)[0]||none)}</b></button>`}).join('')}</div>`}
function renderSwap(){
  const pairMode=M.mode==='pair';M.aE=M.aE&&+M.aE>=+M.aP?M.aE:M.aP;
  const [a1,a2]=swRange('a'),[b1,b2]=swRange('b');const len=a2-a1+1;const none=M.which==='my'?'공강':'수업 없음';
  const lab=(x,y)=>x===y?`${x}교시`:`${x}~${y}교시`;
  const rngBtn=`<button class="swrng ${M.rngOn?'on':''}" onclick="M.rngOn=!M.rngOn;M.rngStart=false;renderSwap()">↔ 여러 교시 ${M.rngOn?'· 시작 교시를 누르세요':''}</button>`;
  const hint=`<div class="swhint">칸을 눌러 골라요 · <b>Shift</b>를 누른 채 다른 교시를 누르면 범위로 골라요 ${rngBtn}</div>`;
  const A=Array.from({length:len},(_,i)=>curCell(M.which,M.aD,a1+i,M.id)),B=Array.from({length:len},(_,i)=>curCell(M.which,M.bD,b1+i,M.id));
  const bOver=b2>swN(M.bD);
  openModal(`<h2>${M.id?'수업 교체 수정':'수업 교체 등록'}</h2>
    <div class="seg2 small swmodes" style="margin:6px 0 4px"><button class="${pairMode?'on':''}" onclick="if(M.mode==='day'&&M.id)M.id=null;if(M.which==='both')M.which='cls';M.mode='pair';renderSwap()">⇄ 다른 수업과 맞바꾸기</button>${M.which==='my'?`<button class="${M.mode==='move'?'on':''}" onclick="if(M.mode==='day'&&M.id)M.id=null;if(M.which==='both')M.which='cls';M.mode='move';renderSwap()">➡️ 이동</button>`:''}<button class="${M.mode==='one'?'on':''}" onclick="if(M.mode==='day'&&M.id)M.id=null;if(M.which==='both')M.which='cls';M.mode='one';renderSwap()">✏️ 칸 고치기</button><button class="${M.mode==='day'?'on':''}" onclick="M.mode='day';if(M.which!=='my')M.which='both';M.dm=M.dm||'dow';M.src=M.src||'5';M.bD=M.bD||addDays(M.aD,1);renderSwap()">📅 하루 통째로</button></div>
    <label class="lb">어느 시간표?</label><div class="chips"><button class="chip ${M.which==='cls'?'on':''}" onclick="M.which='cls';if(M.mode==='move')M.mode='pair';renderSwap()">🏫 우리반</button><button class="chip ${M.which==='my'?'on':''}" onclick="M.which='my';renderSwap()">👩‍🏫 내 수업</button>${M.mode==='day'?`<button class="chip ${M.which==='both'?'on':''}" onclick="M.which='both';renderSwap()">둘 다</button>`:''}</div>
    ${M.mode==='day'?swapDayForm():M.mode==='move'?`
      <div class="swbox"><div class="swh">A</div><div style="flex:1;min-width:0"><div class="muted" style="font-size:12px;margin-bottom:4px">옮길 수업</div>${dateField('sw_a',M.aD,false,'M.aD=this.value;renderSwap()')}${swGrid('a')}${hint}<div class="swsub">${kdate(M.aD,false)} ${lab(a1,a2)} · <b>${A.map(x=>esc(x?splitSubj(x)[0]:none)).join(', ')}</b></div></div></div>
      <div class="swarrow">⬇ 옮겨요</div>
      <div class="swbox"><div class="swh">B</div><div style="flex:1;min-width:0"><div class="muted" style="font-size:12px;margin-bottom:4px">옮겨 갈 자리</div>${dateField('sw_b',M.bD,false,'M.bD=this.value;renderSwap()')}${swGrid('b')}<div class="swsub">${kdate(M.bD,false)} ${lab(b1,b2)}${B.some(x=>x)?` · <span style="color:#C0392B">지금 수업이 있어요 (${B.filter(x=>x).map(x=>esc(splitSubj(x)[0])).join(', ')}) — 덮어써요</span>`:' · 비어 있어요'}</div>${bOver?'<div class="swsub" style="color:#C0392B">B 쪽 교시가 모자라요</div>':''}</div></div>
      <div class="swres">바뀐 뒤<br>${A.map((x,i)=>`· ${kdate(M.aD,false)} ${a1+i}교시 → <b>공강</b>`).join('<br>')}<br>${A.map((x,i)=>`· ${kdate(M.bD,false)} ${b1+i}교시 → <b>${x?esc(x):none}</b>`).join('<br>')}</div>`
    :pairMode?`
      <div class="swbox"><div class="swh">A</div><div style="flex:1;min-width:0">${dateField('sw_a',M.aD,false,'M.aD=this.value;renderSwap()')}${swGrid('a')}${hint}<div class="swsub">${kdate(M.aD,false)} ${lab(a1,a2)} · <b>${A.map(x=>esc(x?splitSubj(x)[0]:none)).join(', ')}</b></div></div></div>
      <div class="swarrow">⇅ 맞바꿔요${len>1?` (${len}칸씩)`:''}</div>
      <div class="swbox"><div class="swh">B</div><div style="flex:1;min-width:0">${dateField('sw_b',M.bD,false,'M.bD=this.value;renderSwap()')}${swGrid('b')}<div class="swsub">${kdate(M.bD,false)} ${lab(b1,b2)} · <b>${B.map(x=>esc(x?splitSubj(x)[0]:none)).join(', ')}</b>${len>1?' <span class="muted">(시작 교시만 고르면 돼요)</span>':''}</div>${bOver?'<div class="swsub" style="color:#C0392B">B 쪽 교시가 모자라요</div>':''}</div></div>
      <div class="swres">바뀐 뒤<br>${A.map((x,i)=>`· ${kdate(M.aD,false)} ${a1+i}교시 → <b>${B[i]?esc(B[i]):none}</b>`).join('<br>')}<br>${B.map((x,i)=>`· ${kdate(M.bD,false)} ${b1+i}교시 → <b>${A[i]?esc(A[i]):none}</b>`).join('<br>')}</div>`
    :`<label class="lb">날짜·교시</label>${dateField('sw_a',M.aD,false,'M.aD=this.value;renderSwap()')}${swGrid('a')}${hint}
      <div class="swsub">${lab(a1,a2)} 지금 수업: <b>${A.map(x=>esc(x||none)).join(', ')}</b></div>
      <label class="lb">${len>1?lab(a1,a2)+' 모두 ':''}바뀐 수업 (비워 두면 '${none}')</label><input id="sw_text" value="${esc(M.text)}" oninput="M.text=this.value" placeholder="예: 수학 박하늘T">`}
    <label class="lb">메모 (선택)</label><input id="sw_memo" value="${esc(M.memo)}" oninput="M.memo=this.value" placeholder="예: 김미산T 출장">
    <div class="row" style="margin-top:16px;gap:10px">${M.id?`<button class="btn warn" onclick="delSwap('${M.id}')">삭제</button>`:''}<button class="btn soft" style="flex:1" onclick="closeModal()">취소</button><button class="btn" style="flex:2" onclick="saveSwap()">저장</button></div>`);
}
function swapDayForm(){
  const ws=M.which==='both'?['cls','my']:[M.which];const aw=parse(M.aD).getDay();
  const srcRows=M.dm==='dow'?(()=>{const n=periodsOf(+M.src);return Array.from({length:n},(_,i)=>ws.map(w=>baseCell(w,+M.src,i+1)||'·').join(' / '))})():null;
  return `<label class="lb">바꿀 날짜</label>${dateField('sw_a',M.aD,false,'M.aD=this.value;renderSwap()')}
    <div class="seg2 small" style="margin:8px 0 4px"><button class="${M.dm==='dow'?'on':''}" onclick="M.dm='dow';renderSwap()">다른 요일 시간표로</button><button class="${M.dm==='swap'?'on':''}" onclick="M.dm='swap';renderSwap()">다른 날과 맞바꾸기</button></div>
    ${M.dm==='dow'?`<label class="lb">어느 요일 시간표로 운영해요?</label><div class="seg" style="grid-template-columns:repeat(5,1fr)">${WD.map((w,i)=>`<button class="sg ${M.src===String(i+1)?'on':''}" onclick="M.src='${i+1}';renderSwap()">${w}</button>`).join('')}</div>
      <div class="swres">${kdate(M.aD,false)}${aw>=1&&aw<=5?` (원래 ${WD[aw-1]}요일)`:''} → <b>${WD[+M.src-1]}요일 시간표</b> ${periodsOf(+M.src)}교시<br>${srcRows.map((r,i)=>`· ${i+1}교시 ${esc(r)}`).join('<br>')}</div>`
    :`<label class="lb">맞바꿀 날짜</label>${dateField('sw_b',M.bD,false,'M.bD=this.value;renderSwap()')}
      <div class="swres">${kdate(M.aD,false)} 하루 수업 ⇄ ${kdate(M.bD,false)} 하루 수업<br><span class="muted" style="font-size:12px">두 날의 모든 교시가 서로 바뀌어요</span></div>`}`;
}
function saveSwapDay(){
  const t=TT();const ws=M.which==='both'?['cls','my']:[M.which];const pid=uid();t.dayN=t.dayN||{};
  const memo=M.memo?' · '+M.memo:'';
  if(M.dm==='swap'&&M.aD===M.bD){toast('두 날짜가 같아요');return}
  const cellsOf=(w,d)=>{const n=(t.dayN[d])||periodsOf(parse(d).getDay());return Array.from({length:n},(_,i)=>{const sw=t.swaps.find(x=>x.date===d&&x.which===w&&x.period===i+1);return sw?sw.text:swapCell(w,d,i+1)})};
  const put=(d,w,arr,label)=>{t.swaps=t.swaps.filter(x=>!(x.date===d&&x.which===w));arr.forEach((txt,i)=>t.swaps.push({id:uid(),pair:pid,grp:'day',dm:M.dm,src:+M.src,bD:M.bD,note:M.memo,date:d,which:w,period:i+1,text:txt,memo:label+memo}))};
  if(M.dm==='dow'){
    const n=periodsOf(+M.src);ws.forEach(w=>put(M.aD,w,Array.from({length:n},(_,i)=>baseCell(w,+M.src,i+1)),`📅 ${WD[+M.src-1]}요일 시간표로 운영`));t.dayN[M.aD]=n;
    toast(`${kdate(M.aD,false)}은 ${WD[+M.src-1]}요일 시간표로 바꿨어요`);
  }else{
    const A={},B={};ws.forEach(w=>{A[w]=cellsOf(w,M.aD);B[w]=cellsOf(w,M.bD)});
    ws.forEach(w=>{put(M.aD,w,B[w],`📅 ${kdate(M.bD,false)} 수업과 맞바꿈`);put(M.bD,w,A[w],`📅 ${kdate(M.aD,false)} 수업과 맞바꿈`)});
    t.dayN[M.aD]=B[ws[0]].length;t.dayN[M.bD]=A[ws[0]].length;
    toast(`${kdate(M.aD,false)} ⇄ ${kdate(M.bD,false)} 하루 수업을 맞바꿨어요`);
  }
  ttDate=M.aD;save();closeModal();render();
}
function saveSwap(){
  if(M.mode==='day'){
    if(M.id){const t=TT();const w=t.swaps.find(x=>x.id===M.id);if(w){t.swaps.filter(x=>x.pair===w.pair).forEach(x=>{if(t.dayN)delete t.dayN[x.date]});t.swaps=t.swaps.filter(x=>x.pair!==w.pair)}}
    M.memo=(document.getElementById('sw_memo')||{}).value||M.memo;saveSwapDay();return}
  const t=TT();M.memo=(document.getElementById('sw_memo')||{}).value||M.memo;
  // 수정이면 기존 기록(짝 포함) 먼저 지우기
  if(M.id){const w=t.swaps.find(x=>x.id===M.id);if(w&&w.grp!=='day')t.swaps=t.swaps.filter(x=>x.id!==M.id&&!(w&&w.pair&&x.pair===w.pair))}
  const clear=(d,p)=>{t.swaps=t.swaps.filter(x=>!(x.date===d&&x.which===M.which&&x.period===+p))};
  const [a1,a2]=swRange('a'),[b1]=swRange('b');const len=a2-a1+1;
  if(M.mode==='move'){
    if(M.aD===M.bD&&!(b1>a2||b1+len-1<a1)){toast('A와 B 교시가 겹쳐요');return}
    if(b1+len-1>swN(M.bD)){toast('B 쪽 교시가 모자라요');return}
    const A=[];for(let i=0;i<len;i++)A.push(curCell(M.which,M.aD,a1+i));
    for(let i=0;i<len;i++){const pid=uid();clear(M.aD,a1+i);clear(M.bD,b1+i);
      t.swaps.push({id:uid(),pair:pid,mv:1,date:M.aD,which:M.which,period:a1+i,text:'',memo:`➡️ ${kdate(M.bD,false)} ${b1+i}교시로 이동${M.memo?' · '+M.memo:''}`,note:M.memo});
      t.swaps.push({id:uid(),pair:pid,mv:1,date:M.bD,which:M.which,period:b1+i,text:A[i],memo:`⬅️ ${kdate(M.aD,false)} ${a1+i}교시에서 이동${M.memo?' · '+M.memo:''}`,note:M.memo})}
    toast(`${kdate(M.aD,false)} ${len>1?a1+'~'+a2:a1}교시 수업을 ${kdate(M.bD,false)} ${len>1?b1+'~'+(b1+len-1):b1}교시로 옮겼어요`);
  }else if(M.mode==='pair'){
    if(M.aD===M.bD&&!(b1>a2||b1+len-1<a1)){toast('A와 B 교시가 겹쳐요');return}
    if(b1+len-1>swN(M.bD)){toast('B 쪽 교시가 모자라요');return}
    const A=[],B=[];for(let i=0;i<len;i++){A.push(curCell(M.which,M.aD,a1+i));B.push(curCell(M.which,M.bD,b1+i))}
    for(let i=0;i<len;i++){const pid=uid();clear(M.aD,a1+i);clear(M.bD,b1+i);
      t.swaps.push({id:uid(),pair:pid,date:M.aD,which:M.which,period:a1+i,text:B[i],memo:`⇄ ${kdate(M.bD,false)} ${b1+i}교시와 교체${M.memo?' · '+M.memo:''}`,note:M.memo});
      t.swaps.push({id:uid(),pair:pid,date:M.bD,which:M.which,period:b1+i,text:A[i],memo:`⇄ ${kdate(M.aD,false)} ${a1+i}교시와 교체${M.memo?' · '+M.memo:''}`,note:M.memo})}
    toast(`${kdate(M.aD,false)} ${len>1?a1+'~'+a2:a1}교시 ⇄ ${kdate(M.bD,false)} ${len>1?b1+'~'+(b1+len-1):b1}교시 맞바꿨어요`);
  }else{
    const text=((document.getElementById('sw_text')||{}).value??M.text).trim();
    for(let p=a1;p<=a2;p++){clear(M.aD,p);if(text===swapCell(M.which,M.aD,p))continue;t.swaps.push({id:uid(),date:M.aD,which:M.which,period:p,text,memo:M.memo})}
    toast(`${kdate(M.aD,false)} ${len>1?a1+'~'+a2:a1}교시를 고쳤어요`);
  }
  ttDate=M.aD;save();closeModal();
}
function delSwap(id){const w=TT().swaps.find(x=>x.id===id);if(!confirm(w&&w.grp==='day'?'하루 시간표 바꾸기를 지우고 원래 시간표로 돌릴까요?':w&&w.pair?'맞바꾼 두 수업을 모두 원래대로 돌릴까요?':'이 수업 교체를 지울까요?\n(기본 시간표로 돌아가요)'))return;if(w&&w.grp==='day'&&TT().dayN)TT().swaps.filter(x=>x.pair===w.pair).forEach(x=>delete TT().dayN[x.date]);TT().swaps=TT().swaps.filter(x=>x.id!==id&&!(w&&w.pair&&x.pair===w.pair));save();closeModal()}
function clearPastSwaps(){if(!confirm('지난 날짜의 수업 교체 기록을 지울까요?'))return;const t=today();TT().swaps=TT().swaps.filter(x=>x.date>=t);save();render()}

/* --- 백업·설정 --- */
function docRuleCard(){
  return `<div class="card"><h3>📎 출결별 필요한 증빙서류</h3>
    <p class="muted" style="margin-top:-4px">한 줄에 서류 하나씩 적어요. 비워 두면 서류를 받지 않아요. 새로 입력하는 출결부터 적용돼요.</p>
    ${[['absent','🗓️ 결석'],['part','⏰ 지각·조퇴·결과']].map(([g,t])=>`<div class="jua" style="color:var(--p5);margin:14px 0 2px">${t}</div>${DOC_KEYS.map(k=>`<label class="lb">${DOC_LABEL[k]}</label><textarea class="dr" data-g="${g}" data-k="${k}" rows="${Math.max(1,docRulesNow()[g][k].length)}">${esc(docRulesNow()[g][k].join('\n'))}</textarea>`).join('')}`).join('')}
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn soft" style="flex:1" onclick="if(confirm('학교 기본값으로 되돌릴까요?')){delete S.docRules2;save();toast('기본값으로 되돌렸어요');render()}">기본값</button><button class="btn" style="flex:2" onclick="saveDocRules()">서류 종류 저장</button></div></div>`;
}
function saveDocRules(){S.docRules2={absent:{},part:{}};document.querySelectorAll('.dr').forEach(t=>S.docRules2[t.dataset.g][t.dataset.k]=t.value.split('\n').map(x=>x.trim()).filter(Boolean));save();toast('서류 종류를 저장했어요 📎');render()}
function exportData(){
  const blob=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`담임수첩_백업_${today()}.json`;document.body.appendChild(a);a.click();a.remove();
  toast('백업 파일을 내려받았어요');
}
function importData(inp){
  const f=inp.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{try{const d=JSON.parse(rd.result);if(!d.students||!d.events)throw 0;
    if(!confirm('지금 데이터를 백업 파일 내용으로 바꿀까요?'))return;S=Object.assign(def(),d);save();toast('불러오기 완료 🎉');render()}catch(e){toast('올바른 백업 파일이 아니에요')}};
  rd.readAsText(f);inp.value='';
}
function resetAll(){if(!confirm('정말 모든 데이터를 지울까요?'))return;if(!confirm('되돌릴 수 없어요. 백업은 받아 두셨나요?'))return;localStorage.removeItem(KEY);S=def();save();toast('초기화했어요');go('home')}

/* ========== ⚙️ 설정: 카테고리별 ========== */
let SET_CAT=null;
const SET_CATS=[
  ['theme','🎨','테마','구름 · 토끼 · 야옹이 · 하트 · 고래'],
  ['sec','🔐','보안 · 비밀번호','앱 잠금 비밀번호 바꾸기'],
  ['gh','☁️','GitHub 연동','토큰 · 기록 암호 · 동기화'],
  ['nf','🔔','알림 · 위젯','조·종례·업무 알림, 위젯'],
  ['tt','🕘','시간표','사진·엑셀·PDF로 가져오기 · 교시'],
  ['st','👩‍🎓','학생 명단','사진·엑셀·PDF로 가져오기'],
  ['doc','📎','출결 증빙서류','출결별 필요한 서류'],
  ['bak','💾','백업 · 초기화','파일로 저장 · 불러오기'],
];
function pSettings(){
  if(!SET_CAT){
    return installCard('settings')+`<div class="card setlist">${SET_CATS.map(([k,e,t,d])=>`<button class="setrow" onclick="SET_CAT='${k}';render();window.scrollTo(0,0)"><span class="sete">${e}</span><span class="sett"><b>${t}</b><small>${k==='gh'?(syncOn()?'연동 켜짐 · '+esc(SY.repo):'연동 꺼짐'):k==='nf'?(nfDevOn()?'이 기기 알림 켜짐':d):k==='sec'?(lockHash()?'비밀번호 바꿈 · '+d:'처음 비밀번호 사용 중'):d}</small></span><span class="setarr">›</span></button>`).join('')}</div>`;
  }
  const back=`<button class="setback" onclick="SET_CAT=null;render();window.scrollTo(0,0)">‹ 설정 목록</button>`;
  const c=SET_CATS.find(x=>x[0]===SET_CAT)||SET_CATS[0];
  const head=back+`<div class="sethead"><span>${c[1]}</span>${c[2]}</div>`;
  if(SET_CAT==='theme')return head+themeCard();
  if(SET_CAT==='sec')return head+secCard();
  if(SET_CAT==='gh')return head+syncCard()+(syncOn()?ghManageCard():'');
  if(SET_CAT==='nf')return head+nfCard()+widgetCard();
  if(SET_CAT==='tt')return head+`<div class="card"><h3>📥 시간표 가져오기</h3><p class="muted" style="margin-top:-4px">시간표 사진·엑셀·PDF에서 글자를 읽어 표로 채워 줘요. 저장하기 전에 칸을 고칠 수 있어요.</p>
      <button class="btn full" onclick="openImport('tt')">📷 사진 · 엑셀 · PDF로 가져오기</button>
      <div class="row" style="gap:8px;margin-top:8px"><button class="btn soft sm" style="flex:1" onclick="ttView='cls';go('more','timetable')">🏫 우리반 기본 고치기</button><button class="btn soft sm" style="flex:1" onclick="ttView='my';go('more','timetable')">👩‍🏫 내 수업 고치기</button></div></div>`+ttSettings();
  if(SET_CAT==='st')return head+`<div class="card"><h3>📥 학생 명단 가져오기</h3><p class="muted" style="margin-top:-4px">명렬표 사진·엑셀·PDF에서 번호·이름·성별·연락처를 찾아요. 저장하기 전에 고칠 수 있어요.</p>
      <button class="btn full" onclick="openImport('st')">📷 사진 · 엑셀 · PDF로 가져오기</button>
      <div class="row" style="gap:8px;margin-top:8px"><button class="btn soft sm" style="flex:1" onclick="openBulk()">📋 글로 한 번에 등록</button><button class="btn soft sm" style="flex:1" onclick="go('more','students')">👩‍🎓 명단 관리 ›</button></div>
      <p class="muted" style="font-size:12px;margin:8px 0 0">지금 재적 ${activeStudents().length}명 (남 ${activeStudents().filter(s=>s.gender!=='여').length} · 여 ${activeStudents().filter(s=>s.gender==='여').length})</p></div>`;
  if(SET_CAT==='doc')return head+docRuleCard();
  if(SET_CAT==='bak'){const size=(new Blob([JSON.stringify(S)]).size/1024).toFixed(1);
    return head+`<div class="card"><h3>💾 백업</h3>
    <p class="muted" style="margin-top:-4px">${syncOn()?'GitHub 연동이 켜져 있어서 기록이 자동으로 저장돼요. 필요할 때 파일로도 따로 받아 둘 수 있어요.':'모든 기록은 <b>이 기기(브라우저)</b>에만 저장돼요. 가끔 백업 파일을 받아 두세요.'}</p>
    <p class="muted">현재 데이터: ${size}KB</p>
    <button class="btn full" onclick="exportData()">📥 백업 파일 내려받기</button>
    <button class="btn soft full" style="margin-top:10px" onclick="document.getElementById('imp').click()">📤 백업 파일 불러오기</button>
    <input type="file" id="imp" accept=".json,application/json" style="display:none" onchange="importData(this)">
    <p class="muted" style="font-size:12px;margin:8px 0 0">⚠️ 백업 파일에는 학생 개인정보가 그대로 들어 있어요. 공개된 곳에 올리지 마세요.</p></div>
    <div class="card"><h3>🧺 초기화</h3><button class="btn warn full" onclick="resetAll()">모든 데이터 지우기</button></div>`}
  return head;
}
/* --- 🔐 앱 잠금 비밀번호 --- */
function lockHash(){return (S.sec&&S.sec.pinHash)||localStorage.getItem('hr_pin_hash')||''}
async function pinHashOf(p){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('homeroom-pin|'+p));return u8b64(new Uint8Array(b))}
async function checkPin(p){const h=lockHash();if(!h)return p===PW;try{return (await pinHashOf(p))===h}catch(e){return false}}
function secCard(){
  return `<div class="card"><h3>🔒 앱 잠금 비밀번호</h3>
    <p class="muted" style="margin-top:-4px">앱을 열 때 묻는 숫자 4자리예요. 바꾸면 GitHub 연동으로 <b>다른 기기에도 같이 바뀌어요.</b></p>
    <label class="lb">지금 비밀번호</label><input id="pin_old" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="숫자 4자리">
    <label class="lb">새 비밀번호</label><input id="pin_new" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="숫자 4자리">
    <input id="pin_new2" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="새 비밀번호 한 번 더" style="margin-top:8px">
    <button class="btn full" style="margin-top:12px" onclick="changePin()">🔐 비밀번호 바꾸기</button>
    <p class="muted" style="font-size:12px;margin:8px 0 0">이 비밀번호는 화면 잠금용이에요. GitHub 기록을 여는 <b>기록 암호</b>와는 따로예요.</p></div>
  <div class="card"><h3>🙈 잠그기</h3><button class="btn soft full" onclick="lockNow()">지금 잠그기</button></div>`;
}
async function changePin(){
  const o=document.getElementById('pin_old').value.trim(),n=document.getElementById('pin_new').value.trim(),n2=document.getElementById('pin_new2').value.trim();
  if(!(await checkPin(o))){toast('⚠️ 지금 비밀번호가 맞지 않아요');return}
  if(!/^\d{4}$/.test(n)){toast('새 비밀번호는 숫자 4자리로 정해 주세요');return}
  if(n!==n2){toast('새 비밀번호 두 개가 달라요');return}
  const h=await pinHashOf(n);S.sec=Object.assign({},S.sec,{pinHash:h,at:new Date().toISOString()});localStorage.setItem('hr_pin_hash',h);save();
  toast('잠금 비밀번호를 바꿨어요 🔐');render();
}
/* --- ☁️ 토큰 · 기록 암호 바꾸기 --- */
function ghManageCard(){
  return `<div class="card"><h3>🔑 토큰 바꾸기</h3><p class="muted" style="margin-top:-4px">토큰이 만료됐거나 새로 만들었을 때 넣어요. 기록 암호는 그대로예요.</p>
    <div class="pwrap"><input id="gh_tok" type="password" autocomplete="off" placeholder="새 토큰 github_pat_…"><button type="button" class="eye" onclick="peek('gh_tok',this)">보기</button></div>
    <button class="btn soft full" style="margin-top:8px" onclick="changeToken()">🔑 새 토큰으로 바꾸기</button></div>
  <div class="card"><h3>🔐 기록 암호 바꾸기</h3><p class="muted" style="margin-top:-4px">GitHub에 저장된 기록을 <b>새 암호로 다시 잠가요.</b> 바꾼 뒤에는 <b>다른 기기에서도 연동을 끄고 새 암호로 다시 연결</b>해야 해요. 지난 하루 백업 파일은 예전 암호로 남아요.</p>
    <div class="pwrap"><input id="gh_old" type="password" autocomplete="off" placeholder="지금 기록 암호"><button type="button" class="eye" onclick="peek('gh_old',this)">보기</button></div>
    <div class="pwrap" style="margin-top:8px"><input id="gh_new" type="password" autocomplete="new-password" placeholder="새 기록 암호 (8자 이상)"><button type="button" class="eye" onclick="peek('gh_new',this)">보기</button></div>
    <input id="gh_new2" type="password" autocomplete="new-password" placeholder="새 기록 암호 한 번 더" style="margin-top:8px">
    <button class="btn warn full" style="margin-top:10px" onclick="changeRecPw()">🔐 기록 암호 바꾸기</button></div>`;
}
async function changeToken(){
  const tok=document.getElementById('gh_tok').value.trim();if(!tok){toast('새 토큰을 붙여 넣어 주세요');return}
  try{const r=await fetch(`https://api.github.com/repos/${SY.repo}`,{cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+tok}});
    if(r.status===401){toast('⚠️ 토큰이 맞지 않아요');return}if(!r.ok){toast('⚠️ 이 토큰으로 저장소를 열 수 없어요. 권한을 확인해 주세요');return}}
  catch(e){toast('⚠️ 인터넷 연결을 확인해 주세요');return}
  SY.tok=tok;saveSY();syncState.err='';toast('새 토큰으로 바꿨어요 🔑');render();startSync();
}
async function changeRecPw(){
  const o=document.getElementById('gh_old').value,n=document.getElementById('gh_new').value,n2=document.getElementById('gh_new2').value;
  if(o!==SY.pw){toast('⚠️ 지금 기록 암호가 맞지 않아요');return}
  if(n.length<8){toast('새 기록 암호는 8자 이상으로 정해 주세요');return}
  if(n!==n2){toast('새 기록 암호 두 개가 달라요');return}
  if(n===o){toast('지금과 같은 암호예요');return}
  if(!confirm('기록을 새 암호로 다시 잠글까요?\n다른 기기는 연동을 끄고 새 암호로 다시 연결해야 해요.'))return;
  try{
    toast('먼저 최신 기록을 맞추는 중이에요…');await syncNow(false);if(syncState.status==='err'){toast('⚠️ '+(syncState.err||'연동 오류를 먼저 해결해 주세요'));return}
    const old={pw:SY.pw,salt:SM.salt};SY.pw=n;SM.salt=u8b64(crypto.getRandomValues(new Uint8Array(16)));
    const body={message:`담임 수첩 기록 암호 변경 ${today()} (암호화)`,content:b64e(JSON.stringify(await sealData(S)))};if(SM.sha)body.sha=SM.sha;
    try{const r=await gh(dataPath('data.json'),{method:'PUT',body});SM.sha=r.json.content.sha;SM.etag=null;SM.base=JSON.stringify(S);SM.dirty=false;saveSM();saveSY()}
    catch(e){SY.pw=old.pw;SM.salt=old.salt;saveSM();toast('⚠️ 다시 잠그지 못했어요. 잠시 뒤에 다시 해 주세요');return}
    toast('기록 암호를 바꿨어요 🔐 다른 기기도 새 암호로 다시 연결해 주세요');render();
  }catch(e){toast('⚠️ 기록 암호를 바꾸지 못했어요')}
}

/* ========== 📥 가져오기: 사진(글자 인식)·엑셀·PDF → 시간표 / 학생 명단 ==========
   필요한 도구는 처음 쓸 때만 내려받아요 (엑셀 SheetJS · PDF pdf.js · 사진 Tesseract.js).
   읽은 내용은 바로 저장하지 않고, 표로 보여 준 뒤 고쳐서 넣어요. 파일은 어디에도 올리지 않아요. */
const LIB={xlsx:'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
  pdf:'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',pdfw:'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
  ocr:'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'};
const _libP={};
function loadLib(k){return _libP[k]=_libP[k]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=LIB[k];s.onload=ok;s.onerror=()=>{delete _libP[k];no(new Error('lib'))};document.head.appendChild(s)})}
function impStep(t,p){const e=document.getElementById('imp_st');if(e)e.innerHTML=`<div class="impbar"><i style="width:${Math.round((p||0)*100)}%"></i></div><div>${t}</div>`}
/* 파일 → 줄(칸 배열) 목록 */
async function fileRows(f){
  const name=(f.name||'').toLowerCase();
  if(/\.(xlsx|xls|csv|ods)$/.test(name)||/sheet|excel|csv/.test(f.type)){
    impStep('엑셀 도구를 불러오는 중…',.15);await loadLib('xlsx');impStep('엑셀을 읽는 중…',.5);
    const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const rows=[];
    wb.SheetNames.filter(n=>!/사용법|안내|설명/.test(n)).forEach(n=>XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:false,defval:''}).forEach(r=>rows.push(r.map(c=>String(c??'').trim()))));
    return {rows,how:'엑셀'};
  }
  if(/\.pdf$/.test(name)||f.type==='application/pdf'){
    impStep('PDF 도구를 불러오는 중…',.1);await loadLib('pdf');pdfjsLib.GlobalWorkerOptions.workerSrc=LIB.pdfw;
    const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;const rows=[];let txt=0;const all=[];let yoff=0;
    for(let i=1;i<=Math.min(doc.numPages,5);i++){
      impStep(`PDF ${i}쪽을 읽는 중…`,.2+.3*i/doc.numPages);
      const pg=await doc.getPage(i);const tc=await pg.getTextContent();
      const vp0=pg.getViewport({scale:1});
      const raw=tc.items.filter(it=>it.str&&it.str.trim()).map(it=>{const h=Math.abs(it.transform[3])||it.height||10;return {s:it.str.trim(),x:it.transform[4],y:yoff+vp0.height-it.transform[5]-h,w:it.width||h*it.str.length*.9,h}});txt+=raw.length;
      const items=mergeWords(raw);items.forEach(x=>all.push(x));groupRows(items).forEach(r=>rows.push(r));yoff+=vp0.height+50;
      if(!items.length){ // 스캔한 PDF: 그림으로 바꿔서 글자 인식
        const vp=pg.getViewport({scale:2.2});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
        await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;const o=mergeWords(await ocrItems(c),.55);o.forEach(x=>all.push({...x,y:x.y+yoff*2.2}));groupRows(o).forEach(r=>rows.push(r));
      }
    }
    return {rows,items:all,how:txt?'PDF':'PDF(글자 인식)'};
  }
  if(/^image\//.test(f.type)||/\.(png|jpe?g|webp|heic|bmp|gif)$/.test(name)){
    const img=await fileImage(f);const items=mergeWords(await ocrItems(img),.55);return {rows:groupRows(items),items,how:'사진(글자 인식)'};
  }
  if(/\.(txt|tsv)$/.test(name)||/^text\//.test(f.type)){return {rows:(await f.text()).split(/\r?\n/).map(l=>l.split(/\t|\s{2,}|,/).map(x=>x.trim()).filter(Boolean)),how:'글'}}
  throw new Error('type');
}
/* 같은 줄(y가 비슷한)끼리 묶어 줄 목록으로 */
function lineGroups(items){
  const L=[...items].sort((a,b)=>(a.y+a.h/2)-(b.y+b.h/2)||a.x-b.x);const out=[];let cur=null;
  L.forEach(it=>{const cy=it.y+it.h/2;if(!cur||Math.abs(cur.cy-cy)>Math.max(4,Math.min(cur.h,it.h)*.55)){cur={cy,h:it.h,c:[]};out.push(cur)}cur.c.push(it)});
  out.forEach(r=>r.c.sort((a,b)=>a.x-b.x));return out;
}
function groupRows(items){return lineGroups(items).map(r=>r.c.map(c=>c.s))}
/* 낱자로 쪼개진 글자를 낱말로 붙여요 (PDF) */
function mergeWords(items,k=.3){
  const out=[];lineGroups(items).forEach(r=>{let p=null;r.c.forEach(it=>{
    if(p&&it.x-(p.x+p.w)<Math.max(1.5,Math.min(p.h,it.h)*k)){p.s+=it.s;p.w=it.x+it.w-p.x;p.h=Math.max(p.h,it.h)}
    else{p={...it};out.push(p)}})});
  return out;
}
function fileImage(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f);const im=new Image();im.onload=()=>{
  // 작은 사진은 키우고, 흑백으로 바꿔서 글자를 더 잘 읽게 해요
  const sc=Math.min(3.5,Math.max(1,2400/Math.max(im.width,im.height)));const c=document.createElement('canvas');c.width=im.width*sc;c.height=im.height*sc;
  const g=c.getContext('2d');g.filter='grayscale(1) contrast(1.35)';g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c)};im.onerror=()=>no(new Error('img'));im.src=u})}
async function ocrItems(src){
  impStep('글자 인식 도구를 불러오는 중… (처음 한 번은 1분쯤 걸려요)',.1);await loadLib('ocr');
  const w=await Tesseract.createWorker('kor',1,{logger:m=>{if(m.status==='recognizing text')impStep(`사진 속 글자를 읽는 중… ${Math.round(m.progress*100)}%`,.35+.6*m.progress);else if(/load/.test(m.status))impStep('한글 글자 자료를 받는 중…',.2+.15*(m.progress||0))}});
  try{
    await w.setParameters({preserve_interword_spaces:'1',tessedit_pageseg_mode:(IMP&&IMP.kind==='st')?'11':'3'});
    const r=await w.recognize(src);
    return (r.data.words||[]).map(x=>({...x,text:(x.text||'').replace(/[|｜_—~=]/g,'').trim()})).filter(x=>x.text&&!/^[ㄱ-ㅎㅏ-ㅣ.,:;'"`]+$/.test(x.text)&&x.confidence>25).map(x=>({s:x.text.replace(/[|｜]/g,'').trim(),x:x.bbox.x0,y:x.bbox.y0,w:x.bbox.x1-x.bbox.x0,h:x.bbox.y1-x.bbox.y0}));
  }finally{await w.terminate()}
}
/* --- 학생 명단 읽기 --- */
function parseStudents(rows){
  const out=[];const seen=new Set();
  rows.forEach(r=>{
    const line=r.join('  ');const phones=line.match(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/g)||[];
    const re=/(?:^|[^\d])(\d{1,5})\s*(?:번|\.|\))?\s*[,|]?\s*([가-힣]{2,4})(?:\s*[(\[]?\s*(남|여)(?:자|학생)?\s*[)\]]?)?/g;let m;const found=[];
    while((m=re.exec(line))){let n=m[1];if(n.length>=4)n=String(+n.slice(-2));else n=String(+n);if(!+n||+n>60)continue;
      if(/^(학번|이름|성명|번호|성별|비고|연락처|보호자|학생|학년|반|담임|명렬표|출석부)$/.test(m[2])||/(학년|명렬|학급|출석부|연락처)$/.test(m[2]))continue;found.push({no:n,name:m[2],gender:m[3]||''})}
    if(!found.length){ // 번호 칸·이름 칸이 따로 있는 엑셀
      const ni=r.findIndex(c=>/^\d{1,5}$/.test(c));const nm=r.findIndex(c=>/^[가-힣]{2,4}$/.test(c)&&!/^(남|여|남자|여자)$/.test(c));
      if(ni>=0&&nm>=0){let n=r[ni];n=String(n.length>=4?+n.slice(-2):+n);found.push({no:n,name:r[nm],gender:(r.find(c=>/^(남|여)(자)?$/.test(c))||'').slice(0,1)})}
    }
    if(!found.length){ // 번호를 못 읽은 줄: 이름만 있으면 앞 번호 다음으로
      const toks=r.map(c=>String(c).trim()).filter(Boolean);const nmT=toks.filter(c=>/^[가-힣]+$/.test(c)&&!/^(남|여)(자|학생)?$/.test(c));
      let nm=nmT.find(c=>c.length>=2&&c.length<=4);if(!nm&&nmT.length>=2&&(nmT[0]+nmT[1]).length<=4)nm=nmT[0]+nmT[1];
      if(nm&&!/(학년|반|명렬|학급|출석부|연락처|이름|성명|번호|성별)$/.test(nm)){const prev=out.length?+out[out.length-1].no:0;found.push({no:String(prev+1),name:nm,gender:(toks.find(c=>/^(남|여)(자|학생)?$/.test(c))||'').slice(0,1)})}
    }
    if(!found.length)return;
    if(found.length===1){const g=r.find(c=>/^(남|여)(자|학생)?$/.test(c));if(g&&!found[0].gender)found[0].gender=g.slice(0,1);found[0].phone=(phones[0]||'').replace(/[.\s]/g,'-');found[0].parent=(phones[1]||'').replace(/[.\s]/g,'-')}
    found.forEach(s=>{const k=s.no+'|'+s.name;if(seen.has(k))return;seen.add(k);out.push(s)});
  });
  return out.sort((a,b)=>+a.no-+b.no);
}
/* --- 시간표 읽기 → grid[교시][요일 0~4] --- */
const WDR=/^(월|화|수|목|금)(요일)?$/;
function ttCellText(c){c=String(c||'').replace(/\s*\n\s*/g,' ').replace(/\s+/g,' ').trim();if(!c)return '';
  if(/T$/.test(c))return c;const m=c.match(/^(.+?)\s+([가-힣]{2,4})(?:\s*(?:선생님|쌤|교사|T))?$/);
  return m&&m[1].length<=8?`${m[1]} ${m[2]}T`:c}
/* 위치로 읽기: 월~금 제목 칸의 가로 위치 + 교시 숫자의 세로 위치로 칸을 정해요 */
function parseTTPos(items){
  if(!items||!items.length)return null;
  const hd=items.filter(it=>WDR.test(it.s.replace(/\s/g,'')));
  const days={};hd.forEach(it=>{const d='월화수목금'.indexOf(it.s.replace(/\s/g,'')[0]);if(d>=0&&!(d in days))days[d]=it});
  if(Object.keys(days).length<3)return null;
  const ds=Object.keys(days).map(Number).sort();const cx=d=>days[d].x+days[d].w/2;
  const gap=(cx(ds[ds.length-1])-cx(ds[0]))/(ds[ds.length-1]-ds[0]);const c0=cx(ds[0])-ds[0]*gap;
  const colX=[0,1,2,3,4].map(d=>days[d]?cx(d):c0+d*gap);
  const hy=Math.max(...Object.values(days).map(it=>it.y+it.h));
  const isPer=it=>/^[1-9](교시)?$/.test(it.s.replace(/\s/g,''))&&it.y>hy-2&&it.x+it.w/2<colX[0]-gap*.45;
  const per=items.filter(isPer).map(it=>({p:+it.s.replace(/\D/g,'')[0],cy:it.y+it.h/2})).sort((a,b)=>a.cy-b.cy);
  if(per.length<2){ // 교시 숫자를 못 읽었을 때: 줄 순서대로 (과목 줄 → 선생님 줄)
    const colOf=it=>{const mx=it.x+it.w/2;let d=-1,best=1e9;colX.forEach((x,i)=>{const dd=Math.abs(x-mx);if(dd<best){best=dd;d=i}});return best>gap*.6?-1:d};
    const g=[];let lastT=false;
    lineGroups(items.filter(it=>it.y>=hy-2&&!hd.includes(it))).forEach(l=>{
      const cells=['','','','',''];l.c.forEach(it=>{const d=colOf(it);if(d>=0)cells[d]=(cells[d]+' '+it.s).trim()});
      const vals=cells.filter(Boolean);if(!vals.length)return;
      const nameLike=vals.filter(v=>/^[가-힣]{3}(T|선생님)?$/.test(v)).length>=Math.max(1,vals.length*.6);
      if(nameLike&&g.length&&!lastT){const r=g[g.length-1];cells.forEach((v,d)=>{if(v&&r[d])r[d]=`${r[d]} ${v.replace(/(T|선생님)$/,'')}T`;else if(v&&!r[d])r[d]=v});lastT=true}
      else{g.push(cells.map(v=>v));lastT=false}
    });
    if(!g.length)return null;return {grid:g.slice(0,9).map(r=>r.map(ttCellText)),found:g.length};
  }
  const span=(per[per.length-1].cy-per[0].cy)/(per.length-1);
  const grid=Array.from({length:9},()=>[[],[],[],[],[]]);
  items.forEach(it=>{
    if(it.y<hy-2||hd.includes(it)||isPer(it))return;
    const mx=it.x+it.w/2;let d=-1,best=1e9;colX.forEach((x,i)=>{const dd=Math.abs(x-mx);if(dd<best){best=dd;d=i}});if(best>gap*.6)return;
    const my=it.y+it.h/2;let k=-1;best=1e9;per.forEach((q,i)=>{const dd=Math.abs(q.cy-my);if(dd<best){best=dd;k=i}});if(best>span*.75)return;
    grid[per[k].p-1][d].push(it);
  });
  const out=grid.map(r=>r.map(c=>ttCellText(lineGroups(mergeWords(c,.6)).map(l=>l.c.map(x=>x.s).join(' ')).join(' '))));
  let maxP=0;out.forEach((r,i)=>{if(r.some(Boolean))maxP=i+1});
  return maxP?{grid:out.slice(0,Math.max(maxP,6)),found:maxP}:null;
}
function parseTT(rows,items){
  const pos=parseTTPos(items);if(pos)return pos;
  const N=9;const grid=Array.from({length:N},()=>['','','','','']);let found=0;
  let hi=rows.findIndex(r=>r.filter(c=>WDR.test(String(c).trim())).length>=3);
  let cols=null;if(hi>=0){cols=[];rows[hi].forEach((c,i)=>{const m=String(c).trim().match(WDR);if(m)cols.push([i,'월화수목금'.indexOf(m[1])])})}
  const body=hi>=0?rows.slice(hi+1):rows;let last=-1;
  body.forEach(r=>{
    const c0=String(r[0]||'').trim();const pm=c0.match(/^(\d)\s*(교시)?$/)||c0.match(/^(\d)\s*교시\s*(.*)$/);
    if(pm){
      const p=+pm[1]-1;if(p<0||p>=N)return;let cells;
      if(cols&&r.length>=Math.max(...cols.map(x=>x[0]))){cols.forEach(([ci,d])=>{if(d>=0)grid[p][d]=ttCellText(r[ci])});}
      else{cells=r.slice(1).map(String).filter(x=>x.trim()&&!/^\d{1,2}:\d{2}/.test(x));if(pm[2]&&pm[2].length>2)cells.unshift(pm[2]);cells.slice(0,5).forEach((v,d)=>grid[p][d]=ttCellText(v))}
      if(grid[p].some(Boolean)){found++;last=p}
    }else if(last>=0&&r.length>=3&&r.every(c=>/^[가-힣]{2,4}(T|선생님)?$/.test(String(c).trim()))){
      // 바로 위 줄 과목 아래에 적힌 선생님 이름
      r.slice(0,5).forEach((nm,d)=>{const v=grid[last][d];if(v&&!/T$/.test(v))grid[last][d]=`${v} ${String(nm).replace(/(T|선생님)$/,'')}T`});
    }
  });
  let maxP=0;grid.forEach((r,i)=>{if(r.some(Boolean))maxP=i+1});
  return {grid:grid.slice(0,Math.max(maxP,6)),found};
}
/* --- 가져오기 창 --- */
let IMP=null;
function openImport(kind){
  IMP={kind,which:'cls',rows:null,list:null,grid:null,how:''};
  openModal(`<h2>${kind==='tt'?'🕘 시간표':'👩‍🎓 학생 명단'} 가져오기</h2>
    <p class="muted" style="margin-top:-2px">${kind==='tt'?'시간표 <b>사진</b>, <b>엑셀</b>, <b>PDF</b>를 고르면 글자를 읽어서 표로 채워요.':'명렬표 <b>사진</b>, <b>엑셀</b>, <b>PDF</b>를 고르면 번호·이름·성별·연락처를 찾아요.'} 읽은 결과는 저장하기 전에 고칠 수 있어요.</p>
    ${kind==='tt'?`<div class="seg2 small" style="margin:6px 0"><button class="on" data-w="cls" onclick="IMP.which='cls';this.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===this))">🏫 우리반 시간표</button><button data-w="my" onclick="IMP.which='my';this.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===this))">👩‍🏫 내 수업</button></div>`:''}
    <label class="impdrop"><input type="file" accept="image/*,.pdf,.xlsx,.xls,.csv,.ods,.txt" onchange="impFile(this.files[0])"><span class="impic">📎</span><b>파일 고르기</b><small>사진 · 엑셀(xlsx·csv) · PDF</small></label>
    <label class="impdrop cam"><input type="file" accept="image/*" capture="environment" onchange="impFile(this.files[0])"><span class="impic">📷</span><b>바로 찍기</b><small>휴대폰 카메라로</small></label>
    <a class="imptpl" href="./templates/${kind==='tt'?'시간표':'학생명단'}_양식.xlsx" download="${kind==='tt'?'시간표':'학생명단'}_양식.xlsx">📄 엑셀 양식 받기 <small>칸에 맞춰 적으면 가장 정확해요</small></a>
    <div id="imp_st" class="impst"></div><div id="imp_res"></div>
    <button class="btn soft full" style="margin-top:10px" onclick="closeModal()">닫기</button>`);
}
async function impFile(f){
  if(!f)return;const res=document.getElementById('imp_res');res.innerHTML='';
  try{
    impStep('파일을 여는 중…',.05);const {rows,items,how}=await fileRows(f);IMP.rows=rows;IMP.how=how;
    if(IMP.kind==='st'){IMP.list=parseStudents(rows);if(!IMP.list.length)IMP.list=[{no:'1',name:'',gender:''}]}
    else{IMP.grid=parseTT(rows,items).grid}
    const nF=IMP.kind==='st'?IMP.list.filter(x=>x.name).length:IMP.grid.filter(r=>r.some(Boolean)).length;
    impStep(nF?`${how}에서 ${IMP.kind==='st'?`학생 ${nF}명을`:`${nF}개 교시를`} 찾았어요. 틀린 곳은 고쳐 주세요 ✏️`:`${how}에서 내용을 찾지 못했어요. 표에 직접 적거나, 더 반듯한 사진·엑셀로 다시 해 보세요`,1);
    impRender();
  }catch(e){
    impStep(e.message==='lib'?'⚠️ 읽기 도구를 받지 못했어요. 인터넷 연결을 확인해 주세요':e.message==='type'?'⚠️ 사진·엑셀·PDF 파일만 읽을 수 있어요':'⚠️ 파일을 읽지 못했어요. 더 밝고 반듯하게 찍은 사진이나 엑셀 파일로 다시 해 보세요',0);
    console.warn(e);
  }
}
function impRender(){
  const res=document.getElementById('imp_res');if(!res)return;
  if(IMP.kind==='st'){
    res.innerHTML=`<div class="impst-t"><span>번호</span><span>이름</span><span>성별</span><span>연락처</span><span></span></div>
      ${IMP.list.map((s,i)=>`<div class="impst-r"><input value="${esc(s.no)}" inputmode="numeric" oninput="IMP.list[${i}].no=this.value"><input value="${esc(s.name)}" oninput="IMP.list[${i}].name=this.value"><button class="impg ${s.gender==='여'?'f':''}" onclick="IMP.list[${i}].gender=IMP.list[${i}].gender==='여'?'남':'여';impRender()">${s.gender==='여'?'여':'남'}</button><input value="${esc(s.phone||'')}" placeholder="010-…" oninput="IMP.list[${i}].phone=this.value"><button class="impx" onclick="IMP.list.splice(${i},1);impRender()">✕</button></div>`).join('')}
      <button class="btn soft sm full" style="margin-top:6px" onclick="IMP.list.push({no:String((+(IMP.list[IMP.list.length-1]||{}).no||0)+1),name:'',gender:''});impRender()">＋ 줄 추가</button>
      <p class="muted" style="font-size:12px;margin:8px 0 0">같은 번호의 학생이 이미 있으면 이름·성별·연락처를 새로 바꾸고, 없으면 새로 넣어요. 출결 기록은 그대로 남아요.</p>
      <button class="btn full" style="margin-top:8px" onclick="impApply()">👩‍🎓 명단에 넣기 (${IMP.list.filter(x=>x.name.trim()).length}명)</button>`;
  }else{
    const g=IMP.grid;
    res.innerHTML=`<div class="impgrid"><div class="h"></div>${'월화수목금'.split('').map(w=>`<div class="h">${w}</div>`).join('')}
      ${g.map((r,p)=>`<div class="h">${p+1}</div>${r.map((v,d)=>`<input value="${esc(v)}" oninput="IMP.grid[${p}][${d}]=this.value" placeholder="-">`).join('')}`).join('')}</div>
      <div class="row" style="gap:6px;margin-top:6px"><button class="btn soft sm" style="flex:1" onclick="IMP.grid.push(['','','','','']);impRender()">＋ 교시</button><button class="btn soft sm" style="flex:1" onclick="if(IMP.grid.length>1){IMP.grid.pop();impRender()}">－ 교시</button></div>
      <p class="muted" style="font-size:12px;margin:8px 0 0">칸마다 "과목 선생님T"처럼 적으면 돼요. 빈 칸은 수업 없음이에요. 요일별 교시 수(월·금 6, 화·수·목 7)는 그대로 둬요.</p>
      <button class="btn full" style="margin-top:8px" onclick="impApply()">🕘 ${IMP.which==='cls'?'우리반':'내 수업'} 기본 시간표로 저장</button>`;
  }
}
function impApply(){
  if(IMP.kind==='st'){
    const L=IMP.list.filter(x=>x.name.trim());if(!L.length){toast('이름을 하나 이상 적어 주세요');return}
    let add=0,upd=0;
    L.forEach(x=>{const no=String(+x.no||x.no).trim();const s=S.students.find(y=>String(y.no)===no&&isActive(y));
      if(s){s.name=x.name.trim();if(x.gender)s.gender=x.gender;if(x.phone)s.phone=x.phone.trim();if(x.parent)s.parent=x.parent.trim();upd++}
      else{S.students.push({id:uid(),no,name:x.name.trim(),gender:x.gender||'남',status:'재학',phone:(x.phone||'').trim(),parent:(x.parent||'').trim(),memo:''});add++}});
    save();closeModal();toast(`새로 ${add}명 · 바뀐 ${upd}명 넣었어요 👩‍🎓`);render();
  }else{
    const t=TT();const w=IMP.which;t[w]=t[w]||{};const n=IMP.grid.length;
    for(let d=1;d<=5;d++){const cur=t[w][d]||[];t[w][d]=Array.from({length:Math.max(n,cur.length)},(_,i)=>i<n?String(IMP.grid[i][d-1]||'').trim():'')}
    if(n>t.periods)t.periods=n;
    save();closeModal();toast(`${w==='cls'?'우리반':'내 수업'} 시간표를 저장했어요 🕘`);render();
  }
}

/* ========== ☁️ GitHub 실시간 연동 ==========
   기록(S)을 앱 저장소(teacher)의 teacher_data/data.json 에 '암호화해서' 저장해요.
   저장소가 공개라서, 기록 암호를 모르면 아무도 내용을 읽을 수 없게 AES-GCM으로 잠가요.
   - 바뀔 때마다 1초 뒤 GitHub에 올림 (Git 기록에 모든 버전이 남아요)
   - 15초마다, 그리고 앱을 다시 볼 때마다 새 기록을 받아와요
   - 휴대폰과 컴퓨터에서 동시에 고쳐도 항목별로 합쳐요
   - 하루 한 번 backup-날짜.json 도 따로 남겨요
   토큰은 기기마다 따로 저장되고(localStorage), 코드나 기록에는 들어가지 않아요. */
const SYNC_KEY='hr_sync_v2', SYNC_META='hr_sync_meta_v2';
function appRepo(){const h=location.hostname;if(/\.github\.io$/.test(h)){const own=h.split('.')[0];const rp=location.pathname.split('/').filter(Boolean)[0];if(rp)return own+'/'+rp}return 'JinyCode/teacher'}
const SYNC_DEFAULT={repo:appRepo(),dir:'teacher_data',tok:'',pw:''};
const SYNC_POLL_MS=15000;
let SY=(()=>{try{return Object.assign({},SYNC_DEFAULT,JSON.parse(localStorage.getItem(SYNC_KEY))||{})}catch(e){return {...SYNC_DEFAULT}}})();
let SM=(()=>{try{return JSON.parse(localStorage.getItem(SYNC_META))||{}}catch(e){return {}}})();
let syncState={busy:false,status:'',err:'',timer:null,poll:null,pending:null};
function syncOn(){return !!(SY.tok&&SY.pw)}
function saveSY(){localStorage.setItem(SYNC_KEY,JSON.stringify(SY))}
function saveSM(){try{localStorage.setItem(SYNC_META,JSON.stringify(SM))}catch(e){}}
function b64e(str){return btoa(unescape(encodeURIComponent(str)))}
function b64d(b){return decodeURIComponent(escape(atob(String(b).replace(/\s/g,''))))}
/* --- 암호화 (PBKDF2-SHA256 31만 번 → AES-GCM 256) --- */
const KDF_IT=310000;const keyCache={};
function u8b64(u){let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s)}
function b64u8(b){return Uint8Array.from(atob(b),c=>c.charCodeAt(0))}
async function getKey(pw,saltB64){
  const k=pw+'|'+saltB64;if(keyCache[k])return keyCache[k];
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
  keyCache[k]=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64u8(saltB64),iterations:KDF_IT,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  return keyCache[k];
}
async function sealData(obj){
  if(!SM.salt){SM.salt=u8b64(crypto.getRandomValues(new Uint8Array(16)));saveSM()}
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await getKey(SY.pw,SM.salt),new TextEncoder().encode(JSON.stringify(obj)));
  return {app:'homeroom-diary',v:2,at:new Date().toISOString(),enc:{alg:'AES-GCM',kdf:'PBKDF2-SHA256',it:KDF_IT,salt:SM.salt,iv:u8b64(iv),ct:u8b64(new Uint8Array(ct))}};
}
async function openData(file){
  if(file&&file.S&&!file.enc)return file.S;
  const e=file&&file.enc;if(!e)throw Object.assign(new Error('bad'),{bad:true});
  try{
    const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64u8(e.iv)},await getKey(SY.pw,e.salt),b64u8(e.ct));
    if(SM.salt!==e.salt){SM.salt=e.salt;saveSM()}
    return JSON.parse(new TextDecoder().decode(pt));
  }catch(x){throw Object.assign(new Error('pw'),{pw:true})}
}
function encPath(p){return p.split('/').map(encodeURIComponent).join('/')}
function dataPath(f){return (SY.dir?SY.dir.replace(/^\/|\/$/g,'')+'/':'')+f}
async function gh(path,opt={}){
  const r=await fetch(`https://api.github.com/repos/${SY.repo}/contents/${encPath(path)}${opt.method?'':'?t='+Date.now()}`,{
    method:opt.method||'GET',cache:'no-store',
    headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+SY.tok,...(opt.body?{'Content-Type':'application/json'}:{}),...(opt.etag?{'If-None-Match':opt.etag}:{})},
    body:opt.body?JSON.stringify(opt.body):undefined});
  if(r.status===304)return {notModified:true};
  if(!r.ok){const e=new Error('gh '+r.status);e.status=r.status;throw e}
  return {json:await r.json(),etag:r.headers.get('ETag')};
}
/* 3-way 병합: base(마지막으로 맞춘 상태) 기준으로 바뀐 쪽을 살려요. 둘 다 바꾸면 이 기기 쪽이 이겨요 */
function jeq(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function isObj(x){return x&&typeof x==='object'&&!Array.isArray(x)}
function idArr(x){return Array.isArray(x)&&x.length>0&&x.every(o=>isObj(o)&&o.id!=null)}
function merge3(base,local,remote){
  if(jeq(local,base))return remote;
  if(jeq(remote,base))return local;
  if(jeq(local,remote))return local;
  if(isObj(local)&&isObj(remote)){
    const out={};const b=isObj(base)?base:{};
    new Set([...Object.keys(remote),...Object.keys(local)]).forEach(k=>{const v=merge3(b[k],local[k],remote[k]);if(v!==undefined)out[k]=v});
    return out;
  }
  if((idArr(local)||Array.isArray(local)&&!local.length)&&(idArr(remote)||Array.isArray(remote)&&!remote.length)&&(idArr(local)||idArr(remote))){
    const bm=new Map((Array.isArray(base)?base:[]).filter(isObj).map(o=>[o.id,o]));
    const lm=new Map(local.map(o=>[o.id,o])),rm=new Map(remote.map(o=>[o.id,o]));
    const ids=[...remote.map(o=>o.id),...local.map(o=>o.id).filter(id=>!rm.has(id))];
    const out=[];ids.forEach(id=>{const v=merge3(bm.get(id),lm.get(id),rm.get(id));if(v!==undefined)out.push(v)});
    return out;
  }
  return local===undefined&&!jeq(remote,base)?remote:local;
}
function setSyncStatus(st,err){syncState.status=st;syncState.err=err||'';const el=document.getElementById('syncchip');if(el)el.outerHTML=syncChip();const c=document.getElementById('synccard');if(c&&!document.getElementById('modal').classList.contains('show'))c.outerHTML=syncCard()}
function syncChip(){
  if(!syncOn())return `<button id="syncchip" class="hbtn sc off" onclick="go('more','settings');SET_CAT='gh';render()">☁️ 연동 꺼짐</button>`;
  const m={ok:['☁️','연동됨'],busy:['⏳','저장 중'],pull:['🔄','받는 중'],err:['⚠️','연동 오류'],off:['📴','오프라인']}[syncState.status]||['☁️','연동됨'];
  return `<button id="syncchip" class="hbtn sc ${syncState.status}" onclick="syncNow(true)" title="${esc(syncState.err||'')}">${m[0]} ${m[1]}</button>`;
}
function canApplyNow(){
  const a=document.activeElement;
  if(document.getElementById('modal').classList.contains('show'))return false;
  if(document.getElementById('dpick')?.classList.contains('show'))return false;
  if(a&&['INPUT','TEXTAREA','SELECT'].includes(a.tagName))return false;
  return true;
}
function applyRemote(obj){
  S=Object.assign(def(),obj);if(S.theme&&S.theme!==localStorage.getItem('hr_theme')){localStorage.setItem('hr_theme',S.theme);applyTheme(S.theme)}
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(document.getElementById('app').style.display!=='none'){if(canApplyNow())render();else syncState.needRender=true}
}
function markDirty(){
  if(!syncOn())return;
  SM.dirty=true;saveSM();
  clearTimeout(syncState.timer);syncState.timer=setTimeout(()=>syncNow(false),1000);
}
async function syncNow(manual){
  if(!syncOn())return;
  if(syncState.busy){syncState.again=true;return}
  if(!navigator.onLine){setSyncStatus('off');return}
  syncState.busy=true;
  try{
    for(let tryN=0;tryN<4;tryN++){
      setSyncStatus(SM.dirty?'busy':'pull');
      let remote=null,sha=SM.sha||null,changed=false;
      try{
        const r=await gh(dataPath('data.json'),{etag:SM.dirty?null:SM.etag});
        if(!r.notModified){sha=r.json.sha;remote=await openData(JSON.parse(b64d(r.json.content)));SM.etag=r.etag;changed=sha!==SM.sha}
      }catch(e){if(e.status!==404)throw e;sha=null;remote=null;changed=SM.sha!=null}
      const base=SM.base?JSON.parse(SM.base):(remote?{}:null);
      if(!SM.dirty){
        if(changed&&remote){SM.sha=sha;SM.base=JSON.stringify(remote);saveSM();if(!jeq(remote,S))applyRemote(remote)}
        else if(!remote&&!SM.sha){SM.dirty=true;continue} // 처음: 내 기록 올리기
        break;
      }
      // 올릴 게 있음 → 원격이 바뀌었으면 합치고 올려요
      let next=S;
      if(remote&&changed){next=merge3(base,S,remote)}
      const body={message:`담임 수첩 기록 ${today()} ${new Date().toTimeString().slice(0,5)} (암호화)`,content:b64e(JSON.stringify(await sealData(next)))};
      if(sha)body.sha=sha;
      try{
        const r=await gh(dataPath('data.json'),{method:'PUT',body});
        SM.sha=r.json.content.sha;SM.etag=null;SM.base=JSON.stringify(next);SM.dirty=false;SM.lastAt=new Date().toISOString();saveSM();
        if(!jeq(next,S))applyRemote(next);
        dailyBackup(next);
        break;
      }catch(e){if(e.status===409||e.status===422){SM.etag=null;continue}throw e}
    }
    SM.lastCheck=new Date().toISOString();saveSM();
    setSyncStatus('ok');
    if(manual)toast('GitHub와 맞췄어요 ☁️');
  }catch(e){
    const msg=e.pw?'기록 암호가 다른 기기와 달라요. 연동을 끄고 같은 암호로 다시 연결해 주세요':e.bad?'GitHub의 기록 파일을 읽지 못했어요':e.status===401?'토큰이 틀렸거나 만료됐어요':e.status===403||e.status===404?'저장소에 쓸 권한이 없어요 (저장소 이름·토큰 권한 확인)':'인터넷 연결을 확인해 주세요';
    setSyncStatus(e.status||e.pw||e.bad?'err':'off',msg);
    if(manual)toast('⚠️ '+msg);
  }finally{
    syncState.busy=false;
    if(syncState.again){syncState.again=false;setTimeout(()=>syncNow(false),300)}
  }
}
async function dailyBackup(obj){
  const t=today();if(SM.daily===t)return;
  try{
    const p=dataPath(`backup-${t}.json`);let sha=null;
    try{const r=await gh(p);sha=r.json.sha}catch(e){if(e.status!==404)throw e}
    if(!sha)await gh(p,{method:'PUT',body:{message:`담임 수첩 하루 백업 ${t} (암호화)`,content:b64e(JSON.stringify(await sealData(obj)))}});
    SM.daily=t;saveSM();
  }catch(e){}
}
function startSync(){
  clearInterval(syncState.poll);
  if(!syncOn())return;
  syncNow(false);
  syncState.poll=setInterval(()=>{if(document.visibilityState==='visible')syncNow(false)},SYNC_POLL_MS);
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')syncNow(false)});
window.addEventListener('focus',()=>syncNow(false));
window.addEventListener('online',()=>syncNow(false));
document.addEventListener('focusout',()=>setTimeout(()=>{if(syncState.needRender&&canApplyNow()){syncState.needRender=false;render()}},50));

/* --- 연동 설정 화면 --- */
function syncCard(){
  const ymd8=today().replace(/-/g,'');const own=SY.repo.split('/')[0];const rname=SY.repo.split('/')[1]||'teacher';
  const tURL=`https://github.com/settings/personal-access-tokens/new?name=${encodeURIComponent('teacher-sync-'+ymd8)}&description=${encodeURIComponent('담임 수첩 기록 연동')}&target_name=${encodeURIComponent(own)}&expires_in=366&contents=write`;
  if(syncOn()){
    const last=SM.lastAt?new Date(SM.lastAt):null;
    return `<div class="card" id="synccard"><h3>☁️ GitHub 실시간 연동 <span class="more">${syncState.status==='err'||syncState.status==='off'?'⚠️ 확인 필요':'켜짐 🔐'}</span></h3>
      <p class="muted" style="margin-top:-4px"><b>${esc(SY.repo)}</b> 저장소의 <b>${esc(SY.dir)}</b> 폴더에 <b>암호화해서</b> 저장하고 있어요.<br>기록하면 1초 뒤 올라가고, 15초마다 다른 기기의 기록을 받아와요.</p>
      ${syncState.err?`<div style="background:#FFF0F2;color:#B0476A;border-radius:12px;padding:8px 10px;margin:8px 0">⚠️ ${esc(syncState.err)}</div>`:''}
      <div class="muted">마지막으로 올린 때: ${last?kdate(fmt(last),false)+' '+last.toTimeString().slice(0,5):'아직 없음'}${SM.daily?` · 하루 백업 ${kdate(SM.daily,false)}`:''}</div>
      <button class="btn full" style="margin-top:10px" onclick="syncNow(true)">🔄 지금 맞추기</button>
      <div class="row" style="gap:8px;margin-top:8px"><a class="btn soft sm" style="flex:1;text-align:center;text-decoration:none" href="https://github.com/${esc(SY.repo)}/tree/main/${encPath(SY.dir)}" target="_blank" rel="noopener">📂 GitHub에서 보기</a><button class="btn warn sm" style="flex:1" onclick="syncOff()">이 기기 연동 끄기</button></div>
      <div class="keybox">${SECRET_OPEN?`
        <div class="lb" style="margin-top:0">🔑 토큰</div>
        <div class="keyrow"><code>${esc(SY.tok)}</code><button class="btn soft sm" onclick="copySecret('tok')">복사</button></div>
        <div class="lb">🔐 기록 암호</div>
        <div class="keyrow"><code>${esc(SY.pw)}</code><button class="btn soft sm" onclick="copySecret('pw')">복사</button></div>
        <p class="muted" style="font-size:12px;margin:6px 0 0">다른 기기에 넣을 때만 쓰고, 채팅이나 메모에 올리지 마세요.</p>
        <button class="btn ghost sm full" style="margin-top:8px" onclick="hideSecret()">숨기기</button>`
        :`<button class="btn ghost sm full" onclick="showSecret()">🔑 토큰·기록 암호 보기</button>`}</div>
    </div>`;
  }
  return `<div class="card" id="synccard"><h3>☁️ GitHub 실시간 연동 <span class="more">꺼짐</span></h3>
    <p class="muted" style="margin-top:-4px">켜면 휴대폰과 컴퓨터에서 같은 기록을 써요. 기록은 <b>${esc(SY.repo)}</b> 저장소의 <b>${esc(SY.dir)}</b> 폴더에 저장돼요. 저장소가 공개라서 <b>기록 암호로 잠가서</b> 올려요. <b>기기마다 한 번씩</b> 연결해 주세요.</p>
    <div class="gst"><span class="gn">1</span><div><b>토큰(열쇠) 만들기</b><p class="muted">버튼을 누르면 이름·기간(1년)·권한이 채워진 화면이 열려요. <b>Repository access</b>에서 <b>Only select repositories</b> → <b>${esc(rname)}</b> 선택 → 맨 아래 <b>Generate token</b> → 나온 글자 복사. 휴대폰과 컴퓨터에 같은 토큰을 써도 돼요.</p>
      <a class="btn soft sm" style="text-decoration:none;display:inline-block" href="${esc(tURL)}" target="_blank" rel="noopener">토큰 만들기 ↗</a></div></div>
    <div class="gst"><span class="gn">2</span><div style="flex:1"><b>토큰과 기록 암호 넣고 연결</b>
      <div class="pwrap" style="margin-top:6px"><input id="sy_tok" type="password" autocomplete="off" placeholder="github_pat_…"><button type="button" class="eye" onclick="peek('sy_tok',this)">보기</button></div>
      <div class="pwrap" style="margin-top:8px"><input id="sy_pw" type="password" autocomplete="new-password" placeholder="기록 암호 (8자 이상)"><button type="button" class="eye" onclick="peek('sy_pw',this)">보기</button></div>
      <input id="sy_pw2" type="password" autocomplete="new-password" placeholder="기록 암호 한 번 더" style="margin-top:8px">
      <p class="muted" style="font-size:12px;margin:6px 0 0">🔐 <b>휴대폰과 컴퓨터에 같은 암호</b>를 넣어야 해요. 잠금 비밀번호(0205)와 다르게, 잊어버리면 GitHub 기록을 열 수 없으니 꼭 따로 적어 두세요.</p>
      <details style="margin-top:8px"><summary class="muted">저장소·폴더 바꾸기</summary>
        <label class="lb">저장소 (아이디/이름)</label><input id="sy_repo" value="${esc(SY.repo)}">
        <label class="lb">폴더</label><input id="sy_dir" value="${esc(SY.dir)}"></details>
      <button class="btn full" style="margin-top:10px" onclick="syncConnect()">☁️ 연결하기</button></div></div>
    <p class="muted" style="font-size:12px;margin:10px 0 0">토큰과 암호는 이 기기에만 저장돼요. 채팅이나 다른 사람에게 보내지 마세요. 공용 컴퓨터에서는 쓰지 마세요.</p>
  </div>`;
}
function peek(id,b){const i=document.getElementById(id);const sh=i.type==='password';i.type=sh?'text':'password';b.textContent=sh?'숨기기':'보기'}
async function syncConnect(){
  const tok=document.getElementById('sy_tok').value.trim();const pw=document.getElementById('sy_pw').value;const pw2=document.getElementById('sy_pw2').value;
  if(!tok){toast('토큰을 붙여 넣어 주세요');return}
  if(pw.length<8){toast('기록 암호는 8자 이상으로 정해 주세요');return}
  if(pw!==pw2){toast('기록 암호 두 개가 달라요');return}
  if(!crypto||!crypto.subtle){toast('⚠️ 이 브라우저에서는 암호화를 쓸 수 없어요 (https 주소로 열어 주세요)');return}
  const repo=(document.getElementById('sy_repo')?.value||SY.repo).trim().replace(/^https?:\/\/github\.com\//,'').replace(/\/$/,'');
  const dir=(document.getElementById('sy_dir')?.value||SY.dir).trim()||'teacher_data';
  const prev={...SY};SY={repo,dir,tok,pw};
  try{
    const r=await fetch(`https://api.github.com/repos/${repo}`,{cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+tok}});
    if(r.status===401){toast('⚠️ 토큰이 맞지 않아요');SY=prev;return}
    if(!r.ok){toast('⚠️ 저장소를 찾을 수 없어요. 이름과 토큰 권한을 확인해 주세요');SY=prev;return}
    // 이미 다른 기기가 올린 기록이 있으면 암호가 맞는지 먼저 확인
    SM={};
    try{const f=await gh(dataPath('data.json'));await openData(JSON.parse(b64d(f.json.content)))}
    catch(e){if(e.pw){toast('⚠️ 다른 기기에서 정한 기록 암호와 달라요');SY=prev;return}if(e.status&&e.status!==404){toast('⚠️ 저장소에 접근할 수 없어요');SY=prev;return}}
  }catch(e){toast('⚠️ 인터넷 연결을 확인해 주세요');SY=prev;return}
  saveSY();SM.dirty=true;saveSM();
  toast('연결했어요! 기록을 맞추는 중이에요 ☁️');render();startSync();
}
let SECRET_OPEN=false,SECRET_T=null;
function showSecret(){
  const v=prompt('잠금 비밀번호를 입력하면 토큰과 기록 암호를 보여 줄게요');
  if(v===null)return;
  checkPin(v).then(ok=>{if(!ok){toast('비밀번호가 맞지 않아요');return}
  SECRET_OPEN=true;clearTimeout(SECRET_T);SECRET_T=setTimeout(hideSecret,60000);render()});return;
  SECRET_OPEN=true;clearTimeout(SECRET_T);SECRET_T=setTimeout(hideSecret,60000);render();
}
function hideSecret(){if(!SECRET_OPEN)return;SECRET_OPEN=false;clearTimeout(SECRET_T);render()}
function copySecret(k){const txt=SY[k]||'';const ok=()=>toast(k==='tok'?'토큰을 복사했어요':'기록 암호를 복사했어요');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,()=>fallbackCopy(txt,ok));else fallbackCopy(txt,ok);}
function syncOff(){
  if(!confirm('이 기기의 GitHub 연동을 끌까요?\n(GitHub에 저장된 기록과 이 기기의 기록은 그대로 남아요)'))return;
  SY.tok='';SY.pw='';saveSY();clearInterval(syncState.poll);syncState.status='';syncState.err='';render();
}

/* ========== 🔔 알림 ==========
   앱(또는 위젯)이 열려 있거나 백그라운드에 있을 때 정해진 시각에 알려줘요.
   켜고 끄기는 기기마다, 시각·종류 설정은 모든 기기에 같이 저장돼요. */
const NF_DEF={jo:{on:true,time:''},jong:{on:true,time:''},task:{on:true,before:5,all:false},tmr:{on:true,time:'16:50'},doc:{on:false,time:'08:30'}};
function NF(){S.notif=S.notif||{};Object.keys(NF_DEF).forEach(k=>{S.notif[k]=Object.assign({},NF_DEF[k],S.notif[k]||{})});return S.notif}
function m2t(m){m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function t2m(t){const x=String(t||'').match(/^(\d{1,2}):(\d{2})/);return x?+x[1]*60+ +x[2]:null}
function nfAutoTime(k){
  const t=TT();const first=hm(t.times[0]);let lastEnd=null;for(let i=t.periods-1;i>=0;i--){const x=hm(t.times[i]);if(x&&x[1]){lastEnd=x[1];break}}
  if(k==='jo')return m2t(PH_JO[0]);
  {const sh=shortOn(today());if(sh&&t2m(sh.jong)!=null)return sh.jong}
  return m2t(PH_JONG[0]);
}
function nfTime(k){const n=NF()[k];return n.time||(k==='jo'||k==='jong'?nfAutoTime(k):'')}
function nfDevOn(){return localStorage.getItem('hr_notif_dev')==='1'&&'Notification' in window&&Notification.permission==='granted'}
function slotStart(slot){
  const t={times:timesOn(today())};const per=i=>{const x=hm(t.times[i]);return x?x[0]:null};
  if(slot==='조회전')return t2m(nfTime('jo'));
  if(slot==='종례후')return t2m(nfTime('jong'));
  if(slot==='점심'){const sh=shortOn(today());if(sh){const l=hm(sh.lunch);if(l)return l[0]}const x=hm(t.times[3]);return x&&x[1]?x[1]:720}
  const i=+slot-1;return per(i);
}
function nfEvents(d){
  const N=NF();const out=[];const w=parse(d).getDay();if(w===0||w===6)return out;
  const cl=S.checklists[d]||{jo:[],jong:[]};
  const undone=k=>(cl[k]||[]).filter(x=>!x.done&&!x.post);
  const lines=L=>L.slice(0,4).map(x=>(x.pri?'★ ':'· ')+x.text).join('\n')+(L.length>4?`\n외 ${L.length-4}개`:'');
  if(N.jo.on){const L=undone('jo');out.push({id:'jo',at:t2m(nfTime('jo')),title:'☀️ 조회 시간이에요',body:L.length?`할 일 ${L.length}개\n`+lines(L):'오늘 조회 할 일을 확인해요',go:'check'})}
  if(N.jong.on){const L=undone('jong');const subs=(S.submissions||[]).filter(x=>!x.closed&&activeStudents().length&&subStat(x).missing.length&&x.due&&x.due<=nextSchoolDay(d));
    out.push({id:'jong',at:t2m(nfTime('jong')),title:'🌙 종례 시간이에요',body:(L.length?`할 일 ${L.length}개\n`+lines(L):'오늘 종례 할 일을 확인해요')+(subs.length?`\n📮 ${subs.map(x=>x.title+' 미제출 '+subStat(x).missing.length+'명').join(', ')}`:''),go:'check'})}
  if(N.task.on)tasksOn(d).filter(k=>!k.done&&(k.slot||k.time)&&(k.alarm||N.task.all)).forEach(k=>{const s=k.time?t2m(k.time):slotStart(k.slot);if(s!=null)out.push({id:'tk_'+k.id,at:s-(+N.task.before||0),title:`📋 ${k.time||slotLabel(k.slot)} 업무`,body:k.title,go:'cal'})});
  if(N.task.on)eventsOn(d).filter(e=>e.time&&e.date===d).forEach(e=>{const a=t2m(e.time);if(a!=null)out.push({id:'ev_'+e.id,at:a-(+N.task.before||0),title:`🗓️ ${e.title}`,body:e.time+(e.memo?' · '+e.memo:''),go:'cal'})});
  if(N.task.on)myDaysOn(d).forEach(x=>{const a=t2m(x.time);if(a!=null)out.push({id:'md_'+x.id,at:a-(+N.task.before||0),title:`🏷️ ${mdName(x)} 시간이에요`,body:(x.time||'')+(x.memo?' · '+x.memo:''),go:'cal'})});
  {const hk=eventsOn(d).filter(e=>e.cat==='학사');if(hk.length&&(N.jo.on||N.tmr.on))out.push({id:'hak',at:t2m(nfTime('jo'))-10,title:`🏫 오늘 학사 일정 ${hk.length}개`,body:hk.map(e=>'· '+e.title+(hakNth(e,d)?' ('+hakNth(e,d)+')':'')).join('\n'),go:'home'})}
  if(N.tmr.on){const tm=nextSchoolDay(d);const ev=eventsOn(tm);const due=(S.submissions||[]).filter(x=>x.due===tm&&!x.closed);const cs=counselsOn(tm);const tk=tasksOn(tm).filter(k=>!k.done);
    const parts=[...myDaysOn(tm).map(x=>'· 🏷️ '+mdName(x)+(x.time?' '+x.time:'')),...ev.filter(e=>e.cat!=='학사').map(e=>'· '+e.title),...due.map(x=>'· 📮 '+x.title+' 마감'),...cs.map(c=>'· 💬 '+sname(c.sid)+' 상담'),...tk.slice(0,3).map(k=>'· 📋 '+k.title)];
    if(parts.length)out.push({id:'tmr',at:t2m(N.tmr.time),title:`🔔 ${dayWord(tm)} 일정`,body:parts.slice(0,5).join('\n'),go:'cal'})}
  if(N.doc.on){const n=pendingDocs().reduce((a,p)=>a+docsOf(p.r).filter(x=>!x.done).length,0);if(n)out.push({id:'doc',at:t2m(N.doc.time),title:'📎 받을 증빙서류가 있어요',body:`미제출 ${n}장 · 학생에게 받아 주세요`,go:'att'})}
  return out.filter(e=>e.at!=null);
}
async function nfShow(title,body,go,tag){
  try{
    const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
    const opt={body,tag:tag||title,icon:'icons/cat-school-192.png',badge:'icons/cat-school-64.png',data:{go},renotify:true};
    if(reg)await reg.showNotification(title,opt);else{const n=new Notification(title,opt);n.onclick=()=>{window.focus();go&&goTab(go);n.close()}}
  }catch(e){try{new Notification(title,{body})}catch(x){}}
  if(document.visibilityState==='visible')toast(title);
}
function nfTick(){
  if(!nfDevOn())return;
  const d=today();const n=new Date();const m=n.getHours()*60+n.getMinutes();
  nfEvents(d).forEach(e=>{
    if(m<e.at||m>e.at+10)return;
    const key='hr_nf_'+d+'_'+e.id;if(localStorage.getItem(key))return;
    localStorage.setItem(key,'1');nfShow(e.title,e.body,e.go,e.id+d);
  });
  // 지난 기록 정리
  if(Math.random()<.02)Object.keys(localStorage).filter(k=>k.startsWith('hr_nf_')&&k.slice(6,16)<addDays(d,-3)).forEach(k=>localStorage.removeItem(k));
}
setInterval(nfTick,20000);setTimeout(nfTick,3000);
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.go&&typeof goTab==='function'&&document.getElementById('lock').style.display==='none'){if(e.data.go==='check')CHK_TAB=null;goTab(e.data.go)}});
async function nfEnable(on){
  if(!on){localStorage.setItem('hr_notif_dev','0');render();toast('이 기기 알림을 껐어요');return}
  if(!('Notification' in window)){toast('⚠️ 이 브라우저는 알림을 지원하지 않아요 (아이폰은 홈 화면에 설치한 앱에서 켜 주세요)');render();return}
  let p=Notification.permission;if(p!=='granted')p=await Notification.requestPermission();
  if(p!=='granted'){toast('⚠️ 알림이 차단되어 있어요 · 브라우저 설정에서 알림을 허용해 주세요');localStorage.setItem('hr_notif_dev','0');render();return}
  localStorage.setItem('hr_notif_dev','1');render();nfShow('🔔 알림을 켰어요','조회·종례 시간에 할 일을 알려 드릴게요','home','hello');
}
function nfSet(k,f,v){NF()[k][f]=v;save();render()}
function nfTest(){if(!nfDevOn()){toast('먼저 이 기기 알림을 켜 주세요');return}const e=nfEvents(today()).find(x=>x.id==='jo')||{title:'☀️ 조회 시간이에요',body:'알림 예시예요',go:'check'};nfShow('[미리보기] '+e.title,e.body,e.go,'test')}
function nfCard(){
  const N=NF();const dev=nfDevOn();const sup='Notification' in window;const den=sup&&Notification.permission==='denied';
  const tg=(k,label,extra)=>`<div class="nfrow"><label class="nfsw"><input type="checkbox" ${N[k].on?'checked':''} onchange="nfSet('${k}','on',this.checked)"><span></span></label><div class="nfl"><b>${label}</b>${extra}</div></div>`;
  const tm=(k,auto)=>`<input type="time" class="nft" value="${esc(N[k].time||(auto?nfTime(k):''))}" onchange="nfSet('${k}','time',this.value)">${auto&&N[k].time?`<button class="nfa" onclick="nfSet('${k}','time','')">자동</button>`:auto?'<small class="muted">조회 07:30 · 종례 15:30 자동</small>':''}`;
  const today_=nfEvents(today()).filter(e=>e.at>=new Date().getHours()*60+new Date().getMinutes()).sort((a,b)=>a.at-b.at);
  return `<div class="card" id="nfcard"><h3>🔔 알림 <span class="more">${dev?'이 기기 켜짐':'이 기기 꺼짐'}</span></h3>
    <div class="nfrow" style="background:var(--p0);border-radius:14px;padding:10px 12px"><label class="nfsw"><input type="checkbox" ${dev?'checked':''} onchange="nfEnable(this.checked)"><span></span></label><div class="nfl"><b>이 기기에서 알림 받기</b><small class="muted">${!sup?'이 브라우저는 알림을 지원하지 않아요':den?'⚠️ 브라우저에서 알림이 차단되어 있어요 · 주소창 왼쪽 자물쇠에서 허용해 주세요':'휴대폰·컴퓨터 각각 켜 주세요'}</small></div></div>
    ${tg('jo','☀️ 조회 알림',`<div class="nfs">${tm('jo',true)}</div><small class="muted">남은 조회 할 일을 보여줘요</small>`)}
    ${tg('jong','🌙 종례 알림',`<div class="nfs">${tm('jong',true)}</div><small class="muted">남은 종례 할 일과 마감 다가온 제출물</small>`)}
    ${tg('task','📋 업무 알림',`<div class="nfs"><select onchange="nfSet('task','before',+this.value)">${[0,5,10,15,30].map(v=>`<option value="${v}" ${+N.task.before===v?'selected':''}>${v?v+'분 전':'정각'}</option>`).join('')}</select></div><label class="row" style="gap:6px;font-size:12.5px"><input type="checkbox" style="width:16px;height:16px" ${N.task.all?'checked':''} onchange="nfSet('task','all',this.checked)"> 🔔 안 켠 업무도 모두 알림</label><small class="muted">🔔을 켠 업무를 교시·점심 시작 전에 알려줘요 · 교시·점심 등 시간을 정한 업무</small>`)}
    ${tg('tmr','🔔 내일 일정 알림',`<div class="nfs">${tm('tmr')}</div><small class="muted">다음 등교일 일정·마감·상담이 있을 때</small>`)}
    ${tg('doc','📎 증빙서류 알림',`<div class="nfs">${tm('doc')}</div><small class="muted">아직 안 받은 서류가 있을 때</small>`)}
    ${dev&&today_.length?`<div class="muted" style="font-size:12px;margin-top:8px">오늘 남은 알림: ${today_.slice(0,6).map(e=>m2t(e.at)+' '+esc(e.title.replace(/^\S+\s/,''))).join(' · ')}</div>`:''}
    <button class="btn soft sm full" style="margin-top:10px" onclick="nfTest()">🔔 알림 미리보기</button>
    <p class="muted" style="font-size:12px;margin:8px 0 0">주말에는 알림이 오지 않아요. 앱이나 위젯을 <b>완전히 닫으면</b> 알림이 오지 않으니, 컴퓨터는 위젯을 띄워 두고 휴대폰은 앱을 닫지 말고 홈으로 나가 주세요.</p>
  </div>`;
}
/* ========== 🪟 위젯 ==========
   작은 창으로 오늘 할 일만 보여줘요. 컴퓨터는 항상 위에 떠 있는 창(크롬·엣지), 휴대폰은 앱 아이콘 길게 눌러 '위젯'으로 열어요 */
function wgNowClass(t){
  if(S.exam&&examDay(t)){const st=examState(t);const {k,n}=examNth(t);const e=st.cur||st.next;
    if(!st.L.length)return `<div class="wg-card wg-now soon exm"><div class="wg-pn"><span>📝</span><small>${k}일차</small></div><div class="wg-nb"><div class="wg-nl"><b>오늘은 우리 반 시험이 없어요</b></div></div></div>`;
    if(st.done)return `<div class="wg-card wg-now soon exm"><div class="wg-pn"><span>📝</span><small>${k}/${n}일</small></div><div class="wg-nb"><div class="wg-nl"><span class="wg-live soft">시험 끝</span><b>오늘 시험 수고했어요</b></div></div></div>`;
    if(e)return `<div class="wg-card wg-now ${st.cur?'':'soon'} exm"><div class="wg-pn"><span>${e.p}</span><small>교시</small></div><div class="wg-nb"><div class="wg-nl"><span class="wg-live ${st.cur?'':'soft'}">${st.cur?'● 시험 중':'다음 시험'}</span><b>${esc(e.subj)}</b></div><div class="wg-next">📝 ${esc(S.exam.title)} ${k}일차 · ${esc(e.start)}~${esc(e.end)}${e.pre?' · 예비령 '+esc(e.pre):''}</div><div class="exm-wl">${st.L.map(x=>`<span class="${x===e?'on':''}">${x.p}교시 ${esc(x.subj)}</span>`).join('')}</div></div></div>`;
    return ''}
  if(t!==today())return '';const rows=dayRows(t);const cp=curPeriod(t);const tt={times:timesOn(t)};
  const n=new Date();const m=n.getHours()*60+n.getMinutes();
  const subj=s=>{const x=String(s||'').match(/^(.*?)\s*(\S+T)$/);return x?`<b>${esc(x[1])}</b><small>${esc(x[2])}</small>`:`<b>${esc(s||'수업 없음')}</b>`};
  if(cp){const r=rows[cp-1];const nx=rows[cp];const x=hm(tt.times[cp-1]);const pct=x&&x[1]?Math.max(0,Math.min(100,Math.round((m-x[0])/(x[1]-x[0])*100))):0;
    return `<div class="wg-card wg-now"><div class="wg-pn"><span>${cp}</span><small>교시</small></div><div class="wg-nb"><div class="wg-nl"><span class="wg-live">● 지금</span>${subj(r.cls.now)}</div><div class="wg-bar"><i style="width:${pct}%"></i></div>${nx&&nx.cls.now?`<div class="wg-next">다음 ${nx.p}교시 · ${esc(nx.cls.now)}</div>`:'<div class="wg-next">마지막 수업이에요</div>'}</div></div>`}
  for(let i=0;i<rows.length;i++){const x=hm(tt.times[i]);if(x&&x[0]>m){const r=rows[i];if(!r.cls.now)continue;
    return `<div class="wg-card wg-now soon"><div class="wg-pn"><span>${i+1}</span><small>교시</small></div><div class="wg-nb"><div class="wg-nl"><span class="wg-live soft">곧</span>${subj(r.cls.now)}</div><div class="wg-next">${m2t(x[0])} 시작 · ${x[0]-m}분 남음</div></div></div>`}}
  return '';
}
function wgAlert(t){
  const ev=eventsOn(t).sort((a,b)=>(a.cat==='학사'?0:1)-(b.cat==='학사'?0:1));if(!ev.length)return '';
  const hk=ev.filter(e=>e.cat==='학사').length;
  return `<div class="wg-card wg-alert"><span class="wg-bell">🔔</span><div class="wg-al"><b>오늘 ${hk===ev.length?'학사 일정':'일정'} ${ev.length}개</b><div class="wg-als">${ev.slice(0,4).map(e=>{const k=e.cat==='학사'?hakNth(e,t):'';return `<span class="${e.cat==='학사'?'hak':''}">${k?`<i>${k}</i>`:''}${e.time?`<b class="evt">${esc(e.time)}</b> `:''}${esc(e.title)}</span>`}).join('')}${ev.length>4?`<span>외 ${ev.length-4}개</span>`:''}</div></div></div>`;
}
function viewWidget(){
  const t=baseDay();ensureDay(t);const cl=S.checklists[t];
  const ph=t===today()?chkPhase():null;const auto=ph||(t===today()&&new Date().getHours()>=12?'jong':'jo');const k=WG_K||auto;
  const L=cl[k].filter(x=>!x.post);const dn=L.filter(x=>x.done).length;const pct=L.length?Math.round(dn/L.length*100):100;
  const att=Object.entries(S.attendance[t]||{});
  const tk=tasksOn(t);const tkLeft=tk.filter(x=>!x.done);
  const tm=nextSchoolDay(t);const tmEv=eventsOn(tm);
  const subs=(S.submissions||[]).filter(x=>!x.closed&&activeStudents().length&&subStat(x).missing.length&&(!x.due||x.due<=tm));
  const evs=eventsOn(t);const d=parse(t);const now=new Date();
  const greet=t!==today()?'내일을 미리 준비해요':ph==='jo'?'좋은 아침이에요':ph==='jong'?'오늘도 수고 많으셨어요':now.getHours()<12?'오늘도 화이팅이에요':'천천히, 하나씩 해봐요';
  const ring=`<div class="wg-ring" style="--p:${pct}"><span>${L.length?dn+'/'+L.length:'✓'}</span></div>`;
  return `<div class="wg">
    <div class="wg-hero">
      <div class="wg-hl"><span class="wg-dow">${t===today()?'오늘':dayWord(t)} · ${DOW[d.getDay()]}요일</span><div class="wg-date">${d.getMonth()+1}<em>월</em> ${d.getDate()}<em>일</em></div><div class="wg-greet">${greet}</div>${myDaysOn(t).length?`<div class="wg-stks">${myDaysOn(t).map(x=>`<span>${stk(x.type)}${esc(mdName(x))}${x.time?' '+esc(x.time.split(/[~-]/)[0]):''}</span>`).join('')}</div>`:''}</div>
      <button class="wg-art" onclick="wgOpenApp()" title="담임 수첩 열기" aria-label="담임 수첩 열기">${(document.documentElement.getAttribute('data-theme')||'purple')==='purple'?SCHOOL_SVG:themeArt().replace('class="hart"','class="cat"')}</button>
      <div class="wg-tr"><button class="wg-nf ${nfDevOn()?'on':''}" onclick="wgNf()" title="알림" aria-label="${nfDevOn()?'알림 끄기':'알림 켜기'}">${nfDevOn()?BELL_ON:BELL_OFF}</button><div class="wg-clock">${now.toTimeString().slice(0,5)}</div></div>
    </div>
    ${wgAlert(t)}
    ${tmEv.length?`<div class="wg-tm wg-tmtop"><span class="wg-ic sm">🔔</span><div><b>${dayWord(tm)} 일정</b><small>${tmEv.slice(0,3).map(e=>esc(e.title)+(e.cat==='학사'&&hakNth(e,tm)?' ('+hakNth(e,tm)+')':'')).join(' · ')}</small></div></div>`:''}
    ${wgNowClass(t)}
    <div class="wg-card wg-ck ${k}">
      <div class="wg-ch"><span class="wg-ic">${k==='jo'?'☀️':'🌙'}</span><div class="wg-ct"><b>${k==='jo'?'조회':'종례'}${ph===k?' <span class="nowtag">지금</span>':''}</b><small>${L.length?(L.length-dn?`${L.length-dn}개 남았어요`:'모두 끝났어요 🎉'):'할 일이 없어요'}</small></div>${ring}</div>
      <div class="wg-seg"><button class="${k==='jo'?'on':''}" onclick="WG_K='jo';render()">조회</button><button class="${k==='jong'?'on':''}" onclick="WG_K='jong';render()">종례</button></div>
      ${wgList(t,k)}
    </div>
    <div class="wg-row2">
      <div class="wg-card wg-mini"><div class="wg-mh"><span class="wg-ic sm">📒</span><b>출결</b><small>${att.length?att.length+'명':''}</small></div>
        ${att.length?`<div class="wg-att">${att.map(([sid,r])=>{const c=REASONS[r.reason]||REASONS['기타'];return `<span style="background:${c.bg};color:${c.fg}">${esc(stu(sid)?.name||'')}<i>${esc(r.kind)}</i></span>`}).join('')}</div>`:'<div class="wg-ok">모두 출석 💜</div>'}</div>
      <div class="wg-card wg-mini"><div class="wg-mh"><span class="wg-ic sm">📋</span><b>업무</b><small>${tk.length?(tkLeft.length?tkLeft.length+'개':'완료'):''}</small></div>
        ${tkLeft.length?tkLeft.slice(0,4).map(x=>{const c=TASK_CATS[x.cat]||TASK_CATS['담임'];return `<div class="wg-tk"><span class="wg-tb" style="border-color:${c.color}" onclick="togTask('${x.id}')"></span><span class="wg-tt" onclick="togTask('${x.id}')">${x.slot?`<small style="background:${c.bg};color:${c.fg}">${esc(slotLabel(x.slot))}</small>`:''}${esc(x.title)}${x.alarm&&x.slot?`<em class="wg-at">🔔 ${tkAlarmAt(x)||'교시 시간 필요'}</em>`:''}</span><button class="wg-bell ${x.alarm&&x.slot?'on':''} ${x.slot?'':'off'}" onclick="event.stopPropagation();tkBell('${x.id}')" title="알림" aria-label="${x.alarm?'알림 끄기':'알림 켜기'}">${x.alarm&&x.slot?BELL_ON:BELL_OFF}</button></div>`}).join(''):`<div class="wg-ok">${tk.length?'다 했어요 ✓':'오늘 업무 없음'}</div>`}</div>
    </div>
    ${subs.length?`<div class="wg-card wg-subs"><div class="wg-mh"><span class="wg-ic sm">📮</span><b>제출물</b></div>${subs.slice(0,3).map(x=>{const st=subStat(x);const p=Math.round(st.done.length/st.total*100);return `<div class="wg-sb"><div class="wg-sbt"><span>${esc(x.title)}</span><small>${x.due?dday(x.due)+' · ':''}미제출 ${st.missing.length}명</small></div><div class="wg-bar mint"><i style="width:${p}%"></i></div></div>`}).join('')}</div>`:''}
  </div>`;
}
let WG_K=null;
const BELL_ON='<svg viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" fill="#FFD66B" stroke="#6E56B0" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 20.5a2 2 0 0 0 4 0" fill="none" stroke="#6E56B0" stroke-width="1.8" stroke-linecap="round"/><path d="M3 8.5q.5-3 3-5M21 8.5q-.5-3-3-5" fill="none" stroke="#F38FB4" stroke-width="1.8" stroke-linecap="round"/></svg>';
const BELL_OFF='<svg viewBox="0 0 24 24"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" fill="none" stroke="#C3B6E3" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 20.5a2 2 0 0 0 4 0" fill="none" stroke="#C3B6E3" stroke-width="1.8" stroke-linecap="round"/></svg>';
function tkAlarmAt(k){const s=k.time?t2m(k.time):slotStart(k.slot);return s==null?'':m2t(s-(+NF().task.before||0))}
async function wgNf(){
  if(nfDevOn()){if(confirm('이 기기의 알림을 끌까요?'))await nfEnable(false);return}
  await nfEnable(true);
  if(nfDevOn())toast('알림을 켰어요 · 조회·종례와 🔔 켠 업무를 알려 드려요');
}
async function tkBell(id){
  const k=S.tasks.find(x=>x.id===id);if(!k)return;
  if(!k.slot&&!k.time){toast('시간이나 교시를 정한 업무만 알림을 켤 수 있어요');return}
  k.alarm=!k.alarm;save();render();
  if(!k.alarm){toast('알림을 껐어요');return}
  if(!NF().task.on){NF().task.on=true;save()}
  if(!nfDevOn()){await nfEnable(true);if(!nfDevOn()){toast('이 기기 알림이 꺼져 있어요 · 더보기 › 알림·위젯에서 켜 주세요');return}}
  toast(tkAlarmAt(k)?`${tkAlarmAt(k)}에 알려 드릴게요 🔔`:'시간표 › 교시별 시간을 넣어 주시면 그 시간에 알려 드릴게요');
}
function wgList(t,k){
  const L=S.checklists[t][k].filter(x=>!x.post).sort((a,b)=>(a.done-b.done)||((b.pri?1:0)-(a.pri?1:0)));
  if(!L.length)return '<div class="wg-ok">오늘은 할 일이 없어요 🌸</div>';
  return `<div class="wg-list">${L.map(x=>`<div class="wg-it ${x.done?'done':''} ${x.pri&&!x.done?'pri':''}" onclick="chkDate='${t}';toggleChk('${k}','${x.id}',event)"><span class="wg-b">${x.done?'✓':''}</span><span class="wg-tx">${esc(x.text)}${(x.sids||[]).length?`<small>👤 ${x.sids.map(id=>esc(stu(id)?.name||'')).join(' · ')}</small>`:''}</span>${x.pri&&!x.done?'<span class="wg-star">★</span>':''}</div>`).join('')}</div>`;
}
function renderWidget(){
  const m=document.getElementById('main');if(!m)return;
  document.getElementById('htitle').textContent='';document.getElementById('hright').innerHTML='';
  m.innerHTML=viewWidget();
}
function wgOpenApp(){
  const inPip=window.parent!==window;const popup=!!window.opener;
  // 휴대폰 바로가기로 연 위젯: 같은 창이 앱으로 바뀌어요
  if(!inPip&&!popup){location.replace('./');return}
  // 컴퓨터: 이름 붙인 앱 창(hr_app)을 찾아 앞으로 가져오고, 없으면 새로 열어요
  let w=null;try{w=window.open('','hr_app')}catch(e){}
  if(w){try{if(!w.location.href||w.location.href==='about:blank')w.location.href=new URL('./',location.href).href}catch(e){}try{w.focus()}catch(e){}}
  else{try{window.open(new URL('./',location.href).href,'_blank')}catch(e){}}
  // 그다음 위젯 닫기
  setTimeout(()=>{
    try{if(inPip&&typeof window.parent.hrCloseWidget==='function'){window.parent.hrCloseWidget();return}}catch(e){}
    try{if(inPip){window.top.close();return}}catch(e){}
    try{window.close()}catch(e){}
  },120);
}
if(WIDGET){setInterval(()=>{if(document.getElementById('lock').style.display==='none')render()},60000)}
/* 같은 기기의 다른 창(위젯·앱)에서 바꾼 기록을 바로 반영 */
window.addEventListener('storage',e=>{
  if(e.key===KEY&&e.newValue){S=load();if(typeof canApplyNow!=='function'||canApplyNow())render();else syncState.needRender=true}
  else if(e.key===SYNC_META&&e.newValue){try{SM=JSON.parse(e.newValue)||{}}catch(x){}}
});
/* 컴퓨터: 항상 위에 떠 있는 작은 창 */
async function openWidgetWin(plain){
  if(plain===undefined)plain=localStorage.getItem('hr_wg_mode')!=='top';else localStorage.setItem('hr_wg_mode',plain?'win':'top');
  const url='./?widget=1';
  if(!plain&&'documentPictureInPicture' in window){
    try{
      const pw=await documentPictureInPicture.requestWindow({width:340,height:560});
      pw.document.body.style.margin='0';
      pw.hrOpenApp=()=>{try{window.focus()}catch(e){}pw.close()};
      pw.hrCloseWidget=()=>{try{pw.close()}catch(e){}};
      const f=pw.document.createElement('iframe');f.src=url;f.style.cssText='border:0;width:100vw;height:100vh;display:block';
      pw.document.body.appendChild(f);toast('위젯을 띄웠어요 · 다른 창 위에 계속 떠 있어요');return;
    }catch(e){}
  }
  const w=window.open(url,'hr_widget','popup=yes,width=360,height=600');
  if(!w)toast('팝업이 막혔어요 · 주소창 오른쪽에서 팝업을 허용해 주세요');
}
function widgetCard(){
  const pc=!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return `<div class="card"><h3>🪟 위젯처럼 쓰기</h3>
    <p class="muted" style="margin-top:-4px">오늘 날짜·지금 수업·조회/종례 할 일·출결·업무만 담은 작은 화면이에요. 체크하면 바로 저장되고 1분마다 새로 고쳐져요.</p>
    ${pc?`<div class="row" style="gap:8px"><button class="btn ${localStorage.getItem('hr_wg_mode')==='top'?'':'soft'}" style="flex:1" onclick="openWidgetWin(false);render()">📌 항상 위에 띄우기</button><button class="btn ${localStorage.getItem('hr_wg_mode')==='top'?'soft':''}" style="flex:1" onclick="openWidgetWin(true);render()">🪟 일반 창으로 열기</button></div>
      <p class="muted" style="font-size:12px;margin:6px 0 0"><b>항상 위에 띄우기</b>는 다른 창 위에 계속 떠 있지만, 크롬이 맨 위에 검은 막대를 꼭 붙여요 (보안 때문에 색을 바꾸거나 없앨 수 없어요).<br><b>일반 창으로 열기</b>는 검은 막대 없이 열리고, 다른 창을 누르면 뒤로 가려져요. ${isStandalone()?'설치한 앱에서 열면 연보라 제목줄로 열려요.':'<b>컴퓨터에 앱을 설치하고</b> 앱에서 열면 제목줄이 연보라색이 돼요.'}<br>홈의 📌 버튼은 마지막에 고른 방식으로 열려요.</p>`
    :`<a class="btn full" style="display:block;text-align:center;text-decoration:none" href="./?widget=1">📱 위젯 화면 열기</a>
      <p class="muted" style="font-size:12px;margin:6px 0 0">설치한 앱 아이콘을 <b>길게 누르면</b> '위젯 보기 · 조·종례 · 출결 · 달력' 바로가기가 나와요. 바로가기를 끌어 홈 화면에 따로 놓을 수도 있어요 (안드로이드).</p>`}
  </div>`;
}
/* ========== 📲 앱 설치 ========== */
let installEvt=null;
function isStandalone(){return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function inAppBrowser(){return /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent)}
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(document.getElementById('app').style.display!=='none')render()});
window.addEventListener('appinstalled',()=>{installEvt=null;localStorage.setItem('hr_installed','1');toast('앱으로 설치했어요! 홈 화면의 고양이 학교 아이콘으로 열어요');render()});
function installCard(where){
  if(isStandalone()||localStorage.getItem('hr_installed')==='1'&&!installEvt)return '';
  if(where==='home'&&localStorage.getItem('hr_install_hide')===today())return '';
  return `<div class="card instcard"><div class="row" style="gap:12px"><img src="icons/cat-school-180.png" alt="" style="width:52px;height:52px;border-radius:14px;box-shadow:var(--shadow)">
    <div style="flex:1"><b class="jua" style="font-size:17px;color:var(--p5)">담임 수첩 앱으로 설치하기</b><div class="muted">홈 화면·바탕화면에서 바로 열고, 인터넷이 약해도 열려요</div></div>
    ${where==='home'?`<button class="dp-x" onclick="localStorage.setItem('hr_install_hide',today());render()">✕</button>`:''}</div>
    <button class="btn full" style="margin-top:12px" onclick="installApp()">📲 앱 설치</button></div>`;
}
async function installApp(){
  if(installEvt){installEvt.prompt();const r=await installEvt.userChoice.catch(()=>null);if(r&&r.outcome==='accepted'){installEvt=null}render();return}
  const ios=isIOS();
  openModal(`<h2>📲 앱으로 설치하기</h2>
    ${inAppBrowser()?`<div style="background:#FFF0F2;color:#B0476A;border-radius:12px;padding:10px;margin:8px 0">카카오톡·네이버 등 앱 안에서 열린 화면에서는 설치할 수 없어요. 오른쪽 위 메뉴에서 <b>${ios?'Safari로 열기':'다른 브라우저로 열기(Chrome)'}</b>를 눌러 주세요.</div>`:''}
    ${ios?`<div class="inst-step"><span class="gn">1</span><div>Safari 아래쪽 <b>공유 버튼</b> <span class="kbd">⬆︎</span> 을 눌러요</div></div>
      <div class="inst-step"><span class="gn">2</span><div>목록을 내려서 <b>홈 화면에 추가</b> <span class="kbd">＋</span> 를 눌러요</div></div>
      <div class="inst-step"><span class="gn">3</span><div>오른쪽 위 <b>추가</b>를 누르면 홈 화면에 고양이 학교 아이콘이 생겨요</div></div>`:
     `<div class="inst-step"><span class="gn">1</span><div><b>휴대폰(Chrome)</b>: 오른쪽 위 <span class="kbd">⋮</span> → <b>앱 설치</b> 또는 <b>홈 화면에 추가</b></div></div>
      <div class="inst-step"><span class="gn">2</span><div><b>컴퓨터(Chrome·Edge)</b>: 주소창 오른쪽의 <span class="kbd">⊕</span> 설치 아이콘 → <b>설치</b></div></div>
      <div class="inst-step"><span class="gn">3</span><div>설치하면 바탕화면·시작 메뉴에서 고양이 학교 아이콘으로 열어요</div></div>`}
    <p class="muted" style="margin-top:12px">설치해도 기록은 그대로예요. 연동을 켜 두었다면 설치한 앱에서는 GitHub 연동을 한 번 더 연결해 주세요.</p>
    <button class="btn full" style="margin-top:8px" onclick="closeModal()">알겠어요</button>`);
}

/* ========== 🎀 귀여운 아이콘: 화면의 이모지를 파스텔 손그림 아이콘으로 바꿔요 ========== */
const ICONS={"cal": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"4\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3.5 9.5a4 4 0 0 1 4-4.5h9a4 4 0 0 1 4 4.5z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 3.5v3M16 3.5v3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g transform=\"translate(12 14.6) scale(.3) translate(-16 -16)\"><path d=\"M5 15.5 L9 9 L10.5 4.5 L13 8 L16 5.8 L19 8 L21.5 4.5 L23 9 L27 15.5 V27 H5Z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"4.4\" stroke-linejoin=\"round\"/><path d=\"M13 27v-5a3 3 0 0 1 6 0V27\" fill=\"#6E56B0\"/></g></svg>", "broom": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M17.5 3.5l-5 8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/><path d=\"M10 10.5l5 3-2.5 7.5c-3.5 0-7-2-8.5-5z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8.5 14.8l5.2 2.6M9.6 12.6l5 2.7\" stroke=\"#E5A07F\" stroke-width=\"1.2\"/><circle cx=\"19\" cy=\"14\" r=\"1\" fill=\"#FFE58F\"/></svg>", "warn": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M10.3 4.6a2 2 0 0 1 3.4 0l7 12a2 2 0 0 1-1.7 3H5a2 2 0 0 1-1.7-3z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 9.5v4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"16.6\" r=\"1.1\" fill=\"#6E56B0\"/></svg>", "clip": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"5\" y=\"4.5\" width=\"14\" height=\"16\" rx=\"3.5\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"9\" y=\"3\" width=\"6\" height=\"3.5\" rx=\"1.5\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8.5 11h7M8.5 14.5h5\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16.2\" cy=\"17.2\" r=\".9\" fill=\"#F2A7C8\"/></svg>", "pencil": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15.5 4.5l4 4L9 19l-5 1 1-5z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13.5 6.5l4 4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 15l4 4\" stroke=\"#6E56B0\" stroke-width=\"1.6\"/><path d=\"M4.4 18.2l1.4 1.4-1.8.4z\" fill=\"#6E56B0\"/></svg>", "moon": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M19 14.5A7.5 7.5 0 1 1 10 4.6a6 6 0 0 0 9 9.9z\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.5\" cy=\"13\" r=\".9\" fill=\"#6E56B0\"/><circle cx=\"14\" cy=\"14.5\" r=\".9\" fill=\"#6E56B0\"/><path d=\"M17.5 4.5l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z\" fill=\"#FFE58F\"/></svg>", "pin": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M15.5 7.5l-6.7 6.7a1.8 1.8 0 0 0 2.5 2.5l7.4-7.4a3.4 3.4 0 0 0-4.8-4.8L6.4 12a5 5 0 0 0 7.1 7.1l5.8-5.8\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"19.5\" cy=\"4.5\" r=\"1.2\" fill=\"#F38FB4\"/></svg>", "mailbox": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 11a5 5 0 0 1 10 0v8.5H4z\" fill=\"#FFC0C8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 6h7a4 4 0 0 1 4 4v9.5h-6\" fill=\"#FFE4E8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16.5 11V7.5h2.5\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 20.5v-4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"6.5\" y=\"11.5\" width=\"5\" height=\"2.5\" rx=\"1\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"/></svg>", "paw": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(12 12.3) scale(.86) translate(-16 -16)\"><path d=\"M5 15.5 L9 9 L10.5 4.5 L13 8 L16 5.8 L19 8 L21.5 4.5 L23 9 L27 15.5 V27 H5Z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/><path d=\"M13 27v-4.5a3 3 0 0 1 6 0V27\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.61\"/><circle cx=\"12\" cy=\"16\" r=\"1.25\" fill=\"#6E56B0\"/><circle cx=\"20\" cy=\"16\" r=\"1.25\" fill=\"#6E56B0\"/><ellipse cx=\"10\" cy=\"18.4\" rx=\"1.3\" ry=\".8\" fill=\"#F7A8C4\"/><ellipse cx=\"22\" cy=\"18.4\" rx=\"1.3\" ry=\".8\" fill=\"#F7A8C4\"/></g></svg>", "sun": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"4.6\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.4\" cy=\"11.6\" r=\".8\" fill=\"#6E56B0\"/><circle cx=\"13.6\" cy=\"11.6\" r=\".8\" fill=\"#6E56B0\"/><path d=\"M11 13.6q1 .8 2 0\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.1\"/></svg>", "clock": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5.2 7.5L4.5 3.5l3.6 2.2M18.8 7.5l.7-4-3.6 2.2\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"13\" r=\"7.5\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 9v4.2l2.8 1.8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"13\" r=\".9\" fill=\"#F2A7C8\"/></svg>", "check": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"5\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 12.3l2.8 2.8L16.3 9\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/></svg>", "school": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M3.5 20.5V11l8.5-5 8.5 5v9.5z\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 6V2.8h3.5v2H12\" fill=\"#F2A7C8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><rect x=\"9.5\" y=\"14.5\" width=\"5\" height=\"6\" rx=\"1.5\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"10.5\" r=\"1.6\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/></svg>", "chat": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 6.5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6l-4.5 4v-4H7a3 3 0 0 1-3-3z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 13.6s-2.6-1.5-2.6-3.1a1.3 1.3 0 0 1 2.6-.4 1.3 1.3 0 0 1 2.6.4c0 1.6-2.6 3.1-2.6 3.1z\" fill=\"#F38FB4\"/></svg>", "hand": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M8 11.5V5.2a1.3 1.3 0 0 1 2.6 0V10V3.9a1.3 1.3 0 0 1 2.6 0V10V4.7a1.3 1.3 0 0 1 2.6 0V11V7.3a1.3 1.3 0 0 1 2.6 0v6.2c0 4.3-2.6 7.5-6.6 7.5-2.6 0-4.3-1.2-5.6-3.4L4 13.5a1.4 1.4 0 0 1 2.3-1.6z\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3.5 5l1.5 1M2.5 8.5h1.8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#F38FB4\" stroke-width=\"1.5\"/></svg>", "cloud": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.2A3.9 3.9 0 0 1 17.5 18.5z\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.5\" cy=\"13.6\" r=\".8\" fill=\"#6E56B0\"/><circle cx=\"14\" cy=\"13.6\" r=\".8\" fill=\"#6E56B0\"/><path d=\"M11.4 15.3q.9.7 1.8 0\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.1\"/></svg>", "alarm": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"13\" r=\"7\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 7.5a3 3 0 0 1 4-4M20 7.5a3 3 0 0 0-4-4\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 9.5V13l2.4 1.6\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.5 19l-1.5 1.8M16.5 19l1.5 1.8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "party": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 20l4.5-12 7.5 7.5z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6.4 13.6l4 4M7.6 10.4l6 6\" stroke=\"#F2A7C8\" stroke-width=\"1.4\"/><circle cx=\"16\" cy=\"5\" r=\"1.2\" fill=\"#FFE58F\"/><circle cx=\"19.5\" cy=\"9.5\" r=\"1.1\" fill=\"#8DB8EC\"/><circle cx=\"13\" cy=\"3.5\" r=\"1\" fill=\"#7FCFB3\"/><path d=\"M14 9q2-3 5-2\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "crown": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 17.5L3 7.5l5 4 4-6 4 6 5-4-1 10z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4.5 20h15\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"13.5\" r=\"1.3\" fill=\"#F2A7C8\"/><circle cx=\"7.5\" cy=\"14.5\" r=\".9\" fill=\"#8DB8EC\"/><circle cx=\"16.5\" cy=\"14.5\" r=\".9\" fill=\"#7FCFB3\"/></svg>", "medal": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 3.5h3l1 5-3 1zM16 3.5h-3l-1 5 3 1z\" fill=\"#8DB8EC\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><circle cx=\"12\" cy=\"15\" r=\"5.5\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 12.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z\" fill=\"#fff\"/></svg>", "person": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M4.5 20.5a7.5 6 0 0 1 15 0z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"9\" r=\"5\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.2 8.2c.6-2.8 2.6-4.2 4.8-4.2s4.2 1.4 4.8 4.2c-1.6-.6-3-1.6-3.6-2.6-1 1.3-3.4 2.4-6 2.6z\" fill=\"#B9A3F0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><circle cx=\"10.2\" cy=\"9.8\" r=\"0.75\" fill=\"#6E56B0\"/><circle cx=\"13.8\" cy=\"9.8\" r=\"0.75\" fill=\"#6E56B0\"/><path d=\"M11 11.8q1 .8 2 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"/></svg>", "mega": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M4 10v4a1.5 1.5 0 0 0 1.5 1.5H7l8.5 4V4.5L7 8.5H5.5A1.5 1.5 0 0 0 4 10z\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 15.5l1.3 4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18.5 9.5a3.5 3.5 0 0 1 0 5M20.5 7.5a6.5 6.5 0 0 1 0 9\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#F38FB4\"/></svg>", "memo": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4.5\" y=\"3.5\" width=\"12.5\" height=\"17\" rx=\"3\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.5 8h6.5M7.5 11.5h6.5M7.5 15h4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17.8 9.8l2.4 2.4-5.6 5.6-3 .6.6-3z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "student": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4 8l8-4 8 4-8 4z\" fill=\"#6E56B0\"/><path d=\"M7.5 9.8v3.6c0 1.6 2 2.8 4.5 2.8s4.5-1.2 4.5-2.8V9.8\" fill=\"#FDEBF3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"17.2\" r=\"4\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.6\" cy=\"16.9\" r=\".7\" fill=\"#6E56B0\"/><circle cx=\"13.4\" cy=\"16.9\" r=\".7\" fill=\"#6E56B0\"/><path d=\"M20 8v4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"12.8\" r=\"1\" fill=\"#F2A7C8\"/></svg>", "teacher": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M3 20.5a6 5 0 0 1 12 0z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"9\" cy=\"10\" r=\"4\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"7.7\" cy=\"10.4\" r=\"0.65\" fill=\"#6E56B0\"/><circle cx=\"10.3\" cy=\"10.4\" r=\"0.65\" fill=\"#6E56B0\"/><path d=\"M5 9.2c.4-2.4 2.1-3.6 4-3.6s3.6 1.2 4 3.6c-1.5-.3-2.8-1-3.4-1.9-.9 1-2.6 1.8-4.6 1.9z\" fill=\"#9E86E3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><rect x=\"14\" y=\"3\" width=\"7.5\" height=\"6\" rx=\"1.8\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 6h3.5\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/></svg>", "card": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"3.5\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"8.5\" cy=\"11\" r=\"2.4\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><path d=\"M5.3 16.2a3.4 2.4 0 0 1 6.4 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><path d=\"M14 10h4.5M14 13.5h3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "heart": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 20s-7.5-4.4-7.5-9.6A4 4 0 0 1 12 7.6a4 4 0 0 1 7.5 2.8C19.5 15.6 12 20 12 20z\" fill=\"#C9B6F0\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"9\" cy=\"10.5\" r=\"1.1\" fill=\"#fff\"/></svg>", "pheart": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 20s-7.5-4.4-7.5-9.6A4 4 0 0 1 12 7.6a4 4 0 0 1 7.5 2.8C19.5 15.6 12 20 12 20z\" fill=\"#F7B6CF\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"9\" cy=\"10.5\" r=\"1.1\" fill=\"#fff\"/></svg>", "star": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3.5l2.5 5.2 5.6.7-4.1 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4.1-3.9 5.6-.7z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10\" cy=\"11\" r=\".8\" fill=\"#6E56B0\"/><circle cx=\"14\" cy=\"11\" r=\".8\" fill=\"#6E56B0\"/><path d=\"M11 13.2q1 .8 2 0\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.1\"/></svg>", "gear": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M12 2.8l1.6 2.3 2.7-.7.4 2.8 2.6 1-1.2 2.5 1.2 2.5-2.6 1-.4 2.8-2.7-.7L12 21.2l-1.6-2.3-2.7.7-.4-2.8-2.6-1 1.2-2.5-1.2-2.5 2.6-1 .4-2.8 2.7.7z\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.8\" cy=\"11.6\" r=\"0.6\" fill=\"#6E56B0\"/><circle cx=\"13.2\" cy=\"11.6\" r=\"0.6\" fill=\"#6E56B0\"/><path d=\"M11.3 13.2q.7.6 1.4 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.1\"/></svg>", "book": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 5a2 2 0 0 1 2-2h11.5v15H7a2 2 0 0 0-2 2z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 20a2 2 0 0 1 2-2h11.5v3H7a2 2 0 0 1-2-1z\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 7.5h6\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 13.3s-2-1.1-2-2.4a1 1 0 0 1 2-.3 1 1 0 0 1 2 .3c0 1.3-2 2.4-2 2.4z\" fill=\"#F38FB4\"/></svg>", "bookb": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 5a2 2 0 0 1 2-2h11.5v15H7a2 2 0 0 0-2 2z\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 20a2 2 0 0 1 2-2h11.5v3H7a2 2 0 0 1-2-1z\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 7.5h6M9 10.5h4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "bookg": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 5a2 2 0 0 1 2-2h11.5v15H7a2 2 0 0 0-2 2z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 20a2 2 0 0 1 2-2h11.5v3H7a2 2 0 0 1-2-1z\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 7.5h6M9 10.5h4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "chart": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M3 20.5h18\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"4.5\" y=\"12\" width=\"4\" height=\"8.5\" rx=\"2\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"10\" y=\"7\" width=\"4\" height=\"13.5\" rx=\"2\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"15.5\" y=\"10\" width=\"4\" height=\"10.5\" rx=\"2\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 2.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z\" fill=\"#F38FB4\"/></svg>", "bell": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 20.5a2 2 0 0 0 4 0\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 3v2\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"15\" cy=\"10\" r=\".9\" fill=\"#fff\"/></svg>", "phone": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"3\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10.5 5h3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.3\" cy=\"11.5\" r=\"0.85\" fill=\"#6E56B0\"/><circle cx=\"13.7\" cy=\"11.5\" r=\"0.85\" fill=\"#6E56B0\"/><path d=\"M11 14q1 .9 2 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><circle cx=\"12\" cy=\"18.6\" r=\".9\" fill=\"#6E56B0\"/><ellipse cx=\"9\" cy=\"13.4\" rx=\"1\" ry=\".6\" fill=\"#F7A8C4\"/><ellipse cx=\"15\" cy=\"13.4\" rx=\"1\" ry=\".6\" fill=\"#F7A8C4\"/></svg>", "flower": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 21v-7\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 15c-3-1-5-.5-6 1.5 2 1 4 .5 6-1.5zM12 17c3-1 5-.5 6 1.5-2 1-4 .5-6-1.5z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><path d=\"M7.5 5.5l2.5 2 2-3.5 2 3.5 2.5-2v4a4.5 4.5 0 0 1-9 0z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "sparkle": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z\" fill=\"#F7B6CF\"/></svg>", "lock": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"3\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 10.5V8a4 4 0 0 1 8 0v2.5\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"15\" r=\"1.4\" fill=\"#6E56B0\"/><path d=\"M12 16v2\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "cup": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 9.5h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 11h1.5a2.5 2.5 0 0 1 0 5H16\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 3.5q-1 1.5 0 3M12.5 3.5q-1 1.5 0 3\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/></svg>", "sunrise": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M5.5 16a6.5 6.5 0 0 1 13 0z\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"10.3\" cy=\"13.2\" r=\"0.7\" fill=\"#6E56B0\"/><circle cx=\"13.7\" cy=\"13.2\" r=\"0.7\" fill=\"#6E56B0\"/><path d=\"M11.2 14.6q.8.6 1.6 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.1\"/><path d=\"M12 3.5v2.5M5 6.5l1.7 1.7M19 6.5l-1.7 1.7M2.5 12.5H4.5M19.5 12.5h2\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#F2B92E\"/><path d=\"M2.5 19.5h19\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "rice": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M3.5 12.5h17a8.5 8.5 0 0 1-17 0z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 12.5a6 3.5 0 0 1 12 0\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15.5 3.5L11 11M19 5l-6 6\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "folder": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 16.3s-2.8-1.6-2.8-3.4a1.4 1.4 0 0 1 2.8-.6 1.4 1.4 0 0 1 2.8.6c0 1.8-2.8 3.4-2.8 3.4z\" fill=\"#F38FB4\"/></svg>", "think": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 15.5a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6 1A3.5 3.5 0 0 1 17 15.5z\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"7\" cy=\"19\" r=\"1.5\" fill=\"#E6DDF8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><circle cx=\"4.5\" cy=\"21.2\" r=\".9\" fill=\"#6E56B0\"/></svg>", "daisy": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"6.5\" r=\"3\"/><circle cx=\"17.2\" cy=\"10.2\" r=\"3\"/><circle cx=\"15.3\" cy=\"16.4\" r=\"3\"/><circle cx=\"8.7\" cy=\"16.4\" r=\"3\"/><circle cx=\"6.8\" cy=\"10.2\" r=\"3\"/></g><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "folders": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M5 5.5h4l1.6 1.6H19a2 2 0 0 1 2 2V14\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3 9.5a2 2 0 0 1 2-2h3.5l1.8 1.8H17a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7 14.5h7\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "swap": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M4 8.5h13l-3-3M20 15.5H7l3 3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/><circle cx=\"19.5\" cy=\"8.5\" r=\"1.6\" fill=\"#F38FB4\"/><circle cx=\"4.5\" cy=\"15.5\" r=\"1.6\" fill=\"#9FD8C4\"/></svg>", "letter": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"3\" fill=\"#E6F7F0\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 8.5l8 6 8-6\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"7\" y=\"3\" width=\"10\" height=\"7\" rx=\"1.5\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 17.6s-2-1.2-2-2.5a1 1 0 0 1 2-.3 1 1 0 0 1 2 .3c0 1.3-2 2.5-2 2.5z\" fill=\"#F38FB4\"/></svg>", "trash": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M6 7.5h12l-1 12a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8z\" fill=\"#FFE4E8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4.5 7.5h15M9.5 7.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2.5M10.5 11v6M13.5 11v6\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "family": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><circle cx=\"8\" cy=\"8\" r=\"3.2\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"16.5\" cy=\"10.5\" r=\"2.4\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M2.5 19.5a5.5 5 0 0 1 11 0z\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12.5 19.5a4 3.8 0 0 1 8 0z\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 4.2s-1.4-.8-1.4-1.7a.7.7 0 0 1 1.4-.3.7.7 0 0 1 1.4.3c0 .9-1.4 1.7-1.4 1.7z\" fill=\"#F38FB4\"/></svg>", "girl": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><circle cx=\"4.6\" cy=\"12.5\" r=\"2.2\" fill=\"#F38FB4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><circle cx=\"19.4\" cy=\"12.5\" r=\"2.2\" fill=\"#F38FB4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><circle cx=\"12\" cy=\"13\" r=\"7\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5.3 12.5c0-4.6 3-7 6.7-7s6.7 2.4 6.7 7c-1.8-.6-3.2-2-3.8-3.4-1.4 1.4-4.6 2.2-6.6 1.9-1.2.8-2.2 1.2-3 1.5z\" fill=\"#B07AD8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><circle cx=\"9.6\" cy=\"14\" r=\"0.85\" fill=\"#6E56B0\"/><circle cx=\"14.4\" cy=\"14\" r=\"0.85\" fill=\"#6E56B0\"/><path d=\"M11 16.3q1 .8 2 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"/></svg>", "boy": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><circle cx=\"12\" cy=\"13\" r=\"7.5\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4.6 12c.3-4.6 3.4-7 7.4-7s7.1 2.4 7.4 7c-1.5-1.8-3.6-2.7-5.1-2.7-.6 1.2-2.4 2.1-4.8 2.1-2 0-3.6.2-4.9.6z\" fill=\"#7C9BE0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><circle cx=\"9.6\" cy=\"14\" r=\"0.85\" fill=\"#6E56B0\"/><circle cx=\"14.4\" cy=\"14\" r=\"0.85\" fill=\"#6E56B0\"/><path d=\"M11 16.3q1 .8 2 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.2\"/></svg>", "no": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"#FFF0F2\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 18L18 6\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#E0608F\" stroke-width=\"2.2\"/></svg>", "save": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M4 6a2 2 0 0 1 2-2h10l4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"8\" y=\"4\" width=\"7\" height=\"4.5\" rx=\"1\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><rect x=\"7\" y=\"12\" width=\"10\" height=\"8\" rx=\"1.5\" fill=\"#fff\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><path d=\"M12 17.6s-1.8-1-1.8-2.2a.9.9 0 0 1 1.8-.4.9.9 0 0 1 1.8.4c0 1.2-1.8 2.2-1.8 2.2z\" fill=\"#F38FB4\"/></svg>", "down": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M4 14.5v3a2.5 2.5 0 0 0 2.5 2.5h11a2.5 2.5 0 0 0 2.5-2.5v-3\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 3.5v11m-4-4 4 4 4-4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/></svg>", "up": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M4 14.5v3a2.5 2.5 0 0 0 2.5 2.5h11a2.5 2.5 0 0 0 2.5-2.5v-3\" fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 14.5v-11m-4 4 4-4 4 4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/></svg>", "basket": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M3 10.5h18l-1.8 8a2 2 0 0 1-2 1.5H6.8a2 2 0 0 1-2-1.5z\" fill=\"#FFDCCB\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.5 10.5L10 4.5M16.5 10.5L14 4.5\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 14v3M12 14v3M15 14v3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/></svg>", "off": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.8 3.6 3.6 0 0 1-.6 7.2z\" fill=\"#E4E1EE\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4 4l16 16\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#E0608F\" stroke-width=\"2\"/></svg>", "sad": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"#D3E6FA\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"9.3\" cy=\"10.8\" r=\"0.9\" fill=\"#6E56B0\"/><circle cx=\"14.7\" cy=\"10.8\" r=\"0.9\" fill=\"#6E56B0\"/><path d=\"M9.5 16.2q2.5-2 5 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8.3 13.3q-.6 1.4 0 1.9\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#6E9BD8\" stroke-width=\"1.4\"/></svg>", "sprout": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 20.5V12\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 13c-4 0-6.5-2.5-6.5-6.5 4 0 6.5 2.5 6.5 6.5zM12 11c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.5 20.5h9\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "blossom": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"#FAD4E4\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"7\" r=\"3.2\"/><circle cx=\"16.8\" cy=\"10.5\" r=\"3.2\"/><circle cx=\"15\" cy=\"16\" r=\"3.2\"/><circle cx=\"9\" cy=\"16\" r=\"3.2\"/><circle cx=\"7.2\" cy=\"10.5\" r=\"3.2\"/></g><circle cx=\"12\" cy=\"12\" r=\"2.3\" fill=\"#FFE58F\"/></svg>", "clover": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><g fill=\"#9FD8C4\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path d=\"M12 11.5S8.2 10.8 8 8a2.3 2.3 0 0 1 4-1.4A2.3 2.3 0 0 1 16 8c-.2 2.8-4 3.5-4 3.5z\"/><path d=\"M12.5 12s.7-3.8 3.5-4a2.3 2.3 0 0 1 1.4 4 2.3 2.3 0 0 1-1.4 4c-2.8-.2-3.5-4-3.5-4z\"/><path d=\"M12 12.5s3.8.7 4 3.5a2.3 2.3 0 0 1-4 1.4A2.3 2.3 0 0 1 8 16c.2-2.8 4-3.5 4-3.5z\"/><path d=\"M11.5 12s-.7 3.8-3.5 4a2.3 2.3 0 0 1-1.4-4A2.3 2.3 0 0 1 8 8c2.8.2 3.5 4 3.5 4z\"/></g><path d=\"M14 17.5q2 2.5 4.5 3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "contact": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><rect x=\"5\" y=\"3\" width=\"14.5\" height=\"18\" rx=\"3\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3.5 8h3M3.5 12h3M3.5 16h3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12.3\" cy=\"10.3\" r=\"2.5\" fill=\"#FFE4D1\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/><path d=\"M8.6 17.2a3.7 2.9 0 0 1 7.4 0\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\"/></svg>", "tulip": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 21v-8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 17c-2.5-.2-4.2-1.4-4.8-3 2-.6 4 .2 4.8 3zM12 18c2.5-.2 4.2-1.4 4.8-3-2-.6-4 .2-4.8 3z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.3\"/><path d=\"M7.5 5l2.5 2 2-3 2 3 2.5-2v4.5a4.5 4.5 0 0 1-9 0z\" fill=\"#F7B6CF\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "call": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\"><path d=\"M6.2 3.5l2.6-.6 2 4.4-1.7 1.4a10.5 10.5 0 0 0 5.2 5.2l1.4-1.7 4.4 2-.6 2.6a2.5 2.5 0 0 1-2.6 1.9C9.9 18 6 14.1 4.3 7.1a2.5 2.5 0 0 1 1.9-3.6z\" fill=\"#CDEFE3\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15 3.5a5.5 5.5 0 0 1 5.5 5.5M15 6.5a2.5 2.5 0 0 1 2.5 2.5\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#F38FB4\"/></svg>", "palette": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M12 3C6.8 3 3 6.6 3 11.2c0 4.4 3.6 8.3 8.2 8.3 1.6 0 2.2-.9 2-2-.2-1.2.4-2.2 1.8-2.2h2.2c2.4 0 3.8-1.6 3.8-4C21 6.5 17 3 12 3z\" fill=\"#FFF4E2\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"7.6\" cy=\"11\" r=\"1.7\" fill=\"#F7A8C4\"/><circle cx=\"9.6\" cy=\"7\" r=\"1.7\" fill=\"#FFD866\"/><circle cx=\"14.2\" cy=\"6.6\" r=\"1.7\" fill=\"#9FDCC6\"/><circle cx=\"17.4\" cy=\"9.8\" r=\"1.7\" fill=\"#A9D2F2\"/><circle cx=\"9.8\" cy=\"15.2\" r=\"1.5\" fill=\"#C9B6F0\"/></svg>", "sticker": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M6 3.5h12a2.5 2.5 0 0 1 2.5 2.5v8.5l-6 6H6A2.5 2.5 0 0 1 3.5 18V6A2.5 2.5 0 0 1 6 3.5z\" fill=\"#FFF1B8\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M20.5 14.5h-4a2 2 0 0 0-2 2v4\" fill=\"#FFD3E0\" stroke=\"#6E56B0\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M11.8 7.2l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z\" fill=\"#F7A8C4\" stroke=\"#6E56B0\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/></svg>", "repeat": "<svg viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5 11.5A7 7 0 0 1 17.2 7\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M19 12.5A7 7 0 0 1 6.8 17\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M14.6 3.6l3.2 3.5-4.5 1.2z\" fill=\"#9FDCC6\" stroke=\"#6E56B0\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M9.4 20.4l-3.2-3.5 4.5-1.2z\" fill=\"#F7A8C4\" stroke=\"#6E56B0\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"3.6\" fill=\"#FFE58F\" stroke=\"#6E56B0\" stroke-width=\"1.4\"/><circle cx=\"10.8\" cy=\"11.6\" r=\".6\" fill=\"#6E56B0\"/><circle cx=\"13.2\" cy=\"11.6\" r=\".6\" fill=\"#6E56B0\"/><path d=\"M11.2 13.1q.8.6 1.6 0\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\".9\" stroke-linecap=\"round\"/></svg>", "grad": "<svg viewBox=\"0 0 48 48\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8 18 24 10l16 8-16 8z\" fill=\"#FFD98A\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M14 22v8c0 3 5 6 10 6s10-3 10-6v-8l-10 5z\" fill=\"#FFF3DF\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M40 18v9\" stroke=\"#6E56B0\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"29\" r=\"2.4\" fill=\"#F7A8C4\" stroke=\"#6E56B0\" stroke-width=\"1.6\"/><circle cx=\"20.5\" cy=\"30\" r=\"1.3\" fill=\"#6E56B0\"/><circle cx=\"27.5\" cy=\"30\" r=\"1.3\" fill=\"#6E56B0\"/><path d=\"M22.5 32.6q1.5 1.1 3 0\" fill=\"none\" stroke=\"#6E56B0\" stroke-width=\"1.3\" stroke-linecap=\"round\"/></svg>"};
const EMOJI_ICON={"📅": "cal", "🗓️": "cal", "🗓": "cal", "🧹": "broom", "⚠️": "warn", "⚠": "warn", "📋": "clip", "✏️": "pencil", "✏": "pencil", "🌙": "moon", "📎": "pin", "📮": "mailbox", "🐾": "paw", "☀️": "sun", "☀": "sun", "🕘": "clock", "✅": "check", "🏫": "school", "💬": "chat", "🙋": "hand", "☁️": "cloud", "☁": "cloud", "⏰": "alarm", "🎉": "party", "👑": "crown", "👤": "person", "📢": "mega", "📝": "memo", "👩‍🎓": "student", "📇": "contact", "💜": "heart", "⭐": "star", "🌟": "star", "🩷": "pheart", "🎖️": "medal", "🎖": "medal", "⚙️": "gear", "⚙": "gear", "📒": "book", "👏": "party", "📊": "chart", "🔔": "bell", "👩‍🏫": "teacher", "📲": "phone", "🌷": "tulip", "✨": "sparkle", "🔒": "lock", "🔐": "lock", "☕": "cup", "📌": "pin", "🌅": "sunrise", "🍚": "rice", "📂": "folder", "💭": "think", "📚": "bookb", "📘": "bookb", "📗": "bookg", "🌼": "daisy", "🗂️": "folders", "🗂": "folders", "🔄": "swap", "📄": "letter", "🗑️": "trash", "🗑": "trash", "📱": "phone", "👪": "family", "👧": "girl", "👦": "boy", "🚫": "no", "💾": "save", "📥": "down", "📤": "up", "🧺": "basket", "📴": "off", "😢": "sad", "🌱": "sprout", "🍀": "clover", "🌸": "blossom", "📞": "call", "☎️": "call", "☎": "call", "🎨": "palette", "🏷️": "sticker", "🏷": "sticker", "🔁": "repeat", "🔂": "repeat", "🎓": "grad"};
const EMOJI_RE=new RegExp('('+Object.keys(EMOJI_ICON).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\uFE0F?','gu');
function icon(name){return `<i class="ic">${ICONS[name]||''}</i>`}
function iconize(root){
  if(!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;if(!p||/^(OPTION|TEXTAREA|SCRIPT|STYLE|TITLE)$/.test(p.nodeName)||p.closest&&p.closest('.ic,svg'))return NodeFilter.FILTER_REJECT;EMOJI_RE.lastIndex=0;return EMOJI_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
  const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{
    const frag=document.createDocumentFragment();let last=0;const t=n.nodeValue;EMOJI_RE.lastIndex=0;let m;
    while((m=EMOJI_RE.exec(t))){if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));const key=m[1];const i=document.createElement('i');i.className='ic';i.innerHTML=ICONS[EMOJI_ICON[key]]||key;frag.appendChild(i);last=m.index+m[0].length}
    if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
    n.parentNode.replaceChild(frag,n);
  });
}
(function(){const mo=new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)iconize(n);else if(n.nodeType===3&&n.parentNode)iconize(n.parentNode)}))});
  const start=()=>{iconize(document.body);mo.observe(document.body,{childList:true,subtree:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();})();

CK_ICON['교체']=ICONS.swap;
/* ========== 👉 슬라이딩: 달력 넘기기 + 탭 넘기기 ==========
   - 달력(달력·출결·날짜 선택): 손가락을 따라 움직이고, 왼쪽=다음 달 / 오른쪽=이전 달
   - 화면 빈 곳을 옆으로 밀면 탭 이동 (홈 ↔ 조·종례 ↔ 달력 ↔ 출결 ↔ 더보기)
   - 화살표·하단 탭으로 이동할 때도 옆으로 미끄러지듯 바뀌어요 */
const TAB_ORDER=['home','cal','check','tasks','att','more'];
/* 날짜 화면(홈·조종례·학생): 좌우로 밀거나 ← → 키로 전날·다음날 */
const DAY_TABS=['home','check','att'];
function homeMove(n){const b=HOME_D||baseDay();const nd=addDays(b,n);HOME_D=nd===baseDay()?null:nd;HCK_OPEN=false;render()}
function dayMove(n,noAnim){
  if(tab==='home')homeMove(n);
  else if(tab==='check')(noAnim?RAW.chk:moveChk)(n);
  else if(tab==='att')RAW.attd(n);
  else return;
  if(!noAnim)slideIn(document.getElementById('main'),n,24);
}
function goTodayKey(){
  const b=baseDay();
  if(sub||!['home','check','att','cal'].includes(tab)){HOME_D=null;go('home');window.scrollTo(0,0);toast('오늘로 왔어요 ⭐');return}
  if(tab==='home'){if(!HOME_D){toast('이미 오늘이에요 ⭐');return}homeToday()}
  else if(tab==='check'){if(chkDate===b){toast('이미 오늘이에요 ⭐');return}chkDate=b;render()}
  else if(tab==='att'){if(attDate===b){toast('이미 오늘이에요 ⭐');return}attDate=b;render()}
  else if(tab==='cal'){const t=today();calSel=t;const x=parse(t);calY=x.getFullYear();calM=x.getMonth();render()}
  window.scrollTo(0,0);toast('오늘로 왔어요 ⭐');
}
document.addEventListener('keydown',e=>{
  if(e.key==='Home'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
    const t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;
    if(document.getElementById('modal')?.classList.contains('show')||document.getElementById('dpick')?.classList.contains('show'))return;
    if(document.getElementById('lock')?.style.display!=='none'||WIDGET)return;
    e.preventDefault();goTodayKey();return;
  }
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'))return;
  if(document.getElementById('modal')?.classList.contains('show')||document.getElementById('dpick')?.classList.contains('show'))return;
  if(document.getElementById('lock')?.style.display!=='none'||WIDGET)return;
  const n=e.key==='ArrowLeft'?-1:1;
  if(!sub&&DAY_TABS.includes(tab)){e.preventDefault();dayMove(n)}
  else if(tab==='cal'&&!sub&&calMode!=='list'){e.preventDefault();moveMonth(n)}
});
const EASE='cubic-bezier(.22,.8,.2,1)';
function slideIn(el,dir,dist){if(!el||!dir||!el.animate)return;el.animate([{transform:`translateX(${dir*(dist||42)}%)`,opacity:.35},{transform:'none',opacity:1}],{duration:280,easing:EASE})}
function slideOut(el,dir,cb){if(!el||!el.animate){cb();return}const a=el.animate([{transform:el.style.transform||'none',opacity:1},{transform:`translateX(${-dir*60}%)`,opacity:0}],{duration:140,easing:'ease-in'});a.onfinish=()=>{el.style.transform='';cb()}}
const RAW={cal:moveMonth,att:attMonthMove,dp:dpMove,chk:moveChk,attd:moveAtt,tt:moveTT};
function gridOf(k){return document.querySelector(`[data-swipe="${k}"]`)}
// 화살표 버튼도 미끄러지게
moveMonth=function(n){RAW.cal(n);slideIn(gridOf('cal'),n)};
attMonthMove=function(n){RAW.att(n);slideIn(gridOf('att'),n)};
dpMove=function(n){RAW.dp(n);slideIn(gridOf('dp'),n)};
moveChk=function(n,v){const d=v?Math.sign(diff(chkDate,v)):n;RAW.chk(n,v);slideIn(document.getElementById('main'),d,18)};
moveAtt=function(n,v){const d=v?Math.sign(diff(attDate,v)):n;RAW.attd(n,v)};
moveTT=function(n,v){const d=v?Math.sign(diff(ttDate,v)):n;RAW.tt(n,v);slideIn(document.getElementById('main'),d,18)};
// 탭 이동 애니메이션
function goTab(t,dir){TL_SC='';
  if(t===tab&&!sub)return;
  const from=TAB_ORDER.indexOf(tab);if(t!=="cal")CAL_ADD=null;ADD_LIMIT=null;tab=t;sub=null;if(t==='check'&&typeof CHK_TAB!=='undefined')CHK_TAB=null;
  render();window.scrollTo(0,0);slideIn(document.getElementById('main'),dir||Math.sign(TAB_ORDER.indexOf(t)-from),30);
}
document.querySelectorAll('nav.bottom button').forEach(b=>b.onclick=()=>goTab(b.dataset.t));
(function(){
  let sx=0,sy=0,el=null,kind='',mode='',moved=false,swiped=false,t0=0;
  const blocked=t=>!t.closest||t.closest('input,textarea,select,.ckcats,.dp-quick,.seg,.seg2,.chips,nav,#lock,.fab')||document.getElementById('modal').classList.contains('show')&&!t.closest('[data-swipe]');
  function start(x,y,t){
    el=null;mode='';moved=false;t0=Date.now();sx=x;sy=y;
    const g=t.closest&&t.closest('[data-swipe]');
    if(g){el=g;kind=g.dataset.swipe;mode='grid';return}
    if(blocked(t)||document.getElementById('dpick')?.classList.contains('show'))return;
    const m=t.closest&&t.closest('#app');if(m&&!t.closest('header.top')){el=document.getElementById('main');mode='tab'}
  }
  function move(x,y){
    if(!el)return;const dx=x-sx,dy=y-sy;
    if(!moved){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;if(Math.abs(dy)>Math.abs(dx)){el=null;return}moved=true}
    let d=dx;if(mode==='tab'){const i=TAB_ORDER.indexOf(tab);if(!sub&&DAY_TABS.includes(tab))d=dx*.55;else if((i===0&&dx>0&&!sub)||(i===TAB_ORDER.length-1&&dx<0))d=dx*.25;else d=dx*.55}
    el.style.transition='none';el.style.transform=`translateX(${d}px)`;el.style.opacity=String(Math.max(.5,1-Math.abs(d)/600));
  }
  function end(x,y){
    if(!el)return;const g=el,k=kind,md=mode;el=null;
    const dx=x-sx,dy=y-sy;const fast=Date.now()-t0<250&&Math.abs(dx)>30;
    const go=moved&&(Math.abs(dx)>70||fast)&&Math.abs(dx)>Math.abs(dy)*1.3;
    const reset=()=>{g.style.transition='transform .22s '+EASE+',opacity .22s';g.style.transform='';g.style.opacity='';setTimeout(()=>{g.style.transition=''},240)};
    if(!go){if(moved)reset();return}
    const n=dx<0?1:-1;swiped=true;setTimeout(()=>swiped=false,400);
    if(md==='grid'){
      const f={cal:RAW.cal,att:RAW.att,dp:RAW.dp}[k];
      slideOut(g,n,()=>{g.style.opacity='';f&&f(n);slideIn(gridOf(k),n,60)});
    }else{
      if(!sub&&DAY_TABS.includes(tab)){slideOut(g,n,()=>{g.style.opacity='';dayMove(n,true);slideIn(document.getElementById('main'),n,30)});return}
      if(sub&&n<0){g.style.transform='';g.style.opacity='';sub=null;render();window.scrollTo(0,0);slideIn(document.getElementById('main'),-1,30);return}
      const i=TAB_ORDER.indexOf(tab)+n;
      if(i<0||i>=TAB_ORDER.length){reset();return}
      slideOut(g,n,()=>{g.style.opacity='';goTab(TAB_ORDER[i],n)});
    }
  }
  document.addEventListener('touchstart',e=>{const t=e.touches[0];start(t.clientX,t.clientY,e.target)},{passive:true});
  document.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY)},{passive:true});
  document.addEventListener('touchend',e=>{const t=e.changedTouches[0];end(t.clientX,t.clientY)},{passive:true});
  document.addEventListener('touchcancel',()=>{if(el){el.style.transform='';el.style.opacity='';el=null}},{passive:true});
  // 컴퓨터: 마우스로 끌기 (달력에서만)
  let mdown=false;
  document.addEventListener('mousedown',e=>{if(e.button!==0)return;const g=e.target.closest&&e.target.closest('[data-swipe]');if(!g)return;mdown=true;start(e.clientX,e.clientY,e.target)});
  document.addEventListener('mousemove',e=>{if(mdown)move(e.clientX,e.clientY)});
  document.addEventListener('mouseup',e=>{if(!mdown)return;mdown=false;end(e.clientX,e.clientY)});
  document.addEventListener('click',e=>{if(swiped){e.stopPropagation();e.preventDefault()}},true);
})();
(function migrateDocs3(){if(S._docMig3)return;
  const norm=n=>/결석계|결석신고서/.test(n)?'결석신고서':/진료|의료|처방/.test(n)?'진료확인서':/출석인정/.test(n)?'출석인정 증빙 (공문·확인서 등)':n;
  Object.entries(S.attendance||{}).forEach(([d,day])=>Object.values(day).forEach(r=>{
    if(!r.docs||!r.docs.length)return; if(r.grp&&r.from&&r.from!==d)return;
    const done={};r.docs.forEach(x=>{if(x.done)done[norm(x.name)]=x.date||''});
    const cus=r.docs.filter(x=>x.custom);r.docs=ruleDocs(r.reason,r.kind,r.bogeon,r.trip).map(n=>({name:n,done:n in done,date:done[n]||''}));cus.forEach(x=>{if(!r.docs.some(y=>y.name===x.name))r.docs.push(x)});
  }));S._docMig3=1;setTimeout(save,0)})();
window.__syncReady=true;

/* 입력칸 자동완성(이전에 쓴 글 목록) 끄기 */
(function(){
  const off=root=>{(root.querySelectorAll?root.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=date]):not([type=time]),textarea'):[]).forEach(el=>{if(el.getAttribute('autocomplete')!=='off'){el.setAttribute('autocomplete',el.type==='password'?'new-password':'off');el.setAttribute('autocorrect','off');el.setAttribute('autocapitalize','off')}})};
  off(document);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches&&n.matches('input,textarea'))off(n.parentNode||document);else off(n)}}))).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.matches&&t.matches('input,textarea')&&t.getAttribute('autocomplete')!=='off'&&t.type!=='password')t.setAttribute('autocomplete','off')},true);
})();

/* 달력: 마우스 휠로 달 넘기기 */
(function(){let last=0,acc=0;
  document.addEventListener('wheel',e=>{
    if(tab!=='cal'||calMode==='list'||WIDGET)return;
    if(document.getElementById('modal')?.classList.contains('show'))return;
    const g=e.target&&e.target.closest&&e.target.closest('.mcal');if(!g)return;
    if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    e.preventDefault();acc+=e.deltaY;const now=Date.now();
    if(Math.abs(acc)<40||now-last<350)return;
    moveMonth(acc>0?1:-1);last=now;acc=0;
  },{passive:false});
})();
