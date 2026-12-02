# Pokémon Aleatório — Ionic + Angular

Aplicativo mobile desenvolvido para a **Lista de Exercícios 1 — Revisão da Segunda Avaliação de Mobile**.

## Objetivo

Consultar a [PokéAPI](https://pokeapi.co/) e exibir informações de Pokémon sorteados aleatoriamente.
O app possui **duas telas**, cada uma com seu próprio botão de busca e seus próprios dados:

- **Tela 1 — Pokémon Aleatório:** botão "Buscar Pokémon".
- **Tela 2 — Outro Pokémon Aleatório:** botão "Buscar Outro Pokémon", com consulta independente da Tela 1.

A cada clique é sorteado um ID entre **1 e 100** e feita a consulta em
`GET https://pokeapi.co/api/v2/pokemon/{id}`. São exibidos:

- imagem (`sprites.front_default`);
- nome (`name`);
- peso em **kg** (`weight` vem em hectogramas e é dividido por 10).

Durante a requisição é exibido um indicador de carregamento e, em caso de falha, uma mensagem de erro amigável.

## Tecnologias utilizadas

- [Ionic 9](https://ionicframework.com/) (componentes `ion-tabs`, `ion-button`, `ion-card`, `ion-img`, `ion-spinner`, `ion-content`)
- [Angular 22](https://angular.dev/) com arquitetura baseada em **NgModules** (sem componentes standalone)
- TypeScript
- `HttpClient` + `Observable` / `subscribe()` (RxJS)
- PokéAPI (API REST)

## Estrutura do projeto

```
src/app/
├── services/
│   └── pokemon.service.ts      # Comunicação com a PokéAPI (HttpClient)
├── tabs/                        # Navegação por abas (Tela 1 / Tela 2)
├── home/                        # Tela 1 — Pokémon Aleatório
├── outro-pokemon/               # Tela 2 — Outro Pokémon Aleatório
├── app-routing.module.ts
└── app.module.ts                # Registra o HttpClient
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
cd atividades-revis-o-mobile/revisao-1-pokemon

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

1. Na aba **Pokémon**, toque em **Buscar Pokémon** para sortear e exibir um Pokémon.
2. Na aba **Outro Pokémon**, toque em **Buscar Outro Pokémon** para fazer uma consulta independente.
3. Repita quantas vezes quiser — cada clique faz uma nova consulta à API.
