describe('Looking For Number', () => {


    // Soal No 5
    function lookingForNumb(numb) {
        let total = 0;

        for (const number of numb) {
            if (typeof number === 'number') {
                total++;
            }
        }

        return total;
    }

    it('should can be fizzbuzz', () => {
        console.log(lookingForNumb(["b", 7, "h", 6, "h", "k", "i", 5, "g", 7, 8]))
        console.log(lookingForNumb([ 7, "b", 8, 5, 6, 9, "n", "f", "y", 6, 9]))
        console.log(lookingForNumb([ "u", "h", "b", "n", 7, 6, 5, 1, "g", 7, 9]))
    });

});