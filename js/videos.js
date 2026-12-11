/* =================================== In Videos Page ================================== */

// Accessing elements
let buttonVideoMenu= document.getElementById('buttonVideoMenu');
let areaVideoMenu = document.getElementById('areaVideoMenu');
let buttonVideo1 = document.getElementById('buttonVideo1');
let buttonVideo2 = document.getElementById('buttonVideo2');
let video = document.getElementById('video');

// Defining elements
let videoSource1 = '/assets/videos/korokLaunch.mp4';
let videoSource2 = '/assets/videos/chaos.mp4';
let videoAlt1 = '.A Korok take off video.';
let videoAlt2 = 'A very close call.';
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
            element.src = videoSource1;
            element.alt = videoAlt1;
            element.style.display = 'block';
            videoPrevious = 'video1';
            break;
        case 'video2':
            element.src = videoSource2;
            element.alt = videoAlt2;
            element.style.display = 'block';
            videoPrevious = 'video2';
            break;
        default:
            element.style.display = 'none';
            videoPrevious = 'none';
            break;
    }
}


// Attaches the event listeners to the Video Menu for visibility
buttonVideoMenu.addEventListener('click', function()
{
    toggleVisibility(areaVideoMenu);
});

// Attaches the event listeners to the Video Menu for visibility
buttonVideo1.addEventListener('click', function()
{
    videoSelector(video, 'video1');
});

// Attaches the event listeners to the Video Menu for visibility
buttonVideo2.addEventListener('click', function()
{
    videoSelector(video, 'video2');
});