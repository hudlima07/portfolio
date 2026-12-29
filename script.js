// Menu mobile
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav-links');
btn.addEventListener('click', () => {
  const aberto = nav.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('aberto'))
);

// Animação de entrada ao rolar a página
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visivel');
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

// Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// ===== Nome interativo em canvas (implementação própria) =====
(function(){
  const cv=document.getElementById('nomeCanvas'); if(!cv) return;
  const ctx=cv.getContext('2d'); const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pts=[], mouse={x:-999,y:-999};
  function montar(){
    const dpr=Math.min(devicePixelRatio||1,2), w=cv.clientWidth, h=cv.clientHeight;
    cv.width=w*dpr; cv.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    const off=document.createElement('canvas'); off.width=w; off.height=h;
    const o=off.getContext('2d'); let fs=Math.min(w/6.2,92);
    o.font='800 '+fs+'px system-ui,sans-serif'; o.textAlign='center'; o.textBaseline='middle';
    o.fillText('Hudson Lima',w/2,h/2);
    const d=o.getImageData(0,0,w,h).data; pts=[];
    const passo=w<520?5:4;
    for(let y=0;y<h;y+=passo)for(let x=0;x<w;x+=passo){
      if(d[(y*w+x)*4+3]>128) pts.push({x,y,hx:x,hy:y,vx:0,vy:0});
    }
    if(reduz) desenhar();
  }
  function desenhar(){
    ctx.clearRect(0,0,cv.clientWidth,cv.clientHeight);
    for(const p of pts){
      const dx=p.x-mouse.x, dy=p.y-mouse.y, dist=Math.hypot(dx,dy);
      if(dist<80&&dist>0){const f=(80-dist)/80*3.2;p.vx+=dx/dist*f;p.vy+=dy/dist*f;}
      p.vx+=(p.hx-p.x)*0.045; p.vy+=(p.hy-p.y)*0.045; p.vx*=0.82; p.vy*=0.82;
      p.x+=p.vx; p.y+=p.vy;
      const escuro=document.body.classList.contains('escuro');ctx.fillStyle=escuro?'#CDEBFA':'#173a5e';
      ctx.beginPath(); ctx.arc(p.x,p.y,1.9,0,7); ctx.fill();
    }
    if(!reduz) requestAnimationFrame(desenhar);
  }
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};});
  cv.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
  cv.addEventListener('click',()=>{for(const p of pts){const a=Math.random()*Math.PI*2,f=4+Math.random()*7;p.vx+=Math.cos(a)*f;p.vy+=Math.sin(a)*f;}});
  addEventListener('resize',montar); montar(); if(!reduz) desenhar();
})();

// ===== PT / EN =====
const textos={
 pt:{navSobre:'Sobre',navProjetos:'Projetos',navTech:'Tecnologias',navFormacao:'Formação',navContato:'Contato',ola:'Olá, eu sou',cargo:'Desenvolvedor Java • Brasília/DF',heroTexto:'Estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor Java pelo SENAI. Construo sistemas reais com Spring Boot e React — do faturamento médico ao agendamento odontológico.',verProjetos:'Ver projetos',baixarCv:'Baixar currículo (PDF)',sobreTitulo:'Sobre mim',projetosTitulo:'Projetos',techTitulo:'Tecnologias',formacaoTitulo:'Formação',contatoTitulo:'Contato',contatoTexto:'Quer conversar sobre uma oportunidade ou um projeto? Me chama:',chatTitulo:'Assistente do portfólio'},
 en:{navSobre:'About',navProjetos:'Projects',navTech:'Technologies',navFormacao:'Education',navContato:'Contact',ola:'Hi, I am',cargo:'Java Developer • Brasília/DF, Brazil',heroTexto:'Systems Analysis and Development student and Java developer trained at SENAI. I build real systems with Spring Boot and React — from medical billing to dental scheduling.',verProjetos:'View projects',baixarCv:'Download résumé (PDF)',sobreTitulo:'About me',projetosTitulo:'Projects',techTitulo:'Technologies',formacaoTitulo:'Education',contatoTitulo:'Contact',contatoTexto:'Want to talk about an opportunity or a project? Reach out:',chatTitulo:'Portfolio assistant'}
};
let idioma='pt';
const extrasEN={sobre1:'I am from Brasília/DF and I work as a <strong>Junior Billing Analyst at Laboratório Life</strong> since June 2026. My main project, GlosaZero, was born from that medical billing experience.',sobre2:'I am studying <strong>Systems Analysis and Development at Cruzeiro do Sul Virtual</strong> (expected graduation in 2028) and I completed the <strong>SENAI Java Developer</strong> course. My goal is to land a junior developer role in 2027, showing projects that actually work.',odontoDesc:'Dental scheduling system with access profiles (admin, receptionist and dentist), patient registration and billing. Published online.',glosaDesc:'Medical billing dashboard: CSV guide import, animated dashboard, insurance filter, appeal deadline alerts and Excel/PDF reports.',pokeDesc:'App that consumes PokéAPI through the Java backend: paginated list, type filter, favorites and a detail screen with each Pokémon stats.',devmodeDesc:'Tech clothing store for developers — no wrinkles, no lag: catalog, cart with WhatsApp checkout, customer and admin login, store revenue dashboard and hardened security.',siteVivo:'Live site ↗',codigo:'Code ↗',form1t:'Systems Analysis and Development',form1:'Cruzeiro do Sul Virtual — in progress, expected graduation in 2028',form2t:'Java Developer — 200 hours',form2:'SESI SENAI — completed in December 2026',form3t:'Introduction to Artificial Intelligence — 40 hours',form3:'SENAI-DF — completed in December 2026'};
const originais={};document.querySelectorAll('[data-i18n]').forEach(el=>originais[el.dataset.i18n]=el.innerHTML);
document.getElementById('langBtn').addEventListener('click',function(){
  idioma=idioma==='pt'?'en':'pt'; this.textContent=idioma==='pt'?'EN':'PT';
  document.documentElement.lang=idioma==='pt'?'pt-BR':'en';
  document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n; if(extrasEN[k]) el.innerHTML=idioma==='en'?extrasEN[k]:originais[k]; else if(textos[idioma][k]) el.textContent=textos[idioma][k];});
});

