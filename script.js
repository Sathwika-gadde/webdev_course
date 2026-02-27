function search() {
    let input = document.getElementById('search-bar').value.toLowerCase();
    let videos = document.getElementsByClassName('video');

    for (let i = 0; i < videos.length; i++) {
        let title = videos[i].getAttribute('data-title').toLowerCase();
        if (title.includes(input)) {
            videos[i].style.display = 'inline-block';
        } else {
            videos[i].style.display = 'none';
        }
    }
}

// Voice search functionality
function startVoiceSearch() {
    if ('webkitSpeechRecognition' in window) {
        let recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';

        recognition.onresult = function(event) {
            let searchQuery = event.results[0][0].transcript;
            document.getElementById('search-bar').value = searchQuery;
            search();
        };

        recognition.start();
    } else {
        alert("Voice search not supported in this browser.");
    }
}