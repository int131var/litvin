const image = document.getElementById('litvin-image');
const button = document.getElementById('litvin-button');
const audio = document.getElementById('sound')

button.addEventListener('click', function () {
    audio.currentTime = 0;
    audio.play();
    image.classList.remove('litvin'); 
    void image.offsetWidth;           
    image.classList.add('litvin');    
});
