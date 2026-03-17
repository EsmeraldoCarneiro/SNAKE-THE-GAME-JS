/* eslint-env browser */

// 1. CONFIGURAÇÃO DO AMBIENTE GRÁFICO
let canvas = document.getElementById("snake"); 
let context = canvas.getContext("2d"); // Habilita as funções de desenho 2D
let box = 32; // Define o tamanho de cada "quadrado" no grid do jogo

// 2. ESTADO INICIAL DA COBRA
// A cobra é representada por um Array de objetos. Cada objeto é um par de coordenadas (x, y).
let snake = []; 
snake[0] = {
    x: 8 * box,
    y: 8 * box
}

let direction = "right"; // Define a direção inicial do movimento

// 3. LÓGICA DA COMIDA
// Gera coordenadas aleatórias entre 1 e 15, multiplicadas pelo tamanho do box
let food = {
    x: Math.floor(Math.random() * 15 + 1) * box,
    y: Math.floor(Math.random() * 15 + 1) * box
}

// 4. FUNÇÕES DE RENDERIZAÇÃO (DESENHO)
function criarBG() {
    context.fillStyle = "#03001c"; // Cor de fundo do espaço
    context.fillRect(0, 0, 16 * box, 16 * box); // Desenha o palco 16x16
}

function criarCobrinha() {
    for (let i = 0; i < snake.length; i++) {
        // Lógica de Cores HSL:
        // O primeiro valor (i * 20) muda a cor baseado na posição do gomo
        context.fillStyle = `hsl(${i * 20}, 70%, 50%)`;
        
        // Desenha o gomo
        context.fillRect(snake[i].x, snake[i].y, box, box);
        
        // Borda opcional para separar os gomos
        context.strokeStyle = "#1a1a1a";
        context.strokeRect(snake[i].x, snake[i].y, box, box);
    }
}

function drawFood() {
    context.fillStyle = "#990100"; // Cor da comida (vermelho)
    context.fillRect(food.x, food.y, box, box);
}

// 5. CONTROLE DE INPUT (TECLADO)
document.addEventListener('keydown', update);

function update(event) {
    // Impede a cobra de fazer um movimento de 180º (ex: ir para a esquerda se estiver indo para a direita)
    if (event.keyCode == 37 && direction != 'right') direction = 'left';
    if (event.keyCode == 38 && direction != 'down') direction = 'up';
    if (event.keyCode == 39 && direction != 'left') direction = 'right';
    if (event.keyCode == 40 && direction != 'up') direction = 'down';
}

// 6. LOOP PRINCIPAL DO JOGO
function iniciarJogo() {
    // LÓGICA PAC-MAN: Se a cobra sair da tela, ela aparece do outro lado
    if (snake[0].x > 15 * box && direction == "right") snake[0].x = 0;
    if (snake[0].x < 0 && direction == 'left') snake[0].x = 16 * box;
    if (snake[0].y > 15 * box && direction == "down") snake[0].y = 0;
    if (snake[0].y < 0 && direction == 'up') snake[0].y = 16 * box;

    // VERIFICAÇÃO DE COLISÃO COM O PRÓPRIO CORPO
    for (i = 1; i < snake.length; i++) {
        if (snake[0].x == snake[i].x && snake[0].y == snake[i].y) {
            clearInterval(jogo);
            alert('Game Over :(');
        }
    }

    // Chamada das funções de desenho
    criarBG();
    criarCobrinha();
    drawFood();

    // PEGA A POSIÇÃO ATUAL DA CABEÇA
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // ATUALIZA A POSIÇÃO BASEADO NA DIREÇÃO
    if (direction == "right") snakeX += box;
    if (direction == "left") snakeX -= box;
    if (direction == "up") snakeY -= box;
    if (direction == "down") snakeY += box;

    // LÓGICA DE ALIMENTAÇÃO E CRESCIMENTO
    if (snakeX != food.x || snakeY != food.y) {
        // Se NÃO comeu a comida: Remove o rabo para simular movimento
        snake.pop(); 
    } else {
        // Se COMEU a comida: Não remove o rabo e gera nova comida (cobra cresce)
        food.x = Math.floor(Math.random() * 15 + 1) * box;
        food.y = Math.floor(Math.random() * 15 + 1) * box;
    }

    // ADICIONA A NOVA CABEÇA NA FRENTE DO ARRAY
    let newHead = {
        x: snakeX,
        y: snakeY
    }
    snake.unshift(newHead); 
}

// Inicia o ciclo do jogo a cada 100 milissegundos
let jogo = setInterval(iniciarJogo, 100);