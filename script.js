const kataText = document.querySelector(".word"),
//waktunya buat hint (stresss)
 petunjukText = document.querySelector(".hint span"),
 timeText = document.querySelector(".time b"),
 inputField = document.querySelector("input"),
 // refresh tombolll(malessssssss)
 refteshBtn = document.querySelector(".refresh-word"),
 //check kata
 checkBTN = document.querySelector(".check-word");
 
 let correctWord, timer;
 //timerrrrrrrrr
 const initTimer = maxTimer => {
   clearInterval(timer);
   timer = setInterval(() => {
     if(maxTimer > 0){
       maxTimer--;
       return timeText.innerText= maxTimer;
     }
     clearInterval(timer);
     alert(`anda kehabisan waktu ${correctWord.toUpperCase()} adalah kata yang benar`);
     initGame();
   }, 1000);
 }
 
 
// split kata
const initGame = () => {
  initTimer(30);//memanggil waktu dan set waktu tersebut menjadi 30
  let randomObj = kata[Math.floor(Math.random() * kata.length)];
  let kataArray = randomObj.kata.split("");
//looping array struktur ke 2
  for (let i = kataArray.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [kataArray[i], kataArray[j]] = [kataArray[j], kataArray[i]]; //swap
  }

  kataText.innerText = kataArray.join(""); // stressssss
  petunjukText.innerText = randomObj.petunjuk;
  correctWord = randomObj.kata.toLowerCase();
  inputField.value = "";
  inputField.setAttribute("maxlength", correctWord.length);
  console.log(randomObj);
};

initGame();

const checkWord = () => {
  let userWord = inputField.value.toLocaleLowerCase();
  if(!userWord) return alert("Please enter a word check");
  if(userWord !== correctWord)return alert(`Oops ${userWord} bukanlah kata yang benar`);
  alert(`Selamat! ${userWord.toUpperCase()} adalah kata yang benar`);
  initGame();
}

refteshBtn.addEventListener("click", initGame);
checkBTN.addEventListener("click", checkWord);