var CARDS=[
{id:"aurora",cat:"premium",tag:"Premium",name:"Degradê Aurora",desc:"As cores do degradê deslizam sem parar, como luz no céu. Passe o mouse pra ele crescer.",stage:"",
 html:'<button class="btn b-aurora" type="button">Começar agora</button>'},
{id:"orbita",cat:"premium",tag:"Premium",name:"Borda que Gira",desc:"Um feixe de luz percorre a borda do botão em loop infinito.",stage:"",
 html:'<button class="btn b-orbit" type="button"><span>Ver planos</span></button>'},
{id:"vidro",cat:"vidro-neon",tag:"Vidro e Neon",name:"Vidro Fosco",desc:"Translúcido com desfoque do fundo, estilo glassmorphism. Brilha sobre fotos e degradês.",stage:"s-violet",
 html:'<button class="btn b-glass" type="button">Entrar na conta</button>'},
{id:"neon",cat:"vidro-neon",tag:"Vidro e Neon",name:"Neon que Acende",desc:"Contorno neon apagado que acende inteiro ao passar o mouse.",stage:"s-dark",
 html:'<button class="btn b-neon" type="button">JOGAR AGORA</button>'},
{id:"tresd",cat:"premium",tag:"Premium",name:"3D Pressionável",desc:"Botão físico de verdade: aperte e ele afunda na sombra.",stage:"",
 html:'<button class="btn b-3d" type="button">Comprar agora</button>'},
{id:"brilho",cat:"premium",tag:"Premium",name:"Brilho que Varre",desc:"Um reflexo de luz atravessa o botão no hover, igual a vitrine de loja.",stage:"",
 html:'<button class="btn b-shine" type="button">Assinar Premium</button>'},
{id:"icone",cat:"movimento",tag:"Movimento",name:"Ícone que Desliza",desc:"A setinha gira e avança dentro do círculo, chamando pro clique.",stage:"",
 html:'<button class="btn b-slide" type="button">Continuar<span class="arr">→</span></button>'},
{id:"texto",cat:"premium",tag:"Premium",name:"Texto que Rola",desc:"O texto sobe e troca por outro no hover. Ótimo pra preço e chamada.",stage:"",
 html:'<button class="btn b-roll" type="button"><span class="col"><span>Ver preço</span><span>R$ 49,90 →</span></span></button>'},
{id:"liquido",cat:"movimento",tag:"Movimento",name:"Enche de Líquido",desc:"Uma onda sobe e enche o botão de cor, como copo enchendo.",stage:"",
 html:'<button class="btn b-liquid" type="button">Pedir orçamento</button>'},
{id:"magnetico",cat:"movimento",tag:"Movimento",name:"Magnético",desc:"O botão é atraído pelo mouse, como ímã. Mova o cursor em volta dele.",stage:"",
 html:'<button class="btn b-magnet" type="button" data-fx="magnet">Fale comigo</button>'},
{id:"holofote",cat:"vidro-neon",tag:"Vidro e Neon",name:"Holofote no Mouse",desc:"Um brilho roxo segue o cursor por dentro do botão.",stage:"s-dark",
 html:'<button class="btn b-spot" type="button" data-fx="spot"><span>Explorar</span></button>'},
{id:"tilt",cat:"movimento",tag:"Movimento",name:"Inclina em 3D",desc:"O botão inclina seguindo o mouse, com profundidade real.",stage:"",
 html:'<button class="btn b-tilt" type="button" data-fx="tilt">Reservar mesa</button>'},
{id:"gelatina",cat:"divertidos",tag:"Divertidos",name:"Gelatina",desc:"Ele balança igual gelatina no hover. Difícil passar o mouse uma vez só.",stage:"",
 html:'<button class="btn b-jelly" type="button">Quero esse!</button>'},
{id:"contorno",cat:"movimento",tag:"Movimento",name:"Contorno que Preenche",desc:"Só o contorno, e a cor sobe de baixo pra cima preenchendo tudo.",stage:"",
 html:'<button class="btn b-fillup" type="button">Saiba mais</button>'},
{id:"onda",cat:"movimento",tag:"Movimento",name:"Onda no Clique",desc:"Clique e veja a onda se espalhar do ponto exato do toque.",stage:"",
 html:'<button class="btn b-ripple" type="button" data-fx="ripple">Clique aqui</button>'},
{id:"expande",cat:"movimento",tag:"Movimento",name:"Expande e Mostra",desc:"Começa só com o ícone e abre mostrando o nome no hover.",stage:"",
 html:'<button class="btn b-expand" type="button" aria-label="Adicionar ao carrinho"><span class="ic">＋</span><span class="lb">Adicionar</span></button>'},
{id:"carregando",cat:"acoes",tag:"Ações",name:"Carregando que Vira Check",desc:"Clique: gira carregando e confirma com check verde.",stage:"",
 html:'<button class="btn b-load" type="button" data-fx="load"><span class="spin"></span><span class="lb">Salvar alterações</span></button>'},
{id:"download",cat:"acoes",tag:"Ações",name:"Download com Progresso",desc:"Clique e a barra enche mostrando a porcentagem até concluir.",stage:"",
 html:'<button class="btn b-down" type="button" data-fx="down"><span class="bar"></span><span class="lb">⬇ Baixar arquivo</span></button>'},
{id:"copiar",cat:"acoes",tag:"Ações",name:"Copiar Código Pix",desc:"Clique pra copiar de verdade — e ele confirma na hora.",stage:"",
 html:'<button class="btn b-copyb" type="button" data-fx="copyb">⧉ chave-pix-exemplo</button>'},
{id:"enviar",cat:"acoes",tag:"Ações",name:"Enviar que Voa",desc:"Clique e o aviãozinho de papel decola pra longe.",stage:"",
 html:'<button class="btn b-send" type="button" data-fx="send">Enviar mensagem <span class="plane">✈</span></button>'},
{id:"curtir",cat:"divertidos",tag:"Divertidos",name:"Curtir que Estoura",desc:"Clique no coração: ele pula e solta faíscas coloridas.",stage:"",
 html:'<button class="btn b-like" type="button" data-fx="like"><span class="heart">♥</span><span class="lb">Curtir</span></button>'},
{id:"confete",cat:"divertidos",tag:"Divertidos",name:"Explosão de Confete",desc:"Clique e comemore: confetes voam pra todos os lados.",stage:"",
 html:'<button class="btn b-confetti" type="button" data-fx="confetti">🎉 Comemorar</button>'},
{id:"excluir",cat:"acoes",tag:"Ações",name:"Excluir que Treme",desc:"Treme de medo no hover e pede confirmação antes de excluir.",stage:"",
 html:'<button class="btn b-del" type="button" data-fx="del">🗑 Excluir item</button>'},
{id:"play",cat:"acoes",tag:"Ações",name:"Play que Vira Pause",desc:"O ícone muda de forma e pulsa enquanto toca. Clique pra alternar.",stage:"",
 html:'<button class="btn b-play" type="button" data-fx="play"><span class="disc"><i></i></span><span class="lb">Ouvir agora</span></button>'},
{id:"desenha",cat:"vidro-neon",tag:"Vidro e Neon",name:"Borda que se Desenha",desc:"A linha da borda é desenhada ao redor do botão no hover.",stage:"s-dark",
 html:'<button class="btn b-draw" type="button"><svg preserveAspectRatio="none" viewBox="0 0 200 56"><rect x="2" y="2" width="196" height="52" rx="13"/></svg><span>Ver coleção</span></button>'},
{id:"camada",cat:"premium",tag:"Premium",name:"Camada Deslocada",desc:"Sombra dura deslocada, estilo neo-brutalista. Aperte e ele encaixa.",stage:"",
 html:'<button class="btn b-offset" type="button">Ver portfólio</button>'},
{id:"aovivo",cat:"premium",tag:"Premium",name:"Ponto Ao Vivo",desc:"Bolinha verde pulsando pra indicar online, ao vivo ou disponível.",stage:"",
 html:'<button class="btn b-live" type="button"><span class="dot"></span>Online agora</button>'},
{id:"dividido",cat:"premium",tag:"Premium",name:"Dividido com Menu",desc:"Ação principal de um lado, setinha abre opções do outro. Clique na seta.",stage:"",
 html:'<span class="split-wrap"><button class="btn b-split-main" type="button" data-fx="splitmain">Salvar</button><button class="btn b-split-arrow" type="button" data-fx="split" aria-label="Mais opções de salvar"><span class="chev">▾</span></button><span class="split-menu"><button type="button">Salvar como cópia</button><button type="button">Salvar e publicar</button><button type="button">Salvar rascunho</button></span></span>'}
];

