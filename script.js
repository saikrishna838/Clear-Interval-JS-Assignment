let counterValue = document.getElementById("counter");
let clearCount = document.getElementById("clearCount");

let counter = 0;

let counterTimer = function() {
    counter = counter + 1;
    counterValue.textContent = counter ;
};

let intervalId = setInterval(counterTimer, 1000);


clearCount.addEventListener("click", function(){
    clearInterval(intervalId);
});