function fetchdata() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;

            if (success) {
                resolve('data is fetched...');
            } else {
                reject('data not fetched...');
            }
        }, 1000);
    }) 
}

const fetchHandler = async () => {
    try {
        const users = await fetchdata();
        console.log('data fetched: ', users);
    } catch (error) {
        console.log('error fetching data: ', error);
    }
}

fetchHandler();