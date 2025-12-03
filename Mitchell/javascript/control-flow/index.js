//loops in javascript
// for loop
const name ='Mitchell';
//console.log (name[4])

for(let i = 0; i < name.length; i++){
    // console.log(name[i].toUpperCase())
}

for(let i = 100; i > 10; i--){
    // console.log(i)
}


//let i= 0;
//i = i + 1;
//i+=1
//i++

const age = 13;
const arr =[1,2,3,4,5,6,7,8,9,6]



//  function add(param, param1, param3){
    // console.log(param + param1 + param3)
//  }

//  add(1, 2, 3);

//  add( 100, 3, 9)

function sum(){
    let sum = 0;
 for(let p = 0; p < arr.length; p++){
    sum = sum + arr[p]
 }

 console.log(sum)
}
sum()