// ===== Assistente local do portfólio (sem API externa) =====
(function(){
  const box=document.getElementById('chatBox'), msgs=document.getElementById('chatMsgs');
  const respostas=[
    [/glosa|faturamento/, 'O GlosaZero é o painel de faturamento médico do Hudson: importa guias em CSV, tem dashboard animado, filtro por convênio, alertas de prazo de recurso e relatórios em Excel/PDF. Código: github.com/hudlima07/glosazero'],
    [/odonto|agendamento|dentista/, 'A OdontoAgenda é um sistema de agendamento odontológico com perfis de acesso, pacientes e faturamento, publicado online em odonto-agenda-chi.vercel.app.'],
    [/devmode|loja|roupa/, 'A DEVMODE é a loja de roupa tech para devs do Hudson: catálogo, sacola com fechamento pelo WhatsApp, login de cliente e admin, faturamento do lojista e segurança reforçada. Código: github.com/hudlima07/devmode'],
    [/poke|poké/, 'A Pokédex consome a PokéAPI pelo backend Java (Spring Boot): lista paginada, filtro por tipo, favoritos e detalhe com stats. Código: github.com/hudlima07/pokedex'],
    [/projeto/, 'Projetos do Hudson: OdontoAgenda (agendamento odontológico online), GlosaZero (faturamento médico), Pokédex (Spring Boot + PokéAPI) e DEVMODE (loja de roupa tech para devs). Todos no GitHub hudlima07.'],
    [/forma|curso|faculdade|senai|estud/, 'Formação: ADS cursando na Cruzeiro do Sul Virtual (conclusão 2028), Desenvolvedor Java pelo SENAI (200h) e Introdução à IA pelo SENAI-DF (40h), concluídos em dezembro de 2026.'],
    [/tecnolog|stack|linguagem|java|react/, 'Tecnologias: Java, Spring Boot, APIs REST, React, JavaScript, TypeScript, MySQL, SQL, HTML, CSS, Git, GitHub e Excel.'],
    [/contato|email|linkedin|github|vaga|trabalho/, 'Contato: limahudson07@gmail.com • LinkedIn: linkedin.com/in/hudson-lima-12a7651bb • GitHub: github.com/hudlima07. Ele busca vaga de desenvolvedor júnior em 2027.'],
    [/quem|hudson|sobre/, 'Hudson Lima é de Brasília/DF, Faturista Júnior no Laboratório Life desde junho de 2026 e desenvolvedor Java em formação, com projetos reais em Spring Boot e React.'],
    [/ola|olá|oi|eae/, 'Olá! Sou o assistente do portfólio do Hudson. Pergunte sobre projetos, formação, tecnologias ou contato.']
  ];
  function add(txt,cls){const d=document.createElement('div');d.className='msg '+cls;d.textContent=txt;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
  function responder(q){
    add(q,'eu'); const s=q.toLowerCase();
    const r=respostas.find(([re])=>re.test(s));
    setTimeout(()=>add(r?r[1]:'Posso responder sobre projetos, formação, tecnologias e contato do Hudson. Tenta uma dessas!','bot'),250);
  }
  document.getElementById('chatBtn').addEventListener('click',()=>{
    box.hidden=!box.hidden;
    if(!box.hidden&&!msgs.children.length) add('Olá! Sou o assistente do portfólio do Hudson (respondo aqui mesmo, sem IA externa). Pergunte sobre projetos, formação, tecnologias ou contato.','bot');
  });
  document.getElementById('chatFechar').addEventListener('click',()=>box.hidden=true);
  document.querySelectorAll('[data-pergunta]').forEach(b=>b.addEventListener('click',()=>responder(b.dataset.pergunta)));
  document.getElementById('chatForm').addEventListener('submit',e=>{
    e.preventDefault(); const i=document.getElementById('chatInput');
    if(i.value.trim()){responder(i.value.trim()); i.value='';}
  });
})();


// ===== Efeito hacker/decodificando estilo Hume =====
(function(){
  const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&@$!?<>/\\|_';
  function decodificar(el, atraso, duracao){
    if(!el||reduz) return;
    const texto=el.textContent;
    el.setAttribute('aria-label', texto);
    setTimeout(()=>{
      const inicio=performance.now();
      function passo(agora){
        const prog=Math.min((agora-inicio)/(duracao||1600),1);
        const revelados=Math.floor(prog*texto.length);
        let html='';
        for(let i=0;i<texto.length;i++){
          const c=texto[i];
          if(c===' '){html+=' ';continue;}
          if(i<revelados) html+=c;
          else if(Math.random()<0.28) html+='<span class="bloco-hacker"></span>';
          else html+='<span class="letra-hacker">'+chars[Math.floor(Math.random()*chars.length)]+'</span>';
        }
        el.innerHTML=html;
        if(prog<1) requestAnimationFrame(passo); else el.textContent=texto;
      }
      requestAnimationFrame(passo);
    }, atraso||0);
  }
  decodificar(document.querySelector('.logo'),0,1800);
  document.querySelectorAll('.nav-links a').forEach(a=>decodificar(a,0,1800));
  decodificar(document.getElementById('langBtn'),0,1800);
  decodificar(document.querySelector('.hero-ola'),0,1800);
  decodificar(document.querySelector('.hero-cargo'),0,1800);
  decodificar(document.querySelector('.hero-texto'),0,1800);
})();

// Brilho nos cards seguindo o mouse (normal/roughness simulado) + decode nos títulos ao rolar
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');}));

// Preloader rápido + dark mode + carrossel arrastável
addEventListener('load',()=>setTimeout(()=>document.getElementById('preloader')?.classList.add('pronto'),350));
setTimeout(()=>document.getElementById('preloader')?.classList.add('pronto'),1400);
document.getElementById('darkBtn')?.addEventListener('click',function(){const e=document.body.classList.toggle('escuro');localStorage.setItem('portfolio-tema',e?'escuro':'claro');});
if(localStorage.getItem('portfolio-tema')==='escuro'){document.body.classList.add('escuro');const b=document.getElementById('darkBtn');}
(function(){const g=document.querySelector('.projetos-grid');if(!g)return;let down=false,x=0,sl=0;g.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;down=true;x=e.clientX;sl=g.scrollLeft;g.setPointerCapture(e.pointerId);});g.addEventListener('pointermove',e=>{if(down)g.scrollLeft=sl-(e.clientX-x);});['pointerup','pointercancel'].forEach(ev=>g.addEventListener(ev,()=>down=false));})();

// Parallax: ondas e hero em velocidades diferentes ao rolar
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const o=document.querySelector('.ondas'),h=document.querySelector('.hero-conteudo');let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const y=scrollY;if(y<innerHeight){if(o)o.style.transform='translateY('+(y*0.35)+'px)';if(h){h.style.transform='translateY('+(y*0.18)+'px)';h.style.opacity=Math.max(0,1-y/650);}}tick=false;});},{passive:true});})();

// Stagger: cada elemento revelado entra em cascata
document.querySelectorAll('.revelar').forEach((el,i)=>el.style.setProperty('--i',i%6));
