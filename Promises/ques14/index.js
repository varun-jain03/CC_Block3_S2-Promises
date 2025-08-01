function checkEvenNumber(number) {
    return new Promise((resolve, reject) => {
        if (number % 2 === 0) {
            resolve(`${number} is EVEN`);
        } else {
            reject(`${number} is ODD`);
        }
    })
}

checkEvenNumber(4)
    .then(console.log)
    .catch(console.error);

checkEvenNumber(5)
    .then(console.log)
    .catch(console.error);