var grid=document.getElementById("grid");
grid.innerHTML=CARDS.map(function(c){
  return '<article class="card searchable" data-cat="'+c.cat+'" data-name="'+(c.name+" "+c.desc).toLowerCase()+'">'
    +'<div class="stage '+c.stage+'">'+c.html+'</div>'
    +'<div class="meta"><h3>'+c.name+'</h3><p>'+c.desc+'</p>'
    +'<div class="meta-row"><span class="tag">'+c.tag+'</span>'
    +'<button class="copy" type="button" data-code="'+c.id+'">⧉ Copiar código</button></div></div></article>';
}).join("");
;
var BASE=".btn{border:0;font:800 16px Arial,sans-serif;border-radius:14px;padding:14px 28px;cursor:pointer;display:inline-flex;align-items:center;gap:9px;justify-content:center;position:relative}\n";
var SNIPPETS={
foge:'<!-- Botão que foge do mouse -->\n<div id="arena" style="position:relative;height:260px;background:#14102e;border-radius:18px;overflow:hidden">\n  <button id="foge" style="position:absolute;left:50%;top:55%;transform:translate(-50%,-50%);border:0;border-radius:14px;padding:15px 38px;font:800 17px Arial;color:#fff;background:linear-gradient(92deg,#7c3aed,#db2777);cursor:pointer;transition:left .22s,top .22s">Entrar</button>\n</div>\n<script>\nvar arena=document.getElementById("arena"),btn=document.getElementById("foge");\nfunction fugir(){\n  var x=20+Math.random()*(arena.clientWidth-btn.offsetWidth-40);\n  var y=20+Math.random()*(arena.clientHeight-btn.offsetHeight-40);\n  btn.style.left=x+"px";btn.style.top=y+"px";btn.style.transform="none";\n}\nbtn.addEventListener("mouseenter",fugir);\nbtn.addEventListener("touchstart",function(e){e.preventDefault();fugir();},{passive:false});\nbtn.addEventListener("click",function(){btn.textContent="✓ Você conseguiu!";});\n<\/script>',
aurora:'<button class="btn btn-aurora">Começar agora</button>\n<style>\n'+BASE+'.btn-aurora{color:#fff;background:linear-gradient(110deg,#7c3aed,#db2777,#f59e0b,#0891b2,#7c3aed);background-size:300% 100%;animation:aurora 5s linear infinite;box-shadow:0 12px 30px rgba(124,58,237,.4);transition:transform .25s}\n.btn-aurora:hover{transform:translateY(-2px) scale(1.03)}\n@keyframes aurora{to{background-position:300% 0}}\n</style>',
orbita:'<button class="btn btn-orbita"><span>Ver planos</span></button>\n<style>\n'+BASE+'.btn-orbita{background:transparent;padding:2px;border-radius:16px;overflow:hidden;isolation:isolate;color:#111827}\n.btn-orbita::before{content:"";position:absolute;inset:-120%;z-index:-1;background:conic-gradient(from 0deg,transparent 0 70%,#22d3ee 85%,#a855f7 95%,transparent 100%);animation:girar 2.6s linear infinite}\n.btn-orbita span{background:#fff;border-radius:14px;padding:12px 26px}\n@keyframes girar{to{transform:rotate(360deg)}}\n</style>',
vidro:'<!-- Coloque sobre foto ou degradê pra ver o efeito -->\n<button class="btn btn-vidro">Entrar na conta</button>\n<style>\n'+BASE+'.btn-vidro{color:#fff;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.45);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 10px 28px rgba(0,0,0,.22);transition:.3s}\n.btn-vidro:hover{background:rgba(255,255,255,.3);transform:translateY(-2px)}\n</style>',
neon:'<button class="btn btn-neon">JOGAR AGORA</button>\n<style>\n'+BASE+'.btn-neon{color:#67e8f9;background:rgba(8,47,73,.35);border:2px solid #22d3ee;border-radius:999px;letter-spacing:.04em;box-shadow:0 0 14px rgba(34,211,238,.55),inset 0 0 14px rgba(34,211,238,.25);transition:.25s}\n.btn-neon:hover{background:#22d3ee;color:#06202b;box-shadow:0 0 34px rgba(34,211,238,.9)}\n</style>',
tresd:'<button class="btn btn-3d">Comprar agora</button>\n<style>\n'+BASE+'.btn-3d{color:#fff;background:linear-gradient(180deg,#8b5cf6,#6d28d9);box-shadow:0 6px 0 #4c1d95,0 16px 26px rgba(76,29,149,.4);transition:transform .08s,box-shadow .08s}\n.btn-3d:hover{filter:brightness(1.07)}\n.btn-3d:active{transform:translateY(5px);box-shadow:0 1px 0 #4c1d95}\n</style>',
brilho:'<button class="btn btn-brilho">Assinar Premium</button>\n<style>\n'+BASE+'.btn-brilho{color:#fff;background:linear-gradient(92deg,#0f172a,#334155);overflow:hidden}\n.btn-brilho::after{content:"";position:absolute;top:0;left:-80%;width:55%;height:100%;transform:skewX(-22deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);transition:left .55s}\n.btn-brilho:hover::after{left:130%}\n</style>',
icone:'<button class="btn btn-icone">Continuar <span class="seta">→</span></button>\n<style>\n'+BASE+'.btn-icone{color:#fff;background:#111827;border-radius:999px;padding:8px 8px 8px 24px;gap:14px}\n.btn-icone .seta{width:34px;height:34px;border-radius:50%;background:#22d3ee;color:#06202b;display:grid;place-items:center;transition:.35s cubic-bezier(.3,1.4,.5,1)}\n.btn-icone:hover .seta{transform:translateX(4px) rotate(-38deg) scale(1.12)}\n</style>',
texto:'<button class="btn btn-texto"><span class="col"><span>Ver preço</span><span>R$ 49,90 →</span></span></button>\n<style>\n'+BASE+'.btn-texto{color:#fff;background:linear-gradient(92deg,#db2777,#f97316);overflow:hidden;height:50px;padding-top:0;padding-bottom:0;align-items:flex-start}\n.btn-texto .col{display:flex;flex-direction:column;transition:transform .38s cubic-bezier(.6,0,.2,1)}\n.btn-texto .col span{height:50px;display:flex;align-items:center}\n.btn-texto:hover .col{transform:translateY(-50px)}\n</style>',
liquido:'<button class="btn btn-liquido">Pedir orçamento</button>\n<style>\n'+BASE+'.btn-liquido{color:#0e7490;background:transparent;border:2px solid #0891b2;overflow:hidden;isolation:isolate;transition:color .45s}\n.btn-liquido::before,.btn-liquido::after{content:"";position:absolute;left:-25%;width:150%;height:190px;top:100%;z-index:-1;background:#0891b2;border-radius:42% 58% 0 0;transition:top .6s ease}\n.btn-liquido::after{background:rgba(34,211,238,.55);border-radius:58% 42% 0 0;transition-delay:.08s}\n.btn-liquido:hover{color:#fff}\n.btn-liquido:hover::before,.btn-liquido:hover::after{top:-40px}\n</style>',
magnetico:'<button class="btn btn-magnetico" id="magnetico">Fale comigo</button>\n<style>\n'+BASE+'.btn-magnetico{color:#fff;background:linear-gradient(92deg,#6d28d9,#2563eb);border-radius:999px;box-shadow:0 12px 28px rgba(37,99,235,.38);transition:transform .18s ease-out}\n</style>\n<script>\nvar b=document.getElementById("magnetico");\nb.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();\n  b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.35)+"px,"+((e.clientY-r.top-r.height/2)*.45)+"px)";});\nb.addEventListener("mouseleave",function(){b.style.transform="";});\n<\/script>',
holofote:'<button class="btn btn-holofote" id="holofote"><span>Explorar</span></button>\n<style>\n'+BASE+'.btn-holofote{color:#fff;background:#151a2e;border:1px solid #333c5e;overflow:hidden}\n.btn-holofote::before{content:"";position:absolute;inset:0;opacity:0;transition:opacity .3s;background:radial-gradient(120px circle at var(--mx,50%) var(--my,50%),rgba(168,85,247,.65),transparent 65%)}\n.btn-holofote:hover::before{opacity:1}\n.btn-holofote span{position:relative;z-index:1}\n</style>\n<script>\nvar h=document.getElementById("holofote");\nh.addEventListener("mousemove",function(e){var r=h.getBoundingClientRect();\n  h.style.setProperty("--mx",(e.clientX-r.left)+"px");\n  h.style.setProperty("--my",(e.clientY-r.top)+"px");});\n<\/script>',
tilt:'<button class="btn btn-tilt" id="tilt">Reservar mesa</button>\n<style>\n'+BASE+'.btn-tilt{color:#fff;background:linear-gradient(135deg,#059669,#0d9488);box-shadow:0 16px 30px rgba(5,150,105,.35);transition:transform .15s ease-out}\n</style>\n<script>\nvar t=document.getElementById("tilt");\nt.addEventListener("mousemove",function(e){var r=t.getBoundingClientRect();\n  var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;\n  t.style.transform="perspective(500px) rotateY("+(x*22)+"deg) rotateX("+(-y*22)+"deg) scale(1.05)";});\nt.addEventListener("mouseleave",function(){t.style.transform="";});\n<\/script>',
gelatina:'<button class="btn btn-gelatina">Quero esse!</button>\n<style>\n'+BASE+'.btn-gelatina{color:#fff;background:linear-gradient(92deg,#f59e0b,#ef4444);border-radius:999px}\n.btn-gelatina:hover{animation:gelatina .7s}\n@keyframes gelatina{0%,100%{transform:scale(1,1)}25%{transform:scale(.92,1.08)}45%{transform:scale(1.08,.92)}65%{transform:scale(.96,1.04)}82%{transform:scale(1.03,.97)}}\n</style>',
contorno:'<button class="btn btn-contorno">Saiba mais</button>\n<style>\n'+BASE+'.btn-contorno{color:#db2777;background:transparent;border:2px solid #db2777;overflow:hidden;isolation:isolate;transition:color .35s}\n.btn-contorno::before{content:"";position:absolute;left:0;right:0;bottom:0;height:0;background:#db2777;z-index:-1;transition:height .35s ease}\n.btn-contorno:hover{color:#fff}\n.btn-contorno:hover::before{height:100%}\n</style>',
onda:'<button class="btn btn-onda" id="onda">Clique aqui</button>\n<style>\n'+BASE+'.btn-onda{color:#fff;background:#2563eb;overflow:hidden}\n.btn-onda .rip{position:absolute;border-radius:50%;background:rgba(255,255,255,.55);transform:scale(0);animation:onda .65s ease-out forwards;pointer-events:none}\n@keyframes onda{to{transform:scale(1);opacity:0}}\n</style>\n<script>\ndocument.getElementById("onda").addEventListener("click",function(e){\n  var r=this.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement("span");\n  s.className="rip";s.style.width=s.style.height=d+"px";\n  s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";\n  this.appendChild(s);setTimeout(function(){s.remove();},700);});\n<\/script>',
expande:'<button class="btn btn-expande" aria-label="Adicionar ao carrinho"><span class="ic">＋</span><span class="lb">Adicionar</span></button>\n<style>\n'+BASE+'.btn-expande{color:#fff;background:#111827;border-radius:999px;padding:8px;gap:0}\n.btn-expande .ic{width:36px;height:36px;border-radius:50%;background:#f59e0b;display:grid;place-items:center;flex:none}\n.btn-expande .lb{max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .4s ease,padding .4s}\n.btn-expande:hover .lb{max-width:150px;padding:0 14px 0 10px}\n</style>',
carregando:'<button class="btn btn-carregando" id="salvar"><span class="spin"></span><span class="lb">Salvar alterações</span></button>\n<style>\n'+BASE+'.btn-carregando{color:#fff;background:#6d28d9;min-width:196px;transition:background .3s}\n.btn-carregando .spin{width:18px;height:18px;border-radius:50%;border:3px solid rgba(255,255,255,.35);border-top-color:#fff;animation:girar .7s linear infinite;display:none}\n.btn-carregando.loading .spin{display:block}\n.btn-carregando.done{background:#059669}\n@keyframes girar{to{transform:rotate(360deg)}}\n</style>\n<script>\nvar s=document.getElementById("salvar");\ns.addEventListener("click",function(){\n  if(s.classList.contains("loading"))return;\n  s.classList.remove("done");s.classList.add("loading");\n  s.querySelector(".lb").textContent="Salvando…";\n  setTimeout(function(){s.classList.remove("loading");s.classList.add("done");\n    s.querySelector(".lb").textContent="✓ Salvo!";\n    setTimeout(function(){s.classList.remove("done");s.querySelector(".lb").textContent="Salvar alterações";},2200);},1400);});\n<\/script>',
download:'<button class="btn btn-download" id="baixar"><span class="bar"></span><span class="lb">⬇ Baixar arquivo</span></button>\n<style>\n'+BASE+'.btn-download{color:#fff;background:#1e293b;overflow:hidden;min-width:196px;isolation:isolate}\n.btn-download .bar{position:absolute;inset:0;width:0;background:linear-gradient(92deg,#0891b2,#22d3ee);z-index:-1;transition:width .15s linear}\n</style>\n<script>\nvar d=document.getElementById("baixar"),rodando=false;\nd.addEventListener("click",function(){\n  if(rodando)return;rodando=true;var p=0,bar=d.querySelector(".bar"),lb=d.querySelector(".lb");\n  var iv=setInterval(function(){p+=Math.random()*14;\n    if(p>=100){p=100;clearInterval(iv);lb.textContent="✓ Download concluído";\n      setTimeout(function(){bar.style.width="0";lb.textContent="⬇ Baixar arquivo";rodando=false;},2200);}\n    else lb.textContent="Baixando… "+Math.floor(p)+"%";\n    bar.style.width=p+"%";},160);});\n<\/script>',
copiar:'<button class="btn btn-copiar" id="copiarPix">⧉ chave-pix-exemplo</button>\n<style>\n'+BASE+'.btn-copiar{color:#111827;background:#f6f7fc;border:1.5px dashed #9ca3af;font-family:monospace;transition:.25s}\n.btn-copiar:hover{border-color:#0891b2}\n.btn-copiar.ok{border-style:solid;border-color:#059669;color:#059669}\n</style>\n<script>\nvar c=document.getElementById("copiarPix");\nc.addEventListener("click",function(){\n  navigator.clipboard.writeText("chave-pix-exemplo");\n  c.classList.add("ok");c.textContent="✓ Copiado!";\n  setTimeout(function(){c.classList.remove("ok");c.textContent="⧉ chave-pix-exemplo";},2000);});\n<\/script>',
enviar:'<button class="btn btn-enviar" id="enviar">Enviar mensagem <span class="aviao">✈</span></button>\n<style>\n'+BASE+'.btn-enviar{color:#fff;background:linear-gradient(92deg,#0284c7,#2563eb)}\n.btn-enviar.voando .aviao{animation:voar .9s ease-in forwards}\n@keyframes voar{40%{transform:translate(46px,-30px) rotate(18deg);opacity:1}100%{transform:translate(120px,-64px) rotate(30deg);opacity:0}}\n</style>\n<script>\nvar e=document.getElementById("enviar");\ne.addEventListener("click",function(){\n  e.classList.remove("voando");void e.offsetWidth;e.classList.add("voando");});\n<\/script>',
curtir:'<button class="btn btn-curtir" id="curtir"><span class="coracao">♥</span><span class="lb">Curtir</span></button>\n<style>\n'+BASE+'.btn-curtir{color:#e11d48;background:rgba(225,29,72,.08);border:2px solid #fda4af;border-radius:999px}\n.btn-curtir .coracao{font-size:18px;display:inline-block}\n.btn-curtir.curtido{background:#e11d48;color:#fff;border-color:#e11d48}\n.btn-curtir.curtido .coracao{animation:pular .45s cubic-bezier(.3,1.8,.5,1)}\n@keyframes pular{40%{transform:scale(1.55)}}\n</style>\n<script>\nvar l=document.getElementById("curtir");\nl.addEventListener("click",function(){\n  var on=l.classList.toggle("curtido");\n  l.querySelector(".lb").textContent=on?"Curtido":"Curtir";});\n<\/script>',
confete:'<button class="btn btn-confete" id="confete">🎉 Comemorar</button>\n<style>\n'+BASE+'.btn-confete{color:#451a03;background:linear-gradient(92deg,#fbbf24,#f59e0b);box-shadow:0 12px 26px rgba(245,158,11,.4)}\n.faisca{position:absolute;width:8px;height:8px;border-radius:2px;pointer-events:none;animation:voar-confete .8s ease-out forwards}\n@keyframes voar-confete{to{transform:translate(var(--dx),var(--dy)) rotate(320deg);opacity:0}}\n</style>\n<script>\nvar cf=document.getElementById("confete");\ncf.addEventListener("click",function(){\n  var cores=["#f59e0b","#ec4899","#22d3ee","#a855f7","#10b981"];\n  for(var i=0;i<26;i++){var s=document.createElement("span");s.className="faisca";\n    s.style.background=cores[i%cores.length];\n    s.style.left="50%";s.style.top="50%";\n    var a=Math.random()*Math.PI*2,d=60+Math.random()*90;\n    s.style.setProperty("--dx",Math.cos(a)*d+"px");\n    s.style.setProperty("--dy",(Math.sin(a)*d-40)+"px");\n    cf.appendChild(s);setTimeout(function(el){el.remove();},850,s);}});\n<\/script>',
excluir:'<button class="btn btn-excluir" id="excluir">🗑 Excluir item</button>\n<style>\n'+BASE+'.btn-excluir{color:#dc2626;background:rgba(220,38,38,.08);border:2px solid #fca5a5;transition:.25s}\n.btn-excluir:hover{animation:tremer .4s}\n.btn-excluir.confirmar{background:#dc2626;color:#fff;border-color:#dc2626}\n@keyframes tremer{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}\n</style>\n<script>\nvar x=document.getElementById("excluir"),armado=false;\nx.addEventListener("click",function(){\n  if(!armado){armado=true;x.classList.add("confirmar");x.textContent="Tem certeza? Clique de novo";\n    setTimeout(function(){armado=false;x.classList.remove("confirmar");x.textContent="🗑 Excluir item";},2600);}\n  else{x.textContent="✓ Excluído";armado=false;\n    setTimeout(function(){x.classList.remove("confirmar");x.textContent="🗑 Excluir item";},1800);}});\n<\/script>',
play:'<button class="btn btn-play" id="play"><span class="disco"><i></i></span><span class="lb">Ouvir agora</span></button>\n<style>\n'+BASE+'.btn-play{color:#fff;background:#111827;border-radius:999px;padding:9px 22px 9px 10px;gap:12px}\n.btn-play .disco{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);display:grid;place-items:center;flex:none}\n.btn-play .disco i{width:0;height:0;border-left:11px solid #fff;border-top:7px solid transparent;border-bottom:7px solid transparent;margin-left:3px}\n.btn-play.tocando .disco i{width:12px;height:14px;border:0;margin:0;background:linear-gradient(90deg,#fff 0 4px,transparent 4px 8px,#fff 8px 12px)}\n.btn-play.tocando .disco{animation:pulsar 1.1s ease-in-out infinite}\n@keyframes pulsar{50%{box-shadow:0 0 0 9px rgba(168,85,247,.25)}}\n</style>\n<script>\nvar p=document.getElementById("play");\np.addEventListener("click",function(){\n  var on=p.classList.toggle("tocando");\n  p.querySelector(".lb").textContent=on?"Pausar":"Ouvir agora";});\n<\/script>',
desenha:'<button class="btn btn-desenha"><svg preserveAspectRatio="none" viewBox="0 0 200 56"><rect x="2" y="2" width="196" height="52" rx="13"/></svg><span>Ver coleção</span></button>\n<style>\n'+BASE+'.btn-desenha{color:#e11d48;background:transparent;padding:14px 30px}\n.btn-desenha svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.btn-desenha rect{fill:none;stroke:#f43f5e;stroke-width:2.5;stroke-dasharray:420;stroke-dashoffset:420;transition:stroke-dashoffset .8s ease}\n.btn-desenha:hover rect{stroke-dashoffset:0}\n.btn-desenha span{position:relative;z-index:1}\n</style>',
camada:'<button class="btn btn-camada">Ver portfólio</button>\n<style>\n'+BASE+'.btn-camada{color:#111827;background:#facc15;border:2px solid #111827;border-radius:12px;box-shadow:6px 6px 0 #111827;transition:.18s}\n.btn-camada:hover{transform:translate(-2px,-2px);box-shadow:9px 9px 0 #111827}\n.btn-camada:active{transform:translate(4px,4px);box-shadow:1px 1px 0 #111827}\n</style>',
aovivo:'<button class="btn btn-aovivo"><span class="ponto"></span>Online agora</button>\n<style>\n'+BASE+'.btn-aovivo{color:#111827;background:#fff;border:1px solid #d8dcea;border-radius:999px}\n.btn-aovivo .ponto{width:10px;height:10px;border-radius:50%;background:#10b981;position:relative;flex:none}\n.btn-aovivo .ponto::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid #10b981;animation:anel 1.6s ease-out infinite}\n@keyframes anel{from{transform:scale(.5);opacity:1}to{transform:scale(1.25);opacity:0}}\n</style>',
dividido:'<span class="dividido">\n  <button class="btn btn-div-main">Salvar</button><button class="btn btn-div-seta" id="divSeta" aria-label="Mais opções"><span class="chev">▾</span></button>\n  <span class="div-menu" id="divMenu">\n    <button>Salvar como cópia</button><button>Salvar e publicar</button><button>Salvar rascunho</button>\n  </span>\n</span>\n<style>\n'+BASE+'.dividido{position:relative;display:inline-flex;font-family:Arial,sans-serif}\n.btn-div-main{color:#fff;background:#6d28d9;border-radius:14px 0 0 14px}\n.btn-div-seta{color:#fff;background:#5b21b6;border-radius:0 14px 14px 0;padding:14px;border-left:1px solid rgba(255,255,255,.3)}\n.btn-div-seta .chev{display:inline-block;transition:transform .3s}\n.dividido.aberto .chev{transform:rotate(180deg)}\n.div-menu{position:absolute;top:calc(100% + 8px);right:0;background:#fff;border:1px solid #d8dcea;border-radius:14px;box-shadow:0 16px 38px rgba(31,38,80,.18);padding:6px;min-width:190px;z-index:20;opacity:0;transform:translateY(-6px);pointer-events:none;transition:.22s}\n.dividido.aberto .div-menu{opacity:1;transform:none;pointer-events:auto}\n.div-menu button{display:block;width:100%;text-align:left;border:0;background:transparent;padding:10px 12px;border-radius:9px;font:600 14px Arial;cursor:pointer}\n.div-menu button:hover{background:#f1f3fa}\n</style>\n<script>\ndocument.getElementById("divSeta").addEventListener("click",function(){\n  this.parentElement.classList.toggle("aberto");});\n<\/script>'
};
;
(function(){
"use strict";
/* tema */
var themeBtn=document.getElementById("themeBtn");
function setTheme(t){
  document.documentElement.setAttribute("data-theme",t);
  document.getElementById("themeIcon").textContent=t==="dark"?"☀️":"🌙";
  document.getElementById("themeLabel").textContent=t==="dark"?"Tema claro":"Tema escuro";
}
if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches)setTheme("light");
themeBtn.addEventListener("click",function(){
  setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
});

/* toast */
var toast=document.getElementById("toast"),toastTimer=null;
function showToast(msg){
  toast.textContent=msg;toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){toast.classList.remove("show");},2400);
}

