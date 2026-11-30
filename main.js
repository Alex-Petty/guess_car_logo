import companiesData from './companies.json' with { type: 'json' };
import logoData from './logos.json' with { type: 'json' };

const LogoImage = document.getElementById("logoImage");
const GuessInput = document.getElementById("guessInput");
const GuessButton = document.getElementById("guessButton");
const GuessesRemaining = document.getElementById("guessesRemaining");
const Result = document.getElementById("result");

let guessesRemaining = 4;
let isPuzzleSolved = false;
let guessedValues = [];

GuessButton.addEventListener("click", guess);

class Logo {
    constructor(image, company) {
      this.image = image;
      this.company = company;
    }
}

class Company{
    constructor(name, alias, location){
        this.name = name;
        this.alias = alias;
        this.location = location;
    }
}

function cleanString(string){
    string = string.toLowerCase();
    string = string.replace(/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/g, '');     //removes punctuation regex scary
    string = string.replace(/\s+/g, '');                                    //removes spaces
    return string.trim();
}

function isGuessCorrect(aliasList, guess){
    let cleanGuess = cleanString(guess)

    for(let i = 0; i < aliasList.length; i++){
        let cleanAlias = cleanString(aliasList[i]);

        if(cleanGuess == cleanAlias){
            return true;
        }
    }

    return false;
}

function getCompanyFromLogo(logo, companiesList){
    
    for(let i = 0; i < companiesList.length; i++){
        if(logo.company == companiesList[i].name){
            return companiesList[i];
        }
    }


    return null;
}


function guess(){
    let guessedLogo = GuessInput.value;

    if(guessesRemaining <= 0){
        return
    }

    if(isPuzzleSolved == true){
        return
    }

    if(guessedLogo == ""){
        Result.textContent = "Empty guess";
        return
    }

    if(guessedValues.includes(guessedLogo)){
        Result.textContent = "Already guessed";
        return
    }

    guessedValues.push(guessedLogo);

    if(isGuessCorrect(companyOfLogo.alias, guessedLogo)){
        Result.textContent = "Correct";
        isPuzzleSolved = true;
    } else {
        Result.textContent = "Incorrect";
        setGuessesRemaining(guessesRemaining - 1);
    }
}

function setGuessesRemaining(value){
    guessesRemaining = value;
    GuessesRemaining.textContent = "Guesses Remaining: " + value;

}

let selectedLogo = logoData[0]; //temporary replace with select logo function later
let companyOfLogo = getCompanyFromLogo(selectedLogo, companiesData);

let logoImagePath = "./Images/" + selectedLogo.image;
LogoImage.setAttribute("src", logoImagePath);
setGuessesRemaining(4);