const button = document.getElementById("animateBtn");

// Load sound effects
const fizzSound = new Audio("/static/fizz.mp3");
const buzzSound = new Audio("/static/buzz.mp3");

fizzSound.volume = 0.7;
buzzSound.volume = 0.7;

button.addEventListener("click", () => {

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        setTimeout(() => {

            card.classList.remove("animate");
            void card.offsetWidth;
            card.classList.add("animate");

            // Get the number from the card
            const number = parseInt(card.textContent);

            if (number % 15 === 0) {
                fizzSound.currentTime = 0;
                buzzSound.currentTime = 0;

                fizzSound.play();

                // Play Buzz slightly after Fizz
                setTimeout(() => {
                    buzzSound.play();
                }, 150);

            } else if (number % 3 === 0) {

                fizzSound.currentTime = 0;
                fizzSound.play();

            } else if (number % 5 === 0) {

                buzzSound.currentTime = 0;
                buzzSound.play();

            }

        }, index * 120);

    });

});