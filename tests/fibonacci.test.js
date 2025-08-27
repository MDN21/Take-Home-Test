describe('Fibonacci', () => {


    // Soal No 3
    function fibonacci(n) {
        let count = [0, 1];
        for (let i = 2; i <= n; i++){
            count.push(count[i - 1] + count [i - 2]);
        }

        return count;
    }

    it('should can be fizzbuzz', () => {
        console.log(fibonacci(10));
    });

});