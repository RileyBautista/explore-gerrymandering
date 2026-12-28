const submitButton = document.getElementById("submit");
var randomStuff = document.getElementById("random-stuff");
var pickYoParties = document.getElementById("pick-yo-parties");
let party1, party1Name, party1Image;
let party2, party2Name, party2Image;

submitButton.addEventListener("click", finalizeParties);

function finalizeParties(){
    party1 = document.getElementById("party1selectionid").value;
    party2 = document.getElementById("party2selectionid").value;
    setPartyVariables();
    updateWebsite();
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
    document.getElementById("party1Img").src = party1Image;
    document.getElementById("party2Img").src = party2Image;
    pickYoParties.remove();
    firstElectionGraph();
}

function firstElectionGraph(){
    const firstElection = [
        1,1,2,2,2,
        1,1,1,2,1,
        1,1,2,2,2,
        1,1,2,1,2,
        1,1,1,2,2,
    ]

    const electionBoundaries = [
        1,2,3,4,5,
        1,2,3,4,5,
        1,2,3,4,5,
        1,2,3,4,5,
        1,2,3,4,5,
    ]
    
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
}