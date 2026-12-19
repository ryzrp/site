// LOJA DE DIAMANTES: ligação com a Tebex.
//
// token: o "Public token" da loja (Tebex > Integrations > API Keys / Webstore Builder).
//        Começa com alguns caracteres e um traço. Ex.: '15db9-127d...'
//        NUNCA coloque aqui a "Private key".
//
// pacotes: o ID de cada pacote na Tebex, entre aspas simples.
//        Onde achar: painel da Tebex > Packages > abra o pacote; o número
//        no fim do endereço da página (ex.: .../packages/6276316) é o ID.
//        Vazio ('') = o botão "Adquirir" abre https://ryzrp.tebex.store/.
//        O preço vem sozinho da Tebex.
//
// Exemplo:  '50 Diamantes':  '6276316',
//
// Cuidado para não apagar aspas, vírgulas ou chaves { }.

window.RYZ_LOJA = {
  token: '15db9-127d6c286f45a384d495ec06ca83e731b05f4a9d',
  pacotes: {
    '50 Diamantes':  '7831795',
    '100 Diamantes':  '7831798',
    '200 Diamantes':  '7831799',
    '350 Diamantes': '7831802',
    '500 Diamantes': '7831803',
    '700 Diamantes': '7831806'
  }
};
