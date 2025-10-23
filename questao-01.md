a- Uma linguagem de tipagem estática é aquela em que os tipos das variáveis são verificados em tempo de compilação, ou seja, antes do programa ser executado.
Em linguagens estáticas, como Java, C ou C++, o tipo de cada variável deve ser declarado explicitamente (ou inferido pelo compilador, em alguns casos), e o compilador verifica se as operações realizadas são compatíveis com os tipos definidos.

b- Benefícios:
Maior segurança: erros de tipo são detectados antes da execução, evitando falhas em tempo de execução.
Melhor performance: o compilador pode otimizar o código, pois já conhece os tipos de dados com antecedência.
Facilidade de manutenção: o código é mais previsível e fácil de entender.
Autocompletar e detecção de erros mais precisa: IDEs conseguem oferecer sugestões e alertas com base nos tipos.

c- Em linguagens de tipagem dinâmica, como JavaScript, Python e Ruby, o tipo das variáveis é determinado em tempo de execução — ou seja, o tipo de um valor é atribuído no momento em que o programa é executado, e não previamente.
Desafios:
Performance menor: o interpretador precisa verificar os tipos constantemente em tempo de execução.
Maior risco de erros: operações inválidas de tipo (ex.: somar número com string) só geram erro durante a execução.
Mais difícil de otimizar: o motor da linguagem não consegue prever o tipo e otimizar o código com antecedência.

d- Tipagem Fraca: Permite conversões implícitas de tipos (coerção), o que pode gerar comportamentos inesperados.
Tipagem Forte: Não permite conversões automáticas entre tipos incompatíveis. O programador precisa fazer a conversão explicitamente.

e- Linguagens híbridas, como TypeScript (um superset de JavaScript) e Kotlin, permitem combinar tipagem estática e dinâmica.
Elas fazem verificação de tipos em tempo de compilação, mas também permitem flexibilidade para usar tipos dinâmicos quando necessário.Em linguagens estáticas, o compilador pode inferir automaticamente o tipo de uma variável com base no valor atribuído, mesmo sem declaração explícita.

f- O JavaScript é uma linguagem de tipagem dinâmica e fraca.
Dinâmica: o tipo das variáveis é definido em tempo de execução.
Fraca: permite conversões implícitas de tipo (coerção), o que pode gerar resultados inesperados.