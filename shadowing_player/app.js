document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('audio-player');
    const scriptBox = document.getElementById('script-box');
    let scriptData = [];

    // Load Script Data
    fetch('script.json')
        .then(response => response.json())
        .then(data => {
            scriptData = data;
            renderScript();
        })
        .catch(error => console.error('Error loading script:', error));

    function renderScript() {
        scriptBox.innerHTML = '';
        scriptData.forEach((line, index) => {
            const div = document.createElement('div');
            div.classList.add('line-item');
            div.dataset.index = index;
            div.dataset.time = line.time;
            div.dataset.actor = line.actor;

            const actorSpan = document.createElement('span');
            actorSpan.classList.add('actor');
            actorSpan.textContent = line.actor;

            const textP = document.createElement('p');
            textP.classList.add('text');
            textP.textContent = line.text;

            div.appendChild(actorSpan);
            div.appendChild(textP);

            // Click to seek
            div.addEventListener('click', () => {
                audioPlayer.currentTime = line.time;
                audioPlayer.play();
                updateHighlight(index);
            });

            scriptBox.appendChild(div);
        });
    }

    // Update Highlight on Time Update
    audioPlayer.addEventListener('timeupdate', () => {
        const currentTime = audioPlayer.currentTime;
        let activeIndex = -1;

        // Find the active line (current time >= line time)
        // We iterate backwards or just find the last one that matches
        for (let i = 0; i < scriptData.length; i++) {
            if (currentTime >= scriptData[i].time) {
                activeIndex = i;
            } else {
                break; // Because time is sorted
            }
        }

        if (activeIndex !== -1) {
            updateHighlight(activeIndex);
        }
    });

    let lastActiveIndex = -1;

    function updateHighlight(index) {
        if (lastActiveIndex === index) return;

        // Remove active class from all
        const items = document.querySelectorAll('.line-item');
        items.forEach(item => item.classList.remove('active'));

        // Add active class to current
        if (items[index]) {
            items[index].classList.add('active');

            // Auto Scroll active element into view
            items[index].scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }

        lastActiveIndex = index;
    }

    // Drag & Drop Handling
    const dropZone = document.getElementById('drop-zone');
    const container = document.querySelector('.container');

    // Prevent default behaviors for the whole window
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Show drop zone when dragging over container
    ['dragenter', 'dragover'].forEach(eventName => {
        container.addEventListener(eventName, () => dropZone.classList.add('active'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('active'), false);
    });

    dropZone.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;

        handleFiles(files);
    }

    function handleFiles(files) {
        ([...files]).forEach(file => {
            if (file.type.startsWith('audio/')) {
                loadAudioFile(file);
            } else if (file.type === 'application/json' || file.name.endsWith('.json')) {
                loadScriptFile(file);
            }
        });
    }

    function loadAudioFile(file) {
        const url = URL.createObjectURL(file);
        audioPlayer.src = url;
        audioPlayer.play();
        console.log('Loaded audio:', file.name);
    }

    function loadScriptFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const json = JSON.parse(e.target.result);
                scriptData = json;
                renderScript();
                console.log('Loaded script:', file.name);
            } catch (err) {
                console.error('Error parsing JSON:', err);
                alert('Invalid JSON file');
            }
        };
        reader.readAsText(file);
    }
});
