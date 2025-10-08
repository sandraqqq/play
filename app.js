class CrosswordApp {
    constructor() {
        this.generator = new MiniCrosswordGenerator(6);
        this.currentCrossword = null;
        this.isSolutionShown = false;
        
        this.initializeEventListeners();
        this.generateNewCrossword();
    }

    initializeEventListeners() {
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateNewCrossword();
        });

        document.getElementById('solveBtn').addEventListener('click', () => {
            this.toggleSolution();
        });

        document.getElementById('size').addEventListener('change', (e) => {
            this.generator = new MiniCrosswordGenerator(parseInt(e.target.value));
            this.generateNewCrossword();
        });
    }

    generateNewCrossword() {
        const size = parseInt(document.getElementById('size').value);
        const blackCells = document.getElementById('blackCells').value;
        
        this.generator = new MiniCrosswordGenerator(size);
        this.currentCrossword = this.generator.generate(blackCells);
        this.isSolutionShown = false;
        
        this.renderCrossword();
        this.renderClues();
        this.hideSolution();
    }

    renderCrossword() {
        const gridElement = document.getElementById('grid');
        gridElement.innerHTML = '';
        gridElement.style.gridTemplateColumns = `repeat(${this.generator.size}, 50px)`;

        const grid = this.generator.getGridForDisplay();

        for (let i = 0; i < this.generator.size; i++) {
            const rowElement = document.createElement('div');
            rowElement.className = 'grid-row';

            for (let j = 0; j < this.generator.size; j++) {
                const cell = grid[i][j];
                const cellElement = document.createElement('div');
                cellElement.className = `cell ${cell.isBlack ? 'black' : ''}`;

                if (!cell.isBlack) {
                    if (cell.number > 0) {
                        const numberElement = document.createElement('div');
                        numberElement.className = 'cell-number';
                        numberElement.textContent = cell.number;
                        cellElement.appendChild(numberElement);
                    }

                    const input = document.createElement('input');
                    input.type = 'text';
                    input.maxLength = 1;
                    input.addEventListener('input', (e) => {
                        e.target.value = e.target.value.toUpperCase();
                    });
                    cellElement.appendChild(input);
                }

                rowElement.appendChild(cellElement);
            }

            gridElement.appendChild(rowElement);
        }
    }

    renderClues() {
        const acrossCluesElement = document.getElementById('acrossClues');
        const downCluesElement = document.getElementById('downClues');
        
        acrossCluesElement.innerHTML = '';
        downCluesElement.innerHTML = '';

        const sortedAcross = [...this.generator.wordsAcross].sort((a, b) => a.number - b.number);
        const sortedDown = [...this.generator.wordsDown].sort((a, b) => a.number - b.number);

        sortedAcross.forEach(word => {
            const clueElement = this.createClueElement(word);
            acrossCluesElement.appendChild(clueElement);
        });

        sortedDown.forEach(word => {
            const clueElement = this.createClueElement(word);
            downCluesElement.appendChild(clueElement);
        });
    }

    createClueElement(word) {
        const clueElement = document.createElement('div');
        clueElement.className = `clue ${word.direction}`;
        
        const numberSpan = document.createElement('span');
        numberSpan.className = 'clue-number';
        numberSpan.textContent = `${word.number}.`;
        
        const textSpan = document.createElement('span');
        textSpan.className = 'clue-text';
        textSpan.textContent = this.generateClueText(word.word);
        
        clueElement.appendChild(numberSpan);
        clueElement.appendChild(textSpan);
        
        return clueElement;
    }

    generateClueText(word) {
        const clueTemplates = [
            `Слово из ${word.length} букв`,
            `Похоже на "${word.toUpperCase()}"`,
            `Загадочное слово`,
            `Известное слово`,
            `Популярное слово`
        ];
        
        return clueTemplates[Math.floor(Math.random() * clueTemplates.length)];
    }

    toggleSolution() {
        if (this.isSolutionShown) {
            this.hideSolution();
        } else {
            this.showSolution();
        }
        this.isSolutionShown = !this.isSolutionShown;
    }

    showSolution() {
        const solutionElement = document.getElementById('solution');
        const solutionGridElement = document.getElementById('solutionGrid');
        
        solutionElement.style.display = 'block';
        solutionGridElement.innerHTML = '';
        solutionGridElement.style.gridTemplateColumns = `repeat(${this.generator.size}, 50px)`;

        const grid = this.generator.getGridForDisplay();

        for (let i = 0; i < this.generator.size; i++) {
            const rowElement = document.createElement('div');
            rowElement.className = 'grid-row';

            for (let j = 0; j < this.generator.size; j++) {
                const cell = grid[i][j];
                const cellElement = document.createElement('div');
                cellElement.className = `cell ${cell.isBlack ? 'black' : ''}`;

                if (!cell.isBlack) {
                    if (cell.number > 0) {
                        const numberElement = document.createElement('div');
                        numberElement.className = 'cell-number';
                        numberElement.textContent = cell.number;
                        cellElement.appendChild(numberElement);
                    }

                    const letterElement = document.createElement('div');
                    letterElement.className = 'cell-letter';
                    letterElement.textContent = cell.content.toUpperCase();
                    letterElement.style.fontWeight = 'bold';
                    letterElement.style.fontSize = '20px';
                    cellElement.appendChild(letterElement);
                }

                rowElement.appendChild(cellElement);
            }

            solutionGridElement.appendChild(rowElement);
        }
    }

    hideSolution() {
        document.getElementById('solution').style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CrosswordApp();
});