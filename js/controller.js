document.addEventListener("DOMContentLoaded", function () {
    // Реєстрація користувача
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const user = {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                gender: document.getElementById("gender").value,
                birth: document.getElementById("birth").value,
                password: document.getElementById("password").value
            };

            UserModel.saveUser(user);
            UserModel.saveLearnedWords(0);

            alert("Реєстрація успішна!");
            window.location.href = "profile.html";
        });
    }

    // Вхід користувача
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;
            const user = UserModel.getUser();

            if (user && user.email === email && user.password === password) {
                window.location.href = "profile.html";
            } else {
                alert("Невірний email або пароль!");
            }
        });
    }

    // Профіль користувача
    if (document.getElementById("profileName")) {
        const user = UserModel.getUser();
        const learnedWords = UserModel.getLearnedWords();

        UserView.showProfile(user, learnedWords);
    }

    // Робоча сторінка зі словами
    const wordsContainer = document.getElementById("wordsContainer");

    if (wordsContainer) {
        let words = WordsModel.getWords();

        WordsView.renderWords(words);

        const searchInput = document.getElementById("searchInput");

        searchInput.addEventListener("input", function () {
            const searchText = searchInput.value.toLowerCase();

            const filteredWords = words.filter(function (item) {
                return item.word.toLowerCase().includes(searchText) ||
                       item.translation.toLowerCase().includes(searchText) ||
                       item.category.toLowerCase().includes(searchText);
            });

            WordsView.renderWords(filteredWords);
            addLearnedButtonsLogic();
        });

        addLearnedButtonsLogic();
    }

    function addLearnedButtonsLogic() {
        const buttons = document.querySelectorAll(".learned-btn");

        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                let count = Number(UserModel.getLearnedWords());
                count++;

                UserModel.saveLearnedWords(count);

                button.textContent = "Вже вивчено";
                button.disabled = true;

                alert("Слово додано до вивчених!");
            });
        });
    }
});