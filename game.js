class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.scores = {
            X: 0,
            O: 0,
            draw: 0
        };

        this.winningConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];

        this.initializeGame();
    }

    initializeGame() {
        this.cells = document.querySelectorAll('.cell');
        this.currentPlayerElement = document.getElementById('currentPlayer');
        this.messageElement = document.getElementById('message');
        this.newGameBtn = document.getElementById('newGameBtn');
        this.resetGameBtn = document.getElementById('resetGameBtn');
        this.scoreElements = {
            X: document.getElementById('scoreX'),
            O: document.getElementById('scoreO'),
            draw: document.getElementById('scoreDraw')
        };

        this.addEventListeners();
        this.updateDisplay();
    }

    addEventListeners() {
        this.cells.forEach(cell => {
            cell.addEventListener('click', this.handleCellClick.bind(this));
        });

        this.newGameBtn.addEventListener('click', this.startNewGame.bind(this));
        this.resetGameBtn.addEventListener('click', this.resetGame.bind(this));
    }

    handleCellClick(event) {
        const cell = event.target;
        const index = parseInt(cell.dataset.index);

        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }

        this.makeMove(index, cell);
    }

    makeMove(index, cell) {
        this.board[index] = this.currentPlayer;
        cell.textContent = this.currentPlayer;
        cell.classList.add(this.currentPlayer.toLowerCase());
        cell.disabled = true;

        if (this.checkWinner()) {
            this.handleGameEnd('win');
        } else if (this.checkDraw()) {
            this.handleGameEnd('draw');
        } else {
            this.switchPlayer();
            this.updateDisplay();
        }
    }

    checkWinner() {
        for (let condition of this.winningConditions) {
            const [a, b, c] = condition;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                this.highlightWinningCells(condition);
                return true;
            }
        }
        return false;
    }

    highlightWinningCells(winningCondition) {
        winningCondition.forEach(index => {
            this.cells[index].classList.add('winning-cell');
        });
    }

    checkDraw() {
        return this.board.every(cell => cell !== '');
    }

    handleGameEnd(result) {
        this.gameActive = false;
        
        if (result === 'win') {
            this.scores[this.currentPlayer]++;
            this.messageElement.textContent = `🎉 Player ${this.currentPlayer} Wins!`;
            this.messageElement.className = 'message winner';
            this.currentPlayerElement.textContent = `Player ${this.currentPlayer} Wins!`;
        } else if (result === 'draw') {
            this.scores.draw++;
            this.messageElement.textContent = "🤝 It's a Draw!";
            this.messageElement.className = 'message draw';
            this.currentPlayerElement.textContent = "Game Draw!";
        }

        this.updateScoreDisplay();
        this.disableAllCells();
    }

    disableAllCells() {
        this.cells.forEach(cell => {
            cell.disabled = true;
        });
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }

    updateDisplay() {
        if (this.gameActive) {
            this.currentPlayerElement.textContent = `Player ${this.currentPlayer}'s Turn`;
            this.messageElement.textContent = '';
            this.messageElement.className = 'message';
        }
    }

    updateScoreDisplay() {
        this.scoreElements.X.textContent = this.scores.X;
        this.scoreElements.O.textContent = this.scores.O;
        this.scoreElements.draw.textContent = this.scores.draw;
    }

    startNewGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;

        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.disabled = false;
            cell.className = 'cell';
        });

        this.updateDisplay();
    }

    resetGame() {
        this.startNewGame();
        this.scores = { X: 0, O: 0, draw: 0 };
        this.updateScoreDisplay();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});
