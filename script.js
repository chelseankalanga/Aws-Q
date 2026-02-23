let memories = JSON.parse(localStorage.getItem('memories')) || [];

const romanticMessages = [
    "The first time I held your hand, I knew you were my forever.",
    "Our little picnic under the stars — my heart still skips thinking about it.",
    "The day we laughed till our cheeks hurt — I'll never forget this one!",
    "Every moment with you feels like a beautiful dream.",
    "This day reminded me why I fell in love with you.",
    "You made this day unforgettable, just like every day with you.",
    "My favorite place is wherever you are.",
    "This memory lives rent-free in my heart forever.",
    "The way you smiled that day — I'm still not over it.",
    "Time stops when I'm with you, and this proves it."
];

function scrollToMemories() {
    document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
}

function openAddMemoryModal() {
    document.getElementById('addMemoryModal').style.display = 'block';
}

function closeAddMemoryModal() {
    document.getElementById('addMemoryModal').style.display = 'none';
    document.getElementById('memoryForm').reset();
}

function closeViewMemoryModal() {
    document.getElementById('viewMemoryModal').style.display = 'none';
}

document.getElementById('memoryForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const date = document.getElementById('memoryDate').value;
    const message = document.getElementById('memoryMessage').value;
    const files = document.getElementById('memoryPhotos').files;
    
    const photos = [];
    let filesProcessed = 0;
    
    if (files.length === 0) {
        saveMemory(date, message, []);
        return;
    }
    
    for (let file of files) {
        const reader = new FileReader();
        reader.onload = function(e) {
            photos.push(e.target.result);
            filesProcessed++;
            
            if (filesProcessed === files.length) {
                saveMemory(date, message, photos);
            }
        };
        reader.readAsDataURL(file);
    }
});

function saveMemory(date, message, photos) {
    const memory = {
        id: Date.now(),
        date: date,
        message: message,
        photos: photos
    };
    
    memories.push(memory);
    memories.sort((a, b) => new Date(b.date) - new Date(a.date));
    localStorage.setItem('memories', JSON.stringify(memories));
    
    closeAddMemoryModal();
    displayMemories();
}

function displayMemories() {
    const container = document.getElementById('memories-container');
    container.innerHTML = '';
    
    memories.forEach(memory => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.onclick = () => viewMemory(memory.id);
        
        const dateObj = new Date(memory.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
        
        const previewImg = memory.photos.length > 0 
            ? `<img src="${memory.photos[0]}" alt="Memory" class="memory-preview">`
            : '<div class="memory-preview" style="background: linear-gradient(135deg, #ffeef8, #ffe8e8); display: flex; align-items: center; justify-content: center; font-size: 3rem;">❤️</div>';
        
        card.innerHTML = `
            <div class="memory-date">${formattedDate}</div>
            ${previewImg}
            <div class="memory-message">${memory.message}</div>
        `;
        
        container.appendChild(card);
    });
}

function viewMemory(id) {
    const memory = memories.find(m => m.id === id);
    if (!memory) return;
    
    const dateObj = new Date(memory.date);
    const formattedDate = dateObj.toLocaleDateString('en-US', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    
    const photosHtml = memory.photos.length > 0
        ? `<div class="memory-photos">
            ${memory.photos.map(photo => `<img src="${photo}" alt="Memory photo">`).join('')}
           </div>`
        : '';
    
    document.getElementById('memoryDetails').innerHTML = `
        <h3 style="color: #d4a5a5; margin-bottom: 10px;">${formattedDate}</h3>
        ${photosHtml}
        <p style="font-size: 1.1rem; font-style: italic; color: #5a4a42; line-height: 1.6;">${memory.message}</p>
    `;
    
    document.getElementById('viewMemoryModal').style.display = 'block';
}

window.onclick = function(event) {
    const addModal = document.getElementById('addMemoryModal');
    const viewModal = document.getElementById('viewMemoryModal');
    if (event.target === addModal) {
        closeAddMemoryModal();
    }
    if (event.target === viewModal) {
        closeViewMemoryModal();
    }
}

displayMemories();
