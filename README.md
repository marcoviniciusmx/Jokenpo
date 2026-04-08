<h1 align="center">Jokenpô</h1>

<p align="center">
  Jogo de Jokenpô desenvolvido com HTML, CSS e JavaScript, com foco em interatividade, animações visuais, lógica de pontuação e experiência dinâmica entre jogador e máquina.
</p>

<p align="center">
  <a href="#-about-the-project">Sobre o projeto</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-features">Funcionalidades</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-technologies">Tecnologias</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-project-structure">Estrutura</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-layout-and-design-decisions">Layout e decisões de design</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-getting-started">Como executar</a>
</p>

<br>

<img src="./assets/Mockup - Jokenpo.png" alt="Mockup Jokenpô" width="100%">
---

## 🏠 About the project

Este projeto foi desenvolvido como uma versão interativa do clássico **Jokenpô**, permitindo que o jogador enfrente a máquina em partidas de pedra, papel e tesoura por meio de uma interface moderna, visualmente atraente e fácil de usar.

A proposta da aplicação é unir prática de lógica em JavaScript com uma experiência mais divertida, incluindo animação de sorteio, exibição das escolhas, atualização de placar em tempo real e feedback visual para o resultado de cada rodada.

Durante o desenvolvimento, foram trabalhados conceitos importantes como manipulação do DOM, controle de estado, uso de objetos para mapear escolhas, funções reutilizáveis, temporizadores com `setTimeout` e `setInterval`, além de animações em CSS.

---

## 🧰 Features

- Escolha entre pedra, papel e tesoura
- Jogador enfrenta a máquina
- Geração aleatória da jogada da máquina
- Exibição visual das escolhas com emojis
- Sequência animada “Jo... Ken... PÔ!”
- Animação de sorteio da jogada da máquina
- Resultado da rodada exibido em tela
- Placar do jogador
- Placar da máquina
- Botão de reset para reiniciar a partida
- Efeito visual especial ao vencer
- Interface centralizada com visual glassmorphism
- Feedback visual com hover nos botões

---

## 💻 Technologies

Este projeto foi desenvolvido com as seguintes tecnologias:

- HTML5
- CSS3
- JavaScript
- Manipulação do DOM
- `setTimeout`
- `setInterval`
- Animações com keyframes
- Google Fonts

---

## 👷 Project structure

A estrutura principal do projeto está organizada da seguinte forma:

- `index.html`
- `style.css`
- `script.js`
- `assets/` para ícones e imagens auxiliares

### Organização dos arquivos

- `index.html` → estrutura da interface do jogo
- `style.css` → estilização visual, efeitos e animações
- `script.js` → lógica do jogo, placar, sorteio da máquina e reset

---

## 🎨 Layout and design decisions

O projeto utiliza uma interface com estética moderna, combinando fundo com imagem aleatória, card central com transparência e botões grandes e coloridos para representar cada escolha do jogo.

Alguns pontos de destaque no layout:

- card central com efeito de vidro
- contraste entre fundo e área principal do jogo
- botões grandes com identificação visual imediata
- uso de emojis para tornar a experiência mais intuitiva
- feedback visual forte para vitória
- placar destacado com cores diferentes para jogador e máquina
- botão de reset discreto e acessível

A proposta visual funciona bem porque torna um jogo simples mais chamativo e agradável de usar.

---

## ⚙️ Functional rules

A lógica principal da aplicação funciona assim:

- o jogador escolhe entre:
  - pedra
  - papel
  - tesoura
- a máquina gera sua escolha aleatoriamente
- antes do resultado final, a interface mostra uma sequência animada:
  - `Jo...`
  - `Ken...`
  - `PÔ!`
- durante essa sequência, há uma animação rápida simulando o sorteio da jogada da máquina
- após o término da animação, o sistema verifica o vencedor da rodada
- em caso de vitória do jogador, seu placar é incrementado
- em caso de vitória da máquina, o placar da máquina é incrementado
- em caso de empate, ninguém pontua
- ao clicar em reset, os placares e os textos voltam ao estado inicial

---

## 🪨 Available choices

As jogadas disponíveis no jogo são:

- Pedra
- Papel
- Tesoura

Internamente, essas escolhas são tratadas com identificadores em inglês:

- `rock`
- `paper`
- `scissors`

---

## 🔰 Getting Started

### Prerequisites

Antes de começar, você vai precisar ter instalado:

- Git
- Um navegador de sua preferência

---

### Clone the repository

```bash id="2n7h5z"
git clone https://github.com/seu-usuario/jokenpo.git
