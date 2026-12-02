# Biblioteca de Livros de Harry Potter — Ionic + Angular

Aplicativo mobile desenvolvido para a **Lista de Exercícios 2 — Revisão da Segunda Avaliação de Mobile**.

## Objetivo

Consultar a [PotterAPI](https://github.com/fedeperin/potterapi), apresentar a lista de livros da saga Harry Potter
e permitir selecionar um livro para visualizar seus detalhes em um card.

- A consulta é feita **somente** ao clicar no botão **"Buscar Livros"**, no endpoint
  `GET https://potterapi-fedeperin.vercel.app/en/books`.
- A listagem exibe apenas o **título** e o **ano de publicação** de cada livro.
- O ano é extraído do campo `releaseDate`, que vem no formato textual `"Jun 26, 1997"`
  (são usados os 4 últimos caracteres).
- Ao tocar em um livro, um card exibe **título**, **ano** e **capa** (campo `cover`).
  Ao tocar em outro livro, o card é atualizado.
- Durante a busca é exibido um `ion-spinner`; em caso de erro, uma mensagem com o botão **"Tentar novamente"**.

## Tecnologias utilizadas

- [Ionic 9](https://ionicframework.com/) (`ion-header`, `ion-toolbar`, `ion-content`, `ion-button`, `ion-list`, `ion-item`, `ion-card`, `ion-spinner`)
- [Angular 22](https://angular.dev/) com arquitetura baseada em **NgModules** (sem componentes standalone)
- TypeScript
- `HttpClient` + `Observable` / `subscribe()` (RxJS)
- Diretivas `*ngFor` e `*ngIf`, interpolação, property binding, `@Input`/`@Output` e eventos `(click)`
- PotterAPI (API REST)

## Estrutura do projeto

```
src/app/
├── models/
│   └── livro.ts                       # Interface do livro retornado pela API
├── services/
│   └── livros.service.ts              # Comunicação com a PotterAPI (HttpClient) e extração do ano
├── components/
│   ├── components.module.ts           # NgModule que declara/exporta os componentes
│   ├── lista-livros/                  # Lista com título e ano (emite o livro selecionado)
│   └── detalhe-livro/                 # Card com título, ano e capa
├── pages/
│   └── home/                          # Página principal (botão, estados e seleção)
├── app.module.ts                      # Registra o HttpClient
└── app-routing.module.ts
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) 22.22+ ou 24.15+ (com npm) — exigência do Angular 22
- Ionic CLI (opcional, mas recomendado):

```bash
npm install -g @ionic/cli
```

## Como instalar e executar

```bash
# 1. Clonar o repositório
git clone https://github.com/gabrielmjustino/atividades-revis-o-mobile.git

# 2. Entrar na pasta do projeto
cd atividades-revis-o-mobile/revisao-2-harry-potter

# 3. Instalar as dependências
npm install

# 4. Executar no navegador
ionic serve
# ou, sem o Ionic CLI:
npm start
```

O aplicativo abrirá em `http://localhost:8100` (com `ionic serve`) ou `http://localhost:4200` (com `npm start`).

> Dica: no navegador, abra o DevTools (F12) e ative o modo dispositivo (Ctrl+Shift+M) para visualizar como em um celular.

## Como usar

1. Toque em **Buscar Livros** para carregar a lista de livros da API.
2. Toque em um livro da lista para ver o card com título, ano e capa.
3. Toque em outro livro para atualizar o card.
4. Se a busca falhar, toque em **Tentar novamente**.
