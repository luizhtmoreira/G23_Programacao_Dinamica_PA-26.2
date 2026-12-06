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

## Screenshots

[![Comparação de versões e matriz de alinhamento](docs/tela-desktop.png)](docs/tela-desktop.png)

A aplicação mostra as alterações lado a lado, as métricas e o caminho de reconstrução na matriz. Para textos pequenos, o modo passo a passo explica o cálculo de cada célula.

## 🎥 Apresentação do Projeto

Vídeo de apresentação: a adicionar após a gravação.

## Instalação

Linguagem: JavaScript, HTML e CSS<br>
Framework: nenhum<br>
Pré-requisito: navegador moderno. Node.js 18 ou superior apenas para executar os testes.

```bash
git clone https://github.com/luizhtmoreira/G23_Programacao_Dinamica_PA-26.2.git
cd G23_Programacao_Dinamica_PA-26.2
```

Abra `index.html` no navegador. Não é necessário instalar dependências ou iniciar servidor. Os textos são processados localmente e não são armazenados após fechar ou recarregar a página.

## Uso

1. Informe as versões original e revisada, ou clique em **Carregar exemplo**.
2. Ajuste os pesos e as opções de normalização, se desejar.
3. Clique em **Comparar versões** para visualizar as operações.
4. Para entradas de até 20 palavras por versão, explore **Próxima célula** ou **Mostrar solução completa**.
5. Use **Exportar relatório .txt** para baixar a comparação.

O limite é de 250 palavras por versão. A comparação ignora espaços e pontuação.

## Testes

```bash
npm test
```

Os testes incluem identidade, normalização, operações, limites, desempate e confronto com força bruta em 147 combinações pequenas.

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

## Estrutura

```text
index.html
package.json
src/
  alignment.js
  app.js
  styles.css
tests/
  alignment.test.cjs
docs/
  tela-desktop.png
```

## Referências

- Material da disciplina: `06-dynamic-programming.pdf`, seção de alinhamento de sequências.
- Inspiração temática: [G48 - Programação Dinâmica](https://github.com/projeto-de-algoritmos-2026/G48_Programacao_Dinamica_PA-26.1).

