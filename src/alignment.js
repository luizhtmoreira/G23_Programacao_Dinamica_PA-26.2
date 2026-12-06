/* Needleman-Wunsch por palavras. Sem bibliotecas de alinhamento. */
(function (root) {
  'use strict';
  const MAX_WORDS = 250;
  function tokenize(text) {
    return String(text).match(/[\p{L}\p{N}\p{M}_]+(?:['’\-][\p{L}\p{N}\p{M}_]+)*/gu) || [];
  }
  function normalize(word, options) {
    let result = word.normalize('NFC');
    if (options.ignoreCase) result = result.toLocaleLowerCase('pt-BR');
    if (options.ignoreAccents) result = result.normalize('NFD').replace(/\p{M}/gu, '');
    return result;
  }
  function align(textA, textB, settings = {}) {
    const options = {match: 2, mismatch: -1, gap: -2, ignoreCase: true, ignoreAccents: false, ...settings};
    for (const key of ['match', 'mismatch', 'gap']) {
      if (!Number.isInteger(options[key]) || Math.abs(options[key]) > 10) throw new Error('Os pesos devem ser inteiros entre -10 e 10.');
    }
    if (options.match <= 0 || options.mismatch > 0 || options.gap >= 0) throw new Error('Use acerto positivo, substituição não positiva e lacuna negativa.');
    const a = tokenize(textA), b = tokenize(textB);
    if (!a.length || !b.length) throw new Error('Cada versão deve conter ao menos uma palavra.');
    if (a.length > MAX_WORDS || b.length > MAX_WORDS) throw new Error(`Limite de ${MAX_WORDS} palavras por versão.`);
    const x = a.map(w => normalize(w, options)), y = b.map(w => normalize(w, options));
    const matrix = Array.from({length: a.length + 1}, () => Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i * options.gap;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j * options.gap;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        matrix[i][j] = Math.max(
          matrix[i-1][j-1] + (x[i-1] === y[j-1] ? options.match : options.mismatch),
          matrix[i-1][j] + options.gap,
          matrix[i][j-1] + options.gap
        );
      }
    }
    const operations = [], path = [];
    let i = a.length, j = b.length;
    path.push([i,j]);
    while (i > 0 || j > 0) {
      // Empates: diagonal, remoção, inserção. Escolhe um alinhamento ótimo.
      if (i && j && matrix[i][j] === matrix[i-1][j-1] + (x[i-1] === y[j-1] ? options.match : options.mismatch)) {
        operations.push({type: x[i-1] === y[j-1] ? 'equal' : 'replace', a: a[--i], b: b[--j]});
      } else if (i && matrix[i][j] === matrix[i-1][j] + options.gap) {
        operations.push({type:'delete', a:a[--i], b:null});
      } else {
        operations.push({type:'insert', a:null, b:b[--j]});
      }
      path.push([i,j]);
    }
    operations.reverse(); path.reverse();
    const counts = {equal:0, replace:0, delete:0, insert:0};
    operations.forEach(op => counts[op.type]++);
    return {a,b,options,matrix,path,operations,counts,score:matrix[a.length][b.length],
      similarity:Math.round(1000 * counts.equal / Math.max(a.length,b.length))/10};
  }
  const api = {align, tokenize, normalize, MAX_WORDS};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TextAlignment = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
