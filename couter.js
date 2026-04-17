let welcome=document.getElementById("welcome");
let display=document.getElementById('display');
let inc=document.getElementById('inc');
let dec=document.getElementById('dec');
let disdiv=document.getElementById('disdiv');
let save = document.getElementById('save');
let savep=document.getElementById('savep');
let count=0;
inc.addEventListener('click',function(e){
    if(count<100){
    e.preventDefault();
    count++;
    display.textContent=count;  
    console.log(display);}
    else{count=100;}

})
dec.addEventListener('click',function(e){
    if (count<=0){count=0}
    else{
    e.preventDefault();
    count--;

    display.textContent=count;

    console.log(display);}

})
save.addEventListener('click',function(e){
    e.preventDefault();
   
     let history=JSON.parse(localStorage.getItem('history'))||[];
history.push(count);
   localStorage.setItem('history',JSON.stringify(history));
   let arr=JSON.parse(localStorage.getItem('history'));
   
   let savepin= "previous value : " +arr.slice(-3).map(value=>value+" - ").join(" ");
   savep.textContent=savepin;
   count=0;
   display.textContent=count;


})
