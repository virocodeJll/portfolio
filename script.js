
document.addEventListener("DOMContentLoaded", () =>{
    var type = new Typed (".type", {
        strings:["Full Stack Web Developer!", "A Freelancer!", "Mobile App Developer!", "A Graphics Designer!" ],
        typeSpeed: 90,
        backSpeed: 70,
        loop: true,
    });

    
});


var updateYear = new Date().getFullYear();
 document.getElementById("copyright").innerHTML = updateYear;


document.getElementById("menu").addEventListener("click", function(){
    document.getElementById("sidebar").classList.toggle("active");
})






var arrow = document.getElementById("tog");
arrow.classList.add("bx-toggle-right");
arrow.addEventListener("click", function () {
	document.body.classList.toggle("black");
	arrow.classList.add("bx-toggle-right");
	if (document.body.classList.contains("black")) {
		arrow.classList.remove("bx-toggle-right");
		arrow.classList.add("bx-toggle-left");
	} else {
		arrow.classList.add("bx-toggle-right");
	}
})





// FOR MY PRELOADER
    window.addEventListener("load", function() {
        let preloader = document.getElementById("webloader");
        let content = document.getElementById("content");

        setTimeout(() => {
            // HIDE THE PRELOADER
            preloader.style.display = "none";
            // SHOW MY CONTENTS
            content.style.display = "block";
        }, 2000);

    });






    

// FOR THE LOCAL STORAGE


// grabbing the ids of the inputs
const nameBox = document.getElementById("name");
const emailBox = document.getElementById("email");
const commentBox = document.getElementById("message");

// messages to display
const savedMessageName = document.getElementById("savedMessageForName");
const savedMessageEmail = document.getElementById("savedMessageForEmail");
const savedMessageText = document.getElementById("savedMessageForTextArea");

// load draft if there is any
const savedName = localStorage.getItem("name-draft");
const savedEmail = localStorage.getItem("email-draft");
const savedDraft = localStorage.getItem("comment-draft");

if (savedName && savedEmail && savedDraft) {
    nameBox.value = savedName;
    emailBox.value = savedEmail;
    commentBox.value = savedDraft;
};

// Debounce helper function
let debounceTimer;

function debounce(func, delay){
    return function(...args) {
        // clears the time set for the inputs that will be saved
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => func(...args), delay);
    };

};

function savedAsDraft(){

    localStorage.setItem("name-draft", nameBox.value);
    localStorage.setItem("email-draft", emailBox.value);
    localStorage.setItem("comment-draft", commentBox.value);

    savedMessageName.style.display = "block";
    savedMessageEmail.style.display = "block";
    savedMessageText.style.display = "block";

    console.log("saved name:", nameBox.value);
    console.log("saved email:", emailBox.value);
    console.log("saved Draft:", commentBox.value);

};

nameBox.addEventListener("input", () =>{
    // reset message
    savedMessageName.style.display = "none";

    // call debounce function

    debounce(savedAsDraft, 600)();
});

emailBox.addEventListener("input", () =>{
    // reset message
    savedMessageEmail.style.display = "none";

    // call debounce function

    debounce(savedAsDraft, 600)();
});

commentBox.addEventListener("input", () =>{
    // reset message
    savedMessageText.style.display = "none";

    // call debounce function

    debounce(savedAsDraft, 600)();
});




array.forEach(element => {
    
});





  