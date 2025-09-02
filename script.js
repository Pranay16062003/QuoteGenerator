// Predefined quotes
const predefinedQuotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "Everything you can imagine is real.",
        author: "Pablo Picasso"
    },
    {
        text: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "The only limit to our realization of tomorrow will be our doubts of today.",
        author: "Franklin D. Roosevelt"
    }
];

// DOM Elements
const quoteText = document.getElementById('quote-text');
const authorText = document.getElementById('author-text');
const newQuoteBtn = document.getElementById('new-quote');
const shareQuoteBtn = document.getElementById('share-quote');
const sourceToggle = document.getElementById('source-toggle');
const sourceLabel = document.getElementById('source-label');

// State
let isUsingAPI = true;

// Functions
async function getQuoteFromAPI() {
    try {
        const response = await fetch('https://api.quotable.io/random');
        const data = await response.json();
        return {
            text: data.content,
            author: data.author
        };
    } catch (error) {
        console.error('Error fetching quote:', error);
        return getRandomPredefinedQuote();
    }
}

function getRandomPredefinedQuote() {
    const randomIndex = Math.floor(Math.random() * predefinedQuotes.length);
    return predefinedQuotes[randomIndex];
}

async function updateQuote() {
    // Add fade out effect
    quoteText.style.opacity = '0';
    authorText.style.opacity = '0';

    // Wait for fade out
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get new quote
    const quote = isUsingAPI ? await getQuoteFromAPI() : getRandomPredefinedQuote();
    
    // Update content
    quoteText.textContent = quote.text;
    authorText.textContent = `- ${quote.author}`;

    // Add fade in effect
    quoteText.style.opacity = '1';
    authorText.style.opacity = '1';
}

function shareQuote() {
    const text = `${quoteText.textContent} - ${authorText.textContent}`;
    if (navigator.share) {
        navigator.share({
            title: 'Random Quote',
            text: text
        }).catch(console.error);
    } else {
        // Fallback to clipboard
        navigator.clipboard.writeText(text)
            .then(() => alert('Quote copied to clipboard!'))
            .catch(err => console.error('Failed to copy:', err));
    }
}

// Event Listeners
newQuoteBtn.addEventListener('click', updateQuote);
shareQuoteBtn.addEventListener('click', shareQuote);

sourceToggle.addEventListener('change', (e) => {
    isUsingAPI = e.target.checked;
    sourceLabel.textContent = isUsingAPI ? 'Using API' : 'Using Predefined';
    updateQuote();
});

// Initial quote
updateQuote(); 