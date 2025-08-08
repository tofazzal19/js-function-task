function numProcess(num){
    if(num % 2 !== 0  ){
        return num *2;
    }
    else{
        return num / 2;
    }
}

const result = numProcess(9);
console.log(result);