const gameContainer = document.querySelector(".container")
const userResult = document.querySelector(".user_result img")
const cpuResult = document.querySelector(".cpu_result img")
const result = document.querySelector(".result")
const optionImages = document.querySelectorAll(".option_image");

optionImages.forEach((image,index) => {
image.addEventListener("click" , (e) => {
    image.classList.add("active");

    userResult.src = cpuResult.src = "Assets/rock.png";
    result.textContent = "Wait..."


    optionImages.forEach((image2, index2) => {

        index !== index2 && image2.classList.remove("active");
    });

    gameContainer.classList.add("start")


    let time = setTimeout(() =>{

        gameContainer.classList.remove("start")
        let imageSrc = e.target.querySelector("img").src;
    userResult.src = imageSrc;

    let randomNumber = Math.floor(Math.random() * 3);

    let cpuImages = ["Assets/rock.png" , "Assets/paper.png" , "Assets/scissors.png"];

    cpuResult.src = cpuImages[randomNumber];

    let cpuValue = ["R" , "P" , "S"][randomNumber];

    let userValue = ["R", "P" , "S"][index];

    let outcomes = {
        RR : "Draw",
        RP : "Computer",
        RS : "You",
        PP : "Draw",
        PR : "You",
        PS : "Computer",
        SS : "Draw",
        SR : "You",
        SP : "Computer",
    };

    let outcomeValue = outcomes[userValue + cpuValue];

    result.textContent = userValue === cpuValue ? "Match Draw" : `${outcomeValue} Won!!`
;

    }, 2500)

});


});