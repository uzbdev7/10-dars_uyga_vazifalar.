function qaytar(arr) {
    let result = arr.split(" "); 
    let arr2 = [];

    for (let i = 0; i < result.length; i++) {
        let soz = result[i];

        if (soz.length <= 3) {
            arr2.push(soz);
        } else {
            let first = soz[0];
            let last = soz[soz.length - 1];
            let count = soz.length - 2;
            arr2.push(first + count + last);
        }
    }

    return arr2;
}

let str = prompt('Satr kiriting:>>');
console.log(qaytar(str));
