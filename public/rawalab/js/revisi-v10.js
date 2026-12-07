/* RAWALAB V10: 15 soal per tes (12 PG + 3 isian), pilihan seimbang A-D, 10 misi, fokus kelas VII. */
(function(){
QS.length=0;BANK.forEach(q=>{QS.push(q);q.lv=q[5]});
const P=(n,l)=>sh(QS.filter(q=>q.lv===l)).slice(0,n);
window.pick12=()=>{const l=localStorage.getItem('rawalab_level')||'';return l==='VII'?P(8,1).concat(P(4,2)):l==='VIII'?P(3,1).concat(P(6,2),P(3,3)):l==='IX'?P(5,2).concat(P(7,3)):P(4,1).concat(P(5,2),P(3,3))};
evalStart=function(mode){E={mode:mode||'Latihan',l:sh(pick12()).map(x=>({q:x[0],o:sh(x[1].map((t,i)=>[t,i==x[2]])),w:x[3],t:x[4],a:null})).concat(sh(FILL).slice(0,3).map(f=>({q:f[0],fill:1,kw:f[1],w:f[2],t:f[3],a:null,o:[]}))),i:0};evalQ();g('evaluasi').scrollIntoView({behavior:'smooth'})};
const q0=evalQ,norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
evalQ=function(){const q=E.l[E.i];if(!q.fill)return q0();const n=E.l.length;
g('evalCard').innerHTML=`<div class="missionProgress"><span>SOAL ${E.i+1} DARI ${n} • ISIAN SINGKAT</span><div class="progressTrack"><i style="width:${(E.i+1)/n*100}%"></i></div></div><span class="eyebrow">${LESSONS[q.t].t.toUpperCase()}</span><h3 class="evalQ">${q.q.replace('______','<span class="blank">______</span>')}</h3><p class="hint">Isi dengan <b>satu kata</b>.</p><input id="fillIn" class="fillIn" type="text" autocomplete="off" autocapitalize="none" aria-label="Jawaban satu kata" onkeydown="if(event.key==='Enter')evalFill()"><button class="primary" id="fillBtn" onclick="evalFill()">Periksa jawaban</button><div id="evalFb" class="feedback hidden"></div><button class="primary hidden" id="evalNext" onclick="evalNext()">${E.i==n-1?'Lihat hasil evaluasi →':'Soal berikutnya →'}</button>`};
window.evalFill=function(){const q=E.l[E.i];if(q.a!==null)return;const v=g('fillIn').value.trim();if(!v){g('fillIn').focus();return}
const ok=q.kw.some(k=>norm(k)===norm(v));q.a=0;q.o=ok?[[v,true]]:[[v,false],[q.kw[0],true]];g('fillIn').disabled=true;g('fillBtn').classList.add('hidden');
g('evalFb').innerHTML=`<strong>${ok?'✅ Benar!':'❌ Belum tepat. Jawabannya: '+q.kw[0]}</strong>${q.w}`;g('evalFb').classList.remove('hidden');g('evalNext').classList.remove('hidden')};
const m=missions[0]&&{icon:'🏘️',tag:'RAWA DAN BANJIR',title:'Rawa akan ditimbun untuk perumahan',text:'Di dekat desamu ada rawa yang akan ditimbun tanah untuk dijadikan perumahan. Warga khawatir banjir akan makin sering. Apa yang paling tepat dilakukan?',correct:0,choices:[
{label:'Menyampaikan kekhawatiran banjir ke pemerintah desa dan meminta kajian',delta:{water:8,habitat:8,env:10,people:8},feedback:'Tepat. Rawa menahan air hujan, jadi sebelum ditimbun perlu kajian dan suara warga.'},
{label:'Membiarkan penimbunan karena rawa dianggap genangan yang tidak berguna',delta:{water:-8,habitat:-8,env:-10,people:-6},feedback:'Rawa bukan genangan tak berguna: ia menahan air dan menjadi rumah bagi satwa.'},
{label:'Ikut menimbun sebagian rawa agar rumah baru cepat dibangun dan dijual',delta:{water:-6,habitat:-6,env:-8,people:-3},feedback:'Penimbunan mengurangi daya tampung air sehingga banjir bisa makin parah.'}]};
const c=m.choices[0];m.choices=sh(m.choices);m.correct=m.choices.indexOf(c);missions.push(m);
LESSONS.forEach((l,i)=>{if((i==2||i==5)&&!/PENGAYAAN/.test(l.tag))l.tag='PENGAYAAN • '+l.tag});
const lr=lessonRender;lessonRender=function(){lr();const b=$('lessonPanel').querySelector('.bookLine');if(b)b.innerHTML='📖 <b>Baca di Buku IPA Kelas VII:</b> subbab “Bagaimana Pengaruh Manusia terhadap Ekosistem?” (±hlm. 177, edisi revisi).'};
const t='Untuk siswa SMP kelas VII (Fase D). Kelas VIII–IX dapat memakainya untuk mengulang.';
document.querySelector('.targetNote').textContent=t;
index=0;render();lessonRender();
})();
