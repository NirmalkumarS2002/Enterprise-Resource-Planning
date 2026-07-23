//errorpage

let errorpage = document.querySelectorAll(".errorpage");

errorpage.forEach((error) => {

    error.addEventListener("click", () => {

        window.location.href = "404.html";

    });

});

let contactForm = document.querySelector("#contactForm");

let cname = document.querySelector("#cname");
let company = document.querySelector("#company");
let cemail = document.querySelector("#cemail");
let cphone = document.querySelector("#cphone");
let cmessage = document.querySelector("#cmessage");


// Name - letters and spaces only
cname.addEventListener("input", () => {

    cname.value = cname.value.replace(/[^A-Za-z\s]/g, "");

});


// Phone - numbers only
cphone.addEventListener("input", () => {

    cphone.value = cphone.value.replace(/[^0-9]/g, "");

});


// Form Submit
contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let phonePattern = /^[0-9]{10}$/;


    if (cname.value.trim() === "") {

        alert("Please enter your name");
        cname.focus();

    }

    else if (company.value.trim() === "") {

        alert("Please enter your company name");
        company.focus();

    }

    else if (cemail.value.trim() === "") {

        alert("Please enter your email address");
        cemail.focus();

    }

    else if (!emailPattern.test(cemail.value.trim())) {

        alert("Please enter a valid email address");
        cemail.focus();

    }

    else if (cphone.value.trim() === "") {

        alert("Please enter your phone number");
        cphone.focus();

    }

    else if (!phonePattern.test(cphone.value.trim())) {

        alert("Please enter a valid 10 digit phone number");
        cphone.focus();

    }

    else if (cmessage.value.trim() === "") {

        alert("Please enter your requirement");
        cmessage.focus();

    }

    else {

        alert("Your request submitted successfully!");

        contactForm.reset();

    }

});