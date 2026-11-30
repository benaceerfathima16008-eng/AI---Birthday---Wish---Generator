const wishForm = document.getElementById("wishForm");
const generateBtn = document.getElementById("generateBtn");
const loading = document.getElementById("loading");
const resultSection = document.getElementById("resultSection");
const result = document.getElementById("result");
const error = document.getElementById("error");
const copyBtn = document.getElementById("copyBtn");

wishForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const relationship = document.getElementById("relationship").value;
    const feelings = document.getElementById("feelings").value.trim();
    const style = document.getElementById("style").value;

    error.textContent = "";
    resultSection.hidden = true;

    if (!name || !relationship || !feelings) {
        error.textContent = "Please fill in all required fields.";
        return;
    }

    generateBtn.disabled = true;
    loading.hidden = false;

    try {
        const response = await fetch("/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                relationship,
                feelings,
                style
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to generate your wish.");
        }

        result.textContent = data.wish;
        resultSection.hidden = false;

    } catch (err) {
        error.textContent = err.message;
    } finally {
        loading.hidden = true;
        generateBtn.disabled = false;
    }
});

copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(result.textContent);
        copyBtn.textContent = "Copied! ❤️";

        setTimeout(() => {
            copyBtn.textContent = "Copy Wish 📋";
        }, 2000);

    } catch {
        error.textContent = "Unable to copy. Please copy the wish manually.";
    }
});
