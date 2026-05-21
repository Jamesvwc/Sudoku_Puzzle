// handle navigation between pages
function beginButton() { 
    let name = savedName(); //stores the name in a variable
    
    if (!name) { //if name is null, return the function
        alert("Please enter a valid name");
        return;
    } else { //else load next screen
        window.location.href = "/difficulty.html";
    }
}

function selectDifficulty(difficulty) { //gets the difficulty from the difficulty page
    localStorage.setItem('selectedDifficulty', difficulty);
    
    fetch('/set-difficulty', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ difficulty: difficulty })
    }).then(() => {
        setTimeout(function() {
            window.location.href = '/sudoku.html'; //sends the user to the sudoku with chosen difficulty. delay to give server time to respond
          }, 50);
    });
}

function savedName () { //reads the name from the beginning page and returns the name
    const name = document.getElementById('playerName').value;
    if (name.trim() !== '') {
        localStorage.setItem('savedName', name);
        return name;
    } else {
        return null;
    }
}

function getName () { //sends the name from the beginning page to the congratulations page
    const savedName = localStorage.getItem('savedName');
    const savedTime = localStorage.getItem('timer');
    document.getElementById("name").innerText = `Congratulations ${savedName}!`
    document.getElementById("time").innerText = `You finished the sudoku in ${savedTime}!`
}

function goBack() { //function to go back to the difficulty page
    window.location.href = "difficulty.html";
}

function quitGame() { //function to go to the home page
    window.location.href = "index.html";
}