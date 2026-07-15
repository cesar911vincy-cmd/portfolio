const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteBtn = document.getElementById('new-quote-btn');

async function chargerCitation() {
    try {
        quoteText.textContent = "Chargement de la citation...";
        quoteAuthor.textContent = "";
        
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();
        
        quoteText.textContent = `"${data.quote}"`;
        quoteAuthor.textContent = `- ${data.author}`;
    } catch (error) {
        quoteText.textContent = "Erreur lors de la récupération de la citation.";
        console.error("Détails:", error);
    }
}

quoteBtn.addEventListener('click', chargerCitation);
document.addEventListener('DOMContentLoaded', chargerCitation);