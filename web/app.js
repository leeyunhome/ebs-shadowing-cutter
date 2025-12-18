const audioPlayer = document.getElementById('audio-player');
const scriptContainer = document.getElementById('script-container');

let scriptData = [];

// Load the script data
async function loadScript() {
    try {
        const response = await fetch('script.json');
        if (!response.ok) {
            throw new Error(`Failed to load script provided: ${response.statusText}`);
        }
        scriptData = await response.json();
        renderScript();
    } catch (error) {
        console.error('Error loading script:', error);
        scriptContainer.innerHTML = '<p class="error">스크립트 파일을 찾을 수 없습니다 (script.json).</p>';
    }
}

// Render script to DOM
function renderScript() {
    scriptContainer.innerHTML = '';
    scriptData.forEach((line, index) => {
        const p = document.createElement('p');
        p.className = 'script-line';
        p.dataset.startTime = line.start;
        p.dataset.endTime = line.end;
        p.dataset.index = index;
        p.innerText = line.text;
        
        // Click to seek
        p.addEventListener('click', () => {
            audioPlayer.currentTime = line.start;
            audioPlayer.play();
        });

        scriptContainer.appendChild(p);
    });
}

// Update active line based on playback time
function updateActiveLine() {
    const currentTime = audioPlayer.currentTime;
    const lines = document.querySelectorAll('.script-line');
    
    let activeIndex = -1;

    // Find the current active line
    // We iterate through all lines to find the one that matches the current time
    for (let i = 0; i < scriptData.length; i++) {
        const line = scriptData[i];
        if (currentTime >= line.start && currentTime < line.end) {
            activeIndex = i;
            break;
        }
    }

    lines.forEach((p, index) => {
        if (index === activeIndex) {
            if (!p.classList.contains('active')) {
                p.classList.add('active');
                scrollToActiveLine(p);
            }
        } else {
            p.classList.remove('active');
        }
    });

    // If no line is "active" (e.g. gap silence), you might want to keep the last one or do nothing.
    // For now, we strict match.
}

function scrollToActiveLine(element) {
    // Scroll the container so the active element is centered
    const containerHeight = scriptContainer.clientHeight;
    const elementTop = element.offsetTop;
    const elementHeight = element.clientHeight;
    
    scriptContainer.scrollTo({
        top: elementTop - (containerHeight / 2) + (elementHeight / 2),
        behavior: 'smooth'
    });
}

// Event Listeners
audioPlayer.addEventListener('timeupdate', updateActiveLine);
document.addEventListener('DOMContentLoaded', loadScript);
