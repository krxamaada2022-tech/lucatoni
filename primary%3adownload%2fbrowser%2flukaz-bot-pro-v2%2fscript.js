<script>
    function getSignal(){

let signalBox = document.getElementById("signal");

let candles = generateCandles();

let trend = analyzeCandles(candles);

if(trend === "UP"){

signalBox.innerHTML = "BUY";
signalBox.className = "buy";

}else{

signalBox.innerHTML = "SELL";
signalBox.className = "sell";

}

startTimer(60);

}

function generateCandles(){

let candles=[];

for(let i=0;i<10;i++){

candles.push(Math.random());

}

return candles;

}

function analyzeCandles(candles){

let sum=0;

candles.forEach(c=>sum+=c);

if(sum/candles.length >0.5){
return "UP";
}else{
return "DOWN";
}

}

function startTimer(sec){

let timer=document.getElementById("timer");

let interval=setInterval(()=>{

sec--;

timer.innerHTML="NEXT SIGNAL IN "+sec+"s";

if(sec<=0){
clearInterval(interval);
timer.innerHTML="";
}

},1000);

}
# Deploy to a custom environment named "staging":
vercel deploy --target=staging
<_terminal
>
    # Deploy to a custom environment named "staging":
vercel deploy --target=staging
import type { AppProps } from 'next/app';
import { Analytics } from '@vercel/analytics/next';
 
function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
 

</_terminal>
 
export default MyApp;
</script>