# Módulo Financeiro

## 1. Objetivo

O módulo financeiro foi criado para centralizar o acompanhamento das minhas receitas, despesas, contas recorrentes e cartões de crédito.

A proposta é permitir uma visão mais clara da situação financeira, facilitando o controle dos gastos e o planejamento de objetivos futuros.

## 2. Estrutura da interface

A página está organizada em cinco cards principais, além de uma seção reservada para gráficos financeiros.

| Card | Responsabilidade |
|---|---|
| Salário mensal | Apresentar o total de salários e plantões registrados |
| Plantões | Apresentar os recebimentos adicionais |
| Limite Cartões | Apresentar os limites individuais e o limite total |
| Contas recorrentes | Organizar as contas e cobranças recorrentes |
| Despesas | Registrar e apresentar os gastos realizados |

## 3. Funcionalidades implementadas

### 3.1. Salário mensal

O formulário permite adicionar valores referentes aos recebimentos salariais.

Os valores são acumulados na variável `salarioBase`.

O total apresentado no card corresponde à soma do salário base com os valores registrados no card de plantões.

### 3.2. Plantões

O formulário permite registrar individualmente os valores recebidos pelos plantões realizados.

Os valores são acumulados na variável `totalPlantao`.

Cada novo registro atualiza o card de plantões e o total apresentado no card de salário mensal.

### 3.3. Contas recorrentes

O cadastro permite informar o nome e o valor de uma conta.

Os registros são adicionados dinamicamente à lista através da função `adicionarConta()`.

Cada conta possui um checkbox que permite alterar visualmente sua situação.

Atualmente, marcar uma conta como concluída não realiza alterações no saldo ou nos cartões.

### 3.4. Despesas

O formulário permite cadastrar despesas informando:

- Nome.
- Valor.
- Categoria.
- Forma de pagamento.

A função `adicionarDespesa()` é responsável por criar uma nova linha na tabela.

As categorias disponíveis são alimentação, transporte, moradia, saúde, lazer, educação e outros.

As formas de pagamento disponíveis na interface são Pix e os cartões cadastrados nas opções do formulário. A opção Santander ainda não possui uma estrutura de limite correspondente.

As categorias e formas de pagamento possuem ícones específicos para facilitar a identificação dos registros.

As despesas ainda não alteram os valores financeiros apresentados nos demais cards.

## 4. Cartões de crédito

Foi criada uma estrutura inicial em JavaScript para armazenar os limites totais e utilizados dos cartões.

Os valores abaixo correspondem à configuração utilizada durante o desenvolvimento.

| Cartão | Limite total | Limite utilizado |
|---|---:|---:|
| Nubank | R$ 950,00 | R$ 700,00 |
| Bradesco | R$ 450,00 | R$ 450,00 |
| Mercado Pago | R$ 300,00 | R$ 0,00 |

O cálculo do limite disponível deverá considerar a diferença entre o limite total e o limite utilizado.

A interface já possui identificadores para a atualização dos valores e das barras de progresso. A integração dessa estrutura ainda está pendente.

## 5. Funções JavaScript

| Função | Responsabilidade |
|---|---|
| `formatarMoeda()` | Formatar valores monetários em reais |
| `adicionarSalario()` | Acumular os valores salariais |
| `adicionarPlantao()` | Acumular os valores dos plantões |
| `atualizarValores()` | Atualizar os cards de salário e plantões |
| `adicionarConta()` | Criar registros de contas recorrentes |
| `adicionarDespesa()` | Criar registros na tabela de despesas |

## 6. Próximas implementações

A próxima etapa será integrar as movimentações financeiras realizadas na interface.

Uma despesa registrada no crédito deverá comprometer o limite do cartão correspondente.

Uma despesa paga diretamente com dinheiro disponível deverá reduzir o saldo financeiro.

A confirmação de uma conta recorrente deverá solicitar a forma de pagamento utilizada.

O pagamento de uma fatura deverá reduzir o saldo disponível e restaurar o limite do cartão correspondente, sem contabilizar novamente as compras como despesas.

## 7. Limitações atuais

Os registros são armazenados temporariamente durante a execução da página.

Ainda não existe persistência no banco de dados, controle de usuários, gerenciamento de faturas ou geração de gráficos.

As validações atuais são realizadas no frontend e deverão ser complementadas pelo backend durante a evolução do sistema.