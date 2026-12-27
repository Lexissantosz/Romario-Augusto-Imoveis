/* Assistente imobiliário local - Romário Augusto | Versão 0.3.0
 * O processamento é feito somente no navegador. Não utiliza LLM remoto.
 * Número de WhatsApp confirmado pelo responsável pelo protótipo, sem alterar dígitos.
 */
(() => {
  "use strict";
  const PHONE = '556199996165';
  const WA_LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.02 3a12.75 12.75 0 0 0-10.9 19.35L3.4 28.6l6.4-1.68A12.75 12.75 0 1 0 16.02 3zm0 23.17a10.4 10.4 0 0 1-5.3-1.45l-.38-.23-3.77.99 1-3.66-.25-.39a10.42 10.42 0 1 1 8.7 4.74zm5.72-7.8c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.52-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.62-1.92-1.81-2.24-.19-.32-.02-.5.14-.66.15-.15.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.57-.08-.16-.73-1.77-1-2.42-.26-.64-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.4-.3.32-1.13 1.1-1.13 2.7s1.16 3.14 1.32 3.35c.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.75.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38z"/></svg>';
  const BOT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m-2-3h4M6 7h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3l-4 3v-3H6a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z"/><path d="M8 13h.01M16 13h.01M9 16h6" stroke-width="2.3"/></svg>';
  const SEND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/></svg>';
  const RESET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2 7m-2 3v-4h4M3 10V5m0 5h5"/></svg>';
  const CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>';
  const WELCOME = 'Olá! Sou o assistente virtual da Romário Augusto Imóveis. Posso ajudar você a encontrar um imóvel em Formosa e região. O que procura?';
  const support = document.createElement('aside');
  support.className = 'ra-support';
  support.setAttribute('aria-label','Atendimento');
  support.innerHTML = '<div class="ra-launchers"><button type="button" class="ra-fab ra-fab-assistant" aria-label="Abrir assistente virtual" aria-haspopup="dialog" aria-expanded="false"><span>'+BOT+'</span><span class="ra-fab-label">Assistente virtual</span></button><a class="ra-fab ra-fab-whatsapp" href="#" target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp"><span>'+WA_LOGO+'</span><span class="ra-fab-label">WhatsApp</span></a></div><section class="ra-panel" role="dialog" aria-label="Assistente virtual imobiliário" hidden><header class="ra-panel-header"><span class="ra-avatar">'+BOT+'</span><div class="ra-panel-title"><strong>Assistente imobiliário</strong><small>Romário Augusto · modo demonstração</small></div><button type="button" class="ra-reset" title="Nova conversa" aria-label="Nova conversa">'+RESET+'</button><button type="button" class="ra-close" title="Fechar" aria-label="Fechar assistente">'+CLOSE+'</button></header><div class="ra-messages" role="log" aria-live="polite" aria-relevant="additions"></div><div class="ra-compose"><form class="ra-chat-form"><input class="ra-input" aria-label="Sua mensagem" maxlength="400" placeholder="Digite sua mensagem..." autocomplete="off" required><button type="submit" aria-label="Enviar mensagem">'+SEND+'</button></form><p>Respostas automáticas sobre o catálogo de teste. O assistente não envia seus dados à imobiliária.</p></div></section>';
  document.body.append(support);
  const panel = support.querySelector('.ra-panel'), launch = support.querySelector('.ra-launchers'), trigger = support.querySelector('.ra-fab-assistant'), wa = support.querySelector('.ra-fab-whatsapp'), messages = support.querySelector('.ra-messages'), input = support.querySelector('.ra-input');
  let prefs = {}, lastResults = [], initialized = false;
  const simple = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const validPages = new Set(['catalog','evaluation','finance','contact','favorites','history','about','visits']);
  const pageNames = {catalog:'Abrir catálogo',evaluation:'Solicitar avaliação',finance:'Simular financiamento',contact:'Fale conosco',favorites:'Ver favoritos',history:'Ver histórico',about:'Sobre a imobiliária',visits:'Minhas visitas'};
  const dealLabel = s => s==='Ágio'?'ágio':s==='Alugar'?'aluguel':'compra';
  const listOpts = () => [{label:'Quero comprar',text:'Quero comprar'},{label:'Quero alugar',text:'Quero alugar'},{label:'Avaliar meu imóvel',text:'Quero avaliar meu imóvel'},{label:'Financiamento',text:'Como funciona o financiamento?'}];
  function waHref(msg) {return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg)}
  function greetingMessage(){
    if (typeof page!=='undefined' && page==='detail' && selected!=null) {
      const p=properties.find(v=>v.id===selected);
      if(p)return 'Olá! Estou vendo o protótipo da Romário Augusto Imóveis e gostaria de informações sobre '+p.title+' (ref. '+p.id+').';
    }
    return 'Olá! Conheci a Romário Augusto Imóveis pelo site e gostaria de mais informações.';
  }
  wa.href = waHref(greetingMessage());
  wa.addEventListener('click',()=>{wa.href=waHref(greetingMessage())});
  function scrollBottom(){messages.scrollTop=messages.scrollHeight}
  function bubble(text, from, actions=[], homes=[]){
    const item=document.createElement('div');item.className='ra-msg '+(from==='user'?'ra-user':'ra-bot');
    const b=document.createElement('div');b.className='ra-bubble';b.textContent=text;item.append(b);
    homes.forEach(p=>{
      const a=document.createElement('button');a.type='button';a.className='ra-property';
      const name=document.createElement('strong');name.textContent=p.title;
      const details=document.createElement('small');details.textContent=p.neighborhood+' · '+(p.beds?p.beds+' quartos · ':'')+'Ref. '+p.id+' · Ilustrativo';
      const price=document.createElement('b');price.textContent=BR(p.price)+(p.deal==='Alugar'?'/mês':p.deal==='Ágio'?' de ágio':'');
      a.append(name,details,price);a.addEventListener('click',()=>{close();openProperty(p.id)});item.append(a);
    });
    if(actions.length){
      const row=document.createElement('div');row.className='ra-actions';
      actions.forEach(a=>{
        if(a.wa){
          const link=document.createElement('a');link.className='ra-chip';link.href=waHref(a.wa);link.target='_blank';link.rel='noopener noreferrer';link.textContent=a.label;row.append(link);return;
        }
        const button=document.createElement('button');button.type='button';button.className='ra-chip';button.textContent=a.label;
        button.addEventListener('click',()=>{
          if(a.text){send(a.text);return}
          if(a.catalog){copyFilters();close();navigate('catalog');return}
          if(a.visit){close();openProperty(a.visit);visitForm();return}
          if(a.page && validPages.has(a.page)){close();navigate(a.page)}
        });
        row.append(button);
      });item.append(row);
    }
    messages.append(item);scrollBottom();
  }
  function start(){
    prefs={};lastResults=[];messages.replaceChildren();
    bubble(WELCOME,'bot',listOpts());initialized=true;
  }
  function open(){if(!initialized)start();panel.hidden=false;launch.hidden=true;trigger.setAttribute('aria-expanded','true');scrollBottom();if(innerWidth>760)input.focus();else support.querySelector('.ra-close').focus({preventScroll:true});}
  function close(){panel.hidden=true;launch.hidden=false;trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true})}
  window.raOpenAssistant=open;
  trigger.addEventListener('click',open);support.querySelector('.ra-close').addEventListener('click',close);
  support.querySelector('.ra-reset').addEventListener('click',()=>{start();input.focus()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close()}});
  support.querySelector('.ra-chat-form').addEventListener('submit',e=>{e.preventDefault();const value=input.value.trim();if(value){input.value='';send(value)}});
  function countText(n){return n===1?'1 opção':' '+n+' opções'}
  function parseAmount(raw){
    const s=simple(raw);
    const m=s.match(/(?:r\$\s*)?(\d+(?:[.,]\d+)*)(?:\s*(milhao|milhoes|mil|mi|k))?/);
    if(!m)return null;
    let num;
    if(m[2]){const raw=m[1];const count=raw.includes(',')?Number(raw.replace(/\./g,'').replace(',','.')):/^\d+\.\d{1,2}$/.test(raw)?Number(raw):Number(raw.replace(/\./g,''));num=count*(m[2]==='mil'||m[2]==='k'?1000:1000000);}
    else num=Number(m[1].replace(/\./g,'').replace(',','.'));
    if(!Number.isFinite(num)||num<0)return null;return Math.round(num)
  }
  const types = [['Sobrado',/\b(sobrado|sobrados)\b/],['Apartamento',/\b(apartamento|apartamentos|apto|aptos)\b/],['Terreno',/\b(terreno|terrenos|lote|lotes)\b/],['Casa',/\b(casa|casas)\b/]];
  function readPreferences(q){
    let n=0;
    if(/\b(comprar|compra|venda|a venda|comprando)\b/.test(q)){prefs.deal='Comprar';n++}
    if(/\b(alugar|aluguel|locacao|locar|arrendar)\b/.test(q)){prefs.deal='Alugar';n++}
    if(/\b(agio|agios|repasse)\b/.test(q)){prefs.deal='Ágio';n++}
    const t=types.find(([_,re])=>re.test(q));if(t){prefs.type=t[0];n++}
    const area=[...new Set(properties.map(p=>p.neighborhood))].filter(b=>b!=='Formosa').find(b=>q.includes(simple(b)));
    if(area){prefs.neighborhood=area;n++}
    const rooms=q.match(/(\d{1,2})\s*(?:quartos?|dormitorios?)/);if(rooms){prefs.beds=+rooms[1];n++}
    const maxText=q.match(/(?:ate|no maximo|maximo|orcamento(?: de)?|limite(?: de)?|menos de|por volta de|cerca de|de ate|r\$)\s*(?:r\$\s*)?(\d+(?:[.,]\d+)*(?:\s*(?:milhao|milhoes|mil|mi|k))?)/);
    const onlyPrice=q.match(/^(\d+(?:[.,]\d+)*(?:\s*(?:milhao|milhoes|mil|mi|k))?)(?:\s*reais)?$/);
    let v=parseAmount(maxText?.[1]||onlyPrice?.[1]||'');if(v!==null){prefs.max=v;n++}
    if(/\b(qualquer bairro|todos os bairros|sem bairro)\b/.test(q)){delete prefs.neighborhood;n++}
    if(/\b(qualquer tipo|todos os tipos|qualquer imovel)\b/.test(q)){delete prefs.type;n++}
    if(/\b(sem limite|qualquer valor|sem orcamento)\b/.test(q)){delete prefs.max;n++}
    if(/\b(qualquer numero de quartos|sem preferencia de quartos)\b/.test(q)){delete prefs.beds;n++}
    return n;
  }
  function matchProperties(){return properties.filter(p=>
    (!prefs.deal||p.deal===prefs.deal)&&(!prefs.type||p.type===prefs.type)&&(!prefs.neighborhood||p.neighborhood===prefs.neighborhood)&&
    (!prefs.beds||(p.beds||0)>=prefs.beds)&&(prefs.max==null||(p.price!=null&&p.price<=prefs.max))
  )}
  function copyFilters(){
    clearFilters();deal=prefs.deal||lastResults[0]?.deal||'Comprar';type=prefs.type||'';neighborhood=prefs.neighborhood||'';max=prefs.max==null?'':String(prefs.max);minBeds=prefs.beds?String(prefs.beds):'';
  }
  function summarize(){
    const a=[];if(prefs.deal)a.push(dealLabel(prefs.deal));if(prefs.type)a.push(prefs.type.toLowerCase());if(prefs.neighborhood)a.push(prefs.neighborhood);
    if(prefs.beds)a.push(prefs.beds+'+ quartos');if(prefs.max!=null)a.push('até '+BR(prefs.max));return a.join(' · ');
  }
  function results(prefix=''){
    lastResults=matchProperties();const desc=summarize(), action=[{label:'Abrir catálogo',catalog:true},{label:'Alterar busca',text:'Limpar busca'},{label:'Falar no WhatsApp',wa:greetingMessage()}];
    if(!lastResults.length){bubble((prefix?prefix+'\n':'')+'Não encontrei opções no catálogo de demonstração'+(desc?' para '+desc:'')+'. Posso ampliar a busca ou encaminhar sua consulta à imobiliária.','bot',[{label:'Limpar busca',text:'Limpar busca'},{label:'Sem limite de valor',text:'Sem limite'},{label:'WhatsApp',wa:greetingMessage()}]);return}
    bubble((prefix?prefix+'\n':'')+'Encontrei '+countText(lastResults.length).trim()+' '+(lastResults.length===1?'compatível':'compatíveis')+(desc?' com '+desc:'')+'. As informações são ilustrativas; confirme disponibilidade e condições com a imobiliária.','bot',action,lastResults.slice(0,5));
  }
  function relatedProperty(q){
    const ref=q.match(/(?:\bref(?:erencia)?\.?\s*|#)(354|353|900|901|902)\b/);
    if(ref)return properties.find(p=>p.id===+ref[1]);
    const exact=properties.find(p=>q.includes(simple(p.title)));
    if(exact)return exact;
    return null
  }
  function send(text){
    bubble(text,'user');
    const q=simple(text);
    if(!q)return;
    if(/\b(limpar busca|nova busca|recomecar|comecar de novo|zerar filtros)\b/.test(q)){prefs={};lastResults=[];bubble('Busca limpa. Você prefere comprar, alugar ou procurar um imóvel com ágio?','bot',listOpts());return}
    if(/\b(whatsapp|corretor|atendente|humano|falar com|telefone|contato|atendimento)\b/.test(q)){bubble('Você pode conversar com a equipe pelo WhatsApp comercial informado. Vou deixar a mensagem inicial pronta; o envio é feito por você no WhatsApp.','bot',[{label:'Abrir WhatsApp',wa:greetingMessage()},{label:'Área de contato',page:'contact'}]);return}
    if(/\b(agendar|agendamento|visita|visitar|conhecer pessoalmente)\b/.test(q)){let p=relatedProperty(q)||(page==='detail'?properties.find(p=>p.id===selected):null);if(p){bubble('Posso abrir a solicitação de visita para '+p.title+'. O agendamento neste protótipo é apenas demonstrativo.','bot',[{label:'Solicitar visita',visit:p.id},{label:'Confirmar com o corretor',wa:greetingMessage()}]);}else {bubble('Qual imóvel você gostaria de visitar? Informe a referência ou escolha uma opção do catálogo.','bot',[{label:'Abrir catálogo',page:'catalog'},{label:'Falar com o corretor',wa:greetingMessage()}],lastResults.length?lastResults.slice(0,4):properties.filter(p=>p.deal==='Comprar'));}return}
    if(/\b(avaliar|avaliacao|quanto vale|valor do meu imovel)\b/.test(q)){bubble('Para iniciar uma avaliação imobiliária, descreva o tipo, localização, tamanho e características do imóvel. A avaliação profissional depende de análise; não é gerada automaticamente pelo assistente.','bot',[{label:'Solicitar avaliação',page:'evaluation'},{label:'WhatsApp',wa:greetingMessage()}]);return}
    if(/\b(financiamento|financiar|parcela|parcelas|simulacao|simular|entrada|credito)\b/.test(q)){bubble('O simulador ajuda a estimar parcelas com preço, entrada, prazo e juros. O resultado é apenas ilustrativo, sem aprovação de crédito, condições bancárias ou seguros.','bot',[{label:'Abrir simulador',page:'finance'},{label:'Conversar com a equipe',wa:greetingMessage()}]);return}
    if(/\b(favoritos|salvei|salvos)\b/.test(q)){bubble('Você pode salvar imóveis tocando no coração e ver sua seleção na área de favoritos.','bot',[{label:'Meus favoritos',page:'favorites'}]);return}
    if(/\b(historico|visualizados|vistos)\b/.test(q)){bubble('Os imóveis que você abriu ficam no histórico local da demonstração.','bot',[{label:'Ver histórico',page:'history'}]);return}
    if(/\b(endereco|escritorio|onde fica|localizacao|creci|cnai|sobre a imobiliaria)\b/.test(q)){bubble('A referência do protótipo informa Avenida Lagoa Feia, 384, Formosinha, Formosa/GO. CRECI-GO 29.599 · CNAI 052868. Confirme o atendimento com a imobiliária antes de se deslocar.','bot',[{label:'Sobre a imobiliária',page:'about'},{label:'WhatsApp',wa:greetingMessage()}]);return}
    if(/\b(documentos|documentacao|contrato|escritura|registro)\b/.test(q)){bubble('A documentação necessária depende da negociação e do imóvel. O corretor pode orientar quais documentos serão solicitados; não envie documentos pessoais pelo assistente de teste.','bot',[{label:'Falar com o corretor',wa:greetingMessage()}]);return}
    if(/\b(obrigad[oa]|valeu|agradeco)\b/.test(q)){bubble('Por nada! Se quiser continuar a busca ou falar com a equipe, estou aqui.','bot',listOpts());return}
    const found=relatedProperty(q);if(found){lastResults=[found];bubble('Encontrei '+found.title+'. '+found.desc+' O anúncio é demonstrativo.','bot',[{label:'Solicitar visita',visit:found.id},{label:'WhatsApp',wa:'Olá! Gostaria de informações sobre '+found.title+' (ref. '+found.id+').'}],[found]);return}
    const n=readPreferences(q);
    if(n||/\b(imoveis|imovel|opcoes|buscar|procurar|recomendar|encontrar|mostre|mostrar|disponivel|catalogo)\b/.test(q)){
      results();return
    }
    if(/\b(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(q)){bubble('Olá! Vamos encontrar um imóvel? Posso filtrar o catálogo por tipo, finalidade, bairro, quartos e valor.','bot',listOpts());return}
    if(/\b(preco|valor|quanto custa|quartos|metragem)\b/.test(q)&&lastResults.length===1){const p=lastResults[0];bubble(p.title+' — '+BR(p.price)+'. '+(p.beds?p.beds+' quartos. ':'')+(p.area?p.area+' m². ':'')+'Os valores são demonstrativos.','bot',[{label:'Falar no WhatsApp',wa:greetingMessage()}],[p]);return}
    bubble('Ainda não consegui identificar o que você procura. Experimente “casa até R$ 900 mil”, “apartamento para alugar”, “terreno” ou “quero agendar uma visita”.','bot',listOpts());
  }
})();

