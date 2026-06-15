import { NAV_LINKS } from '../data/constants.js';

export class Header {
    render() {
        const linksHtml = NAV_LINKS.map(link => {
            return `<a href="${link.href}">${link.text}</a>`;
        }).join('');

        return `
            <h1>Привет, я Вова!</h1>
            <nav class="main-nav">
                ${linksHtml}
            </nav>
        `;
    }
}