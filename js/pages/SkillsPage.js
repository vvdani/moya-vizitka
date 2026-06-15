import { BasePage } from './BasePage.js';

export class SkillsPage extends BasePage {
    constructor() {
        super();
        this.fetchedUsers = [];
    }

    init() {
        super.init();
        this.initCalculators();
        this.fetchTableData();
    }


    fetchTableData() {
        const container = document.getElementById('api-table-container');
        if (!container) return;

        container.innerHTML = '<p style="text-align:center;">Загрузка данных...</p>';

        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => {
                this.fetchedUsers = data;
                this.renderTable(this.fetchedUsers);
                this.initTableFilters();
            })
            .catch(err => {
                container.innerHTML = '<p style="color:red; text-align:center;">Ошибка получения данных API.</p>';
                console.error(err);
            });
    }

    renderTable(users) {
        const container = document.getElementById('api-table-container');
        if (!container) return;

        if (users.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding:10px;">Ничего не найдено</p>';
            return;
        }

        let rowsHtml = '';
        users.forEach(user => {
            rowsHtml += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.company.name}</td>
                </tr>
            `;
        });

        container.innerHTML = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Имя</th>
                        <th>Email</th>
                        <th>Компания</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        `;
    }

    initTableFilters() {
        const searchInput = document.getElementById('table-search');
        const sortSelect = document.getElementById('table-sort');

        if (!searchInput || !sortSelect) return;

        const updateTable = () => {
            const query = searchInput.value.toLowerCase().trim();
            
            let result = this.fetchedUsers.filter(user => {
                return user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query);
            });

            if (sortSelect.value === 'name') {
                result.sort((a, b) => a.name.localeCompare(b.name));
            } else {
                result.sort((a, b) => a.id - b.id);
            }

            this.renderTable(result);
        };

        searchInput.addEventListener('input', updateTable);
        sortSelect.addEventListener('change', updateTable);
    }

    initCalculators() {
        this.initButtonCalculator();

        const convertBtn = document.getElementById('convert-btn');
        if (convertBtn) {
            convertBtn.addEventListener('click', () => {
                const rub = Number(document.getElementById("rub-amount").value);
                const currency = document.getElementById("currency").value;
                const resultElem = document.getElementById("convert-result");

                if (isNaN(rub) || rub < 0) {
                    resultElem.innerText = "Введи нормальную сумму";
                    return;
                }

                let rate = 0.068;
                if (currency === "USD") rate = 0.0095;
                else if (currency === "EUR") rate = 0.0102;

                resultElem.innerText = `${rub} ₽ = ${(rub * rate).toFixed(2)} ${currency}`;
            });
        }
    }

    initButtonCalculator() {
        const display = document.getElementById('calc-display');
        const buttons = document.querySelectorAll('.calc-btn');
        if (!display || buttons.length === 0) return;

        let currentValue = '0';
        let previousValue = null;
        let operator = null;
        let waitingForOperand = false;

        const updateDisplay = () => {
            display.textContent = currentValue;
        };

        const calculate = (a, b, op) => {
            const x = parseFloat(a);
            const y = parseFloat(b);

            switch (op) {
                case '+': return x + y;
                case '-': return x - y;
                case '*': return x * y;
                case '/':
                    if (y === 0) return 'На ноль нельзя';
                    return x / y;
                default: return y;
            }
        };

        const formatResult = (value) => {
            if (typeof value === 'string') return value;
            const rounded = Math.round(value * 100000000) / 100000000;
            return String(rounded);
        };

        const inputDigit = (digit) => {
            if (waitingForOperand) {
                currentValue = digit;
                waitingForOperand = false;
            } else {
                currentValue = currentValue === '0' ? digit : currentValue + digit;
            }
            updateDisplay();
        };

        const inputDecimal = () => {
            if (waitingForOperand) {
                currentValue = '0.';
                waitingForOperand = false;
            } else if (!currentValue.includes('.')) {
                currentValue += '.';
            }
            updateDisplay();
        };

        const clearAll = () => {
            currentValue = '0';
            previousValue = null;
            operator = null;
            waitingForOperand = false;
            updateDisplay();
        };

        const backspace = () => {
            if (waitingForOperand) return;

            if (currentValue.length > 1) {
                currentValue = currentValue.slice(0, -1);
            } else {
                currentValue = '0';
            }
            updateDisplay();
        };

        const chooseOperator = (nextOperator) => {
            const inputValue = parseFloat(currentValue);

            if (previousValue === null) {
                previousValue = inputValue;
            } else if (!waitingForOperand) {
                const result = calculate(previousValue, inputValue, operator);
                currentValue = formatResult(result);
                previousValue = typeof result === 'number' ? result : null;
                updateDisplay();
            }

            waitingForOperand = true;
            operator = nextOperator;
        };

        const performEquals = () => {
            if (operator === null || waitingForOperand) return;

            const inputValue = parseFloat(currentValue);
            const result = calculate(previousValue, inputValue, operator);
            currentValue = formatResult(result);
            previousValue = null;
            operator = null;
            waitingForOperand = true;
            updateDisplay();
        };

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;

                if (action === 'digit') {
                    inputDigit(btn.dataset.value);
                } else if (action === 'decimal') {
                    inputDecimal();
                } else if (action === 'operator') {
                    chooseOperator(btn.dataset.value);
                } else if (action === 'equals') {
                    performEquals();
                } else if (action === 'clear') {
                    clearAll();
                } else if (action === 'backspace') {
                    backspace();
                }
            });
        });
    }
}