let numbers=[];
let random;
let tentativi=7;
function mostraistruzioni(){
//RECUPERARE ELEMNTO PARAGRAFO
let p;
p=document.getElementById("p-ist");
//TOLGO CLASSE DNONE
//p.classList.remove("d-none"); 
//
p.classList.toggle("d-none")
//RECUPERO FRECCIA
let i;
i=document.getElementById("freccia");
i.classList.toggle("bi-arrow-down-circle-fill");
i.classList.toggle("bi-arrow-right-circle-fill");
}
function gioca(){
    let div;
    //RECUPERO DIV BOX-GIOCO E RIMUOVO D-NONE
    div=document.getElementById("box-gioco");
    div.classList.remove("d-none");
    //CREO NUMERO CASUALE
     random=Math.floor(Math.random() * 10);
}
function controlla(){
    let sugg=document.getElementById("sugg")
//RECUPERO NUMERO INSERITO DA UTENTE QUELLO SU INPUT
let num;
num=document.getElementById("numero").value;//il value pe prendere quello scritto
console.log(num);
num=parseInt(num);//CONVERTO NUMERO
//INSERISCO NELL'ARRAY DI NUMERI(SE NON PRESENTE)
if(numbers.includes(num)==true || num<3){
    alert("gia presente")
}
else{
    numbers.push(num);//INSERISCO NELL'ARRAY DEI NUMERI
    console.log(numbers)

//CONTROLLO SE HO VINTO(NUMEROUTENTE=RANDOM)
    //GESTIONE VETTORE(BOX VERDE E TESTO)
    if(num==random){
        youwin();
    }
    //controllare SE È MINORE O MAGGIORE E SCRIVERE IL SUGGERIMENTO
    if(num>random){
        sugg.innerHTML="IL numero che cerchi è maggiore"
    }
    if(num<random){
        sugg.innerHTML="IL numero che cerchi è minore"
    }
    //STAMPA I TENTATIVI
    let num_inseriti;
    num_inseriti=document.getElementById("num_inseriti");
    num_inseriti.innerHTML=numbers.join(" - ");
    //TENTATIVI DA SCALARE
    tentativi--;
    let t=document.getElementById("box-gioco");
    t=document.getElementById("tent");
    t.innerHTML=tentativi;
    //SE TENTATIVI FINITI
    if(tentativi==0){
        youlose();//GESTIONE SCONFITTA (BOX ROSSO E TESTO)
    }

}




     


    
}
//INDEXOF(3) ---> MI RESTITUISCE L INDICE
//INCLUDES(5)---> MI DICE SE QUALCOSA È DENTRO L'ARRAY
function youwin(){
    let div;
    div=document.getElementById("box-gioco");
    div.classList.add("bg-success");
    div.classList.remove("bg-white");
alert("HAI VINTO");
}
function youlose(){
    let div;
    div=document.getElementById("box-gioco");
    div.classList.add("bg-warning");
    div.classList.remove("bg-white");
alert("HAI VINTO");
}