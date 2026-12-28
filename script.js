const submitButton = document.getElementById("submit");
const firstElectionButton = document.getElementById("thingy");
const gerrymanderingTimeButton = document.getElementById("thingy2");
const gerrymanderedElectionButton = document.getElementById("thingy3");
const gerrymanderedElectionResultsButton = document.getElementById("thingy4");
const waitWhatButton = document.getElementById("wait-what-button");
const potentialSolutionsButton = document.getElementById("see-potential-solutions");
const seeOurSolutionButton = document.getElementById("see-voting-solution");

var randomStuff = document.getElementById("random-stuff");
var pickYoParties = document.getElementById("pick-yo-parties");
var btnClick = document.getElementById("btn-click");
var electionWinner = document.getElementById("election-winner");
var suspense = document.getElementById("gerrymanderingahhhh");
let party1, party1Name, party1Image;
let party2, party2Name, party2Image;

submitButton.addEventListener("click", finalizeParties);
firstElectionButton.addEventListener("click", showFirstElectionResults);
gerrymanderingTimeButton.addEventListener("click", showGerrymanderingPlot);
gerrymanderedElectionButton.addEventListener("click", showGerrymanderedElection);
gerrymanderedElectionResultsButton.addEventListener("click", showGerrymanderedElectionResults);
waitWhatButton.addEventListener("click", showWaitWhat);
potentialSolutionsButton.addEventListener("click", showPotentialSolutions);
seeOurSolutionButton.addEventListener("click", showOurSolution);

function showFirstElectionResults(){
    btnClickAudio();
    electionWinnerAudio();
    document.getElementById("first-election-winner").classList.toggle("hide");
    document.getElementById("feg-winners").classList.toggle("hide");
    document.getElementById("placeholder6").classList.toggle("hide");
    document.getElementById("thingy").remove();
    document.getElementById("thingy2").classList.toggle("hide");
}

function btnClickAudio(){
    btnClick.currentTime = 0;
    btnClick.play();
}

function electionWinnerAudio(){
    electionWinner.currentTime = 0;
    electionWinner.play();
}

function suspenseAudio(){
    suspense.currentTime = 0;
    suspense.play();

}

function finalizeParties(){
    btnClickAudio();
    party1 = document.getElementById("party1selectionid").value;
    party2 = document.getElementById("party2selectionid").value;
    if(!(party1 == "unselected" || party2 == "unselected")){
        setPartyVariables();
        updateWebsite();
    } else {
        document.getElementById("warning").classList.remove("hide");
    }
}

function setPartyVariables(){
    switch(party1){
        case "antelope":
            party1Name = "Om Nom Antelope Party";
            party1Image = "assets/party-images/antelope-party.webp";
            break;

        case "cheetah":
            party1Name = "Cheetah Speedy Party";
            party1Image = "assets/party-images/cheetah-party.webp";
            break;
        
        case "penguin":
            party1Name = "Penguins Can Fly Party";
            party1Image = "assets/party-images/penguin-party.webp";
            break;
        
        case "tarsier": 
            party1Name = "Watchful Tarsier Party";
            party1Image = "assets/party-images/tarsier-party.webp";
            break;

        case "giraffe": 
            party1Name = "Head High Giraffe Party";
            party1Image = "assets/party-images/giraffe-party.webp";
            break;        }
    
    switch(party2){
        case "zebra":
            party2Name = "Stripey Zebra Party";
            party2Image = "assets/party-images/zebra-party.webp";
            break;
        
        case "hippo":
            party2Name = "Hippy Hippopotamus Party";
            party2Image = "assets/party-images/hippo-party.webp";
            break;
        
        case "rhino":
            party2Name = "Strong Rhino Party";
            party2Image = "assets/party-images/rhino-party.webp";
            break;
        
        case "snail":
            party2Name = "Slow and Steady Snail Party";
            party2Image = "assets/party-images/snail-party.webp";
            break;
        case "butterfly":
            party2Name = "Fly Forward Butterfly Party";
            party2Image = "assets/party-images/butterfly-party.webp";
            break;
    }
}

function updateWebsite(){
    document.getElementById("placeholder1").innerHTML = party1Name + ' vs ' + party2Name;
    document.getElementById("placeholder2").innerHTML = 'What emerges within this new Democracy is two parties, ' + party1Name + ' and the '+ party2Name;
    document.getElementById("placeholder4").innerHTML = `<p>`+party1Name+`</p>`;
    document.getElementById("placeholder5").innerHTML = `<p>`+party2Name+`</p>`;
    document.getElementById("placeholder6").innerHTML = `THE ` + party2Name.toUpperCase() + ` HAS A MAJORITY`;
    document.getElementById("placeholder7").innerHTML = party1Name + ` doesn't like these results, and pay Weasel to draw new ranges that favor the ` + party1Name;
    document.getElementById("placeholder8").innerHTML = `THE ` + party1Name.toUpperCase() + ` HAS A MAJORITY`;
    document.getElementById("party1Img").src = party1Image;
    document.getElementById("party2Img").src = party2Image;

    document.getElementById("random-stuff").classList.toggle("hide");
    document.getElementById("the-first-election").classList.toggle("hide");
    pickYoParties.remove();
    firstElectionGraph();
    gerrymanderedElectionGraph()
}

