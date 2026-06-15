import { BasePage } from './BasePage.js';
import { PROJECTS_DATA } from '../data/projects.js';

export class PortfolioPage extends BasePage {
    init() {
        super.init();
        this.renderProjects(PROJECTS_DATA);
        this.initSearchFilter();
    }

    renderProjects(projects) {
        const container = document.getElementById('projects-list-container');
        if (!container) return;

        if (projects.length === 0) {
            container.innerHTML = '<p style="text-align:center; padding:20px;">Проекты не найдены...</p>';
            return;
        }

        const cardsHtml = projects.map(proj => {
            const techBadges = proj.tech.map(t => 
                `<span style="background:#7f4470; color:white; padding:2px 7px; font-size:0.8rem; border-radius:4px; margin-right:5px;">${t}</span>`
            ).join('');

            return `
                <div class="project">
                    <h3>${proj.title}</h3>
                    <img src="${proj.img}" alt="${proj.title}" width="300">
                    <p>${proj.desc}</p>
                    <p style="margin-top:10px;"><strong>Использовал:</strong> ${techBadges}</p>
                </div>
            `;
        }).join('');

        container.innerHTML = cardsHtml;
    }

    initSearchFilter() {
        const searchInput = document.getElementById('project-search');
        if (!searchInput) return;

        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();

            const filtered = PROJECTS_DATA.filter(proj => {
                const titleMatch = proj.title.toLowerCase().includes(query);
                const techMatch = proj.tech.some(t => t.toLowerCase().includes(query));
                return titleMatch || techMatch;
            });

            this.renderProjects(filtered);
        });
    }
}