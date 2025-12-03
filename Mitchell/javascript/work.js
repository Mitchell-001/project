// control flow

/*
if/switch
loops
*/

const age = 80;
let name = 'Mitchell';

name = "Chigozie";
// age = 12;

if(age < 18){
    console.log("this is a child")
} else if(age > 18 && age < 60){
    console.log("This is an adult")
} else{
    console.log("This is an elder")
}

// create a if statement to check grades then grade the users accordingly 45 f

const grade = -1;

if ( grade < 0 || grade > 100){
    console.log("invalid grade")

} else{

    if (grade < 40){
        console.log ("fail")
    } else if(grade > 40 && grade < 60){
        console.log("poor")
    } else if(grade > 60 && grade < 79){
        console.log("good")
    } else if (grade > 79){
        console.log("excellent")
    }
}



 
 
