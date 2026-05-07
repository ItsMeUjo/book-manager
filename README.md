### Book Manager



#### Aplicação FullStack para gerenciamento de livros



Tecnologias



* Backend: Fastify + Typescript
* Frontend: Next.js + Tailwind CSS
* Validação: Zod



Funcionalidades



* Cadastro de livros
* Listagem de livros
* Filtros por título



### Como rodar o projeto



###### Backend



no terminal, entre na pasta do projeto;

digite:



cd .../book-manager/backend



npm install



npm run dev



o terminal deve retornar:



> backend@1.0.0 dev

> tsx src/server.ts



API rodando em http://localhost:3333



###### Frontend



em outro terminal, entre na pasta do projeto;

digite:



cd .../book-manager/frontend



npm install



npm run dev



Aplicação disponível em hhtp://localhost:3000



##### Estrutura



* /backend -> API REST
* /frontend -> Interface do usuário



##### Decisões técnicas



O projeto foi dividido em duas aplicações independentes para manter uma arquitetura mais organizada e facilitar a manutenção e escalabilidade. Os dados dos livros estão sendo armazenados em memória para simplificar a implementação do código, e para evitar dependência de um banco de dados externo. O filtro de livros foi implementado utilizando query params na rota GET /books, permitindo buscas dinâmicas pelo título.

