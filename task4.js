function mostSpokenLanguages(countries, n) {
    let arr = []
    for (let item of countries) {
        arr.push(item)
    }

    let total = []
    for (let i = 0; i < arr.length; i++) {
        let obj = arr[i]
        for (let key in obj) {
            total.push({ lang: key, count: obj[key] })
        }
    }

    total.sort((a, b) => b.count - a.count)

    let result = []
    for (let i = 0; i < n; i++) {
        let one = {}
        one[total[i].lang] = total[i].count  
        result.push(one)
    }

    return result
}

let countries = new Set([
    { Russian: 9 },
    { English: 91 },
    { French: 45 },
    { Spanish: 24 },
    { Portuguese: 9 },
    { Dutch: 8 },
    { German: 7 },
    { Arabic: 25 },
    { Chinese: 5 },
    { Swahili: 4 },
    { Serbian: 4 }
])

console.log(mostSpokenLanguages(countries, 4))
