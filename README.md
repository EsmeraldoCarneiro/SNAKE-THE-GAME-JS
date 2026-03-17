# 🐍 Snake Game - Retro Arcade Experience

Uma recriação moderna do clássico "Jogo da Cobrinha", desenvolvida com **JavaScript Vanilla**. O projeto foca em manipulação de estruturas de dados (Arrays) em tempo real e renderização gráfica via **Canvas API**.

## 🧠 Diferenciais Técnicos (Visão de Analista)

Este projeto não é apenas visual; ele implementa conceitos fundamentais de Ciência da Computação:

### 1\. Sistema de Cores Dinâmico (HSL)

Diferente da versão clássica, este motor de jogo utiliza o sistema **HSL (Hue, Saturation, Lightness)** para renderizar o corpo da cobra.

  * **Lógica:** A matiz da cor é calculada com base no índice `i` do Array da cobra.
  * **Resultado:** À medida que a cobra cresce, novas cores surgem, criando um efeito arco-íris progressivo que serve como feedback visual de pontuação.

### 2\. Gestão de Memória e Ciclo de Vida

  * **Game Loop:** Implementação de um loop de 100ms utilizando `setInterval`, equilibrando fluidez e consumo de CPU.
  * **Manipulação de Array:** Uso otimizado de `unshift()` para inserção da cabeça e `pop()` para remoção da cauda, mantendo a complexidade constante independentemente do tamanho da cobra.

### 3\. Interface Retro-Moderna

O CSS foi projetado para simular monitores CRT:

  * **Glow Effect:** Uso de `box-shadow` para criar brilho de tela.
  * **Typography:** Fonte monoespaçada para imersão em terminais antigos.

-----

## 🛠️ Tecnologias Utilizadas

  * **HTML5 Canvas:** Renderização 2D de alta performance.
  * **CSS3 Flexbox:** Centralização absoluta e layout responsivo.
  * **JavaScript (ES6):** Lógica de jogo, controle de eventos de teclado e algoritmos de colisão.

-----

## 📂 Estrutura do Projeto

```text
Recreating-Snake-Game/
├── index.html     # Estrutura do palco e metadados
├── style.css      # Design Retro-Arcade e animações CSS
├── script.js     # Motor de jogo, lógica HSL e colisões
└── README.md      # Documentação técnica
```

-----

## 🎮 Como Executar

1.  Clone o repositório ou baixe os arquivos.
2.  Certifique-se de manter a hierarquia de pastas original.
3.  Abra o arquivo `index.html` em qualquer navegador.
4.  **Comandos:** Use as setas do teclado (← ↑ → ↓) para guiar a cobra.

-----

## 📈 Próximos Passos (Roadmap)

  - [ ] Implementar sistema de *High Score* com `localStorage`.
  - [ ] Adicionar efeitos sonoros de 8 bits para alimentação e Game Over.
  - [ ] Criar níveis de dificuldade que aumentam a velocidade conforme a cobra cresce.

-----

**Desenvolvido por [Esmeraldo Junior](https://github.com/ESMERALDOJr)** *Analista de Sistemas focado em transformar lógica em experiências interativas.*
