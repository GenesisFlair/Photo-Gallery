/* Name this external file gallery.js */

let originalText = "";
let originalBackground = "";

function upDate(previewPic) {
  console.log("upDate event triggered by: " + previewPic.alt);

  const imageDiv = document.getElementById("image");
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("unDo event triggered");

  const imageDiv = document.getElementById("image");
  imageDiv.innerHTML = originalText;
  imageDiv.style.backgroundImage = originalBackground;
}

function addTabFocus() {
  console.log("Page loaded. Adding tabindex attributes to gallery images.");

  const imageDiv = document.getElementById("image");
  originalText = imageDiv.innerHTML;
  originalBackground = imageDiv.style.backgroundImage;

  const galleryImages = document.querySelectorAll(".preview");

  for (let i = 0; i < galleryImages.length; i++) {
    galleryImages[i].setAttribute("tabindex", "0");
    console.log("tabindex added to image " + (i + 1));
  }
}
