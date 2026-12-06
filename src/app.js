'use strict';
const $ = id => document.getElementById(id);
let result = null, cursor = null;
const matrixLimit = 20;
function counts() { for (const key of ['a','b']) $(`count-${key}`).textContent = `${TextAlignment.tokenize($(`text-${key}`).value).length} / 250 palavras`; }
function invalidate() { result = null; $('results').hidden = true; $('error').textContent = ''; counts(); }
for (const id of ['text-a','text-b','match','mismatch','gap','ignore-case','ignore-accents']) $(id).addEventListener('input',invalidate);
$('example').onclick = () => { $('text-a').value = 'O sistema permite cadastrar novos usuários com segurança'; $('text-b').value = 'O sistema permite cadastrar clientes com mais segurança hoje'; invalidate(); };
$('swap').onclick = () => { [$('text-a').value,$('text-b').value] = [$('text-b').value,$('text-a').value]; invalidate(); };
function node(tag,text,className) { const el=document.createElement(tag); if(text !== undefined) el.textContent=text; if(className) el.className=className; return el; }
$('compare-form').onsubmit = event => {
  event.preventDefault();
  try {
    result = TextAlignment.align($('text-a').value,$('text-b').value,{match:Number($('match').value),mismatch:Number($('mismatch').value),gap:Number($('gap').value),ignoreCase:$('ignore-case').checked,ignoreAccents:$('ignore-accents').checked});
    $('error').textContent=''; $('results').hidden=false;
    $('metrics').replaceChildren();
    const metrics=[[result.similarity+'%','Similaridade'],[result.score,'Pontuação'],[result.counts.equal,'Correspondências'],[result.counts.replace,'Substituições'],[result.counts.delete,'Remoções'],[result.counts.insert,'Inserções']];
    metrics.forEach(([value,label]) => {const div=node('div',undefined,'metric');div.append(node('strong',value),node('span',label));$('metrics').append(div);});
    $('diff').replaceChildren();
    result.operations.forEach(op => {const row=node('div',undefined,'diff-row');row.append(node('span',op.a ?? '—',op.a === null?'empty':op.type),node('span',op.b ?? '—',op.b === null?'empty':op.type));$('diff').append(row);});
    cursor=null;renderMatrix();
  } catch(error) { $('error').textContent=error.message; $('results').hidden=true;result=null; }
};
function renderMatrix() {
  if (!result) return;
  const {a,b,matrix,path,options}=result;
  $('matrix').replaceChildren();
  const allowed=a.length<=matrixLimit && b.length<=matrixLimit;
  $('step').disabled=!allowed; $('show-all').disabled=!allowed;
  $('matrix-note').textContent=allowed?'Verde: caminho de reconstrução na solução completa. Amarelo: célula atual no modo passo a passo.':'Visualização disponível até 20 palavras por versão. O alinhamento acima continua válido; a matriz foi calculada integralmente.';
  if(!allowed){$('explanation').textContent=`Matriz calculada: ${a.length+1} × ${b.length+1} células.`;return;}
  const table=node('table');const cap=node('caption','M[i,j]: melhor pontuação para os prefixos das duas versões');table.append(cap);
  const header=node('tr');['A / B','∅',...b].forEach(t=>header.append(node('th',t)));table.append(header);
  const route=new Set(path.map(p=>p.join(',')));
  for(let i=0;i<=a.length;i++){
    const row=node('tr');row.append(node('th',i?a[i-1]:'∅'));
    for(let j=0;j<=b.length;j++){
      const index=i*(b.length+1)+j,visible=cursor===null || i===0 || j===0 || index<=cursor;
      const cell=node('td',visible?matrix[i][j]:'·');
      if(cursor===null && route.has(`${i},${j}`))cell.classList.add('path');
      if(cursor===index)cell.classList.add('current');row.append(cell);
    }table.append(row);
  }$('matrix').append(table);
  if(cursor===null) $('explanation').textContent=`Pontuação ótima: ${result.score}. Bases: M[i,0]=i×lacuna e M[0,j]=j×lacuna. Nos empates, preferimos diagonal, depois remoção e inserção.`;
  else {
    const i=Math.floor(cursor/(b.length+1)),j=cursor%(b.length+1);
    const diag=matrix[i-1][j-1]+(TextAlignment.normalize(a[i-1],options)===TextAlignment.normalize(b[j-1],options)?options.match:options.mismatch);
    const up=matrix[i-1][j]+options.gap,left=matrix[i][j-1]+options.gap;
    $('explanation').textContent=`M[${i},${j}] = máximo(diagonal ${diag}, cima ${up}, esquerda ${left}) = ${matrix[i][j]}. Comparamos “${a[i-1]}” e “${b[j-1]}”.`;
    $('step').disabled=cursor===(a.length+1)*(b.length+1)-1;
  }
}
$('step').onclick=()=>{if(!result)return;const width=result.b.length+1;if(cursor===null)cursor=width+1;else{cursor++;if(cursor%width===0)cursor++;}renderMatrix();};
$('show-all').onclick=()=>{cursor=null;renderMatrix();};
$('export').onclick=()=>{
  if(!result)return;
  const lines=['RevisaTexto - Relatório de comparação','',`Similaridade: ${result.similarity}%`,`Pontuação: ${result.score}`,`Opções: ${JSON.stringify(result.options)}`,'A comparação ignora pontuação e espaços; não comprova plágio.','','ORIGINAL',$('text-a').value,'','REVISADA',$('text-b').value,'','ALINHAMENTO (tipo | original | revisada)',...result.operations.map(op=>`${op.type} | ${op.a??'∅'} | ${op.b??'∅'}`)];
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));const a=node('a');a.href=url;a.download='revisatexto-relatorio.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
counts();
