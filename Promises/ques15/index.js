function startTask() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Task A compeleted');
        },1000)
    })
}

function processTask(taskA) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Task B processed: ${taskA}`);
        }, 1500);
    })
}

function finalizeTask(taskB) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Final result: ${taskB}`);
        }, 500)
    })
}

startTask()
    .then((resultA) => {
        console.log(resultA);
        return processTask(resultA);
    })
    .then((resultB) => {
        console.log(resultB);
        return finalizeTask(resultB);
    })
    .then((resultC) => {
        console.log(resultC);
    })
    .catch(error => console.log(error));