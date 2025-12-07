let button = document.getElementById('btn');
button.addEventListener("click", function(){
    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);
    let bgColor = `rgb(${red}, ${green}, ${blue})`;
    document.body.style.backgroundColor = bgColor;
});