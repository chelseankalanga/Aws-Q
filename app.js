const memories = [
    {
        folder: 'first Date',
        date: '21 Aug 2025',
        message: 'The first time I held your hand, I knew you were my forever.',
        files: ['WhatsApp Image 2026-02-20 at 19.53.42.jpeg', 'WhatsApp Video 2026-02-20 at 19.55.06.mp4', 'WhatsApp Video 2026-02-20 at 19.55.15.mp4', 'WhatsApp Video 2026-02-20 at 19.55.42.mp4']
    },
    {
        folder: 'second date',
        date: '18 Sep 2025',
        message: 'The day we laughed till our cheeks hurt — I\'ll never forget this one!',
        files: ['WhatsApp Image 2026-02-20 at 20.19.23 (1).jpeg', 'WhatsApp Image 2026-02-20 at 20.19.23.jpeg', 'WhatsApp Video 2026-02-20 at 20.19.40.mp4']
    },
    {
        folder: 'third date',
        date: '4 Oct 2025',
        message: 'Our little adventure together — my heart still skips thinking about it.',
        files: ['WhatsApp Image 2026-02-20 at 20.22.59 (1).jpeg', 'WhatsApp Image 2026-02-20 at 20.22.59.jpeg', 'WhatsApp Image 2026-02-20 at 20.23.00 (1).jpeg', 'WhatsApp Image 2026-02-20 at 20.23.00 (2).jpeg', 'WhatsApp Image 2026-02-20 at 20.23.00.jpeg', 'WhatsApp Video 2026-02-20 at 20.25.37.mp4']
    },
    {
        folder: 'fourth date',
        date: '13 Nov 2025',
        message: 'Every moment with you feels like a beautiful dream.',
        files: ['WhatsApp Image 2026-02-20 at 21.08.43.jpeg', 'WhatsApp Image 2026-02-20 at 21.08.47.jpeg', 'WhatsApp Image 2026-02-20 at 21.08.50.jpeg', 'WhatsApp Video 2026-02-20 at 21.13.34.mp4', 'WhatsApp Video 2026-02-20 at 21.13.39.mp4']
    },
    {
        folder: 'fifth date',
        date: '8 Feb 2026',
        message: 'This day reminded me why I fell in love with you.',
        files: ['WhatsApp Image 2026-02-20 at 22.22.47.jpeg', 'WhatsApp Image 2026-02-20 at 22.23.03.jpeg', 'WhatsApp Image 2026-02-20 at 22.28.31.jpeg']
    },
    {
        folder: 'sixth date',
        date: '14 Feb 2026',
        message: 'My favorite place is wherever you are.',
        files: ['WhatsApp Image 2026-02-20 at 22.12.25 (1).jpeg', 'WhatsApp Image 2026-02-20 at 22.12.25 (2).jpeg', 'WhatsApp Image 2026-02-20 at 22.12.25.jpeg', 'WhatsApp Image 2026-02-20 at 22.12.26 (1).jpeg', 'WhatsApp Image 2026-02-20 at 22.12.26 (2).jpeg', 'WhatsApp Image 2026-02-20 at 22.12.26 (3).jpeg', 'WhatsApp Image 2026-02-20 at 22.12.26.jpeg', 'WhatsApp Video 2026-02-20 at 20.25.37 (1).mp4', 'WhatsApp Video 2026-02-20 at 22.13.10.mp4']
    },
    {
        folder: 'seventh date',
        date: '15 Feb 2026',
        message: 'The way you smiled that day — I\'m still not over it.',
        files: ['WhatsApp Image 2026-02-20 at 22.34.43.jpeg', 'WhatsApp Image 2026-02-20 at 22.34.44.jpeg', 'WhatsApp Image 2026-02-20 at 22.34.46 (1).jpeg', 'WhatsApp Image 2026-02-20 at 22.34.46.jpeg', 'WhatsApp Image 2026-02-20 at 22.35.28.jpeg']
    }
];

const reasons = [
    "Because you calm my anxiety",
    "Because you make me laugh",
    "Because you choose me everyday",
    "Because you are so patient with me",
    "Because you love me"
];

