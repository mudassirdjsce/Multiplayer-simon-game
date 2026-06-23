let body=document.querySelector('body');
let head=document.querySelector(".game h4");
let start=document.querySelector(".start button");


let orihead=head.innerText;
let curr="";
let level=0;
let count=0;
let flag=false;
let player=0;


let arr;

let input=document.querySelector('input');
input.addEventListener("keydown",()=>{
    if(event.key=='Enter') addPlayers();
})

let add=document.querySelector('#add');

add.addEventListener("click",()=>{
    addPlayers();
})

function addPlayers(){
    let para=document.createElement('p');
    let score=document.createElement('h4');
    para.innerText=input.value;
    score.innerText=0;
    let li=document.createElement('li');
    li.appendChild(para);
    li.appendChild(score);
    let ul=document.querySelector('#list');
    ul.appendChild(li);
    input.value="";
}



start.addEventListener("click",()=>{
    arr=document.querySelectorAll("li h4");
    console.log(arr);
    if(!flag){
    arr[player].parentElement.style.boxShadow="2px 2px 10px black";
    flag=true;
    updateLevel(level);
    curr+=guessNext();
    
    }
});

let boxes=document.querySelectorAll('.box');

for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener("click",()=>{
        if(flag){
            borderShadow(boxes[i]);
            if(curr[count]==String(i+1)){
                count++;
                if(count==level){
                    updateLevel(level);
                    setTimeout(()=>{
                        curr+=guessNext();
                    },700);
                    count=0;
                }
                
                
            }else{
                resetGame();
            }
        }
    });
}


function resetGame(){
    head.innerText=`Game Over!\n Your score:${level-1}`;
    arr[player].parentElement.style.boxShadow="none";
    arr[player].innerText=level-1;
    player++;
    if(player==arr.length) Winner();
    body.style.backgroundColor="red";
    curr="";
    count=0;
    flag=false;
    level=0;
    setTimeout(()=>{
        head.innerText=orihead;
        body.style.backgroundColor="white";
    },2000);
}


function updateLevel(l){
    level+=1;
    head.innerText=`Level ${level}`;
}

function guessNext(){
    let n=Math.floor(Math.random()*4)+1;
    switch(n){
        case 1:blink(one);
        break;
        case 2:blink(two);
        break;
        case 3:blink(three);
        break;
        case 4:blink(four);
        break;
        
    }
    return n;
}

function blink(element){
    
    const computedStyle = window.getComputedStyle(element);
    const originalColor = computedStyle.backgroundColor;

    element.style.backgroundColor="white";
    setTimeout(()=>{
        element.style.backgroundColor=originalColor;
    },500);
}

function borderShadow(element){
    element.style.boxShadow="10px 10px 10px black";
    setTimeout(()=>{
        element.style.boxShadow="none";
    },300);
}

function Winner(){
    let max=arr[0];
    for(let p of arr){
        if((Number)(p.innerText)>(Number)(max.innerText)){
            max=p;
        }
    }
    let winner=document.querySelector('.winner');
       winner.style.display="block";
       let name=document.querySelector('#name');
        let score=document.querySelector('#score');
        name.innerText=max.previousElementSibling.innerText;
        score.innerText=max.innerText;
       setTimeout(()=>{
        winner.style.display="none";
       },2000);
       
       player=0;
         
}
