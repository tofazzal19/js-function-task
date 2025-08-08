const binaryString = "1010010001";

function count_zero(binaryStr){
    let count =0;
    for(let i = 0; i < binaryStr.length; i++){
        if(binaryStr[i] === '0'){
            count++;
        }
        
    }

    return count;
}

const binaryNum=count_zero(binaryString);
console.log(binaryNum);