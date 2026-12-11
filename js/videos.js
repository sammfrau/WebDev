/* =================================== In Videos Page ================================== */

// Accessing elements
let buttonVideoMenu= document.getElementById('buttonVideoMenu');
let areaVideoMenu = document.getElementById('areaVideoMenu');
let buttonVideo1 = document.getElementById('buttonVideo1');
let buttonVideo2 = document.getElementById('buttonVideo2');
let videoPlayer = document.getElementById('videoPlayer');

// Defining constant elements
const videoID1 = 'https://www.youtube.com/embed/H--r1sTBQ20?autoplay=0';
const videoID2 = 'https://www.youtube.com/embed/JKA65y_0iVc?autoplay=0'

// Defining elements
let videoPrevious = 'none';


// Shows or hides an area when a button is clicked
function toggleVisibility(element)
{
    if(element.style.display == 'block')
    {
        element.style.display = 'none';
    }
    else
    {
        element.style.display = 'block';
    }
}

// Shows or hides a video when a button is clicked
function videoSelector(element, selection)
{
    switch(selection)
    {
        case videoPrevious:
            element.style.display = 'none';
            videoPrevious = 'none';
            break;
        case 'video1':
            element.src = videoID1;
            element.style.display = 'block';
            videoPrevious = 'video1';
            break;
        case 'video2':
            element.src = videoID2;
            element.style.display = 'block';
            videoPrevious = 'video2';
            break;
        default:
            element.style.display = 'none';
            videoPrevious = 'none';
            break;
    }
    toggleVisibility(areaVideoMenu);
}


// Attaches the event listeners to the Video Menu for visibility
buttonVideoMenu.addEventListener('click', function()
{
    toggleVisibility(areaVideoMenu);
});

// Attaches the event listeners to the Video Menu for visibility
buttonVideo1.addEventListener('click', function()
{
    videoSelector(videoPlayer, 'video1');
});

// Attaches the event listeners to the Video Menu for visibility
buttonVideo2.addEventListener('click', function()
{
    videoSelector(videoPlayer, 'video2');
});