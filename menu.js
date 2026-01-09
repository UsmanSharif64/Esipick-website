document.addEventListener("DOMContentLoaded", function(){

  const hamburger = document.querySelector(".hamburger");
  const navUl = document.querySelector(".navbar ul");

  hamburger.addEventListener("click", function(){
    navUl.classList.toggle("active");
  });

});

document.addEventListener("DOMContentLoaded", function(){

  const form = document.querySelector(".contact-form form");

  if(form){
    form.addEventListener("submit", function(e){
      e.preventDefault(); // page reload stop

      alert("Message sent successfully!");

      form.reset(); // inputs clear
    });
  }

});

