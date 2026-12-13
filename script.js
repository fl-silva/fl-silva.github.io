// Número que recebe as mensagens: 55 + DDD + número, só dígitos.
// Ao trocar, atualize também os links wa.me do index.html.
const FONE = '5588996247461';
const wa = texto => `https://wa.me/${FONE}?text=${encodeURIComponent(texto)}`;

// [NR, título, resumo, tem foto em img/nrX.webp]
const TREINAMENTOS = [
  [35, 'Trabalho em altura', 'Prevenção de quedas, uso de EPIs e EPCs, emergência e resgate.', 1],
  [33, 'Espaço confinado', 'Riscos, controle e resgate em tanques, silos e galerias.', 1],
  [11, 'Empilhadeiras', 'Operação segura, manutenção preventiva e identificação de riscos.', 1],
  [23, 'Brigada de incêndio', 'Combate a incêndio, evacuação e primeiros socorros.', 1],
  [5, 'CIPA', 'Organização, atribuições dos membros e prevenção de acidentes.', 1],
  [13, 'Caldeiras, vasos de pressão e tubulações', 'Inspeções, testes de segurança e capacitação de operadores.', 1],
  [14, 'Fornos', 'Segurança dos trabalhadores em atividades com fornos.', 1],
  [38, 'Limpeza urbana e resíduos sólidos', 'Coleta, transporte e destinação de resíduos com segurança.', 1],
  [1, 'Disposições gerais', 'Direitos, deveres e gestão de riscos ocupacionais.'],
  [4, 'SESMT', 'Composição e responsabilidades do serviço especializado.'],
  [12, 'Máquinas e equipamentos', 'Proteção de partes móveis, manutenção e sinalização.'],
  [17, 'Ergonomia', 'Postura, organização do trabalho e equipamentos adequados.'],
  [24, 'Condições sanitárias e de conforto', 'Vestiários, refeitórios, banheiros e locais de descanso.'],
  [26, 'Sinalização de segurança', 'Cores, símbolos, rótulos e placas de alerta.'],
  [32, 'Serviços de saúde', 'Riscos biológicos, resíduos, EPIs e higienização.'],
  [36, 'Abate e processamento de carnes', 'Ergonomia, proteção contra cortes e câmaras frias.'],
];
const link = (nr, titulo) => wa(`Olá! Vim pelo site e gostaria de um orçamento do treinamento de NR ${nr} (${titulo}).`);
const placa = nr => `<span class="nr"><span>NR<i>${nr}</i></span></span>`;

document.getElementById('fotos').innerHTML = TREINAMENTOS.filter(t => t[3]).map(([nr, t, r]) =>
  `<a href="${link(nr, t)}"><img src="img/nr${nr}.webp" alt="" loading="lazy"><div>${placa(nr)}<b>${t}</b><p>${r}</p><span class="pedir">Pedir orçamento</span></div></a>`).join('');
document.getElementById('lista').innerHTML = TREINAMENTOS.filter(t => !t[3]).map(([nr, t, r]) =>
  `<a href="${link(nr, t)}">${placa(nr)}<div><b>${t}</b><p>${r}</p></div></a>`).join('');

const CLIENTES = {
  votorantim: 'Votorantim Cimentos', embrapa: 'Embrapa Caprinos e Ovinos', unimed: 'Unimed Sobral', ambipar: 'Ambipar Group',
  mateus: 'Grupo Mateus', enaex: 'Enaex', cialne: 'Cialne', kirash: 'Kirash', dikka: 'Dikka', pettrus: 'Pettrus Mineração',
  saodomingos: 'Grupo São Domingos', ceramicatorres: 'Cerâmica Torres', soaco: 'Soaço', quartzblue: 'Quartzblue',
  cgirs: 'Consórcio de Gestão Integrada de Resíduos Sólidos Região Metropolitana de Sobral', sin: 'Sistema de Transmissão Nordeste',
  wm: 'WM', eap: 'EAP', agility: 'Agility Telecom', indoor: 'Indoor Channel', timbauba: 'Estufa Timbaúba',
  ulibee: 'Uli Bee', criatel: 'Criatel', viasapiens: 'Faculdade ViaSapiens',
};
document.getElementById('logos').innerHTML = Object.entries(CLIENTES).map(([arq, nome]) =>
  `<li><img src="img/clientes/${arq}.webp?v=2" alt="${nome}" loading="lazy"></li>`).join('');

document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });

document.getElementById('pedido').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const linhas = ['Olá! Vim pelo site e gostaria de um orçamento.', `Serviço: ${v('servico')}`];
  if (v('empresa')) linhas.push(`Nome/empresa: ${v('empresa')}`);
  if (v('pessoas')) linhas.push(`Pessoas na equipe: ${v('pessoas')}`);
  location.href = wa(linhas.join('\n'));
});

// No celular, o botão fixo só aparece quando não há outro botão principal à vista.
const visiveis = new Set();
const observador = new IntersectionObserver(itens => {
  itens.forEach(i => visiveis[i.isIntersecting ? 'add' : 'delete'](i.target));
  document.querySelector('.flutua').classList.toggle('ver', !visiveis.size);
});
document.querySelectorAll('main .btn').forEach(b => observador.observe(b));
