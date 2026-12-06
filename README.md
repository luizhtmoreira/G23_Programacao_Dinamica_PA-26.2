# RevisaTexto

Número da Lista: 23<br>
Conteúdo da Disciplina: Programação Dinâmica<br>
Semestre: 2026.2<br>

## Alunos

| Foto | Matrícula | Aluno |
| -- | -- | -- |
| <img src="https://github.com/diangellis.png" width="80" alt="Foto de perfil de Gabriel Ferreira"> | 242004671 | [Gabriel Ferreira](https://github.com/diangellis) |
| <img src="https://github.com/luizhtmoreira.png" width="80" alt="Foto de perfil de Luiz Henrique Tomaz Moreira"> | 242028735 | [Luiz Henrique Tomaz Moreira](https://github.com/luizhtmoreira) |

## Sobre

O RevisaTexto compara duas versões de um texto e identifica correspondências, substituições, inserções e remoções de palavras. O núcleo utiliza alinhamento global de sequências com o algoritmo Needleman-Wunsch, implementado por programação dinâmica.

A solução maximiza a pontuação do alinhamento conforme os pesos de acerto, substituição e lacuna. A similaridade é a quantidade de correspondências dividida pelo tamanho da maior versão; não mede equivalência de significado nem comprova plágio.

## Estado atual

Esta etapa disponibiliza o motor de alinhamento e os testes automatizados. A interface web será integrada na próxima etapa.

## Screenshots

As capturas da aplicação serão adicionadas na etapa de integração da interface.

## 🎥 Apresentação do Projeto

Vídeo de apresentação: a adicionar após a gravação.

## Instalação

Linguagem: JavaScript<br>
Framework: nenhum<br>
Pré-requisito: Node.js 18 ou superior. Não há dependências externas.

```bash
git clone https://github.com/luizhtmoreira/G23_Programacao_Dinamica_PA-26.2.git
cd G23_Programacao_Dinamica_PA-26.2
```

## Uso

Exemplo de execução do motor na raiz do projeto:

```bash
node -e "const {align}=require('./src/alignment.js'); console.log(align('o gato preto','o gato branco').operations)"
```

## Testes

```bash
npm test
```

Os testes incluem identidade, normalização, operações, limites de entrada, desempate e comparação com enumeração exaustiva em 147 combinações pequenas.

## Programação dinâmica

Para A com n palavras e B com m palavras, **M[i,j]** guarda a maior pontuação de um alinhamento global dos prefixos A[0:i] e B[0:j].

Bases: M[0,0] = 0; M[i,0] = i × gap; M[0,j] = j × gap.

Recorrência:

```text
M[i,j] = max(
  M[i-1,j-1] + (match se A[i-1] corresponde a B[j-1], senão mismatch),
  M[i-1,j] + gap,
  M[i,j-1] + gap
)
```

O último passo de qualquer alinhamento é um destes três casos. Ao remover esse passo, resta um alinhamento ótimo dos prefixos menores; caso fosse pior, poderíamos substituí-lo e melhorar a solução original. A tabulação reaproveita esses subproblemas sobrepostos.

O traceback parte de M[n,m]. Em empate, escolhe diagonal, depois remoção, depois inserção. É recuperado **um** alinhamento ótimo, não todos. A pontuação é ótima para os pesos escolhidos; isso não implica menor número de edições para quaisquer pesos.

Preenchimento: O(nm) em tempo e memória. Reconstrução: O(n+m). A matriz continua sendo calculada para entradas maiores que o limite visual. O limite de 250 palavras mantém a demonstração pequena; não é uma ferramenta para livros inteiros.

## Interpretação

Similaridade = 100 × correspondências / max(n,m), arredondada para uma casa decimal. Essa métrica deriva do alinhamento e pode mudar com os pesos. Não mede semântica nem comprova plágio. Pontuação, espaços e quebras de linha são ignorados; palavras são sequências Unicode de letras, números ou marcas, com apóstrofos/hífens internos. Acentos são preservados por padrão; maiúsculas são ignoradas por padrão. Uma correspondência pode ter grafia diferente conforme as opções.

## Referências

- Material da disciplina: `06-dynamic-programming.pdf`, seção de alinhamento de sequências.
- Inspiração temática: [G48 - Programação Dinâmica](https://github.com/projeto-de-algoritmos-2026/G48_Programacao_Dinamica_PA-26.1).

