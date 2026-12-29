const quotes=[
 "Be yourself; everyone else is already taken.",
"Dream big, work hard, stay humble.",
"Silence is sometimes the best answer.",
 "Great things take time.",
 "Your future is created by what you do today.",
 "Don't let yesterday take up too much of today.",
 "Knowledge speaks, but wisdom listens.",
 "Discipline is choosing what you want most over what you want now.",
 "Not all storms come to disrupt your life; some come to clear your path.",
 "A smooth sea never made a skilled sailor."
]

const usedIndexes = new Set();
const quoteElement=document.getElementById("quote");

function generateQuote(){

    if(usedIndexes.size===quotes.length)
        usedIndexes.clear();
    
    while(true){
   let randIndex=Math.floor(Math.random()*quotes.length);
   if(usedIndexes.has(randIndex)){
    continue;
   }


    let quote=quotes[randIndex];
     quoteElement.innerHTML=quote;
     usedIndexes.add(randIndex);
     break;
    }
}