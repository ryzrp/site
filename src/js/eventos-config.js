// EVENTOS DA CIDADE: o que aparece nos cards e nos pop-ups da seção Eventos.
// Troque os textos daqui toda semana. Cuidado para não apagar aspas, vírgulas,
// colchetes [ ] ou chaves { }.
//
// PRAZOS: escreva a data e a hora de Brasília assim: '2026-12-06 21:00'
//         Vazio ('') = o card não mostra contagem regressiva.
//
// votosApi: o endereço do servidor de votos (Cloudflare, conta gruporyzrp).
//           Não mude. Vazio ('') = o botão de votar mostra "Votação abre em breve".

window.RYZ_EVENTOS = {
  votosApi: 'https://ryz-votos.ryz-votos.workers.dev',

  // PRINT DA SEMANA (card "Print da Semana")
  // Coloque os arquivos dos prints em assets/img/prints/ e escreva só o nome
  // do arquivo em "imagem". Cada print precisa de um "id" diferente (sem espaço).
  // Exemplo de print:
  //   { id: 'p1', imagem: 'semana01-joao.jpg', autor: 'João', legenda: 'Pôr do sol na praia' },
  print: {
    semana: '01',
    prazo: '',
    prints: [
    ]
  },

  // MISSÃO SEMANAL (card "Missão Semanal")
  // Vazio = o pop-up mostra "A missão desta semana sai em breve".
  // Exemplo:
  //   titulo: 'Entrega no porto',
  //   descricao: 'Leve a carga até o porto sem ser parado pela polícia.',
  //   passos: ['Pegue a carga na oficina', 'Siga até o porto', 'Entregue ao contato'],
  //   recompensa: '5 mil em dinheiro + 10 diamantes',
  missao: {
    semana: '01',
    titulo: '',
    descricao: '',
    passos: [
    ],
    recompensa: '',
    prazo: ''
  },

  // VOZ DA RUA (card "Voz da Rua"): votação de múltipla escolha.
  // "id" muda a cada votação nova (ex.: 'voz-02'), assim os votos começam do zero.
  // Exemplo:
  //   id: 'voz-01',
  //   pergunta: 'Qual evento você quer no fim de semana?',
  //   opcoes: ['Corrida de rua', 'Festa na praia', 'Assalto ao banco'],
  votacao: {
    id: 'voz-01',
    pergunta: '',
    opcoes: [
    ],
    prazo: ''
  }
};
