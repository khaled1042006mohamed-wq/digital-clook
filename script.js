function clock(){

const now = new Date();

const time = now.toLocaleTimeString('en-GB');

const date = now.toLocaleDateString('en-US',{
weekday:'long',
day:'numeric',
month:'long',
year:'numeric'
});

document.getElementById("time").innerHTML=time;
document.getElementById("date").innerHTML=date;

}

setInterval(clock,1000);

clock();