class CrosswordCell {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.isBlack = false;
        this.content = '';
        this.number = 0;
        this.across = null;
        this.down = null;
    }
}

class CrosswordWord {
    constructor(word, row, col, direction, number) {
        this.word = word;
        this.row = row;
        this.col = col;
        this.direction = direction; 
        this.number = number;
        this.length = word.length;
    }
}

class MiniCrosswordGenerator {
    constructor(size = 6) {
        this.size = size;
        this.grid = [];
        this.wordsAcross = [];
        this.wordsDown = [];
        this.wordNumbers = new Map();
        this.nextNumber = 1;
        this.initializeGrid();
    }

    initializeGrid() {
        this.grid = [];
        for (let i = 0; i < this.size; i++) {
            const row = [];
            for (let j = 0; j < this.size; j++) {
                row.push(new CrosswordCell(i, j));
            }
            this.grid.push(row);
        }
    }

    generate(blackCellDensity = 'none') {
        this.initializeGrid();
        this.wordsAcross = [];
        this.wordsDown = [];
        this.wordNumbers.clear();
        this.nextNumber = 1;

        this.addBlackCells(blackCellDensity);

        this.generateWords();

        return {
            grid: this.grid,
            wordsAcross: this.wordsAcross,
            wordsDown: this.wordsDown
        };
    }

    addBlackCells(density) {
        const densityMap = {
            'none': 0,
            'few': 0.1,
            'medium': 0.2,
            'many': 0.3
        };

        const blackCellCount = Math.floor(this.size * this.size * densityMap[density]);
        
        for (let i = 0; i < blackCellCount; i++) {
            let row, col;
            do {
                row = Math.floor(Math.random() * this.size);
                col = Math.floor(Math.random() * this.size);
            } while (this.grid[row][col].isBlack || 
                     this.isIsolatedCell(row, col) ||
                     this.createsTinyWord(row, col));

            this.grid[row][col].isBlack = true;
        }

        this.makeSymmetric();
    }

    isIsolatedCell(row, col) {
        const neighbors = [
            [row-1, col], [row+1, col], [row, col-1], [row, col+1]
        ].filter(([r, c]) => r >= 0 && r < this.size && c >= 0 && c < this.size);

        return neighbors.every(([r, c]) => this.grid[r][c].isBlack);
    }

    createsTinyWord(row, col) {
        const directions = [
            {dr: 0, dc: 1}, 
            {dr: 1, dc: 0}
        ];

        for (const {dr, dc} of directions) {
            let length = 1;
            let r = row + dr, c = col + dc;
            while (r < this.size && c < this.size && !this.grid[r][c].isBlack) {
                length++;
                r += dr;
                c += dc;
            }

            r = row - dr;
            c = col - dc;
            while (r >= 0 && c >= 0 && !this.grid[r][c].isBlack) {
                length++;
                r -= dr;
                c -= dc;
            }

            if (length > 0 && length < 3) return true;
        }

        return false;
    }

    makeSymmetric() {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const symmetricRow = this.size - 1 - i;
                const symmetricCol = this.size - 1 - j;
                
                if (this.grid[i][j].isBlack) {
                    this.grid[symmetricRow][symmetricCol].isBlack = true;
                }
            }
        }
    }

    generateWords() {
        this.generateDirectionWords('across');
        this.generateDirectionWords('down');
        this.assignWordNumbers();
    }

    generateDirectionWords(direction) {
        const isAcross = direction === 'across';
        
        for (let i = 0; i < this.size; i++) {
            let j = 0;
            while (j < this.size) {
                if (this.grid[i][j].isBlack) {
                    j++;
                    continue;
                }
                let length = 0;
                let k = j;
                while (k < this.size && !this.grid[isAcross ? i : k][isAcross ? k : i].isBlack) {
                    length++;
                    k++;
                }

                if (length >= 3) {
                    const word = this.generateWordForPosition(i, j, length, direction);
                    if (word) {
                        this.placeWord(word, i, j, direction);
                        if (isAcross) {
                            this.wordsAcross.push(word);
                        } else {
                            this.wordsDown.push(word);
                        }
                    }
                }

                j = k + 1;
            }
        }
    }

    generateWordForPosition(row, col, length, direction) {
        const possibleWords = getWordsByLength(length);
        
        for (const word of this.shuffleArray([...possibleWords])) {
            if (this.canPlaceWord(word, row, col, direction)) {
                return word;
            }
        }
        
        return null;
    }

    canPlaceWord(word, row, col, direction) {
        const isAcross = direction === 'across';
        
        for (let i = 0; i < word.length; i++) {
            const currentRow = isAcross ? row : row + i;
            const currentCol = isAcross ? col + i : col;
            if (currentRow >= this.size || currentCol >= this.size) {
                return false;
            }
            
            const cell = this.grid[currentRow][currentCol];
            if (cell.isBlack) {
                return false;
            }
            if (cell.content !== '' && cell.content !== word[i]) {
                return false;
            }
        }
        
        return true;
    }

    placeWord(word, row, col, direction) {
        const isAcross = direction === 'across';
        const wordObj = new CrosswordWord(word, row, col, direction, 0);
        
        for (let i = 0; i < word.length; i++) {
            const currentRow = isAcross ? row : row + i;
            const currentCol = isAcross ? col + i : col;
            
            const cell = this.grid[currentRow][currentCol];
            cell.content = word[i];
            
            if (isAcross) {
                cell.across = wordObj;
            } else {
                cell.down = wordObj;
            }
        }
    }

    assignWordNumbers() {
        this.nextNumber = 1;
        
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const cell = this.grid[i][j];
                if (cell.isBlack) continue;
                
                const isStartOfAcross = this.isStartOfWord(i, j, 'across');
                const isStartOfDown = this.isStartOfWord(i, j, 'down');
                
                if (isStartOfAcross || isStartOfDown) {
                    if (!this.wordNumbers.has(`${i},${j}`)) {
                        this.wordNumbers.set(`${i},${j}`, this.nextNumber);
                        
                        if (isStartOfAcross && cell.across) {
                            cell.across.number = this.nextNumber;
                        }
                        if (isStartOfDown && cell.down) {
                            cell.down.number = this.nextNumber;
                        }
                        
                        cell.number = this.nextNumber;
                        this.nextNumber++;
                    }
                }
            }
        }
    }

    isStartOfWord(row, col, direction) {
        if (this.grid[row][col].isBlack) return false;
        
        const isAcross = direction === 'across';
        const prevRow = isAcross ? row : row - 1;
        const prevCol = isAcross ? col - 1 : col;
        return (isAcross && col === 0) || 
               (!isAcross && row === 0) ||
               (prevRow < 0 || prevCol < 0 || 
                this.grid[prevRow][prevCol].isBlack);
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    getGridForDisplay() {
        return this.grid.map(row => 
            row.map(cell => ({
                isBlack: cell.isBlack,
                content: cell.content,
                number: cell.number
            }))
        );
    }
}