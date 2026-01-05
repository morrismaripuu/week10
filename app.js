const userInput = document.querySelector("#userInput");
const btnPaint = document.querySelector("#paintBtn"); 
const star = document.querySelector(".star"); 

btnPaint.addEventListener("click", () => {

    const userColor = userInput.value;  
    console.log(userColor);
    //red, yellow, orange

    if(userColor === "red" ) {
        star.style.background = userColor; 
    } else if (userColor === "yellow") { 
        star.style.background = userColor; 
    } else if (userColor === "orange") {
        star.style.background = userColor; 
    } else { 
        star.style.background = "linear-gradient(135deg, #ffe4e9, #d7c5f6)"; 
    }


    //star.style.background = "orange"; 




}); 