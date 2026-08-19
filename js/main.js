function toggleChat(){
  const panel=document.querySelector('.chat-panel');
  if(panel) panel.classList.toggle('open');
}
function appendMsg(text, user=false){
  const b=document.getElementById('chatBody');
  if(!b) return;
  const d=document.createElement('div');
  d.className='msg';
  if(user){d.style.background='#062763';d.style.color='white';d.style.marginLeft='auto';d.style.maxWidth='85%';}
  d.innerHTML=text;
  b.appendChild(d);
  b.scrollTop=b.scrollHeight;
}
function quickChat(text){
  document.getElementById('chatInput').value=text;
  sendChat();
}
function sendChat(){
  const i=document.getElementById('chatInput');
  if(!i || !i.value.trim()) return;
  const value=i.value.trim();
  appendMsg(value,true);
  i.value='';
  const lower=value.toLowerCase();
  let response='';
  if(lower.includes('agent') || lower.includes('humain') || lower.includes('complexe') || lower.includes('urgent')){
    response="Je comprends. Cette demande mérite une analyse humaine. Vous pouvez la transférer directement à l’équipe technique via la page Contact ou WhatsApp. <br><br><a class='card-link' href='contact.html'>Transférer vers un agent →</a>";
  } else if(lower.includes('ups')){
    response="Merci. Pour orienter correctement un projet UPS, il faudrait préciser : puissance kVA/kW, tension entrée/sortie, autonomie souhaitée, type de charge, pays du projet et niveau de redondance. Si vous avez un SLD ou cahier des charges, l’équipe peut l’analyser.";
  } else if(lower.includes('redresseur') || lower.includes('chargeur') || lower.includes('rectifier')){
    response="Très bien. Pour un redresseur ou chargeur batterie, les informations clés sont : tension DC, courant nominal, technologie batterie, plage AC d’entrée, autonomie, environnement et application finale.";
  } else if(lower.includes('bess') || lower.includes('stockage')){
    response="Pour un projet BESS, il faut d’abord clarifier l’usage : backup, peak shaving, hybridation solaire, stabilisation réseau ou autonomie industrielle. Ensuite, un agent peut valider la faisabilité technique.";
  } else {
    response="Merci pour ces informations. Lancinet peut structurer la demande préliminaire, mais la recommandation technique et commerciale finale sera validée par un agent Invest Mentor Energie. Pouvez-vous préciser le pays du projet, la solution recherchée et les contraintes principales ?";
  }
  setTimeout(()=>appendMsg(response),350);
}
document.addEventListener('keydown',e=>{
  if(e.key==='Enter' && document.activeElement && document.activeElement.id==='chatInput') sendChat();
});
