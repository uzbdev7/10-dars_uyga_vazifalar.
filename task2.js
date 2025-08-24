function grade(mySet) {
    let result = {}
    let maxObj = {}
    let averageball = []
    mySet.forEach( student => {
        let sum = 0
        student.scores.forEach(ball => {
            sum += ball
        });
        let avg = sum / student.scores.length
        averageball.push(avg)
        result[student.name] = avg
    });
    let max = Math.max(...averageball)
    for(let [key,value] of Object.entries(result)){
        if(value == max){
            maxObj[key]=value
        }
    }
    return maxObj;

}

const students = new Set([
  { name: "Alice", scores: [90, 85, 92] },
  { name: "Bob", scores: [75, 80, 85] },
  { name: "Charlie", scores: [100, 100, 100] },
  { name: "Jack", scores: [100, 100, 100] }
]);

console.log(grade(students))