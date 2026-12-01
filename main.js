import companiesData from './companies.json' with { type: 'json' };
import logoData from './logos.json' with { type: 'json' };

const LogoImage = document.getElementById("logoImage");
const GuessInput = document.getElementById("guessInput");
const GuessButton = document.getElementById("guessButton");
const GuessesRemaining = document.getElementById("guessesRemaining");
const Result = document.getElementById("result");
const ClearLocalStorageButton = document.getElementById("clearLocalStorage");

GuessButton.addEventListener("click", guess);
ClearLocalStorageButton.addEventListener("click", localStorageClear);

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

function localStorageClear(){
    localStorage.clear();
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

function outOfGuesses(){
    Result.textContent = "Out of guesses :(\n Correct answer: " + companyOfLogo.name;
}

function setGuessesRemaining(value){
    guessesRemaining = value;
    GuessesRemaining.textContent = "Guesses Remaining: " + value;
    localStorage.setItem("guessesRemaining", value);
}

function dateToTotalDays(day, month, year){
    const daysInFourYears = 1461;
    const daysInEachMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    const yearsPassed = year - 1;
    let total = (yearsPassed % 4) * 365;
    total += Math.floor(yearsPassed / 4) * daysInFourYears;
    total -= Math.floor(yearsPassed / 100);
    total += Math.floor(yearsPassed / 400);

    for (let i = 0; i < month - 1; i++) {
        total += daysInEachMonth[i];
    }

    if ((year % 400 == 0) || ((year % 4 == 0) && (year % 100 != 0)) && month > 2){
        total += 1;
    }
    
    return total + day;
}

function guess(){
    let guessedLogo = GuessInput.value;

    if(guessesRemaining <= 0){
        outOfGuesses();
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
    localStorage.setItem("guessedValues", JSON.stringify(guessedValues));

    if(!isGuessCorrect(companyOfLogo.alias, guessedLogo)){
        Result.textContent = "Incorrect";
        setGuessesRemaining(guessesRemaining - 1);

        if(guessesRemaining == 0){
            outOfGuesses();
        }

        return
    }


    Result.textContent = "Correct";
    isPuzzleSolved = true;
    localStorage.setItem("isPuzzleSolved", true);
}

function selectLogo(){
    var logoIndex = currentDay % logoData.length;

    return logoData[logoIndex];
}

function newSession(){
    setGuessesRemaining(4);
    localStorage.setItem("guessesRemaining", guessesRemaining);
    localStorage.setItem("isPuzzleSolved", false);
    localStorage.setItem("guessedValues", JSON.stringify([]));
    localStorage.setItem("currentDay", currentDay);
}

function continueSession(){
    setGuessesRemaining(localStorage.getItem("guessesRemaining"));
    isPuzzleSolved = localStorage.getItem("isPuzzleSolved");
    guessedValues = JSON.parse(localStorage.getItem("guessedValues"));

    if(isPuzzleSolved == false && guessesRemaining < 1){
        outOfGuesses();
    }
}

let guessesRemaining = 4;
let isPuzzleSolved = false;
let guessedValues = [];

var currentDate = new Date(); 
let currentDay = dateToTotalDays(currentDate.getDate(), (currentDate.getMonth() + 1), currentDate.getFullYear());
if(currentDay == localStorage.getItem("currentDay")){
    continueSession();
} else {
    newSession();
}

let selectedLogo = selectLogo(); //temporary replace with select logo function later
let companyOfLogo = getCompanyFromLogo(selectedLogo, companiesData);

let logoImagePath = "./Images/" + selectedLogo.image;
LogoImage.setAttribute("src", logoImagePath);
