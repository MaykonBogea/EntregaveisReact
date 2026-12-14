# Mayk.on — Portfólio

Portfólio pessoal desenvolvido com React, Vite, Tailwind CSS e React Router. A interface segue uma direção editorial minimalista, com paleta monocromática, tipografia serifada e layout responsivo.

Link: https://entregaveisreact.vercel.app/

## Tecnologias

- React
- Vite
- Tailwind CSS
- React Router
- GitHub REST API
- JSONPlaceholder API

## Executar localmente

Pré-requisitos: Node.js LTS e npm.

```bash
git clone URL_DO_SEU_REPOSITORIO
cd maykon-portfolio
npm install
npm run dev
```

A aplicação ficará disponível no endereço informado pelo Vite, normalmente `http://localhost:5173`.

## Build de produção

```bash
npm run build
npm run preview
```

Os arquivos de produção são gerados na pasta `dist`.

## API pública

A página Projetos consome a API REST do GitHub para listar todos os repositórios públicos pertencentes ao usuário `MaykonBogea`, com paginação de até 100 itens por requisição, busca local por nome/descrição/linguagem e links para os repositórios.

Endpoint utilizado: `https://api.github.com/users/MaykonBogea/repos?type=owner&sort=updated&per_page=100&page=1`. A consulta pública não exige token. A API possui limite de requisições para acessos não autenticados.

A página Blog consome a API JSONPlaceholder:
- `https://jsonplaceholder.typicode.com/posts`
- `https://jsonplaceholder.typicode.com/posts/:id`

O conteúdo é demonstrativo e serve para evidenciar consumo de API, estados de carregamento e tratamento de erros.

## Publicação

### Vercel
1. Envie o projeto para um repositório GitHub.
2. Importe o repositório na Vercel.
3. Configure o comando de build como `npm run build`.
4. Configure a pasta de saída como `dist`.
5. Publique e teste rotas internas diretamente.

### Netlify
1. Configure o comando de build como `npm run build`.
2. Configure a pasta de publicação como `dist`.
3. O arquivo `public/_redirects` deste projeto habilita o fallback da aplicação de página única.

## Capturas de tela

Adicione capturas reais após executar a aplicação:

- `docs/screenshots/desktop.png`
- `docs/screenshots/mobile.png`

## Links

- **Deploy:** ADICIONE_AQUI_O_LINK
- **GitHub:** ADICIONE_AQUI_O_LINK

## Reflexão

Ter um projeto documentado e publicado torna o trabalho verificável. Em vez de apresentar apenas uma lista de tecnologias, o desenvolvedor demonstra que consegue transformar uma ideia em uma aplicação acessível, organizada e utilizável. O deploy permite que recrutadores e outros desenvolvedores testem o resultado sem configurar o ambiente local.

O README costuma ser uma das primeiras referências para entender um repositório: ele contextualiza o problema, explica as tecnologias, mostra como executar o projeto e direciona para a demonstração. Uma documentação clara reduz o esforço necessário para avaliar o código e comunica organização, capacidade de síntese e cuidado com a entrega.

## Personalização pendente

- Substituir os links de contato pelos perfis reais.
- Revisar os textos e descrições dos projetos.
- Adicionar capturas de tela reais.
- Atualizar os links do GitHub e do deploy.
