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
let selectedVideo= 'none';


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
    element.style.display = 'none';
    if(selection = 'video1')
    {
        video.src = videoSource1;
        video.alt = videoAlt1;
        element.style.display = 'block';
    }
    else if(selection = 'video2')
    {
        video.src = videoSource2;
        video.alt = videoAlt2;
        element.style.display = 'block';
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
    selectedVideo = 'video1';
    videoSelector(video, selectedVideo);
});

// Attaches the event listeners to the Video Menu for visibility
buttonVideo2.addEventListener('click', function()
{
    selectedVideo = 'video2';
    videoSelector(video, selectedVideo);
});