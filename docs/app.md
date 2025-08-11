# Nome do Aplicativo
Podcast Manager

### Descrição
Um app ao estilo Netflix, onde possa centralizar diferentes episódios podcasts separados por categoria

### Domínio
Podcasts feitos em vídeos

### Features
- Listar os episódios podcasts em sessões de categorias
	- [Saúde, bodybuilder, mentalidade, humor]
- Filtrar episódios por nome de podcast


## Como vou implemetar

#### Feature

Listar os episódios podcasts em sessões de categorias

GET: retorna lista de episódios

reponse:

```
[
	{
		podcastName: "flow",
		episodeName: "CBUM - Flow #319",
		videoId: "FujSq4ZgPxU",
		cover: "https://i.ytimg.com/vi/FujSq4ZgPxU/maxresdefault.jpg",
		link: "https://www.youtube.com/watch?v=FujSq4ZgPxU",
		categories: ["saúde", "bodybuilder"]
	},
	{
		podcastName: "flow",
		episodeName: "CLÓVIS DE BARROS - Flow #477",
		videoId: "sVfBJY-YWAM",
		cover: "https://i.ytimg.com/vi/sVfBJY-YWAM/maxresdefault.jpg",
		link: "https://www.youtube.com/watch?v=sVfBJY-YWAM&pp=0gcJCa0JAYcqIYzv",
		categories: ["saúde", "bodybuilder"]
	},
]

```

GET: retorna lista de episódios baseado em um parâmetro enviado pelo client do 
nome do podcast