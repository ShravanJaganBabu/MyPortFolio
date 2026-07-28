const btn = document.getElementById("themeBtn");

btn.onclick = () => {
    document.body.classList.toggle("dark");
};

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Form Submitted!");

});