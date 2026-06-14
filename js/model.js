class UserModel {
    static saveUser(user) {
        localStorage.setItem("user", JSON.stringify(user));
    }

    static getUser() {
        return JSON.parse(localStorage.getItem("user"));
    }

    static saveLearnedWords(count) {
        localStorage.setItem("learnedWords", count);
    }

    static getLearnedWords() {
        return localStorage.getItem("learnedWords") || 0;
    }
}

class WordsModel {
    static getWords() {
        return [
            {
                word: "Apple",
                translation: "Яблуко",
                category: "Їжа"
            },
            {
                word: "Travel",
                translation: "Подорож",
                category: "Подорожі"
            },
            {
                word: "Computer",
                translation: "Комп'ютер",
                category: "Технології"
            },
            {
                word: "Book",
                translation: "Книга",
                category: "Освіта"
            },
            {
                word: "Friend",
                translation: "Друг",
                category: "Люди"
            },
            {
                word: "Water",
                translation: "Вода",
                category: "Природа"
            }
        ];
    }
}