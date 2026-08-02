    // If localStorage have nothing inside it bcz we hit the Reset Button then it will return null
    // that's why we used OR(||) operator so that if null then it will give default values which are 0.
    const score = JSON.parse(localStorage.getItem('score')) || {Wins: 0, Losses: 0, Ties: 0};

    function playgame() {
        const randomMove = Math.random() * 3;
    
    let computersMove = '';
    if (randomMove < 1) {
        computersMove = 'Rock';
    }
    else if (randomMove < 2) {
        computersMove = 'Paper';
    }
    else if (randomMove < 3) {
        computersMove = 'Scissor';
    }
    return computersMove;
    }

    function playRPSgame(userMove) {
        const computersMove = playgame();

    let result = '';
    if (computersMove === userMove) {
        result = 'It is a Tie!';
    }
    else if ((userMove === 'Rock' && computersMove === 'Scissor') ||
            (userMove === 'Paper' && computersMove === 'Rock') ||
            (userMove === 'Scissor' && computersMove === 'Paper'))
    {
        result = 'You Win!';
    }
    else {
        result = 'You Lose!';
    }

    // wins, losses and ties
    if(result === 'You Win!') {
        score.Wins += 1;
    }
    else if (result === 'You Lose!') {
        score.Losses += 1;
    }
    else {
        score.Ties += 1;
    }
    localStorage.setItem('score', JSON.stringify(score)); /*1st value is name & 2nd is what we want stored
    JSON: JavaScript Object Notation, JSON is used when we send of get data to/from other computers
    & another reason is that JSON is recognized by every programming language so it's universal */
    updateScore();
    document.querySelector('#showing-results').textContent = `${result}`;
    document.querySelector('#showing-moves').textContent = `You Picked: ${userMove} | Computer Picked: ${computersMove}`;    
    }
    
    function updateScore() {
        document.querySelector('#showing-score').textContent = 
         `Wins: ${score.Wins} | Losses: ${score.Losses} | Ties: ${score.Ties}`;
    }
    updateScore();

    function resetButtonStyling() {
        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        this.style.backgroundColor = randomColor;
    }
    const reset = document.querySelector('.resetBtn');
    reset.addEventListener('click', resetButtonStyling);
