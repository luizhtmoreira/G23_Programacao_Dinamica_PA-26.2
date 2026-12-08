# 📝 RevisaTexto

**Comparação de versões de textos com alinhamento global de palavras.**

Grupo 23 · Projeto de Algoritmos · Universidade de Brasília · 2026.2

[![Testes Windows e Linux](https://github.com/projeto-de-algoritmos-2026/G23_Programacao_Dinamica_PA-26.2/actions/workflows/testes.yml/badge.svg)](https://github.com/projeto-de-algoritmos-2026/G23_Programacao_Dinamica_PA-26.2/actions/workflows/testes.yml)

[🎬 Vídeo](#apresentacao) · [🚀 Executar](#executar) · [🖥️ Interface](#interface) · [🧠 Algoritmo](#algoritmo) · [✅ Testes](#testes) · [👥 Equipe](#equipe)

## 🎯 Objetivo

O RevisaTexto compara duas versões de uma redação, requisito de software ou outro texto e mostra quais palavras correspondem, foram substituídas, inseridas ou removidas. A aplicação utiliza **Needleman–Wunsch**, implementado por programação dinâmica, para encontrar um alinhamento global de maior pontuação, preservando a ordem das palavras.

Além do resultado, a interface apresenta a matriz de programação dinâmica e explica o cálculo das células. A comparação acontece no navegador, sem enviar os textos a um servidor.

<a id="apresentacao"></a>

## 🎬 Apresentação

[![Apresentação do RevisaTexto — Grupo 23](https://img.youtube.com/vi/VBaxm8WE0DE/hqdefault.jpg)](https://youtu.be/VBaxm8WE0DE)

**[Assistir à apresentação no YouTube](https://youtu.be/VBaxm8WE0DE)**

Gabriel apresenta a fundamentação teórica e Luiz demonstra o funcionamento da aplicação.

| Trecho | Conteúdo |
| --- | --- |
| [0:00 — Fundamentação teórica](https://www.youtube.com/watch?v=VBaxm8WE0DE&t=0s) | Modelagem, estado, recorrência, subestrutura ótima e complexidade |
| [2:27 — Luiz: algoritmo e aplicação](https://www.youtube.com/watch?v=VBaxm8WE0DE&t=147s) | Explicação do alinhamento na interface |
| [3:24 — Preenchimento da matriz](https://www.youtube.com/watch?v=VBaxm8WE0DE&t=204s) | Cálculo célula por célula |
| [4:13 — Reconstrução](https://www.youtube.com/watch?v=VBaxm8WE0DE&t=253s) | Caminho do traceback e critérios de desempate |
| [5:05 — Testes](https://www.youtube.com/watch?v=VBaxm8WE0DE&t=305s) | Execução da suíte automatizada |

<a id="executar"></a>

## 🚀 Como executar

### Baixando pelo navegador

1. Clique em **Code > Download ZIP** neste repositório.
2. Extraia todos os arquivos, mantendo a organização das pastas.
3. Abra **index.html** em um navegador moderno, como Chrome, Edge ou Firefox.

**Não é necessário instalar bibliotecas, Node.js ou iniciar um servidor para usar a interface.** Node.js é necessário apenas para os testes automatizados.

### Clonando o projeto

```sh
git clone https://github.com/projeto-de-algoritmos-2026/G23_Programacao_Dinamica_PA-26.2.git
cd G23_Programacao_Dinamica_PA-26.2
```

Depois, abra `index.html` pelo explorador de arquivos. Não abra apenas um arquivo de dentro do ZIP: extraia a pasta inteira antes.

A aplicação é estática, com HTML, CSS e JavaScript, e também pode ser servida por HTTP em uma hospedagem estática. O endereço do repositório no GitHub mostra o código, não executa a interface. Os caminhos internos são relativos e não dependem de uma pasta específica do computador.

## 🎮 Como usar

| Ação | Controle |
| --- | --- |
| Informar as duas versões | Campos **Versão original** e **Versão revisada** |
| Preencher um exemplo | **Carregar exemplo** |
| Trocar a direção da comparação | **Inverter versões** |
| Ajustar a comparação | **Configurações do alinhamento** |
| Calcular o alinhamento | **Comparar versões** |
| Acompanhar o preenchimento da matriz | **Próxima célula** |
| Ver o caminho de reconstrução | **Mostrar solução completa** |
| Salvar a comparação | **Exportar relatório .txt** |

Cada versão deve conter de **1 a 250 palavras**. A matriz visual está disponível quando **as duas versões têm até 20 palavras**. Para entradas maiores, a comparação continua funcionando e a matriz é calculada, mas não exibida.

Editar o texto ou as configurações invalida o resultado anterior. Após uma alteração, clique novamente em **Comparar versões**. Os textos não persistem após recarregar ou fechar a página.

<a id="interface"></a>

## 🖥️ Interface

### Visão geral da aplicação

[![RevisaTexto com os campos de entrada, resultados e matriz de programação dinâmica](docs/tela-desktop.png)](docs/tela-desktop.png)

A tela reúne as versões original e revisada, configurações, métricas, alterações e a matriz. Clique na imagem para abri-la em tamanho completo.

### Comparação lado a lado

[![Resultado do exemplo o gato preto versus o gato branco](docs/comparacao.png)](docs/comparacao.png)

No exemplo **“o gato preto”** e **“o gato branco”**, com os pesos padrão, o alinhamento possui duas correspondências e uma substituição. A pontuação é **3** e a similaridade é **66,7%**, exibida como `66.7%` na interface.

### Matriz e reconstrução

| Cálculo de uma célula | Caminho do alinhamento ótimo |
| :---: | :---: |
| <a href="docs/passo-a-passo.png"><img src="docs/passo-a-passo.png" width="420" alt="Cálculo da célula M[3,3], máximo entre 3, 0 e 0" /></a> | <a href="docs/matriz.png"><img src="docs/matriz.png" width="420" alt="Matriz de alinhamento com caminho ótimo destacado em verde" /></a> |

**Próxima célula** revela o preenchimento da tabela em ordem de linhas. **Mostrar solução completa** exibe os valores e destaca um caminho de reconstrução em verde. A interface não anima o traceback: ela mostra o caminho já recuperado.

<a id="algoritmo"></a>

## 🧠 Algoritmo e modelagem

### Sequências e normalização

As entradas são sequências de palavras, não de caracteres. A tokenização aceita letras e números Unicode, marcas combinantes e sublinhados, com hífens ou apóstrofos internos. Espaços e os demais sinais de pontuação não entram no alinhamento.

O código normaliza Unicode para NFC. Por padrão, ignora maiúsculas e minúsculas e **preserva acentos**. Ignorar acentos é opcional. Por isso, uma correspondência representa igualdade conforme as opções selecionadas, não necessariamente grafia idêntica.

### Pontuação

| Operação | Significado | Peso padrão |
| --- | --- | ---: |
| Correspondência | Alinhar duas palavras iguais após normalização | +2 |
| Substituição | Alinhar duas palavras diferentes | −1 |
| Remoção | Consumir uma palavra apenas da original | −2 |
| Inserção | Consumir uma palavra apenas da revisada | −2 |

Os pesos são inteiros: acerto de **1 a 10**, substituição de **−10 a 0** e lacuna de **−10 a −1**. Alterar os pesos pode mudar o alinhamento e a similaridade. O objetivo é maximizar a pontuação definida, não garantir o menor número de edições para quaisquer pesos.

### Estado e casos-base

Para uma original A com **n** palavras e uma revisada B com **m** palavras:

- **M[i,j]**: melhor pontuação para alinhar os prefixos A[0:i] e B[0:j].
- **M[0,0] = 0**.
- **M[i,0] = i × gap** e **M[0,j] = j × gap**: alinhar com uma sequência vazia exige uma lacuna por palavra.

### Recorrência

```text
s(i,j) = match, se A[i−1] e B[j−1] correspondem
         mismatch, caso contrário

M[i,j] = max(
  M[i−1,j−1] + s(i,j),   # diagonal: correspondência ou substituição
  M[i−1,j] + gap,        # cima: remoção
  M[i,j−1] + gap         # esquerda: inserção
)
```

A tabela é preenchida iterativamente, linha a linha. Cada estado reutiliza resultados de prefixos menores, evitando recalcular os mesmos subproblemas.

A recorrência cobre todos os tipos possíveis de última operação de um alinhamento. Se o prefixo usado em uma solução ótima tivesse uma solução melhor, poderíamos substituí-lo e melhorar o alinhamento completo. Essa subestrutura ótima justifica a escolha do melhor resultado em cada estado.

### Reconstrução da solução

A pontuação final está em **M[n,m]**. O traceback percorre transições que explicam o valor de cada célula, da última posição até a origem. A lista de operações é invertida ao final para acompanhar a ordem dos textos.

Em empate, o código prioriza **diagonal**, depois **remoção**, depois **inserção**. Ele recupera **um alinhamento ótimo**, não todos os alinhamentos possíveis.

### Complexidade

| Etapa | Tempo | Memória auxiliar |
| --- | --- | --- |
| Preenchimento da tabela | O(n × m) | O(n × m) |
| Reconstrução | O(n + m) | O(n + m) para caminho e operações |

A análise considera a comparação de palavras como operação básica. O custo real de comparar duas strings também depende de seus comprimentos. A implementação mantém a matriz completa para permitir reconstrução e visualização.

### Similaridade

```text
similaridade = 100 × correspondências / max(n, m)
```

O resultado é arredondado para uma casa decimal. No exemplo de três palavras: **2 ÷ 3 × 100 ≈ 66,7%**. A pontuação de alinhamento é **2 + 2 − 1 = 3**, uma medida diferente da porcentagem.

<a id="testes"></a>

## ✅ Testes

**Pré-requisito:** Node.js **18 ou superior**, com npm. Não há dependências externas, portanto não é necessário executar `npm install`.

```sh
npm test
```

A suíte contém **5 testes**, incluindo:

- Identidade, diferenças de maiúsculas, acentos e Unicode decomposto.
- Inserções, remoções e substituições.
- Entrada sem palavras, pesos inválidos e limite de 250 palavras.
- **147 combinações pequenas**, com três configurações de pesos, comparadas com um oráculo independente que enumera todos os alinhamentos.
- Conferência da reconstrução das sequências originais, soma das operações, extremos do caminho e resultado determinístico nos empates.

O [GitHub Actions](https://github.com/projeto-de-algoritmos-2026/G23_Programacao_Dinamica_PA-26.2/actions/workflows/testes.yml) executa os testes e a conferência de sintaxe com **Node.js 22 em Windows e Linux**, fora do computador de desenvolvimento. Essa verificação cobre o núcleo, não a interface gráfica.

A interface foi conferida por arquivo local e por HTTP, com comparação, normalização, matriz, exportação e layout para celular. Os ambientes e limites da verificação estão em [VALIDACAO.md](VALIDACAO.md).

## 🗂️ Organização do código

```text
index.html                     Página da aplicação
src/
  alignment.js                 Tokenização, tabela de PD e traceback
  app.js                       Interação, métricas, matriz e relatório
  styles.css                   Estilos e layout responsivo
tests/
  alignment.test.cjs           Testes do algoritmo e oráculo de força bruta
docs/                          Capturas reais da aplicação
.github/workflows/testes.yml    Testes automáticos Windows/Linux
package.json                   Comando npm test
VALIDACAO.md                   Ambientes e limites da verificação
```

O núcleo de alinhamento não depende do DOM. O navegador o acessa por `TextAlignment`, e os testes o importam como módulo CommonJS.

<a id="equipe"></a>

## 👥 Equipe

| Gabriel Ferreira | Luiz Henrique Tomaz Moreira |
| :---: | :---: |
| <img src="https://github.com/diangellis.png" width="120" alt="Gabriel Ferreira" /> | <img src="https://github.com/luizhtmoreira.png" width="120" alt="Luiz Henrique Tomaz Moreira" /> |
| 242004671 | 242028735 |
| [@diangellis](https://github.com/diangellis) | [@luizhtmoreira](https://github.com/luizhtmoreira) |

## 📌 Limites

- A comparação é lexical e preserva a ordem das palavras. Não interpreta sinônimos, paráfrases ou significado.
- A porcentagem não comprova plágio, autoria ou qualidade textual.
- Pontuação e espaços não são comparados. Não é um comparador exato de arquivos.
- A interface aceita até 250 palavras por versão e mostra a matriz até 20 por versão. Ocultar a matriz não reduz o custo de calculá-la.
- Textos e configurações não são persistidos após recarregar a página.

## 📚 Referência teórica

Material da disciplina de Projeto de Algoritmos, **06-dynamic-programming.pdf**, seção **Sequence Alignment**: estados sobre prefixos, recorrência, reconstrução e complexidade do alinhamento global.
