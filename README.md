
# ☾ Luméa — Sistema de Gestão de Estoque

## Faculdade GRAN
**Disciplina:** Projeto Integrador  
**Acadêmica:** Jamara

## Sobre o projeto

O Luméa é um sistema de gerenciamento de estoque desenvolvido
como atividade acadêmica da disciplina de Projeto Integrador.

O sistema foi idealizado para uma loja fictícia de presentes,
utilidades criativas, acessórios, artigos decorativos e
produtos colecionáveis.

Seu objetivo é facilitar o controle de produtos, fornecedores
e suas respectivas associações, por meio de uma interface
intuitiva, organizada e responsiva.

## Funcionalidades

### Produtos

- Cadastro, consulta, edição e exclusão de produtos.
- Controle de preços e quantidades.
- Cadastro de códigos de barras.
- Organização por categorias.
- Registro de validade.
- Inclusão de imagens.
- Pesquisa de produtos.
- Indicadores de estoque.
- Identificação de estoque baixo.
- Validação de dados e prevenção de duplicidades.

### Fornecedores

- Cadastro, consulta, edição e exclusão de fornecedores.
- Registro de CNPJ, telefone, e-mail, endereço e contato.
- Validação de CNPJ.
- Pesquisa de fornecedores.
- Prevenção de cadastros duplicados.

### Associações

- Associação entre produtos e fornecedores.
- Consulta de vínculos existentes.
- Pesquisa de associações.
- Exclusão de vínculos.
- Prevenção de associações duplicadas.

## Tecnologias utilizadas

### Backend

- Node.js
- Express
- SQLite
- CORS
- JavaScript

### Frontend

- React
- Vite
- HTML
- CSS
- JavaScript

### Ferramentas de desenvolvimento

- Visual Studio Code
- Git
- GitHub
- Insomnia

## Estrutura do projeto

- controllers: regras de negócio e operações da API.
- database: conexão e estrutura do banco de dados.
- routes: definição das rotas da API.
- utils: funções auxiliares e validações.
- frontend: interface do sistema desenvolvida em React.
- app.js: arquivo principal do servidor.

## Como executar o projeto

### Pré-requisitos

- Node.js
- npm
- Git

### Executar o backend

Na pasta principal do projeto, execute:

    npm install
    node app.js

A API estará disponível em:

http://localhost:3000

O banco de dados SQLite e suas tabelas são criados
automaticamente durante a inicialização.

### Executar o frontend

Em outro terminal, execute:

    cd frontend
    npm install
    npm run dev

A interface estará disponível em:

http://localhost:5173

Mantenha os dois terminais em execução.

## Dados de demonstração

Após iniciar o backend pela primeira vez, abra outro
terminal na pasta principal do projeto e execute:

    node database/seed.js

Esse comando insere produtos, fornecedores e associações
fictícias para facilitar a demonstração do sistema.

## Rotas da API

| Método | Rota | Funcionalidade |
| --- | --- | --- |
| GET | /produtos | Listar produtos |
| GET | /produtos/:id | Consultar produto |
| POST | /produtos | Cadastrar produto |
| PUT | /produtos/:id | Atualizar produto |
| DELETE | /produtos/:id | Excluir produto |
| GET | /fornecedores | Listar fornecedores |
| GET | /fornecedores/:id | Consultar fornecedor |
| POST | /fornecedores | Cadastrar fornecedor |
| PUT | /fornecedores/:id | Atualizar fornecedor |
| DELETE | /fornecedores/:id | Excluir fornecedor |
| GET | /associacoes | Listar associações |
| POST | /associacoes | Criar associação |
| DELETE | /associacoes/:produto_id/:fornecedor_id | Remover associação |
| GET | /produtos/:id/fornecedores | Consultar fornecedores de um produto |
| GET | /fornecedores/:id/produtos | Consultar produtos de um fornecedor |

## Identidade visual

A identidade visual do Luméa foi desenvolvida com uma
proposta delicada, criativa e acolhedora.

A paleta utiliza tons de roxo, lavanda, rosa e creme,
com elementos inspirados em luas e estrelas.

## Testes

O projeto foi desenvolvido com testes manuais da API
por meio do Insomnia e testes de interação na interface.

A compilação do frontend foi realizada com sucesso
utilizando o comando npm run build.

## Observações técnicas

- Os dados de demonstração são fictícios.
- O banco de dados local não é versionado no GitHub.
- As imagens são armazenadas em Base64, com limite de
  2 MB por arquivo na interface.
- Foi identificada uma vulnerabilidade na dependência
  indireta tar durante a auditoria do npm.
  Sua resolução permanece pendente de uma atualização
  compatível das dependências.
- O sistema possui finalidade acadêmica e foi desenvolvido
  para execução local, não sendo destinado à produção.

## Capturas de tela

### Gerenciamento de produtos

![Tela de produtos](screenshots/produtos.png)

### Cadastro de produtos

![Cadastro de produto](screenshots/cadastro-produto.png)

### Gerenciamento de fornecedores

![Tela de fornecedores](screenshots/fornecedores.png)

### Associações entre produtos e fornecedores

![Tela de associações](screenshots/associacoes.png)

## Finalidade acadêmica

Projeto desenvolvido para aplicação prática dos conceitos
de desenvolvimento web, banco de dados, integração de APIs,
versionamento de código e engenharia de software.

---

Luméa — Um estoque cheio de curiosidades. ☾
