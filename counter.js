let incre=document.getElementById('increment');
let display=document.getElementById('count');
let decre=document.getElementById('decrement');
let reset=document.getElementById('reset');
let low=null;
let high=null;
function takevalue(){
    low= document.getElementById('ll').value;
     high=document.getElementById('ul').value;
     display.innerText=low;
}
//reset function
reset.addEventListener('click',()=>{
    display.innerText=low;
    incre.disabled=false;
})

incre.addEventListener('click',()=>{
   let p=parseInt(display.innerText);
   if(display.classList.contains('back_color_red'))
   {
    display.classList.remove('back_color_red');
    }
    display.classList.add('back_color_green');
    increaseCounter(p,high);
})
//declaration of increment Counter function
function increaseCounter(p,high){
   if(p<high)
    {
        p++;
        display.innerText=p; 

        decre.disabled=false
   }
   else
   { 
    incre.disabled=true;
    }

}
 
decre.addEventListener('click',()=>{
   let p=parseInt(display.innerText);
   if(display.classList.contains('back_color_green'))
   {
    display.classList.remove('back_color_green');
    }
    display.classList.add('back_color_red');
   
    decreaseCounter(p,low);

})

//declaration of decreaseCounter function
function decreaseCounter(p,low){
    if(p>low)
    { 
        p--;
     display.innerText=p;
     incre.disabled=false;
    }
    else
    {
        decre.disabled=true;
    }
}
//adding keyboard events 
document.addEventListener('keydown',(e)=>{
    if(e.key==='ArrowUp')
    {
        let p=parseInt(display.innerText);
    increaseCounter(p,high);
    }
    else if(e.key==='ArrowDown')
    {
        let p=parseInt(display.innerText);
    decreaseCounter(p,low);
    }
    else if(e.key==='r') //to reset
   {
    display.innerText=0;
    incre.disabled=false;
   }
})


