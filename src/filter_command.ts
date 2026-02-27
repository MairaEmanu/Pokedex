export function cleanInput(input: string): string[] {
    const array = input.split(" ");
    let cleanWords = [];

    for (let word of array) {
        if (word !== "") {
            let cleanWord = word.toLowerCase().trim();
            cleanWords.push(cleanWord);
        }; 
    };

    return cleanWords;


}