import { BasePage } from './BasePage.js';

export class ContactsPage extends BasePage {
    init() {
        super.init();
        this.initFormLogic();
    }

    initFormLogic() {
        const form = document.getElementById("feedback-form");
        if (!form) return;

        const fullName = document.getElementById("fullname");
        const phone = document.getElementById("phone");
        const desiredDate = document.getElementById("desired-date");
        const photoInput = document.getElementById("photo");
        const preview = document.getElementById("photo-preview");
        const modal = document.getElementById("modal");
        const closeModalBtn = document.getElementById("close-modal-btn");

        fullName.addEventListener("input", () => {
            const value = fullName.value.trim();
            const parts = value.split(/\s+/).filter(Boolean);

            let res = "";
            if (parts.length >= 1) res += "Имя: " + (parts[1] || "—") + "<br>";
            if (parts.length >= 0) res += "Фамилия: " + (parts[0] || "—") + "<br>";
            if (parts.length >= 2) res += "Отчество: " + (parts[2] || "—") + "<br>";

            document.getElementById("parsed-name").innerHTML = res || "Введи ФИО";
        });

        fullName.addEventListener("keypress", (e) => {
            const char = String.fromCharCode(e.which || e.keyCode);
            if (!/[а-яА-ЯёЁ -]/.test(char)) e.preventDefault();
        });

        phone.addEventListener("input", () => {
            let val = phone.value.replace(/\D/g, "");
            if (val.length > 11) val = val.slice(0, 11);
            phone.value = val;
        });

        desiredDate.addEventListener("change", () => {
            const inputDate = new Date(desiredDate.value);
            const today = new Date();
            today.setHours(0,0,0,0);

            if (inputDate < today) {
                desiredDate.style.borderColor = "red";
                document.getElementById("date-error").innerText = "Дата не может быть в прошлом!";
            } else {
                desiredDate.style.borderColor = "";
                document.getElementById("date-error").innerText = "";
            }
        });

        photoInput.addEventListener("change", () => {
            const file = photoInput.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    preview.src = e.target.result;
                    preview.style.display = "block";
                };
                reader.readAsDataURL(file);
            }
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let errors = [];

            if (!fullName.value.trim()) errors.push("ФИО обязательно");
            if (phone.value.length < 10) errors.push("Телефон слишком короткий");
            if (!desiredDate.value || new Date(desiredDate.value) < new Date().setHours(0,0,0,0)) {
                errors.push("Некорректная дата");
            }

            if (errors.length > 0) {
                alert("Обнаружены ошибки:\n" + errors.join("\n"));
                return;
            }

            if (modal) modal.classList.add('active');
        });

        if (closeModalBtn && modal) {
            closeModalBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                form.reset();
                if (preview) preview.style.display = "none";
                document.getElementById("parsed-name").innerText = "Введи ФИО";
            });
        }
    }
}