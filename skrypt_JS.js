console.log("Nasz pierwszy skrypt");
console.log(window);
console.log(document);
console.log(window.alert);

//
//console.log(confirm("Wybierz działanie"));
/*
if(confirm("Czy chcesz kontynuować?"))
{
    alert("Doskonały wybór!");

}
else {
    alert("Bardzo nam przykro...");
}
    */
const STALA = 18;
let myName = prompt("Wpisz swoje imię.");
while(!myName)
    {
        let nowa=5;
        console.log(nowa);
        myName = prompt("Wpisz swoje imię.");
    }

if(myName){
    alert("Hello " + myName);
}
console.log(nowa);
