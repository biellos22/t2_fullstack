<h1 align="center"> Laboratório de Programação Full Stack </h1>
<img src="https://universidadedevassouras.edu.br/wp-content/uploads/2021/12/logo_horizontal_univasso.svg">

<h5>Curso: Engenharia de Software<br>
Disciplica: Laboratório de Programação Full Stack<br>
Professor: <a>Fabricio Dias</a><br>
Período: 6° Período<br>
Aluno: Gabriel Victor Martins Carvalho</h5>

#
<img width="596" height="795" alt="rn_image_picker_lib_temp_60c9c4b2-6d45-4904-9ba2-2a1cbe2cbeef" src="https://github.com/user-attachments/assets/dbff420e-bf99-4427-b479-b91bcdab805e" />

## 1. Padrão Arquitetural
A aplicação foi desenvolvida utilizando a plataforma Node.js com o framework Express, estruturada rigorosamente sob o padrão arquitetural MVC (Model-View-Controller). Essa abordagem garante uma clara separação de conceitos e responsabilidades dentro do projeto. As rotas interceptam e direcionam as requisições HTTP, os controladores (Controllers) processam as regras de negócio e os modelos (Models) realizam a interface direta com as camadas de persistência. A arquitetura foi desenhada para operar de maneira totalmente stateless (sem estado), o que simplifica o escalonamento horizontal e otimiza a performance em ambientes distribuídos.

## 2. Tecnologias Utilizadas
* **Ambiente de Execução e Framework:** Node.js com Express, aproveitando a arquitetura assíncrona e orientada a eventos para manipulação eficiente de requisições.
* **Banco de Dados Relacional (SQL):** PostgreSQL gerenciado por meio do ORM Sequelize, assegurando mapeamento de dados eficiente e controle transacional.
* **Banco de Dados Não-Relacional (NoSQL):** MongoDB integrado através da biblioteca Mongoose para modelagem de documentos altamente flexíveis.
* **Segurança e Criptografia:** JSON Web Tokens (JWT) para autorização, `bcryptjs` para hashing seguro de senhas, `helmet` para proteção de cabeçalhos HTTP e `express-rate-limit` contra abusos de requisições.
* **Testes de Integração:** Framework Jest combinado com a biblioteca Supertest para validação ponta a ponta dos fluxos de rotas e banco de dados.
* **Conteinerização e Orquestração:** Docker e Docker Compose para isolamento completo de dependências e gerenciamento simplificado dos serviços.
* **Documentação de API:** Swagger UI alimentado por uma especificação centralizada em formato JSON.

# Documentação do Projeto: Decisões Adotadas e Justificativas Técnicas

Neste trabalho, o principal desafio foi construir uma API completa e segura juntando dois mundos de bancos de dados diferentes. Desenvolvi tudo usando Node.js com o framework Express, que é uma combinação rápida e direta para o backend. Para não virar uma bagunça, estruturei todo o código no padrão MVC (Model-View-Controller). Assim, cada arquivo tem a sua função bem definida: as rotas só recebem as requisições, os controllers cuidam da lógica e os models falam com os bancos de dados.

A decisão mais importante do projeto foi usar uma persistência híbrida. Para a parte de usuários e logins, escolhi o PostgreSQL (um banco relacional SQL) junto com o Sequelize. Fiz isso porque os dados de credenciais precisam de muita consistência e segurança. Já para os recursos principais da aplicação (Carros, Motos e Marcas de Roupa), fui de MongoDB (banco NoSQL) usando o Mongoose. Como esses dados de veículos e roupas podem ter atributos variados, a flexibilidade estrutural do NoSQL foi a escolha perfeita.

Na parte da segurança, foquei bastante nas recomendações da OWASP Top 10. Para proteger as rotas, implementei um sistema de autenticação via token JWT (JSON Web Token). Ninguém consegue aceder aos veículos ou roupas sem estar logado e com um token válido. As senhas são guardadas com segurança no banco usando a criptografia do bcryptjs. Além disso, coloquei um "escudo" na aplicação com o Helmet, para proteger os cabeçalhos HTTP, e com o Express-Rate-Limit, que bloqueia a pessoa se ela tentar fazer várias requisições seguidas para tentar derrubar a API (ataques de força bruta).

Para garantir que toda essa lógica realmente funcionava sem ter que testar na mão toda a hora, escrevi testes de integração automatizados usando o Jest e o Supertest. Eles simulam o uso real da API e provam que o sistema bloqueia usuários sem token e salva os dados corretamente. Também documentei tudo visualmente com o Swagger, facilitando muito a vida de quem for testar os endpoints.

Por fim, para resolver aquele problema clássico de "na minha máquina funciona, na sua não", eu empacotei o projeto inteiro dentro do Docker. Criei um Dockerfile para a API e usei o docker-compose.yml para orquestrar tudo. Com isso, a API, o Postgres e o MongoDB sobem ao mesmo tempo, numa mesma rede e já configurados. É só rodar um único comando e o projeto inteiro está pronto para uso em qualquer computador.
