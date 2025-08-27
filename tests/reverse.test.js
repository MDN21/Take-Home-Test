describe('Reverse Words', () => {


    // Soal No 1
    function reversed(words){
        return words.split('').reverse().join('')
    }

    function reverseWord(sentence){
        return sentence.split(' ').map(reversed).join(' ')
    }

    it('should be right', () => {
        console.log(reverseWord("italem irad irigayaj"))
        console.log(reverseWord("iadab itsap ulalreb"))
        console.log(reverseWord("nalub kusutret gnalali"))
    });

});