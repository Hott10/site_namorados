const inicio = new Date('2022-07-02T00:00:00');
const fotos = ['fotos/foto4.jpeg','fotos/foto5.jpeg', 'fotos/foto1.jpeg','fotos/foto2.jpeg','fotos/foto3.jpeg'];
let atual = 0;
const foto = document.getElementById('foto');
function atualizarTempo(){
  const agora = new Date();
  let diff = agora - inicio;
  const anos = Math.floor(diff / (365.25*24*60*60*1000));
  diff -= anos * 365.25*24*60*60*1000;
  const dias = Math.floor(diff / (24*60*60*1000));
  const horas = Math.floor((diff / (60*60*1000)) % 24);
  const minutos = Math.floor((diff / (60*1000)) % 60);
  document.getElementById('anos').textContent = anos;
  document.getElementById('dias').textContent = dias;
  document.getElementById('horas').textContent = horas;
  document.getElementById('minutos').textContent = minutos;
}
setInterval(atualizarTempo, 1000); atualizarTempo();
function trocar(delta){ atual = (atual + delta + fotos.length) % fotos.length; foto.src = fotos[atual]; }
document.getElementById('next').onclick = () => trocar(1);
document.getElementById('prev').onclick = () => trocar(-1);
setInterval(()=>trocar(1), 4500);
function coracoes(){
  const h = document.createElement('div'); h.className='heart'; h.textContent = Math.random() > .5 ? '❤️' : '✨';
  h.style.left = Math.random()*100 + 'vw'; h.style.fontSize = (18 + Math.random()*24) + 'px'; h.style.animationDuration = (4 + Math.random()*5) + 's';
  document.getElementById('hearts').appendChild(h); setTimeout(()=>h.remove(),9000);
}
setInterval(coracoes, 240);
document.getElementById('startBtn').onclick=()=>{document.getElementById('modal').style.display='grid'; for(let i=0;i<20;i++) setTimeout(coracoes,i*80)};
document.getElementById('closeModal').onclick=()=>document.getElementById('modal').style.display='none';