/* copiar código */
function copyText(text,ok){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(ok,function(){fallback();});
  }else fallback();
  function fallback(){
    var ta=document.createElement("textarea");
    ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");}catch(e){}
    ta.remove();ok();
  }
}
document.querySelectorAll("[data-code]").forEach(function(btn){
  btn.addEventListener("click",function(){
    var code=SNIPPETS[btn.getAttribute("data-code")];
    if(!code)return;
    copyText(code,function(){
      var old=btn.textContent;
      btn.textContent="✓ Copiado!";btn.classList.add("ok");
      showToast("Código copiado — cole no seu site 🎉");
      setTimeout(function(){btn.textContent=old;btn.classList.remove("ok");},2000);
    });
  });
});

/* busca e filtros */
var search=document.getElementById("search"),count=document.getElementById("count"),
    empty=document.getElementById("empty"),activeFilter="todos";
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function applyFilter(){
  var q=norm(search.value.trim()),visible=0;
  document.querySelectorAll(".searchable").forEach(function(el){
    var okCat=activeFilter==="todos"||el.getAttribute("data-cat")===activeFilter;
    var okQ=!q||norm(el.getAttribute("data-name")).indexOf(q)>-1;
    var show=okCat&&okQ;
    el.style.display=show?"":"none";
    if(show)visible++;
  });
  count.textContent=visible+" de 29 modelos";
  empty.classList.toggle("show",visible===0);
}
search.addEventListener("input",applyFilter);
document.querySelectorAll(".chip").forEach(function(chip){
  chip.addEventListener("click",function(){
    document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("on");});
    chip.classList.add("on");
    activeFilter=chip.getAttribute("data-filter");
    applyFilter();
  });
});
applyFilter();

