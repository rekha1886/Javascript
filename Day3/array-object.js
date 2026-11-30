//Operator typeof & instanceof
//class ElevateX{
 //   one = 10
//}
//class INovation{
 //   two = 100

//}
//const elx = new ElevateX()
//console.log(elx instanceof ( ElevateX))
//function with return type
// function printNumbers(num) {
// let num = 5;

// for (let i = 1; i <= 15; i++) {

//     if (num < 5 && i === num) {
//         continue;
//     }

//     console.log(i);

//     if (num >= 5 && num <= 10 && i === num) {
//         break;
//     }

//     if (num > 10 && i === num) {
//         break;
//     }
// }

// if (num <= 10) {
//     console.log("Thank you everyone");
// }


//sir 
function print(num){
    console.log("Welcome")
    for(let i=1;i<15;i++){
        if(num===i && i<5){
            continue;
        }
        if(i==num && i>=5 && i<10){
            break;
        }
        if(i==num && i>=10){
            return;
        }
        console.log(i)
    }
    console.log("Thank you!")
}

print(4)