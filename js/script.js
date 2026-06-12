function formValidation()
{
    var username = document.forms["contactForm"]["name"].value;
    var email = document.forms["contactForm"]["email"].value;
    var subject = document.forms["contactForm"]["subject"].value;
    var message = document.forms["contactForm"]["message"].value;
    //checking if any form field is empty
    if(username=="")
    {
        alert("Please enter your name.");
        return false; // doesnot allow form submission
    }
    if(email=="")
    {
        alert("Please enter your email.");
        return false;
    }   
    if(subject=="")
    {
        alert("Please enter the subject.");
        return false;
    }
    if(message=="")
    {
        alert("Please enter your message.");
        return false;
    }
    alert("Form submitted successfully!");

}

   
