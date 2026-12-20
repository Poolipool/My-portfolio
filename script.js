const themeBtn=document.getElementById("theme-btn");

themeBtn.addEventListener("click",function(){
    document.body.classList.toggle("dark");
});

const contactForm=document.getElementById("contact-form");
const formResult=document.getElementById("form-result");

contactForm.addEventListener("submit",function(event){
    event.preventDefault();


    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const message=document.getElementById("message").value.trim();


    if(name===""||email===""||message===""){
        formResult.textContent="please fill all fields!";
        formResult.style.color="red";
        return;
    }

    formResult.textContent=`thanks,${name}!Your message has been sent.`;
    formResult.style.color="#2ecc71";

    contactForm.reset();
});
