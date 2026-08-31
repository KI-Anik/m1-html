let marks = 80;

// if(marks>= 80){
//     console.log("grade A+");
// }else if (marks >=70){
//     console.log("grade A");
// }else if(marks>=60){
//     console.log("grade A-");
// }else{
//     console.log("Need improvement");
// }


switch (true) {
    case marks >= 80 || marks >= 100:
        console.log("grade A+");
        break;
    case marks >= 70:
        console.log("grade A");
        break;
        default: 
        console.log("Improvement");
        break;
};

// ternary operator:

let age = 15
age >= 18 ? console.log("adult") : console.log("not adult");