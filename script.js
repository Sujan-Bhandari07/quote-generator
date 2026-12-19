const quoteElement = document.querySelector(".quote");
const authorElement = document.querySelector(".author");
const statusElement = document.querySelector(".status");
const generateButton = document.querySelector(".generate");
const tweetButton = document.querySelector(".tweet");

async function showQuote() {
    generateButton.disabled = true;
    statusElement.textContent = "Loading a quote...";
    quoteElement.textContent = "";
    authorElement.textContent = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) {
            throw new Error(`Quote request failed (${response.status})`);
        }

        const data = await response.json();
        if (typeof data.quote !== "string" || typeof data.author !== "string") {
            throw new Error("The quote service returned an unexpected response.");
        }

        quoteElement.textContent = `“${data.quote}”`;
        authorElement.textContent = data.author;
        statusElement.textContent = "";
    } catch (error) {
        statusElement.textContent = "Could not load a quote. Please try again.";
        console.error("Unable to load quote:", error);
    } finally {
        generateButton.disabled = false;
    }
}

generateButton.addEventListener("click", showQuote);
tweetButton.addEventListener("click", () => {
    const text = `${quoteElement.textContent} ${authorElement.textContent}`;
    if (quoteElement.textContent) {
        window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
            "_blank",
            "noopener,noreferrer"
        );
    }
});

showQuote();
