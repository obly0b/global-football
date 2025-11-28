document.addEventListener("DOMContentLoaded", () => {
    
    // --- ŰRLAP RÉSZ (Változatlan) ---
    const regForm = document.getElementById("regForm");
    const sikeresUzenet = document.getElementById("sikeresUzenet");

    if (regForm) {
        if(sikeresUzenet) sikeresUzenet.classList.add("hidden");

        regForm.addEventListener("submit", function(e) {
            e.preventDefault(); 
            let isValid = true;
            
            const nev = document.getElementById("nev");
            const email = document.getElementById("email");
            const eletkor = document.getElementById("eletkor"); 
            const csapat = document.getElementById("csapat");   
            const aszf = document.getElementById("aszf");
            
            document.getElementById("nevError").textContent = "";
            document.getElementById("emailError").textContent = "";
            document.getElementById("aszfError").textContent = "";

            if (nev.value.trim() === "") {
                document.getElementById("nevError").textContent = "A név nem lehet üres!";
                isValid = false;
            }
            if (email.value.trim() === "" || !email.value.includes("@") || !email.value.includes(".")) {
                document.getElementById("emailError").textContent = "Helyes e-mail címet adj meg!";
                isValid = false;
            }
            if (eletkor.value === "" || eletkor.value < 10) {
                alert("Az életkornak legalább 10 évnek kell lennie!");
                isValid = false;
            }
            if (csapat.value === "") {
                alert("Kérlek válassz egy ligát!");
                isValid = false;
            }
            if (!aszf.checked) {
                document.getElementById("aszfError").textContent = "El kell fogadnod a feltételeket!";
                isValid = false;
            }

            if (isValid) {
                regForm.classList.add("hidden");
                if(sikeresUzenet) sikeresUzenet.classList.remove("hidden");
            }
        });
    }

    // --- JAVÍTOTT KVÍZ RÉSZ ---
    const submitQuizBtn = document.getElementById("submit-quiz");

    if (submitQuizBtn) {
        
        const correctAnswers = {
            q1: "argentin",
            q2: "manutd",
            q3: "45",
            q4: "spanyol",
            q5: "messi"
        };

        submitQuizBtn.addEventListener("click", () => {
            let score = 0;
            let total = 5;

            for (let i = 1; i <= 5; i++) {
                const questionName = "q" + i;
                const block = document.getElementById("block-" + questionName);
                const selected = document.querySelector(`input[name="${questionName}"]:checked`);

                // Előző színek törlése
                block.classList.remove("correct-answer", "wrong-answer");

                if (selected) {
                    if (selected.value === correctAnswers[questionName]) {
                        score++;
                        block.classList.add("correct-answer"); // Ez a ZÖLD
                    } else {
                        block.classList.add("wrong-answer"); // Ez a PIROS
                    }
                } else {
                    block.classList.add("wrong-answer"); // Ez is PIROS (ha nincs válasz)
                }
            }

            const resultDiv = document.getElementById("quiz-result");
            const scoreText = document.getElementById("score-text");
            const feedbackText = document.getElementById("feedback-text");

            // JAVÍTÁS: Nem tüntetjük el a formot, csak a gombot!
            // Így látszanak maradnak a kiszínezett kérdések.
            submitQuizBtn.classList.add("hidden");
            
            // Megmutatjuk az eredményt
            resultDiv.classList.remove("hidden");
            
            scoreText.textContent = score + " / " + total;

            if (score === 5) {
                feedbackText.textContent = "Gratulálunk! Tökéletes eredmény!";
            } else if (score >= 3) {
                feedbackText.textContent = "Nem rossz, de van még mit tanulni.";
            } else {
                feedbackText.textContent = "Ez most nem sikerült túl jól. Próbáld újra!";
            }
        });

        document.getElementById("retry-btn").addEventListener("click", () => {
            location.reload();
        });
    }
});