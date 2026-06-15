import { IndexPage } from './pages/IndexPage.js';
import { AboutPage } from './pages/AboutPage.js';
import { SkillsPage } from './pages/SkillsPage.js';
import { PortfolioPage } from './pages/PortfolioPage.js';
import { ContactsPage } from './pages/ContactsPage.js';

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    let page;

    if (path.includes('index.html') || path.endsWith('/')) {
        page = new IndexPage();
    } else if (path.includes('about.html')) {
        page = new AboutPage();
    } else if (path.includes('skills.html')) {
        page = new SkillsPage();
    } else if (path.includes('portfolio.html')) {
        page = new PortfolioPage();
    } else if (path.includes('contacts.html')) {
        page = new ContactsPage();
    }

    if (page) {
        page.init();
    }
});