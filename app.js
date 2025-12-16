


let num = Number(prompt("Enter a number"));

if (!isNaN(num) && num  !== " "){
     
    for(i = 1; i <=10; i++){
        console.log(num + " x " + i + " = " + (num * i));
    }

}else{
    console.log("wrong number");
}




