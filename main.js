import companiesData from './companies.json' with { type: 'json' };
import logoData from './logos.json' with { type: 'json' };

const LogoImage = document.getElementById("logoImage");
const GuessInput = document.getElementById("guessInput");
const GuessButton = document.getElementById("guessButton");
const Result = document.getElementById("result");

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

    if(guessedLogo == ""){
        Result.textContent = "Empty guess";
        return
    }

    let guessResult = isGuessCorrect(companyOfLogo.alias, guessedLogo);

    if(guessResult == true){
        Result.textContent = "Correct";
    } else {
        Result.textContent = "Incorrect";
    }
}



let selectedLogo = logoData[0]; //temporary replace with select logo function later
let companyOfLogo = getCompanyFromLogo(selectedLogo, companiesData);



console.log(selectedLogo);
console.log(companyOfLogo);