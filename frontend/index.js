const img = document.getElementById("image");

function refreshImage() {
    img.src = "https://your-render-url.onrender.com/image?" + new Date().getTime();
}

setInterval(refreshImage, 60000);

refreshImage();