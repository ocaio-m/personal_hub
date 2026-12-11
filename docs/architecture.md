# Arquitetura do Personal Hub

## 1. Visão geral

O Personal Hub é uma aplicação web que estou desenvolvendo com o objetivo de centralizar minha organização pessoal em três áreas principais: gestão financeira, treinos e nutrição.

O desenvolvimento começou pelo módulo financeiro. A estrutura inicial foi organizada considerando a necessidade de adicionar novas funcionalidades e módulos sem comprometer o funcionamento das partes já existentes.

## 2. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| Python | Desenvolvimento do backend |
| Flask | Inicialização da aplicação e gerenciamento de rotas |
| HTML | Estrutura das interfaces |
| CSS | Estilização e organização dos componentes |
| JavaScript | Interações e manipulação dos dados na interface |
| Jinja2 | Renderização de templates |
| Lucide | Ícones da interface |
| Git | Versionamento do código |
| GitHub | Armazenamento do repositório |

O PostgreSQL foi definido como banco de dados do projeto, mas ainda não está integrado à aplicação.

## 3. Estrutura do projeto

A organização inicial segue uma separação entre os arquivos responsáveis pela interface, pelas rotas, pelas regras de negócio e pelo acesso ao banco de dados.

- `app/`: diretório principal da aplicação.
- `app/__init__.py`: criação e configuração inicial da aplicação Flask.
- `app/routes/`: diretório destinado ao gerenciamento das rotas.
- `app/services/`: diretório destinado às regras de negócio.
- `app/repositories/`: diretório destinado às operações com o banco de dados.
- `app/templates/`: arquivos HTML renderizados pelo Flask.
- `app/static/css/`: arquivos de estilização.
- `app/static/js/`: arquivos JavaScript.
- `app/static/img/`: imagens utilizadas na interface.
- `tests/`: diretório destinado aos testes automatizados.
- `docs/`: documentação técnica e histórico do desenvolvimento.
- `run.py`: ponto de entrada da aplicação.
- `requirements.txt`: dependências do projeto.

Os diretórios de rotas, serviços, repositórios e testes fazem parte da organização planejada. Suas responsabilidades ainda não foram completamente implementadas.

## 4. Backend

Atualmente, o backend possui uma estrutura inicial utilizando Flask.

A aplicação é criada pela função `create_app()`, localizada no arquivo `app/__init__.py`.

A rota principal `/` é responsável por renderizar o arquivo `index.html` através da função `render_template()`.

O arquivo `run.py` importa a função de criação da aplicação e inicializa o servidor local.

O modo de depuração está habilitado para facilitar o desenvolvimento. Essa configuração deverá ser desabilitada em um ambiente de produção.

## 5. Frontend

A interface foi construída utilizando HTML, CSS e JavaScript.

Utilizei CSS Grid para distribuir os cards principais e Flexbox para organizar os elementos internos de cada card.

Os arquivos estáticos são carregados através da função `url_for()` do Flask.

A interface utiliza as fontes Nunito e Manrope, além da biblioteca Lucide para exibição dos ícones.

O JavaScript é responsável pela manipulação dos elementos HTML, tratamento dos formulários e atualização das informações apresentadas ao usuário.

## 6. Gerenciamento dos dados

Nesta etapa, os valores financeiros são armazenados temporariamente em variáveis e objetos JavaScript.

Essa abordagem permitiu desenvolver e validar as interações da interface antes da implementação do banco de dados.

Os dados cadastrados ainda não são persistidos e são perdidos quando a página é recarregada.

## 7. Evolução da arquitetura

A próxima etapa consiste em concluir as interações do módulo financeiro e, posteriormente, transferir as regras de negócio e as operações de persistência para o backend.

A estrutura definitiva deverá garantir que as validações e movimentações financeiras sejam processadas no servidor, evitando que o funcionamento do sistema dependa exclusivamente do JavaScript.

A modelagem definitiva do PostgreSQL, a autenticação e os controles de acesso ainda serão implementados.