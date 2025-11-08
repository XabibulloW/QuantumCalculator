class QuantumCalculator {
    constructor() {
        this.display = document.getElementById('display');
        this.history = document.getElementById('history');
        this.currentInput = '0';
        this.memory = 0;
        this.lastResult = null;
        this.operation = null;
        this.waitingForOperand = false;
        
        this.initializeButtons();
        this.initializeKeyboard();
    }
    
    initializeButtons() {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const value = button.getAttribute('data-value');
                const action = button.getAttribute('data-action');
                
                if (value !== null) {
                    this.inputNumber(value);
                } else if (action) {
                    this.handleAction(action);
                }
            });
        });
    }
    
    initializeKeyboard() {
        document.addEventListener('keydown', (e) => {
            if (e.key >= '0' && e.key <= '9' || e.key === '.') {
                this.inputNumber(e.key);
            } else if (e.key === '+' || e.key === '-') {
                this.handleAction(e.key);
            } else if (e.key === '*') {
                this.handleAction('*');
            } else if (e.key === '/') {
                e.preventDefault();
                this.handleAction('/');
            } else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                this.handleAction('=');
            } else if (e.key === 'Escape') {
                this.handleAction('clear-all');
            } else if (e.key === 'Backspace') {
                this.handleAction('backspace');
            } else if (e.key === '(' || e.key === ')') {
                this.handleAction(e.key);
            } else if (e.key === '^') {
                this.handleAction('^');
            }
        });
    }
    
    inputNumber(num) {
        if (this.waitingForOperand) {
            this.currentInput = num;
            this.waitingForOperand = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
        this.updateDisplay();
    }
    
    handleAction(action) {
        switch(action) {
            case 'clear':
                this.currentInput = '0';
                this.updateDisplay();
                break;
                
            case 'clear-all':
                this.currentInput = '0';
                this.operation = null;
                this.lastResult = null;
                this.waitingForOperand = false;
                this.history.textContent = '';
                this.updateDisplay();
                break;
                
            case 'backspace':
                if (this.currentInput.length > 1) {
                    this.currentInput = this.currentInput.slice(0, -1);
                } else {
                    this.currentInput = '0';
                }
                this.updateDisplay();
                break;
                
            case '+':
            case '-':
            case '*':
            case '/':
            case '%':
            case '^':
                this.handleOperator(action);
                break;
                
            case '=':
                this.calculate();
                break;
                
            case '+/-':
                this.toggleSign();
                break;
                
            case 'sin':
                this.calculateFunction('sin');
                break;
                
            case 'cos':
                this.calculateFunction('cos');
                break;
                
            case 'tan':
                this.calculateFunction('tan');
                break;
                
            case 'log':
                this.calculateFunction('log');
                break;
                
            case 'ln':
                this.calculateFunction('ln');
                break;
                
            case 'sqrt':
                this.calculateFunction('sqrt');
                break;
                
            case 'pow':
                this.calculateFunction('pow');
                break;
                
            case 'exp':
                this.calculateFunction('exp');
                break;
                
            case 'factorial':
                this.calculateFunction('factorial');
                break;
                
            case '1/x':
                this.calculateFunction('1/x');
                break;
                
            case 'pi':
                this.inputConstant(Math.PI);
                break;
                
            case 'e':
                this.inputConstant(Math.E);
                break;
                
            case '(':
            case ')':
                this.inputParenthesis(action);
                break;
                
            case 'mc':
                this.memory = 0;
                break;
                
            case 'mr':
                this.currentInput = String(this.memory);
                this.waitingForOperand = false;
                this.updateDisplay();
                break;
                
            case 'm+':
                this.memory += parseFloat(this.currentInput) || 0;
                break;
                
            case 'm-':
                this.memory -= parseFloat(this.currentInput) || 0;
                break;
        }
    }
    
    handleOperator(nextOperator) {
        const inputValue = parseFloat(this.currentInput);
        
        if (this.lastResult === null) {
            this.lastResult = inputValue;
        } else if (this.operation) {
            const currentValue = this.lastResult || 0;
            const newValue = this.performCalculation(currentValue, inputValue, this.operation);
            
            this.currentInput = String(newValue);
            this.lastResult = newValue;
            this.updateDisplay();
        }
        
        this.waitingForOperand = true;
        this.operation = nextOperator;
    }
    
    calculate() {
        const inputValue = parseFloat(this.currentInput);
        
        if (this.lastResult !== null && this.operation) {
            const newValue = this.performCalculation(this.lastResult, inputValue, this.operation);
            
            this.history.textContent = `${this.lastResult} ${this.getOperatorSymbol(this.operation)} ${inputValue} =`;
            this.currentInput = String(newValue);
            this.lastResult = null;
            this.operation = null;
            this.waitingForOperand = true;
            this.updateDisplay();
        }
    }
    
    performCalculation(firstValue, secondValue, operation) {
        switch(operation) {
            case '+':
                return firstValue + secondValue;
            case '-':
                return firstValue - secondValue;
            case '*':
                return firstValue * secondValue;
            case '/':
                return secondValue !== 0 ? firstValue / secondValue : 0;
            case '%':
                return firstValue % secondValue;
            case '^':
                return Math.pow(firstValue, secondValue);
            default:
                return secondValue;
        }
    }
    
    getOperatorSymbol(operation) {
        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷',
            '%': '%',
            '^': '^'
        };
        return symbols[operation] || operation;
    }
    
    calculateFunction(func) {
        const inputValue = parseFloat(this.currentInput);
        let result;
        
        try {
            switch(func) {
                case 'sin':
                    result = Math.sin(inputValue);
                    break;
                case 'cos':
                    result = Math.cos(inputValue);
                    break;
                case 'tan':
                    result = Math.tan(inputValue);
                    break;
                case 'log':
                    result = Math.log10(inputValue);
                    break;
                case 'ln':
                    result = Math.log(inputValue);
                    break;
                case 'sqrt':
                    result = Math.sqrt(inputValue);
                    break;
                case 'pow':
                    result = Math.pow(inputValue, 2);
                    break;
                case 'exp':
                    result = Math.exp(inputValue);
                    break;
                case 'factorial':
                    result = this.factorial(inputValue);
                    break;
                case '1/x':
                    result = inputValue !== 0 ? 1 / inputValue : 0;
                    break;
            }
            
            if (isNaN(result) || !isFinite(result)) {
                throw new Error('Invalid operation');
            }
            
            this.history.textContent = `${func}(${inputValue}) =`;
            this.currentInput = String(result);
            this.waitingForOperand = true;
            this.updateDisplay();
        } catch (error) {
            this.showError();
        }
    }
    
    factorial(n) {
        if (n < 0 || !Number.isInteger(n)) {
            throw new Error('Invalid input');
        }
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }
    
    inputConstant(constant) {
        this.currentInput = String(constant);
        this.waitingForOperand = false;
        this.updateDisplay();
    }
    
    inputParenthesis(paren) {
        if (this.waitingForOperand) {
            this.currentInput = paren;
            this.waitingForOperand = false;
        } else {
            this.currentInput += paren;
        }
        this.updateDisplay();
    }
    
    toggleSign() {
        if (this.currentInput !== '0') {
            this.currentInput = this.currentInput.charAt(0) === '-' 
                ? this.currentInput.slice(1) 
                : '-' + this.currentInput;
            this.updateDisplay();
        }
    }
    
    updateDisplay() {
        // Format large numbers
        let displayValue = this.currentInput;
        
        // Handle very long numbers
        if (displayValue.length > 12) {
            const num = parseFloat(displayValue);
            if (!isNaN(num)) {
                displayValue = num.toExponential(6);
            }
        }
        
        this.display.textContent = displayValue;
    }
    
    showError() {
        this.display.textContent = 'Error';
        this.display.classList.add('error');
        setTimeout(() => {
            this.display.classList.remove('error');
            this.currentInput = '0';
            this.updateDisplay();
        }, 1000);
    }
}

// Initialize calculator when page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuantumCalculator();
});

