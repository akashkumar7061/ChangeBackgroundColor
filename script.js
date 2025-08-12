function getRandomColor (){
    let letters = "0123456789ABCDEF";
    let color = "#";

    for(let i=0; i< 6 ;i++) {
      color = color + letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

let changeBtn = document.querySelector("button");

changeBtn.addEventListener("click", function() {
    let randomColor = getRandomColor();
    document.body.style.backgroundColor = randomColor;
});