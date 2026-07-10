const landing = document.getElementById("landing");
const staircase = document.getElementById("staircase");
const spotButton = document.getElementById("spotButton");

console.log(landing);
console.log(staircase);
console.log(spotButton);

spotButton.addEventListener("click", () => {

    landing.classList.remove("active");
    staircase.classList.add("active");

});