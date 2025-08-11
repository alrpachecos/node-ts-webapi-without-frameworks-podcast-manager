🎧 Podcast Manager - Backend

📌 Descrição

O Podcast Manager é um backend em Node.js + TypeScript, desenvolvido para gerenciar e disponibilizar informações de episódios de podcasts em vídeo, organizados por categorias.
O objetivo é oferecer uma API que permita listar e filtrar episódios de forma estruturada e performática, servindo como base para qualquer cliente front-end (web, mobile, etc.).

🌐 Domínio

O sistema é voltado exclusivamente para podcasts gravados em vídeo, permitindo organizar episódios por categorias e pesquisar pelo nome do podcast.

✨ Funcionalidades da API

Listagem de episódios por categorias
Categorias iniciais: [Saúde, Bodybuilder, Mentalidade, Humor]

Filtro por nome do podcast
Permite buscar episódios filtrando pelo campo podcastName.

📡 Endpoints

1. Listar todos os episódios

Rota:
```
GET /episodes
Resposta (JSON):
[
  {
    "podcastName": "flow",
    "episodeName": "CBUM - Flow #319",
    "videoId": "FujSq4ZgPxU",
    "cover": "https://i.ytimg.com/vi/FujSq4ZgPxU/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=FujSq4ZgPxU",
    "categories": ["saúde", "bodybuilder"]
  },
  {
    "podcastName": "flow",
    "episodeName": "CLÓVIS DE BARROS - Flow #477",
    "videoId": "sVfBJY-YWAM",
    "cover": "https://i.ytimg.com/vi/sVfBJY-YWAM/maxresdefault.jpg",
    "link": "https://www.youtube.com/watch?v=sVfBJY-YWAM&pp=0gcJCa0JAYcqIYzv",
    "categories": ["saúde", "bodybuilder"]
  }
]
```

2. Filtrar episódios por nome do podcast
Rota:
```GET /episodes?podcastName={nome}```

Descrição:
Retorna a lista de episódios filtrada pelo nome do podcast.

🛠 Tecnologias utilizadas
- Node.js (runtime)
- TypeScript (tipagem estática)


📂 Estrutura de Pastas
```
src/
├── controllers/    # Camada de controle das requisições HTTP
├── services/       # Regras de negócio
├── repositories/   # Acesso e manipulação de dados
├── models/         # Estrutura dos dados (tipos/interfaces)
├── routes/         # Definição das rotas da API
├── utils/          # Funções auxiliares
├── app.ts          # Configuração da aplicação
└── server.ts       # Inicialização do servidor
```

🚀 Como rodar o projeto

1️⃣ Clonar o repositório
```
git clone https://github.com/seu-usuario/podcast-manager.git
cd podcast-manager
```

2️⃣ Instalar dependências

```npm install```

3️⃣ Rodar em modo desenvolvimento

```npm run dev```

4️⃣ Build do projeto

```npm run build```

5️⃣ Rodar build

```npm start```