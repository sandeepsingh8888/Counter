(()=>{
    let clicksound=new Audio("./effects/click.mp3");
    let resetSound= new Audio("./effects/reset.wav");
    let dBtn=document.querySelector("#decrement");
let iBtn=document.querySelector("#increment");
let count=document.querySelector("#count");
let reset=document.querySelector("#reset");
let c=0;
iBtn.addEventListener('click',()=>{
    clicksound.currentTime=0;
    clicksound.play();
    c++;
    count.innerText=c;
})

dBtn.addEventListener('click',()=>{
    clicksound.currentTime=0;
    clicksound.play();
    c--;
    if(c>=0){
        count.innerText=c;
    }
    else{
        c=0;
    }

} )
reset.addEventListener('click',()=>{
    resetSound.currentTime=0;
    resetSound.play();
    c=0;
    count.innerText=c;
})
})();