const questions=[
    {
     question:"Capital of india?",
     options:["Delhi","Mumbai","chennai","Hyderabad"],
     correctAnswer:"Delhi"
    },
    {
        question:"largest animal?",
        options:["Tiger","Lion","Blue whale","Elephant"],
        correctAnswer:"Blue whale"
       },
       {
        question:"  which planet is know as the red planet?",
        options:["Earth","Mars","Jupiter","Venus"],
        correctAnswer:"Mars"
       }

];


let h3=document.querySelector("h3");
h3.innerText="Test your knowledge";
let scoretext=document.querySelector(".score");
let btns=document.querySelectorAll(".btn");


let btn1=document.querySelector(".btn1");
let btn2=document.querySelector(".btn2");
let btn3=document.querySelector(".btn3");
let btn4=document.querySelector(".btn4");
let nextbtn=document.querySelector(".next-btn");
nextbtn.style.display="none";


      btn1.style.display="none";
        btn2.style.display="none";
        btn3.style.display="none";
        btn4.style.display="none";
     

let start=document.querySelector(".start-btn");
start.addEventListener("click",function(){
   currentquestion=0;
   score=0;
   scoretext.innerText="";

   btn1.style.display="block";
        btn2.style.display="block";
        btn3.style.display="block";
        btn4.style.display="block";



   showquestion(currentquestion);
   start.style.display="none";  

} )
        

let currentquestion=0;
let score=0;

btn1.addEventListener("click", function(){
   nextbtn.style.display="block";
   btn2.disabled=true;
        btn3.disabled=true;
        btn4.disabled=true;
     if(btn1.innerText===questions[currentquestion].correctAnswer)
     {
        score++;
        btn1.style.background="green";
       
     }

     else{
        console.log("wrong answer");
    
     }
   }); 

btn2.addEventListener("click", function(){
   nextbtn.style.display="block";
   btn1.disabled=true;
        btn3.disabled=true;
        btn4.disabled=true;

    if(btn2.innerText===questions[currentquestion].correctAnswer)
    {
       score++;
       btn2.style.background="green";
       
    }

    else{
       console.log("wrong answer");
    }

});

btn3.addEventListener("click", function(){
   nextbtn.style.display="block";
   btn1.disabled=true;
        btn2.disabled=true;
        btn4.disabled=true;

    if(btn3.innerText===questions[currentquestion].correctAnswer)
    {
       score++;
       btn3.style.background="green";
       
    }

    else{
       console.log("wrong answer");
    }

});
btn4.addEventListener("click", function(){
   nextbtn.style.display="block";
   btn1.disabled=true;
        btn3.disabled=true;
        btn2.disabled=true;
   
    if(btn4.innerText===questions[currentquestion].correctAnswer)
    {
       score++;
       btn4.style.background="green";

    }

    else{
       console.log("wrong answer");
    }

});

nextbtn.addEventListener("click",function() {
   nextbtn.style.display="none";

   btn1.disabled=false;
        btn3.disabled=false;
        btn2.disabled=false;
        btn4.disabled=false; 

   btn1.style.background="white";
   btn2.style.background="white";
   btn4.style.background="white";
   btn3.style.background="white";
    currentquestion++;
    if(currentquestion<questions.length){
    showquestion(currentquestion);
    }
    else{
        scoretext.innerText= "Your score : "+score;
        h3.innerText="Quiz Finished";
        btn1.style.display="none";
        btn2.style.display="none";
        btn3.style.display="none";
        btn4.style.display="none";
        nextbtn.style.display="none";
        start.style.display="block";
        start.innerText="Play again";
      }

});

function showquestion(currentquestion){

  h3.innerText=(currentquestion+1)+"." +questions[currentquestion].question;
  btn1.innerText= questions[currentquestion].options[0];
  btn2.innerText=questions[currentquestion].options[1];
  btn3.innerText= questions[currentquestion].options[2];
  btn4.innerText= questions[currentquestion].options[3];
    
}

//showquestion(currentquestion);


s