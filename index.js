const scriptURL ="https://script.google.com/macros/s/AKfycbysM-1aC1iP3N2bAtYKfONOAKxtn0nkEl2bTifWa_YpIyd3iH7UbWxK2RXVa1nyOZBz/exec";
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const formData = new FormData(contactForm);
    fetch(scriptURL,{method:'POST',body:formData});

    const name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message form is submitted.");

    contactForm.reset();
});

