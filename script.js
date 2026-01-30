let p=document.getElementById("para");
let btn=document.getElementById("btn");
let color=["red","green","blue"];

btn.addEventListener("mousedown",()=>{
    let randomIndex=Math.floor(Math.random()*color.length);
    let selectedColor=color[randomIndex];
    document.body.style.backgroundColor=selectedColor;
    p.textContent="The color is "+selectedColor;
})