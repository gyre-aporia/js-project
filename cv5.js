let title = document.getElementById("title");
let btn = document.getElementById("button");
btn.addEventListener("click", function() {
    title.innerText = "The text has changed";
});