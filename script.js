const menubtn = document.querySelector(".menu-btn")
const closebtn = document.querySelector(".close-btn")
const headsidebar = document.querySelector(".head-sidebar")
const body = document.querySelector("body")
const header = document.querySelector(".header")

menubtn.addEventListener("click", () => {
    headsidebar.classList.add("active")

})

closebtn.addEventListener("click", () => {
    headsidebar.classList.remove("active")
})


window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("active")
    }

    else {
        header.classList.remove("active")
    }
})


let footerMail = document.querySelector("#footer-mail");
let footerBtn = document.querySelector(".footer-btn");

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

footerBtn.addEventListener("click", () => {

    let emailValue = footerMail.value.trim();

    if (emailValue === "") {

        alert("Please enter your email address");

    }
    else if (!emailPattern.test(emailValue)) {

        alert("Please enter a valid email address");

    }
    else {

        alert("Subscribed successfully!");

        footerMail.value = "";

    }

});

//

let sideMail = document.querySelector("#side-mail");
let sideBtn = document.querySelector(".side-btn");

let sideEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

sideBtn.addEventListener("click", (e) => {

    e.preventDefault();

    let emailValue = sideMail.value.trim();

    if (emailValue === "") {

        alert("Please enter your email address");
        sideMail.focus();

    }
    else if (!sideEmailPattern.test(emailValue)) {

        alert("Please enter a valid email address");
        sideMail.focus();

    }
    else {

        alert("Subscribed successfully!");

        sideMail.value = "";

    }

});

//
let errorpage = document.querySelectorAll(".errorpage")
errorpage.forEach((error) => {
    error.addEventListener("click", () => {
        window.location.href = "404.html"
    })
})