/* botão que foge */
var arena=document.getElementById("arena"),flee=document.getElementById("fleeBtn"),
    triesEl=document.getElementById("tries"),fleeMsg=document.getElementById("fleeMsg"),tries=0,caught=false;
var fleePhrases=["Ele é rápido… boa sorte!","Quase! Ele viu você chegando 😅","Ele treina corrida todo dia 🏃",
  "Tenta pelo outro lado…","Opa, passou raspando!","Esse botão não quer login hoje 😂",
  "Respira… mira… e vai!","Se cansar, o botão “Trazer de volta” ajuda 😉"];
function fleeMove(){
  if(caught)return;
  tries++;
  triesEl.textContent="tentativas: "+tries;
  fleeMsg.textContent=fleePhrases[Math.min(tries,fleePhrases.length-1)];
  var maxX=arena.clientWidth-flee.offsetWidth-16,maxY=arena.clientHeight-flee.offsetHeight-16;
  var x=8+Math.random()*Math.max(maxX,8),y=44+Math.random()*Math.max(maxY-44,8);
  flee.style.left=x+"px";flee.style.top=y+"px";flee.style.transform="none";
}
flee.addEventListener("mouseenter",fleeMove);
flee.addEventListener("touchstart",function(e){e.preventDefault();fleeMove();},{passive:false});
flee.addEventListener("click",function(){
  caught=true;flee.textContent="✓ Você conseguiu!";
  fleeMsg.textContent="Pegou depois de "+tries+" tentativas! 🎉 (pelo teclado também vale)";
  showToast("Você pegou o botão fujão! 🎉");
});
document.getElementById("fleeReset").addEventListener("click",function(){
  caught=false;tries=0;triesEl.textContent="tentativas: 0";
  flee.textContent="Entrar";flee.style.left="50%";flee.style.top="56%";
  flee.style.transform="translate(-50%,-50%)";
  fleeMsg.textContent=fleePhrases[0];
});

