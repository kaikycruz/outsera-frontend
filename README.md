# Frontend - Golden Raspberry Awards

Interface em Angular que consume a API da Outsera e exibe indicados e vencedores da categoria de Pior Filme, com dashboard e uma lista paginada.

## Telas
- **Dashboard:** Apresenta anos com mais de um vencedor, top 3 estúdios, produtores com maior e menor intervalo entre prêmios e vencedores por ano (busca por ano).
- **Movies List:** Apresenta uma lista páginada de todos os filmes, possibilitando filtrar por ano e/ou vencedor.


## Tecnologias
- Angular 16 e TypeScript
- Bootstrap 5
- RxJS e HttpClient
- Jasmine e Karma para testes unitários


## Pré-requisitos
- Node.js 18
- Angular CLI 16 -> 'npm i -g @angular/cli@16'


## Como rodar
1. Clone o repositório e entre na pasta:
   - git clone https://github.com/kaikycruz/outsera-frontend.git
   - cd outsera-frontend
2. Instale as dependências necessárias:
   - npm i
3. Suba a aplicação:
   - ng serve
4. Acesse em http://localhost:4200


## Como rodar os testes unitários
- ng test (exibe um painel com os testes)
