const landing = document.getElementById("landing");
const staircase = document.getElementById("staircase");
const spotButton = document.getElementById("spotButton");

const bubble = document.getElementById("speechBubble");

const stairCouple = document.getElementById("stairCouple");

const photoDoor = document.querySelector(".photo");
const escapeDoor = document.querySelector(".escape");
const pictionaryDoor = document.querySelector(".pictionary");
const dinnerDoor = document.querySelector(".dinner");

const homeEnding = document.getElementById("homeEnding");
const endingScreen = document.getElementById("endingScreen");
const homeButton = document.getElementById("homeButton");

let currentStep = 0;

const steps = [

    // Photo Booth
    { left:110, bottom:85 },
    { left:155, bottom:120 },
    { left:200, bottom:155 },
    { left:245, bottom:190 },
    { left:290, bottom:225 },

    // Landing
    { left:340, bottom:225 },

    // Escape Room
    { left:390, bottom:260 },
    { left:435, bottom:295 },
    { left:480, bottom:330 },
    { left:525, bottom:365 },

    // Landing
    { left:575, bottom:365 },

    // Pictionary
    { left:625, bottom:400 },
    { left:670, bottom:435 },
    { left:715, bottom:470 },
    { left:760, bottom:505 },

    // Landing
    { left:810, bottom:505 },

    // Dinner
    { left:860, bottom:540 },
    { left:905, bottom:575 },
    { left:950, bottom:610 },
    { left:995, bottom:645 },

    // Home
    { left:1050, bottom:645 }

];

function resetDoors(){

    photoDoor.classList.remove("activeDoor");
    escapeDoor.classList.remove("activeDoor");
    pictionaryDoor.classList.remove("activeDoor");
    dinnerDoor.classList.remove("activeDoor");

}

// ----------------------------------
// Landing Page
// ----------------------------------

window.onload = () => {

    setTimeout(() => {

        bubble.classList.add("show");

    },1000);

    setTimeout(() => {

        const arm = document.getElementById("boyRightArm");

        if(arm){

            arm.classList.add("wave");

        }

    },1800);

};

// ----------------------------------
// Transition
// ----------------------------------

spotButton.addEventListener("click",()=>{

    landing.classList.remove("active");
    staircase.classList.add("active");

    setTimeout(()=>{

        stairCouple.style.opacity="1";

        currentStep=0;

        resetDoors();

        stairCouple.style.left=steps[0].left+"px";
        stairCouple.style.bottom=steps[0].bottom+"px";

        homeEnding.style.opacity="0";

    },700);

});

// ----------------------------------
// Stair Movement
// ----------------------------------

stairCouple.addEventListener("click",()=>{

    if(currentStep>=steps.length-1)
        return;

    currentStep++;

    stairCouple.style.left=steps[currentStep].left+"px";
    stairCouple.style.bottom=steps[currentStep].bottom+"px";

    resetDoors();

    switch(currentStep){

        case 5:

            photoDoor.classList.add("activeDoor");
            break;

        case 10:

            escapeDoor.classList.add("activeDoor");
            break;

        case 15:

            pictionaryDoor.classList.add("activeDoor");
            break;

        case 20:

            dinnerDoor.classList.add("activeDoor");

            setTimeout(()=>{

                homeEnding.style.opacity="1";

            },800);

            break;

    }

});

// ----------------------------------
// Final Ending
// ----------------------------------

homeButton.addEventListener("click",()=>{

    endingScreen.classList.add("show");

});