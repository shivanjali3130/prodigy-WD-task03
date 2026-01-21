 let board = ['', '', '', '', '', '', '', '', ''];
        let currentPlayer = 'X';
        let gameActive = true;
        let aiMode = false;
        let scores = { x: 0, o: 0, draw: 0 };

        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        const cells = document.querySelectorAll('.cell');
        const gameInfo = document.getElementById('gameInfo');

        cells.forEach(cell => {
            cell.addEventListener('click', handleCellClick);
        });

        function handleCellClick(e) {
            const index = e.target.dataset.index;

            if (board[index] !== '' || !gameActive) return;

            makeMove(index, currentPlayer);

            if (gameActive && aiMode && currentPlayer === 'O') {
                setTimeout(makeAIMove, 500);
            }
        }

        function makeMove(index, player) {
            board[index] = player;
            cells[index].textContent = player;
            cells[index].classList.add(player.toLowerCase());
            cells[index].disabled = true;

            if (checkWin(player)) {
                gameActive = false;
                highlightWinner(player);
                gameInfo.innerHTML = `<span class="emoji">🎉</span> Player ${player} Wins! <span class="emoji">🎉</span>`;
                scores[player.toLowerCase()]++;
                updateScores();
            } else if (board.every(cell => cell !== '')) {
                gameActive = false;
                gameInfo.innerHTML = `<span class="emoji">🤝</span> It's a Draw! <span class="emoji">🤝</span>`;
                scores.draw++;
                updateScores();
            } else {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                gameInfo.innerHTML = `<span class="emoji">✨</span> Player ${currentPlayer}'s Turn <span class="emoji">✨</span>`;
            }
        }

        function checkWin(player) {
            return winConditions.some(condition => {
                return condition.every(index => board[index] === player);
            });
        }

        function highlightWinner(player) {
            winConditions.forEach(condition => {
                if (condition.every(index => board[index] === player)) {
                    condition.forEach(index => {
                        cells[index].classList.add('winner');
                    });
                }
            });
        }

        function makeAIMove() {
            if (!gameActive) return;

            let bestMove = findBestMove();
            makeMove(bestMove, 'O');
        }

        function findBestMove() {
            // Try to win
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    board[i] = 'O';
                    if (checkWin('O')) {
                        board[i] = '';
                        return i;
                    }
                    board[i] = '';
                }
            }

            // Block opponent
            for (let i = 0; i < 9; i++) {
                if (board[i] === '') {
                    board[i] = 'X';
                    if (checkWin('X')) {
                        board[i] = '';
                        return i;
                    }
                    board[i] = '';
                }
            }

            // Take center if available
            if (board[4] === '') return 4;

            // Take corner
            const corners = [0, 2, 6, 8];
            const availableCorners = corners.filter(i => board[i] === '');
            if (availableCorners.length > 0) {
                return availableCorners[Math.floor(Math.random() * availableCorners.length)];
            }

            // Take any available space
            const availableSpaces = board.map((cell, idx) => cell === '' ? idx : null).filter(val => val !== null);
            return availableSpaces[Math.floor(Math.random() * availableSpaces.length)];
        }

        function resetGame() {
            board = ['', '', '', '', '', '', '', '', ''];
            currentPlayer = 'X';
            gameActive = true;
            cells.forEach(cell => {
                cell.textContent = '';
                cell.disabled = false;
                cell.classList.remove('x', 'o', 'winner');
            });
            gameInfo.innerHTML = `<span class="emoji">✨</span> Player X's Turn <span class="emoji">✨</span>`;
        }

        function toggleAI() {
            aiMode = !aiMode;
            const aiBtn = document.querySelector('.ai-btn');
            if (aiMode) {
                aiBtn.textContent = '👥 Play vs Friend';
                aiBtn.style.background = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)';
            } else {
                aiBtn.textContent = '🤖 Play vs AI';
                aiBtn.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
            }
            resetGame();
        }

        function updateScores() {
            document.getElementById('xWins').textContent = scores.x;
            document.getElementById('oWins').textContent = scores.o;
            document.getElementById('draws').textContent = scores.draw;
        }