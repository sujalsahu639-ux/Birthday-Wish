function showLetter(){

document.getElementById("letter").style.display="block";

for(let i=0;i<60;i++){

let confetti=document.createElement("div");

confetti.innerHTML="🎉";

confetti.className="confetti";

confetti.style.left=Math.random()*100+"vw";

confetti.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(confetti);

setTimeout(()=>{
confetti.remove();
},5000);

}

}