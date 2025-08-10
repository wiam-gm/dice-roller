// DICE ROLLER PROGRAM



function rolldice(){
   const dicenum = document.getElementById("input").value;
   const diceresult = document.getElementById("diceresult");
   const diceimg = document.getElementById("images");
   const values =[];
   const images =[];

   for(let i=0 ; i<dicenum ;i++){
     const value =Math.floor(Math.random()*6)+1;
     values.push(value);
     images.push(`<img src="dice${value}.jpeg" style="width:140px; margin-top:30px; ">`);
   }
   diceresult.textContent = `dice: ${values.join(', ')}`;
   diceresult.style.marginTop ="30px";
   diceimg.innerHTML =images.join(' ');
}