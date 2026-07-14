const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

const cards = document.querySelectorAll(".project-card");
cards.forEach(card => {

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(249,115,22,.12),
        #0f172a 60%)`;

    });
    card.addEventListener("mouseleave",()=>{
        card.style.background="#0f172a";
    });

});
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    if(name === "" || email === "" || message === ""){

        alert("Please fill all fields");

        return;

    }
    alert("Message sent successfully!");
    contactForm.reset();

});
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    })
    .then(() => {
        alert("Message sent successfully!");
        form.reset();
    })
    .catch((error) => {
        alert("Failed to send message.");
        console.error(error);
    });
});


const contactForm = document.getElementById("contactForm");


contactForm.addEventListener("submit", function(e){

    e.preventDefault();


    emailjs.sendForm(
        "service_Contact",
        "template_b234tuq",
        this
    )

    .then(() => {

        alert("Message sent successfully!");

        contactForm.reset();

    })

    .catch((error)=>{

        console.log(error);

        alert("Message failed!");

    });

});