function firstElectionGraph(){
    const firstElection = [
        1,1,2,2,2,
        1,1,1,2,1,
        1,1,2,2,2,
        1,1,2,1,2,
        1,1,1,2,2,
    ];

    const winners = [
        1,1,2,2,2
    ];

    const electionBoundaries = [
        1,2,3,4,5,
        1,2,3,4,5,
        1,2,3,4,5,
        1,2,3,4,5,
        1,2,3,4,5,
    ];
    
    firstElection.forEach((vote, index) => {
    if (vote === 1) {
        document.getElementById("first-election-graph").innerHTML += `
        <div id="peg" class="party1-color election-boundary-`+electionBoundaries[index]+`">
                    <p>`+party1Name+`</p>
        </div>
        `
    } else if (vote === 2) {
        document.getElementById("first-election-graph").innerHTML += `
        <div id="peg" class="party2-color election-boundary-`+electionBoundaries[index]+`">
                    <p>`+party2Name+`</p>
        </div>
        `
    }
});
    winners.forEach((vote, index) => {
    if (vote === 1) {
        document.getElementById("feg-winners").innerHTML += `
        <div id="peg" class="party1-color election-boundary-`+electionBoundaries[index]+`">
                    <p>`+party1Name+`</p>
        </div>
        `
    } else if (vote === 2) {
        document.getElementById("feg-winners").innerHTML += `
        <div id="peg" class="party2-color election-boundary-`+electionBoundaries[index]+`">
                    <p>`+party2Name+`</p>
        </div>
        `
    }
});
}

function gerrymanderedElectionGraph(){
    const firstElection = [
        1,1,2,2,2,
        1,1,1,2,1,
        1,1,2,2,2,
        1,1,2,1,2,
        1,1,1,2,2,
    ];

    const winners = [
        1,1,1,2,2
    ];
    const winnersBoundaries = [
        1,2,3,4,5
    ];

    const electionBoundaries = [
        1,2,4,4,4,
        1,2,3,4,4,
        1,2,3,5,5,
        1,2,3,3,5,
        1,2,3,5,5,
    ];
    
    firstElection.forEach((vote, index) => {
    if (vote === 1) {
        document.getElementById("gerrymandered-election-graph").innerHTML += `
        <div id="peg" class="party1-color election-boundary-`+electionBoundaries[index]+`">
                    <p>`+party1Name+`</p>
        </div>
        `
    } else if (vote === 2) {
        document.getElementById("gerrymandered-election-graph").innerHTML += `
        <div id="peg" class="party2-color election-boundary-`+electionBoundaries[index]+`">
                    <p>`+party2Name+`</p>
        </div>
        `
    }
});
    winners.forEach((vote, index) => {
    if (vote === 1) {
        document.getElementById("geg-winners").innerHTML += `
        <div id="peg" class="party1-color election-boundary-`+winnersBoundaries[index]+`">
                    <p>`+party1Name+`</p>
        </div>
        `
    } else if (vote === 2) {
        document.getElementById("geg-winners").innerHTML += `
        <div id="peg" class="party2-color election-boundary-`+winnersBoundaries[index]+`">
                    <p>`+party2Name+`</p>
        </div>
        `
    }
});
}

function showGerrymanderingPlot(){
    btnClickAudio();
    suspenseAudio();
    document.getElementById("plotting").classList.toggle("hide");
}

function showGerrymanderedElection(){
    btnClickAudio();
    document.getElementById("gerrymandered").classList.toggle("hide");
}

function showGerrymanderedElectionResults(){
    btnClickAudio();
    electionWinnerAudio();
    document.getElementById("gerrymandered-election-winner").classList.toggle("hide");
    document.getElementById("placeholder8").classList.toggle("hide");
    document.getElementById("geg-winners").classList.toggle("hide");
    document.getElementById("wait-what-button").classList.toggle("hide");
}

function showPotentialSolutions(){
    btnClickAudio();
    document.getElementById("solution-video").classList.toggle("hide");
}

function showWaitWhat(){
    btnClickAudio();
    document.getElementById("wait-what").classList.toggle("hide");
}

function showOurSolution(){
    btnClickAudio();
    document.getElementById("solution-and-conclusion").classList.toggle("hide");
}