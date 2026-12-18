import companiesData from './companies.json' with { type: 'json' };
import logoData from './logos.json' with { type: 'json' };

const LogoImage = document.getElementById("logoImage");
const GuessInput = document.getElementById("guessInput");
const GuessButton = document.getElementById("guessButton");
const GuessesRemaining = document.getElementById("guessesRemaining");
const Result = document.getElementById("result");
const ClearLocalStorageButton = document.getElementById("clearLocalStorage");
const GuessInputData = document.getElementById("guessInputData");

const TotalGuesses = 4;

class GameState {
    constructor(guessedValues, selectedCompany, selectedLogo, isPuzzleSolved, currentDay) {
      this.guessedValues = guessedValues;
      this.guessesRemaining = TotalGuesses - guessedValues.length;
      this.selectedCompany = selectedCompany;
      this.selectedLogo = selectedLogo;
      this.isPuzzleSolved = isPuzzleSolved;
      this.currentDay = currentDay;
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
    Result.textContent = "Out of guesses :(\n Correct answer: " + gameState.selectedCompany.name;
    GuessInput.disabled = true;
    GuessButton.disabled = true;
}

function setGuessesRemaining(value){
    gameState.guessesRemaining = value;
    GuessesRemaining.textContent = "Guesses Remaining: " + value;
    saveGameState();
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

    if (((yearsPassed % 400 == 0) || ((yearsPassed % 4 == 0) && (yearsPassed % 100 != 0))) && month > 2){
        total += 1;
    }
    
    return total + day;
}

function guess(){
    let guessedLogo = GuessInput.value;

    if(gameState.guessesRemaining <= 0){
        outOfGuesses();
        return
    }

    if(gameState.isPuzzleSolved == true){
        return
    }

    GuessInput.focus();

    if(guessedLogo == ""){
        Result.textContent = "Empty guess";
        return
    }

    guessedLogo = cleanString(guessedLogo);

    if(gameState.guessedValues.includes(guessedLogo)){
        Result.textContent = "Already guessed";
        return
    }

    gameState.guessedValues.push(guessedLogo);
    saveGameState();


    if(!isGuessCorrect(gameState.selectedCompany.alias, guessedLogo)){
        Result.textContent = "Incorrect";
        setGuessesRemaining(gameState.guessesRemaining - 1);

        if(gameState.guessesRemaining == 0){
            outOfGuesses();
        }

        return
    }


    Result.textContent = "Correct, the logo is of a " + gameState.selectedCompany.name;
    gameState.isPuzzleSolved = true;
    GuessInput.disabled = true;
    GuessButton.disabled = true;
    saveGameState();
}

function selectLogo(currentDay){
    var logoIndex = currentDay % logoData.length;

    return logoData[logoIndex];
}

function saveGameState(){
    try {
        localStorage.setItem('gameState', JSON.stringify(gameState));
    } catch (error) {
        
    }
}

function newSession(currentDay){
    let isPuzzleSolved = false;
    let guessedValues = [];
    let selectedLogo = selectLogo(currentDay); 
    let selectedCompany = getCompanyFromLogo(selectedLogo, companiesData);

    gameState = new GameState(guessedValues, selectedCompany, selectedLogo, isPuzzleSolved, currentDay);

    setGuessesRemaining(TotalGuesses);
}

function continueSession(storedGameState){
    gameState = structuredClone(storedGameState);

    setGuessesRemaining(gameState.guessesRemaining);

    if(gameState.isPuzzleSolved == true){
        Result.textContent = "You have already solved this logo today! \n For the logo " + gameState.selectedCompany.name;
        GuessInput.disabled = true;
        GuessButton.disabled = true;
    } else if(gameState.guessesRemaining < 1){
        outOfGuesses();
    }
}

function fillGuessDataList(){
    for(let companyNum = 0; companyNum < companiesData.length; companyNum++){
        for(let aliasNum = 0; aliasNum < companiesData[companyNum].alias.length; aliasNum++){
            const newOption = document.createElement("option");
            newOption.value = companiesData[companyNum].alias[aliasNum];
            GuessInputData.appendChild(newOption);
        }
    }
}


function init(){
    let currentDate = new Date(); 
    let currentDay = dateToTotalDays(currentDate.getDate(), (currentDate.getMonth() + 1), currentDate.getFullYear());

    try {
        var storedGameState = JSON.parse(localStorage.getItem('gameState'));
    } catch (error) {
        var storedGameState = null;
    }

    if(storedGameState == null){
        newSession(currentDay);
    } else if (currentDay != storedGameState.currentDay){
        newSession(currentDay);
    } else {
        gameState = structuredClone(storedGameState)
        continueSession(storedGameState)
    }

    let logoImagePath = "./images/" + gameState.selectedLogo.image;
    LogoImage.setAttribute("src", logoImagePath);

    saveGameState();

    GuessButton.addEventListener("click", guess);
    ClearLocalStorageButton.addEventListener("click", localStorageClear);

    fillGuessDataList();
}

var gameState = null;
init();


