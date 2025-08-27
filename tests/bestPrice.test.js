describe('Best Price', () => {


    // Soal No 4
    function theBestPrice(price) {
        if (!Array.isArray(price) || price.length === 0) return null;

        let minPrice = price[0];
        let maxLuck = 0;
        let bestSoldPrice = price[0];

        for (let i = 1; i < price.length; i++) {
            let luck = price[i] - minPrice;
            if (luck > maxLuck) {
                maxLuck = luck;
                bestSoldPrice = minPrice;
            }
            if (price[i] < minPrice) {
                minPrice = price[i];
            }
        }

        return bestSoldPrice;
    }

    it('should can be fizzbuzz', () => {
        console.log(theBestPrice([10, 9, 6, 5, 15]));
        console.log(theBestPrice([5, 12, 11, 12, 10]));
        console.log(theBestPrice([7, 18, 27, 10, 29]));
        console.log(theBestPrice([20, 17, 15, 14, 10]));
    });

});