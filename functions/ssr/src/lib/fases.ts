/*
 * As fases, na ordem. `chave` é o texto cadastrado em `specifications.fase`;
 * `rotulo` é o que cabe na linha do tempo da ficha.
 *
 * Só entram fases que têm produto: um atalho que abre lista vazia ensina a
 * pessoa a não clicar no próximo.
 */
export const fases = [
  { chave: 'Gestante', rotulo: 'Gestante', apoio: 'montando o enxoval' },
  { chave: '0 a 3 meses', rotulo: '0–3 m', apoio: 'berço e recém-nascido' },
  { chave: '3 a 6 meses', rotulo: '3–6 m', apoio: 'primeira papinha' },
  { chave: '6 a 12 meses', rotulo: '6–12 m', apoio: 'senta e engatinha' },
];
