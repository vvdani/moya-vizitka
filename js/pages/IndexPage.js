import { BasePage } from './BasePage.js';

export class IndexPage extends BasePage {
    init() {
        super.init();
        this.trackVisits();
    }

    trackVisits() {
        let visits = localStorage.getItem("visitsCount");
        let totalTime = localStorage.getItem("totalTime") || 0;
        let startTime = Date.now();

        visits = !visits ? 1 : Number(visits) + 1;
        localStorage.setItem("visitsCount", visits);

        const infoElem = document.getElementById("visits-info");
        if (infoElem) {
            const avg = visits > 1 ? (totalTime / visits / 60 / 1000).toFixed(1) : 0;
            infoElem.innerHTML = `Ты здесь уже ${visits} раз<br>Среднее время: ${avg} минут`;
        }

        window.addEventListener("beforeunload", () => {
            const spent = Date.now() - startTime;
            totalTime = Number(totalTime) + spent;
            localStorage.setItem("totalTime", totalTime);
        });
    }
}