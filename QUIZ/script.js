let questions = [];
let i = 0;
let dataLoaded = false;
let timerInterval; 
let time = 20
let t = document.getElementById("title");
let  correct=0

fetch('questions.json')
.then(res => res.json())
.then(data => {
    questions = data.sort(() => Math.random() - 0.5).slice(0,15);
    dataLoaded = true;
});

function timer(){
    let t = document.getElementById("title");
    t.style.fontFamily = "FZShuTi";
        if(time > 0){
            time -= 1;
            t.innerHTML = "<h6>Time Left: "+time+" seconds</h6>";
        } 
        else{
            let firstOption = document.querySelector("input[name='answer'][value='0']");
            firstOption.checked = true;
            let selected = firstOption;
            NEXT();
        }
}
let name='';
let rno = '';
function READY(){
    document.getElementById("main").innerHTML = 
    `<form  onsubmit='QUIZ() ; return false;'>
        <div class="ready">
            <div class="readydiv" >THY NAMETH : </div>
            <input type="text" id="nm" class="readyinput" placeholder="FULL NAME" required><br/><br/>
            <div class="readydiv">THY ROLL NUMERO : </div>
            <input type="text" id="rno" class="readyinput" placeholder="ROLL NUMBER [eg. NX##]" required><br/><br/>
            <div class="readydiv" style="text-align:center;">QUIZ WILL CONTAIN 15 MCQ QUESTIONS. YOU WILL GET 5 MINUTES IN TOTAL [20 SECONDS FOR EACH QUESTION], <BR> IN CASE THE TIMER RUNS OUT, THE FIRST OPTION WILL BE TAKEN AS THE ANSWER AND SUBMITTED...</div><br/><br/><br/><br/>
            <button type='submit' class="startcss readyinput"><strong>I AM READY!</strong></button>
            
        </div>
    </form>`;
    
    document.getElementById("title").innerHTML = "<strong>Get Ready!!</strong>";
}
function QUIZ(){
    nm=document.getElementById('nm').value;
    rno = document.getElementById('rno').value;
    if(!dataLoaded){
        alert("Questions still loading... wait 1 sec");
    }
    else{
        loadQuestion();
    }
    
}

function loadQuestion(){
    if(i>=15){clearInterval(timerInterval); RESULTS();}
    else{
        let q = questions[i];
        let qno = i+1;
        let ques = q.question;
        let A = q.options[0].replace(/</g,"&lt;").replace(/>/g,"&gt;");;
        let B = q.options[1].replace(/</g,"&lt;").replace(/>/g,"&gt;");;
        let C = q.options[2].replace(/</g,"&lt;").replace(/>/g,"&gt;");;
        let D = q.options[3].replace(/</g,"&lt;").replace(/>/g,"&gt;");;
        let maindiv = document.getElementById("main");
        let cd = "<div class='ready'><div class='readydiv f20' id='QNO'  >"+"Question: "+qno+"</div><br /><br /><br /><div class='readydiv f23' id='QUES'>"+ques+"</div><br/><br/><br/><form onsubmit='NEXT(); return false;'><div class='option'><input type='radio' name='answer' class='option' value='0'id='a'><label for='a'>"+A+"</label></input> </div><div class='option'><input type='radio' name='answer' class='option' value='1'id='b'><label for='b'>"+B+"</label></input> </div><div class='option'><input type='radio' name='answer' class='option' value='2'id='c'><label for='c'>"+C+"</label></input> </div><div class='option'><input type='radio' name='answer' class='option' value='3'id='d'><label for='d'>"+D+"</label></input> </div><br><div><button  type='submit' class='startcss readyinput' style='min-width: 65px; width: 20%; float: left;'><STRONG>NEXT</STRONG></button></div></form></div>" ;
        maindiv.innerHTML = cd;
        
        let t = document.getElementById("title");
        t.style.fontFamily = "FZShuTi";
        if (timerInterval) {
            clearInterval(timerInterval); 
        }
        time = 20;
        t.innerHTML = "<h6>Time Left: "+time+" seconds</h6>";
       
        timerInterval = setInterval(timer, 1000); 
        
    }
    
}

function NEXT(){
    let selected = document.querySelector("input[name='answer']:checked");
    let q = questions[i];
    
    if(!selected){ 
        alert("Select an answer before submitting"); return;
    }
    else{
        
        if(selected.value == q.answer){
            correct++;
        } 
        i++;
        loadQuestion();
    }
       
}

function RESULTS(){
    document.getElementById("main").innerHTML = "<div class='ready'><div class='readydiv f23' id='QNO'  ><strong>HERE IS YOUR BATTLE REVIEW:</strong>  </div><br /><br /><br /><br /><br /><div class='readydiv f20' id='QUES'>YOU WERE ABLE TO TACKLE "+correct+" STRIKES CORRECTLY!<BR><BR>WHICH MAKES UP YOUR SCORE : "+correct*6.66+" %<BR><BR><BR>You may rest now, "+nm+"<br/>knight number- "+rno+"....<br /><br /><br /></div><br/><br/><br/><a  href='quiz.html'><button class='startcss readyinput' style='min-width: 80px; width: 30%;'><STRONG>THANKS...</STRONG></button></a> </div>";
    if(correct<7){
    document.getElementById("title").innerHTML = "<strong>BETTER LUCK NEXT TIME!</strong>";}
    else if(correct<1){
        document.getElementById("title").innerHTML = "<strong>COULD HAVE BEEN BETTER!</strong>";}
    else{
        document.getElementById("title").innerHTML = "<strong>SLAYEDD!</strong>";}


}