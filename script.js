const body = document.querySelector('body');
const container = document.createElement('div');
container.className = "w-full h-auto";
body.appendChild(container);

const headerDiv = document.createElement('div');
headerDiv.textContent = "Countdown Timer";
headerDiv.className = "text-center mt-2 shadow-md";
container.appendChild(headerDiv);

const timerDiv = document.createElement('div');
timerDiv.innerHTML = `
<span><input type="text" value="0" class="input1 border border-black text-3xl w-[35px] h-[50px] p-2"></span>
<span><input type="text" value="0" class="input2 border border-black text-3xl w-[35px] h-[50px] p-2"></span><b>:</b>
<span><input type="text" value="0" class="input3 border border-black text-3xl w-[35px] h-[50px] p-2"></span>
<span><input type="text" value="0" class="input4 border border-black text-3xl w-[35px] h-[50px] p-2"></span>
`;
timerDiv.className = "mt-4 flex flex-row gap-2 justify-center items-center";
container.appendChild(timerDiv);

const buttonDiv = document.createElement('div');
buttonDiv.innerHTML = `
<button class="start bg-[#00FFFF] border border-[#808080] rounded-md p-1">Start</button>
<button class="stop bg-[#00FFFF] border border-[#808080] rounded-md p-1">Stop</button>
<button class="reset bg-[#00FFFF] border border-[#808080] rounded-md p-1">Reset</button>
`;
buttonDiv.className = "mt-4 flex flex-row gap-2 justify-center items-center";
container.appendChild(buttonDiv);

const paraDiv = document.createElement('div');
paraDiv.innerHTML = `
<p>Please enter a valid time in <b>MM:SS</b></p>
`;
paraDiv.className = "text-center mt-2";
container.append(paraDiv);

const min1 = document.querySelector('.input1');
const min2 = document.querySelector('.input2');
const sec1 = document.querySelector('.input3');
const sec2 = document.querySelector('.input4');
const startBtn = document.querySelector('.start');
const stopBtn = document.querySelector('.stop');
const resetBtn = document.querySelector('.reset');

let timer = null;

function calcTotalTime(){
    const min=parseInt(min1.value)*10+parseInt(min2.value);
    const sec=parseInt(sec1.value)*10+parseInt(sec2.value);
    return min*60+sec;
}

function updateTimer(totalTime){
    const mins=Math.floor(totalTime/60);
    const secs=totalTime%60;

    min1.value=Math.floor(mins/10);
    min2.value=mins%10;
    sec1.value=Math.floor(secs/10);
    sec2.value=secs%10;
}

startBtn.addEventListener('click', () => {

    let totalTime=calcTotalTime();

    timer=setInterval(()=>{
        if(totalTime<=0){
            clearInterval(timer);
            return ;

        }
        totalTime--;
        updateTimer(totalTime);
    },1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(timer);
});

resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    min1.value = 0;
    min2.value = 0;
    sec1.value = 0;
    sec2.value = 0;
});


