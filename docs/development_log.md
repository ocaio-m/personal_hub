# Diário de desenvolvimento

Este documento registra as principais etapas do desenvolvimento do Personal Hub, incluindo as decisões tomadas, alterações realizadas, dificuldades encontradas e funcionalidades implementadas.

Os primeiros registros foram reconstruídos a partir do histórico de desenvolvimento, sem atribuir datas específicas às etapas que ainda não foram conferidas no Git.

## Etapa 01 — Criação do projeto

Iniciei o Personal Hub com a proposta de desenvolver uma aplicação para organizar diferentes áreas da minha vida.

Defini Python e Flask para o backend, HTML, CSS e JavaScript para o frontend e PostgreSQL para o armazenamento dos dados.

Criei a estrutura inicial do projeto, separando os arquivos da aplicação, templates, arquivos estáticos e diretórios destinados às futuras regras de negócio.

Também configurei o ambiente virtual e o repositório Git para acompanhar as alterações durante o desenvolvimento.

## Etapa 02 — Inicialização da aplicação Flask

Criei a função `create_app()` para centralizar a inicialização da aplicação.

Configurei a rota principal para renderizar o arquivo `index.html` e utilizei o arquivo `run.py` como ponto de entrada do sistema.

A partir dessa estrutura, passei a executar a aplicação localmente e visualizar as alterações realizadas no frontend através do navegador.

## Etapa 03 — Desenvolvimento da interface financeira

Comecei pelo módulo financeiro, criando os cards responsáveis pela apresentação das principais informações.

A primeira estrutura foi dividida em:

- Salário mensal.
- Plantões.
- Limites dos cartões.
- Contas recorrentes.
- Despesas.
- Gráficos financeiros.

Utilizei CSS Grid para definir o posicionamento dos cards e Flexbox para organizar os elementos internos.

Também defini a identidade visual inicial, utilizando tons de azul, fontes Nunito e Manrope e componentes com bordas arredondadas.

Durante essa etapa, ajustei o dimensionamento dos cards, o posicionamento dos formulários e as áreas de rolagem para evitar que o conteúdo ultrapassasse os limites da interface.

## Etapa 04 — Cadastro de contas recorrentes

Implementei o primeiro formulário responsável por adicionar informações dinamicamente à página.

Utilizei JavaScript para capturar o nome e o valor da conta, criar os elementos HTML e inserir o novo registro na lista de contas recorrentes.

Cada conta passou a possuir um checkbox, nome e valor formatado em reais.

Também utilizei o método `prepend()` para que os novos registros fossem apresentados no início da lista.

Nesta etapa, o checkbox possui apenas comportamento visual. A confirmação financeira do pagamento ainda não foi implementada.

## Etapa 05 — Cadastro de despesas

Desenvolvi o formulário de despesas com os campos de nome, valor, categoria e forma de pagamento.

Implementei a criação dinâmica das linhas da tabela utilizando JavaScript.

Para facilitar a identificação das informações, associei as categorias e formas de pagamento a ícones da biblioteca Lucide.

Criei também uma função de formatação monetária utilizando `toLocaleString()`, permitindo apresentar os valores no padrão brasileiro.

Assim como nas contas recorrentes, os registros mais recentes são adicionados no início da lista.

Até esta etapa, o cadastro de despesas não possui integração com os limites dos cartões ou com o saldo disponível.

## Etapa 06 — Controle de salários e plantões

Implementei os formulários responsáveis pelo registro de salários e plantões.

Criei as variáveis `salarioBase` e `totalPlantao` para armazenar os valores adicionados durante a utilização da página.

As funções `adicionarSalario()` e `adicionarPlantao()` acumulam os valores informados e executam a função `atualizarValores()`.

Centralizei a atualização dos cards nessa função para que os plantões sejam apresentados individualmente e também incorporados ao total da receita mensal.

Adicionei validações para impedir o registro de valores negativos ou inválidos.

O funcionamento dos dois formulários foi validado manualmente durante o desenvolvimento.

## Etapa 07 — Estrutura inicial dos cartões de crédito

Adicionei os elementos responsáveis pela apresentação dos limites individuais e do limite total dos cartões.

Criei identificadores para os valores e barras de progresso, permitindo que sejam manipulados posteriormente pelo JavaScript.

Também criei o objeto `cartoes`, contendo o limite total e o limite utilizado de cada cartão.

Os cartões cadastrados inicialmente nessa estrutura foram Nubank, Bradesco e Mercado Pago.

A estrutura de dados está disponível, mas os cálculos e a atualização dinâmica dos limites ainda não foram implementados.

## Etapa 08 — Revisão do planejamento

Com a ampliação do projeto, decidi separar o desenvolvimento do Personal Hub dos meus projetos destinados exclusivamente ao aprendizado de programação.

O objetivo passou a ser concluir uma aplicação funcional, mantendo a organização do código e documentando as decisões realizadas durante o desenvolvimento.

Defini os três módulos principais da primeira versão: financeiro, treinos e nutrição.

Organizei os requisitos, regras de negócio, arquitetura preliminar e planejamento no Notion.

Também concluí os protótipos iniciais das interfaces de treinos e nutrição.

## 10/12/2026 — Revisão do módulo financeiro

Realizei uma revisão da estrutura atual do HTML, CSS, JavaScript e da inicialização da aplicação Flask.

Identifiquei que os cadastros de salários, plantões, contas recorrentes e despesas já estão funcionando na interface, porém ainda operam de maneira independente.

A próxima implementação será responsável por integrar essas funcionalidades.

### Pendências identificadas

- Calcular os limites disponíveis dos cartões.
- Atualizar as barras de progresso.
- Integrar as despesas com o saldo e os limites.
- Criar a confirmação de pagamento das contas recorrentes.
- Implementar o pagamento de faturas.
- Evitar a duplicidade das movimentações financeiras.
- Integrar os dados ao PostgreSQL posteriormente.

Nesta etapa, organizei a documentação correspondente ao estado atual da aplicação antes de iniciar as próximas alterações.