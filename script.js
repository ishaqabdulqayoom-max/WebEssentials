// Photo carousel: click the arrows to change the photo

var photos = ["1.jpeg", "2.jpeg", "3.jpeg", "4.jpeg", "5.jpeg", "6.jpeg"];
var current = 0;

function changeSlide(direction) {
  current = current + direction;

  if (current >= photos.length) {
    current = 0;
  }
  if (current < 0) {
    current = photos.length - 1;
  }

  document.getElementById("carouselImage").src = photos[current];
  document.getElementById("slideCounter").textContent =
    current + 1 + " / " + photos.length;
}
