import { Header } from '../components/Header.js';
import { getGreetingText } from '../utils/helpers.js';

export class BasePage {
    constructor() {
        this.headerComponent = new Header();
    }
    init() {
        const headerElem = document.querySelector('header');
        if (headerElem) {
            headerElem.innerHTML = this.headerComponent.render();
        }

        const greetingElem = document.getElementById("time-greeting");
        if (greetingElem) {
            greetingElem.innerText = getGreetingText();
        }
    }
}