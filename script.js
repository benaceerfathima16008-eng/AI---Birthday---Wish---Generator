function generateWish() {

    const name = document.getElementById("name").value.trim();
    const relationship = document.getElementById("relationship").value;
    const style = document.getElementById("style").value;

    if (name === "") {
        alert("Please enter a name!");
        return;
    }

    const wishes = {

        Cute: Happy Birthday ${name}! 🎂💖 You are a wonderful ${relationship}. May your day be filled with smiles, happiness, love and beautiful memories! Keep shining! ✨,

        Funny: Happy Birthday ${name}! 😂🎉 Another year older, but don't worry! Enjoy your special day and eat lots of cake! 🍰,

        Emotional: Happy Birthday ${name}! ❤️ You are a special ${relationship}. May your life always be filled with peace, love, success and endless happiness. Never stop believing in yourself!,

        Romantic: Happy Birthday ${name}! 💕 May your special day be filled with love, beautiful memories and endless happiness!,

        Formal: Wishing you a very Happy Birthday, ${name}! May this new year of your life bring you great success, good health and happiness. Have a wonderful celebration!
    };

    document.getElementById("wish").innerText = wishes[style];

    document.getElementById("result").style.display = "block";
}

function copyWish() {

    const wish = document.getElementById("wish").innerText;

    navigator.clipboard.writeText(wish)
        .then(() => alert("Birthday wish copied successfully! 🎉"))
        .catch(() => alert("Unable to copy the wish."));
}