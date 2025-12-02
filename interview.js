let k = 1;
let btn = document.querySelector("button");

btn.addEventListener("click",()=>{
    if (k < 11) {
    let interval =  setInterval(()=>{
            console.log(k);
            k++;
            if(k === 10){
                console.log(k);
                clearInterval(interval);
            }
        },1000);
    } else {
        let interval =  setInterval(()=>{
            console.log(k);
            k--;
            if(k === 1){
                console.log(k);
                clearInterval(interval);
            }
        },1000);
    }
})