const letters = [
    {
        title: "When you feel sad",
        message: "My love, I hate seeing you sad. Remember that this feeling is temporary, but my love for you is forever. You're stronger than you think, braver than you believe, and more loved than you know. Cry if you need to, but know that I'm here to wipe every tear. Better days are coming, and I'll be right beside you. I'm always here for you. 🥺💕"
    },
    {
        title: "When you miss me",
        message: "Hey baby, I miss you too. Close your eyes and remember our last hug. Feel my arms around you? I'm always with you, even when we're apart. Look at our photos, read our messages, and know that I'm thinking about you right now. Distance means nothing when someone means everything. I love you so much. 💕"
    },
    {
        title: "When we disagree",
        message: "I know we're upset right now, but I need you to know something - no argument will ever make me love you less. We're human, we mess up, we say things we don't mean. But at the end of the day, you're still my person. Let's talk it out, understand each other, and come back stronger. I choose us, always. ❤️"
    },
    {
        title: "When you feel insecure",
        message: "Listen to me carefully - you are enough. You are more than enough. You're everything I've ever wanted and more than I deserve. Your flaws? They make you real. Your struggles? They make you strong. Stop doubting yourself. I chose you, I choose you, I will always choose you. You're perfect for me. 💕"
    },
    {
        title: "When you can't sleep",
        message: "Can't sleep, baby? Close your eyes and imagine we're together. Feel my hand holding yours, hear my heartbeat, feel my breath. Count our memories instead of sheep. Remember our first date, our first kiss, all our laughs. Dream of our future. And know that I'm probably awake thinking about you too. Sweet dreams, my love. 🌙💕"
    }
];

const startDate = new Date('2025-05-22');
const anniversaryDate = new Date('2026-05-22');

window.showSection = function(section) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById('home').style.display = 'none';
    document.getElementById('memories').style.display = 'none';
    document.getElementById(section).style.display = 'block';
    document.getElementById('backBtn').style.display = 'block';
    if (section === 'counter') updateCounter();
}

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const months = Math.floor(days / 30.44);
    
    const annivDiff = anniversaryDate - now;
    const daysUntilAnniv = Math.floor(annivDiff / (1000 * 60 * 60 * 24));
    
    document.getElementById('days').textContent = days;
    document.getElementById('months').textContent = months;
    document.getElementById('anniversary').textContent = daysUntilAnniv;
}

window.showReason = function() {
    const random = reasons[Math.floor(Math.random() * reasons.length)];
    document.getElementById('reason-text').textContent = random;
}

window.openLetter = function(index) {
    const letter = letters[index];
    document.getElementById('modal-body').innerHTML = `
        <h3 style="color: #d4a5a5; margin-bottom: 20px;">${letter.title}</h3>
        <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-primary);">${letter.message}</p>
    `;
    document.getElementById('modal').style.display = 'block';
}

window.closeModal = function() {
    document.getElementById('modal').style.display = 'none';
}

function displayMemories() {
    const timeline = document.getElementById('timeline');
    if (timeline.children.length > 0) return;
    
    memories.forEach((memory, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        
        const firstImage = memory.files.find(f => f.endsWith('.jpeg'));
        const preview = firstImage ? `${memory.folder}/${firstImage}` : '';
        
        card.innerHTML = `
            <div class="memory-date">${memory.date}</div>
            ${preview ? `<img src="${preview}" class="memory-preview" alt="Memory">` : '<div class="memory-preview" style="background: linear-gradient(135deg, #ffeef8, #ffe8e8); display: flex; align-items: center; justify-content: center; font-size: 3rem;">❤️</div>'}
            <div class="memory-message">${memory.message}</div>
        `;
        
        card.onclick = () => openMemory(index);
        timeline.appendChild(card);
    });
}

function openMemory(index) {
    const memory = memories[index];
    const captions = [
        "This moment captured my heart in ways words can't describe.",
        "Looking at this takes me right back to that perfect day.",
        "Every time I see this, I fall for you all over again.",
        "This is the kind of memory that makes life beautiful.",
        "I could relive this moment a thousand times and never get tired of it."
    ];
    
    const gallery = memory.files.map((file, idx) => {
        const path = `${memory.folder}/${file}`;
        const caption = captions[idx % captions.length];
        
        if (file.endsWith('.mp4')) {
            return `<div class="media-item"><video src="${path}" controls></video><p class="caption">${caption}</p></div>`;
        }
        return `<div class="media-item"><img src="${path}" alt="Memory"><p class="caption">${caption}</p></div>`;
    }).join('');
    
    document.getElementById('modal-body').innerHTML = `
        <h3 style="color: #d4a5a5; margin-bottom: 10px;">${memory.date}</h3>
        <p style="font-size: 1.1rem; font-style: italic; color: var(--text-primary); margin-bottom: 20px;">${memory.message}</p>
        <div class="gallery">${gallery}</div>
    `;
    
    document.getElementById('modal').style.display = 'block';
}

window.unlockVault = function() {
    const password = document.getElementById('vault-password').value;
    if (password === 'ourlove' || password === 'forever') {
        document.getElementById('vault-locked').style.display = 'none';
        document.getElementById('vault-unlocked').style.display = 'block';
    } else {
        alert('Wrong password! Try again 💕');
    }
}

window.showMemories = function() {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById('home').style.display = 'none';
    document.getElementById('memories').style.display = 'block';
    document.getElementById('backBtn').style.display = 'block';
    displayMemories();
}

setInterval(updateCounter, 60000);

window.goHome = function() {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById('memories').style.display = 'none';
    document.getElementById('home').style.display = 'flex';
    document.getElementById('backBtn').style.display = 'none';
}
