
$(document).ready(function(){

  // Current year
  $("#currentYear").text(new Date().getFullYear());

  // Dark mode
  $("#themeToggle").click(function(){
    $("body").toggleClass("dark");
  });

  // Mobile menu
  $("#menuToggle").click(function(){
    $("#navMenu").slideToggle();
  });

  // Smooth scrolling
  $("a[href^='#']").click(function(){
    $("html,body").animate({
      scrollTop:$($(this).attr("href")).offset().top
    },500);
  });

  // Reveal effect
  $(".reveal").css("opacity",1);

  // Contact form validation
  $("#contactForm").submit(function(e){
    e.preventDefault();
    let valid=true;

    ["fullName","email","subject","message"].forEach(function(id){
      let field=$("#"+id);
      let error=$("#"+id+"Error");

      if(field.val().trim()===""){
        error.text("This field is required");
        valid=false;
      } else {
        error.text("");
      }
    });

    if(valid){
      $("#formStatus").text("Message submitted successfully!");
      this.reset();
    }
  });

});
