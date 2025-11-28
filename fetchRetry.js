
async function fetchWithRetry(url, maxRetries = 2) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.log(`Attempt ${attempt} failed`);
            if (attempt === maxRetries) {
                throw new Error(`All attempts failed after ${maxRetries} retries`);
            }
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}

(
    async () => {
    try {
        // try to fetch from url that works
        const result = await fetchWithRetry('https://jsonplaceholder.typicode.com/todos/1');
        console.log('first API response:', result);
        // try to fetch from url that doesn't work
        const result2= await fetchWithRetry('https://jsonplaceholder');
        console.log('Second API response:', result2);
    } catch (error) {
        console.error('retries failed:', error.message);
    }

})();

// output
// API response: { userId: 1, id: 1, title: 'delectus aut autem', completed: false }
// Attempt 1 failed: fetch failed
// Attempt 2 failed: fetch failed
// Attempt 3 failed: fetch failed
// retries failed: All 3 attempts failed: fetch failed