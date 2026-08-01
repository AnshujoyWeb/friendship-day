// --- 1. CONTINUOUS EMOJI RAIN ANIMATION ---
const emojiList = ['🧸', '⭐', '💖', '💙', '✨', '💫', '🌸', '🎀', '🦋'];
const emojiContainer = document.getElementById('emojiContainer');

function createRisingEmoji() {
    const emojiEl = document.createElement('div');
    emojiEl.classList.add('emoji');
    
    emojiEl.innerText = emojiList[Math.floor(Math.random() * emojiList.length)];
    emojiEl.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.random() * 20 + 16;
    emojiEl.style.fontSize = size + 'px';

    const duration = Math.random() * 5 + 5;
    emojiEl.style.animationDuration = duration + 's';

    emojiContainer.appendChild(emojiEl);

    setTimeout(() => { 
        emojiEl.remove(); 
    }, duration * 1000);
}

// Spawn emojis regularly
setInterval(createRisingEmoji, 300);
for (let i = 0; i < 12; i++) { 
    setTimeout(createRisingEmoji, i * 200); 
}

// --- 2. NAVIGATION AND PAGE SWITCHING ---
function handleGenerate(event) {
    event.preventDefault();

    const yourName = document.getElementById('yourName').value.trim() || 'shivani';
    const friendName = document.getElementById('friendName').value.trim() || 'payal';

    document.getElementById('displayFriendName').innerText = friendName;
    document.getElementById('displayYourName').innerText = yourName;
    document.getElementById('quoteFriendName').innerText = friendName;

    document.getElementById('formCard').style.display = 'none';
    document.getElementById('surpriseCard').style.display = 'block';

    triggerConfetti();
}

function showForm() {
    document.getElementById('surpriseCard').style.display = 'none';
    document.getElementById('scrapbookModal').style.display = 'none';
    document.getElementById('formCard').style.display = 'block';
}

function openScrapbookModal() {
    document.getElementById('scrapbookModal').style.display = 'flex';
    triggerConfetti();
}

function closeScrapbookModal() {
    document.getElementById('scrapbookModal').style.display = 'none';
}

function triggerConfetti() {
    confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// --- 3. DOWNLOAD FUNCTIONALITY ---
function downloadElement(elementId) {
    const element = document.getElementById(elementId);
    
    html2canvas(element, {
        scale: 2, // High resolution output
        useCORS: true,
        backgroundColor: null
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'Friendship_Day_Card.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

// --- 4. SHARE & COPY UTILITIES ---
function copyMessage() {
    const text = `Dear ${document.getElementById('displayFriendName').innerText},\nThank you for being an amazing friend. Wishing you endless happiness!\nHappy Friendship Day! 💙\n— ${document.getElementById('displayYourName').innerText}`;
    navigator.clipboard.writeText(text);
    alert('Message copied to clipboard!');
}

function shareCard() {
    if (navigator.share) {
        navigator.share({
            title: 'Happy Friendship Day!',
            text: 'Check out this Friendship Day card!',
            url: window.location.href
        });
    } else {
        copyMessage();
    }
}