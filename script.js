function showAlbums() {
  document.getElementById("gallery-section").style.display = "none";
  document.getElementById("albums-section").style.display = "block";
}
document.getElementById("showAlbumsBtn").addEventListener("click", function () {
    document.getElementById("gallery").style.display = "none";
    document.getElementById("albums").style.display = "block";
});

document.getElementById("backHomeBtn").addEventListener("click", function () {
    document.getElementById("albums").style.display = "none";
    document.getElementById("gallery").style.display = "block";
});
 
    