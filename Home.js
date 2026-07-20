// ================= Countdown =================

function countdown(){

    let examDate = document.getElementById("examDate").value;

    if(examDate==""){

        alert("กรุณาเลือกวันสอบ");

        return;

    }

    let today = new Date();

    let exam = new Date(examDate);

    let diff = exam - today;

    let days = Math.ceil(diff/(1000*60*60*24));

    document.getElementById("countResult").innerHTML =
    "เหลืออีก " + days + " วัน";

}



// ================= ชั่วโมงที่ต้องอ่าน =================

function calculateHour(){

    let chapter =
    Number(document.getElementById("chapters").value);

    let speed =
    Number(document.getElementById("speed").value);

    let examDate =
    document.getElementById("examDate").value;

    if(chapter==0 || speed==0 || examDate==""){

        alert("กรอกข้อมูลให้ครบ");

        return;

    }

    let today = new Date();

    let exam = new Date(examDate);

    let days =
    Math.ceil((exam-today)/(1000*60*60*24));

    let totalHour = chapter/speed;

    let perDay = totalHour/days;

    document.getElementById("hourResult").innerHTML=

    "ควรอ่านประมาณ <b>"+

    perDay.toFixed(2)+

    "</b> ชั่วโมง/วัน";

}



// ================= Stopwatch =================

let sec=0;

let min=0;

let hour=0;

let interval;



function startTimer(){

    clearInterval(interval);

    interval=setInterval(run,1000);

}



function run(){

    sec++;

    if(sec==60){

        sec=0;

        min++;

    }

    if(min==60){

        min=0;

        hour++;

    }

    document.getElementById("timer").innerHTML=

    (hour<10?"0"+hour:hour)+":"+

    (min<10?"0"+min:min)+":"+

    (sec<10?"0"+sec:sec);

}



function stopTimer(){

    clearInterval(interval);

}



function resetTimer(){

    clearInterval(interval);

    sec=0;

    min=0;

    hour=0;

    document.getElementById("timer").innerHTML="00:00:00";

}