/* efeitos dos modelos */
function burst(el,colors,n,square){
  for(var i=0;i<n;i++){
    var s=document.createElement("span");s.className="spark";
    s.style.background=colors[i%colors.length];
    if(square)s.style.borderRadius="2px";
    s.style.left="50%";s.style.top="50%";
    var a=Math.random()*Math.PI*2,d=44+Math.random()*70;
    s.style.setProperty("--dx",Math.cos(a)*d+"px");
    s.style.setProperty("--dy",(Math.sin(a)*d-26)+"px");
    el.appendChild(s);
    (function(node){setTimeout(function(){node.remove();},780);})(s);
  }
}
document.querySelectorAll("[data-fx]").forEach(function(el){
  var fx=el.getAttribute("data-fx");
  if(fx==="magnet"){
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect();
      el.style.transform="translate("+((e.clientX-r.left-r.width/2)*.35)+"px,"+((e.clientY-r.top-r.height/2)*.5)+"px)";
    });
    el.addEventListener("mouseleave",function(){el.style.transform="";});
  }
  if(fx==="spot"){
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty("--mx",(e.clientX-r.left)+"px");
      el.style.setProperty("--my",(e.clientY-r.top)+"px");
    });
  }
  if(fx==="tilt"){
    el.addEventListener("mousemove",function(e){
      var r=el.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform="perspective(500px) rotateY("+(x*24)+"deg) rotateX("+(-y*24)+"deg) scale(1.06)";
    });
    el.addEventListener("mouseleave",function(){el.style.transform="";});
  }
  if(fx==="ripple"){
    el.addEventListener("click",function(e){
      var r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement("span");
      s.className="rip";s.style.width=s.style.height=d+"px";
      s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";
      el.appendChild(s);setTimeout(function(){s.remove();},700);
    });
  }
  if(fx==="load"){
    el.addEventListener("click",function(){
      if(el.classList.contains("loading"))return;
      var lb=el.querySelector(".lb");
      el.classList.remove("done");el.classList.add("loading");lb.textContent="Salvando…";
      setTimeout(function(){
        el.classList.remove("loading");el.classList.add("done");lb.textContent="✓ Salvo!";
        setTimeout(function(){el.classList.remove("done");lb.textContent="Salvar alterações";},2200);
      },1400);
    });
  }
  if(fx==="down"){
    var running=false;
    el.addEventListener("click",function(){
      if(running)return;running=true;
      var p=0,bar=el.querySelector(".bar"),lb=el.querySelector(".lb");
      var iv=setInterval(function(){
        p+=Math.random()*14;
        if(p>=100){p=100;clearInterval(iv);lb.textContent="✓ Download concluído";
          setTimeout(function(){bar.style.width="0";lb.textContent="⬇ Baixar arquivo";running=false;},2200);}
        else lb.textContent="Baixando… "+Math.floor(p)+"%";
        bar.style.width=p+"%";
      },160);
    });
  }
  if(fx==="copyb"){
    el.addEventListener("click",function(){
      copyText("chave-pix-exemplo",function(){
        el.classList.add("ok");el.textContent="✓ Copiado!";
        showToast("Chave Pix de exemplo copiada");
        setTimeout(function(){el.classList.remove("ok");el.textContent="⧉ chave-pix-exemplo";},2000);
      });
    });
  }
  if(fx==="send"){
    el.addEventListener("click",function(){
      el.classList.remove("flying");void el.offsetWidth;el.classList.add("flying");
      setTimeout(function(){showToast("Mensagem enviada ✈");},650);
    });
  }
  if(fx==="like"){
    el.addEventListener("click",function(){
      var on=el.classList.toggle("liked");
      el.querySelector(".lb").textContent=on?"Curtido":"Curtir";
      if(on)burst(el,["#e11d48","#f59e0b","#ec4899","#a855f7"],14,false);
    });
  }
  if(fx==="confetti"){
    el.addEventListener("click",function(){
      burst(el,["#f59e0b","#ec4899","#22d3ee","#a855f7","#10b981"],28,true);
    });
  }
  if(fx==="del"){
    var armed=false;
    el.addEventListener("click",function(){
      if(!armed){
        armed=true;el.classList.add("armed");el.textContent="Tem certeza? Clique de novo";
        setTimeout(function(){armed=false;el.classList.remove("armed");el.textContent="🗑 Excluir item";},2600);
      }else{
        armed=false;el.textContent="✓ Excluído";
        setTimeout(function(){el.classList.remove("armed");el.textContent="🗑 Excluir item";},1800);
      }
    });
  }
  if(fx==="play"){
    el.addEventListener("click",function(){
      var on=el.classList.toggle("playing");
      el.querySelector(".lb").textContent=on?"Pausar":"Ouvir agora";
    });
  }
  if(fx==="split"){
    el.addEventListener("click",function(e){
      e.stopPropagation();
      el.closest(".split-wrap").classList.toggle("open");
    });
  }
  if(fx==="splitmain"){
    el.addEventListener("click",function(){showToast("Salvo! ✓");});
  }
});
document.addEventListener("click",function(e){
  document.querySelectorAll(".split-wrap.open").forEach(function(w){
    if(!w.contains(e.target))w.classList.remove("open");
  });
});
document.querySelectorAll(".split-menu button").forEach(function(b){
  b.addEventListener("click",function(){
    showToast(b.textContent+" ✓");
    b.closest(".split-wrap").classList.remove("open");
  });
});
})();
