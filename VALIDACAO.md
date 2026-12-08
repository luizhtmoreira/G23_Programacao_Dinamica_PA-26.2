# Validação do RevisaTexto

## Versão e escopo

O núcleo e a interface correspondem aos arquivos publicados na revisão `32c427e`. A revisão `753ca3a` adiciona o workflow de testes, sem alterar o algoritmo ou a interface. Esta atualização organiza o README e acrescenta capturas reais.

## Núcleo em máquinas independentes

Execução: [GitHub Actions / 47964412940](https://github.com/projeto-de-algoritmos-2026/G23_Programacao_Dinamica_PA-26.2/actions/runs/47964412940).

| Ambiente | Node | Resultado |
| --- | --- | --- |
| Windows, runner windows-latest | 22 | 5 testes aprovados e sintaxe válida |
| Linux, runner ubuntu-latest | 22 | 5 testes aprovados e sintaxe válida |

A suíte compara 147 combinações pequenas com força bruta, além dos casos de normalização, operações, entradas inválidas e limites. Os testes remotos não abrem uma interface gráfica.

## Interface e portabilidade

Uma cópia gerada por `git archive`, sem a pasta `.git`, foi extraída em uma pasta limpa com espaços no nome e servida por HTTP. Chrome e Edge executaram a aplicação sem instalar bibliotecas ou usar os caminhos do computador de desenvolvimento. A abertura por `file://` também havia sido conferida no Edge.

Verificações por HTTP em ambos os navegadores:

- Exemplo “o gato preto” / “o gato branco”: pontuação 3 e similaridade 66.7%.
- Nove células do exemplo de 3 por 3, botão desabilitado ao terminar e caminho ótimo com quatro posições.
- Exportação real do relatório e conferência de seu conteúdo.
- Opções de maiúsculas e acentos, e alteração dos pesos que favorece lacunas.
- Matriz visível com 20 palavras e omitida com 21.
- Entrada com 250 palavras aceita, 251 rejeitada e pontuação isolada rejeitada.
- Inversão das versões, invalidação do resultado e limpeza dos textos ao recarregar.
- Layout de 390 px sem transbordamento horizontal da página. A matriz possui rolagem própria.
- Ausência de erros JavaScript e de recursos HTTP locais com erro.

As capturas do README foram produzidas a partir dessa cópia da aplicação.

## Limites da verificação

A interface foi testada em Chrome e Edge no Windows. Não houve teste de interface em um dispositivo físico separado, Firefox, Safari, macOS, Android ou iOS. Linux foi verificado para o núcleo pelos runners do GitHub Actions, não para o navegador. Não há alegação de compatibilidade universal.

O projeto não precisa de servidor para uso local. O teste HTTP confirma o funcionamento como aplicação estática, mas não publica automaticamente um GitHub Pages. Os resultados da automação futura estão na aba Actions.

## Coerência da apresentação

Vídeo: [RevisaTexto / grupo 23](https://youtu.be/VBaxm8WE0DE), duração 5min29s. A transcrição automática disponibilizada pelo YouTube foi consultada para comparar a explicação com a implementação e o roteiro teórico. Ela contém erros de reconhecimento, especialmente no nome do algoritmo.

As definições de M[i,j], bases, recorrência de máximo, pesos padrão, subestrutura ótima, sentido do traceback, ordem de desempate e complexidades estão coerentes com o código. O exemplo teórico produz pontuação 3. O trecho de testes descreve corretamente cinco testes, incluindo 147 combinações com força bruta. A conferência da transcrição não substitui uma revisão audiovisual manual de som e legibilidade.
