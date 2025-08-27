describe('Fizz Buzz', () => {


    // Soal No 2
    function fizzBuzz() {
        for(let i = 1; i <= 100; i++){
            if (i % 3 === 0 && i % 5 === 0) {
                console.log(i, "FizzBuzz");
            } else if (i % 5 === 0){
                console.log(i, "Buzz");
            } else if (i % 3 === 0){
                console.log(i, "Fizz");
            } else {
                console.log(i)
            }
        }
    }

    it('should can be fizzbuzz', () => {
        fizzBuzz();
    });

});