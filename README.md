# API MultiDB (PostgreSQL + MongoDB)

## Arquitetura e Tecnologias
A arquitetura desta API foi desenvolvida sobre o ecossistema Node.js com o framework Express, adotando o padrão de organização em rotas, controladores (middlewares) e modelos de dados para separar responsabilidades. O projeto lida com persistência poliglota em contêineres: utilizamos PostgreSQL (via ORM Sequelize) para o domínio de Usuários, o que garante integridade referencial para a base de autenticação, e MongoDB (via Mongoose) para as coleções de Carros, Motos e Marcas de Roupa, explorando a flexibilidade do esquema NoSQL para catálogos.

## Segurança e Padrões (OWASP)
A segurança foi estruturada com foco em boas práticas baseadas na OWASP Top 10. As senhas dos usuários não são armazenadas em texto claro; utilizamos a biblioteca `bcryptjs` para aplicar hash e salt antes da gravação no banco. O controle de acesso e autorização aos recursos (veículos e roupas) é gerido por tokens JWT (JSON Web Tokens). Adicionalmente, implementamos a biblioteca `helmet` para configurar cabeçalhos HTTP seguros e mitigar ataques comuns de injeção e XSS.

## Testes e Infraestrutura
Toda a aplicação foi conteinerizada utilizando Docker. O arquivo `docker-compose.yml` orquestra três serviços independentes (API, PostgreSQL e MongoDB) dentro de uma rede customizada, garantindo que a execução e os testes ocorram no mesmo ecossistema, eliminando problemas de ambiente. Os testes de integração foram escritos com Jest e Supertest, cobrindo todos os endpoints da aplicação. Eles realizam chamadas simuladas contra os contêineres reais em tempo de execução para validar tanto a lógica de negócio quanto a eficácia dos middlewares de bloqueio (JWT). A documentação visual está disponível via Swagger UI na rota `/api-docs`.