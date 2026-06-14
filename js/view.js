class UserView {
    static showProfile(user, learnedWords) {
        if (!user) return;

        document.getElementById("profileName").textContent = user.name;
        document.getElementById("profileEmail").textContent = user.email;
        document.getElementById("profileGender").textContent = user.gender;
        document.getElementById("profileBirth").textContent = user.birth;
        document.getElementById("profileWords").textContent = learnedWords;
    }
}

class WordsView {
    static renderWords(words) {
        const container = document.getElementById("wordsContainer");

        if (!container) return;

        container.innerHTML = "";

        words.forEach(function(item) {
            container.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card shadow h-100">
                        <div class="card-body">
                            <h4>${item.word}</h4>

                            <span class="badge badge-pink mb-3">
                                ${item.category}
                            </span>

                            <p>
                                <strong>Переклад:</strong> ${item.translation}
                            </p>

                            <button class="btn btn-success w-100 learned-btn">
                                Вивчено
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
    }
}