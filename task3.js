const array = [10, 20, 30, 40, 50];
 

function makingAvarage(array,size){
       let sum = 0;
    for(i = 0; i< size; i++){
       sum+= array[i];
    }
    return sum / size;
}

const avg = makingAvarage(array,array.length)
console.log(avg);