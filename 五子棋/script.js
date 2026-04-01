const BOARD_SIZE = 15;
const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;

let boardData = [];
let currentPlayer = BLACK;
let isGameOver = false;

// DOM Elements
const boardEl = document.getElementById('board');
const statusSpan = document.querySelector('.player-indicator');
const restartBtn = document.getElementById('restart-btn');
const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modal-message');
const modalRestartBtn = document.getElementById('modal-restart');

function initGame() {
    boardData = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(EMPTY));
    currentPlayer = BLACK;
    isGameOver = false;
    modal.classList.add('hidden');
    updateStatusDisplay();
    renderBoard();
}

function renderBoard() {
    boardEl.innerHTML = '';
    
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            
            // Edge classes for drawing correct lines
            if (r === 0) cell.classList.add('top-edge');
            if (r === BOARD_SIZE - 1) cell.classList.add('bottom-edge');
            if (c === 0) cell.classList.add('left-edge');
            if (c === BOARD_SIZE - 1) cell.classList.add('right-edge');
            
            // Hover states
            updateHoverClass(cell);
            
            // Cell coordinates and clicks
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener('click', handleCellClick);
            
            // Preview piece container
            const preview = document.createElement('div');
            preview.className = 'preview-piece';
            cell.appendChild(preview);

            // Actual piece rendering
            if (boardData[r][c] !== EMPTY) {
                const piece = document.createElement('div');
                piece.className = 'piece ' + (boardData[r][c] === BLACK ? 'black' : 'white');
                cell.appendChild(piece);
                cell.classList.remove('hover-black', 'hover-white'); // Disable hover if filled
            }
            
            boardEl.appendChild(cell);
        }
    }
}

function handleCellClick(e) {
    if (isGameOver) return;
    
    const r = parseInt(e.currentTarget.dataset.row);
    const c = parseInt(e.currentTarget.dataset.col);
    
    if (boardData[r][c] !== EMPTY) return; // Square taken
    
    // Place piece
    boardData[r][c] = currentPlayer;
    
    // Check win before switching player
    if (checkWin(r, c, currentPlayer)) {
        endGame(currentPlayer);
    } else {
        // Switch turn
        currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
        updateStatusDisplay();
        
        // Re-render essentially updates board & hover states accurately
        renderBoard();
    }
}

function updateHoverClass(cell) {
    cell.classList.remove('hover-black', 'hover-white');
    if (!isGameOver) {
        cell.classList.add(currentPlayer === BLACK ? 'hover-black' : 'hover-white');
    }
}

function updateStatusDisplay() {
    if (currentPlayer === BLACK) {
        statusSpan.textContent = '黑子';
        statusSpan.className = 'player-indicator black-turn';
    } else {
        statusSpan.textContent = '白子';
        statusSpan.className = 'player-indicator white-turn';
    }
}

// Win checking logic
function checkWin(row, col, player) {
    const directions = [
        [1, 0],   // horizontal
        [0, 1],   // vertical
        [1, 1],   // diagonal right-down
        [1, -1]   // diagonal left-down
    ];

    for (let [dx, dy] of directions) {
        let count = 1; // piece just placed
        
        // Check forward
        let r = row + dy;
        let c = col + dx;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && boardData[r][c] === player) {
            count++;
            r += dy;
            c += dx;
        }
        
        // Check backward
        r = row - dy;
        c = col - dx;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && boardData[r][c] === player) {
            count++;
            r -= dy;
            c -= dx;
        }
        
        if (count >= 5) {
            return true;
        }
    }
    return false;
}

function endGame(winner) {
    isGameOver = true;
    renderBoard(); // Final render to remove hovers and show last piece
    
    const winnerName = winner === BLACK ? '黑子' : '白子';
    statusSpan.textContent = winnerName + '獲勝！';
    
    // Show Modal
    setTimeout(() => {
        modalMessage.textContent = winnerName + ' 獲得勝利！🎉';
        modal.classList.remove('hidden');
    }, 100);
}

// Events
restartBtn.addEventListener('click', initGame);
modalRestartBtn.addEventListener('click', initGame);

// Start
initGame();
