const Enddate = document.querySelector(".endDate").innerText;
const input = document.querySelectorAll('input');

function clock(){
    const now = new Date(Enddate).getTime();
    //getTime() converts the time in milliseconds
    const date = new Date().getTime();
    const diff = Math.floor((now-date)/1000);
    
    if(diff<0) return;
    input[0].value = (Math.floor(diff/3600/24));
    input[1].value = (Math.floor(diff/3600)%24);
    input[2].value = (Math.floor(diff/60)%60);
    input[3].value = (Math.floor(diff)%60);
    setInterval(()=>{
        clock();
    },1000);
}
clock();