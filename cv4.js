let age = prompt("How old are you?");
age = Number(age);
if(age < 13){
    alert("You’re a kid!");
}
else if(age >= 13 && age <= 19){
    alert("You’re a teenager!");
} else {
    alert("You’re an adult!")
}