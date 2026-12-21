# Portfólio Isaac

Portfólio de **Isaac David**: edição de vídeo, color grading, motion graphics e edição com IA.

Site: https://isaac-edits.github.io

## Como adicionar um vídeo

Abra `works.js` e copie uma linha da lista `WORKS`, trocando:

- `platform`: `"yt"` (YouTube) ou `"ig"` (Instagram)
- `id`: o código do vídeo (o que vem depois de `watch?v=`, `/shorts/` ou `/reel/`)
- `format`: `"h"` para horizontal 16:9 ou `"v"` para vertical 9:16
- `cat`: `podcast`, `color`, `cine`, `motion`, `ia` ou `conteudo`
- `title`, e opcionalmente `client`, `views`, `dur`

Reels do Instagram precisam de uma capa em `img/` (campo `thumb`). Vídeos do YouTube puxam a capa sozinhos.
