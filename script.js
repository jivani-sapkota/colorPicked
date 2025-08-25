'use strict';

const red= document.getElementById('red');
const green= document.getElementById('green');
const blue= document.getElementById('blue');
const yellow= document.getElementById('yellow');

red.addEventListener('click', ()=>{
    setTimeout(()=>{
        document.body.style.backgroundColor= "red";
    },2000);
})

green.addEventListener('click', ()=>{
    setTimeout(()=>{
        document.body.style.backgroundColor= "green";
    },2000);
})


blue.addEventListener('click', ()=>{
    setTimeout(()=>{
        document.body.style.backgroundColor= "blue";
    },2000);
})

yellow.addEventListener('click', ()=>{
    setTimeout(()=>{
        document.body.style.backgroundColor= "yellow";
    },2000);
})