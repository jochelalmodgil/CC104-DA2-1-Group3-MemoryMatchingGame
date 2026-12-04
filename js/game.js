// initialize
let attempts = 0;
let matches = 0;
let currentMode = "";
let firstCard = null;
let secondCard = null;
let lockBoard = false;

let cardClickSound;
let playWrongAfterClick = false;

$('#easy-box').click(function(){

    currentMode = "easy";
    $('#current-mode')
    .text('🎄 EASY MODE')
    .removeClass('hidden');

    $('#level-display').text('Selected: Easy Mode');

    shuffledCards = shuffle([...level1Cards]);

    $('#mode-selection').hide();
    $('#game-area').removeClass('hidden');

    renderBoard();
});

$('#hard-box').click(function(){

    currentMode = "hard";
    $('#current-mode')
    .text('🔥 HARD MODE')
    .removeClass('hidden');

    $('#level-display').text('Selected: Hard Mode');

    shuffledCards = shuffle([...level2Cards]);

    $('#mode-selection').hide();
    $('#game-area').removeClass('hidden');

    renderBoard();
});

let level1Cards = [
    {
        id: 1,
        name: "gift",
        content: '<img src="images/gift.png" alt="Gift">'
    },
    {
        id: 2,
        name: "gift",
        content: '<img src="images/gift.png" alt="Gift">'
    },

    {
        id: 3,
        name: "tree",
        content: '<img src="images/tree.png" alt="Tree">'
    },
    {
        id: 4,
        name: "tree",
        content: '<img src="images/tree.png" alt="Tree">'
    },

    {
        id: 5,
        name: "santa",
        content: '<img src="images/santa.png" alt="Santa">'
    },
    {
        id: 6,
        name: "santa",
        content: '<img src="images/santa.png" alt="Santa">'
    },

    {
        id: 7,
        name: "snowflake",
        content: '<img src="images/snowflake.png" alt="Snowflake">'
    },
    {
        id: 8,
        name: "snowflake",
        content: '<img src="images/snowflake.png" alt="Snowflake">'
    },

    {
        id: 9,
        name: "bell",
        content: '<img src="images/bell.png" alt="Bell">'
    },
    {
        id: 10,
        name: "bell",
        content: '<img src="images/bell.png" alt="Bell">'
    },

    {
        id: 11,
        name: "deer",
        content: '<img src="images/deer.png" alt="Deer">'
    },
    {
        id: 12,
        name: "deer",
        content: '<img src="images/deer.png" alt="Deer">'
    }
];


let level2Cards = [
    {
        id: 1,
        name: "pair1",
        content: '<img src="images/pair1.png" alt="Pair 1">'
    },
    {
        id: 2,
        name: "pair1",
        content: '<img src="images/pair1.png" alt="Pair 1">'
    },

    {
        id: 3,
        name: "pair2",
        content: '<img src="images/pair2.png" alt="Pair 2">'
    },
    {
        id: 4,
        name: "pair2",
        content: '<img src="images/pair2.png" alt="Pair 2">'
    },

    {
        id: 5,
        name: "pair3",
        content: '<img src="images/pair3.png" alt="Pair 3">'
    },
    {
        id: 6,
        name: "pair3",
        content: '<img src="images/pair3.png" alt="Pair 3">'
    },

    {
        id: 7,
        name: "pair4",
        content: '<img src="images/pair4.png" alt="Pair 4">'
    },
    {
        id: 8,
        name: "pair4",
        content: '<img src="images/pair4.png" alt="Pair 4">'
    },

    {
        id: 9,
        name: "pair5",
        content: '<img src="images/pair5.png" alt="Pair 5">'
    },
    {
        id: 10,
        name: "pair5",
        content: '<img src="images/pair5.png" alt="Pair 5">'
    },

    {
        id: 11,
        name: "pair6",
        content: '<img src="images/pair6.png" alt="Pair 6">'
    },
    {
        id: 12,
        name: "pair6",
        content: '<img src="images/pair6.png" alt="Pair 6">'
    }
];

// shuffle yung cards
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

let shuffledCards = [];

function renderBoard() {
    let board = $('#game-board');
    board.empty();

    shuffledCards.forEach((card, index) => {
        let cardElement = $('<div>')
            .addClass('memory-card')
            .attr('data-index', index)
            .attr('data-name', card.name)
            .text('?');


        board.append(cardElement);
    });
}

// click cards event jQuery

$('#game-board').on('click', '.memory-card', function() {

    let clickedCard = $(this);
    let index = clickedCard.attr('data-index');

    if (lockBoard || clickedCard.hasClass('flipped') || clickedCard.hasClass('matched')) {
        return;
    }

    let cardData = shuffledCards[index];

    clickedCard.html(cardData.content).addClass('flipped');

    playCardClickSound();

    if (!firstCard) {
        firstCard = {
            element: clickedCard,
            name: cardData.name
        };
        return;
    }

    secondCard = {
        element: clickedCard,
        name: cardData.name
    };

    attempts++;
    $('#attempts').text(attempts);

    checkForMatch();
});

function checkForMatch() {

    let isMatch = firstCard.name === secondCard.name;

    if (isMatch) {
        disableCards();
    } else {
    playWrongAfterClick = true;
    unflipCards();
}
}

function disableCards() {

    firstCard.element
        .removeClass('flipped')
        .addClass('matched');

    secondCard.element
        .removeClass('flipped')
        .addClass('matched');

        playCorrectMatchSound();



    matches++;
    $('#matches').text(`${matches} / 6`);

    checkWin();

    resetBoardState();
}

let victoryJingle;
let snowflakeSparkle;

// Victory Sound Effects
function playVictorySound() {
    victoryJingle = new Audio('sounds/victory-jingle.mp3');
    snowflakeSparkle = new Audio('sounds/snowflake-sparkle.mp3');

    victoryJingle.play();

    setTimeout(function() {
        if (victoryJingle && !victoryJingle.paused) {
            snowflakeSparkle.play();
        }
    }, 500);
}

// Wrong Match Sound Effect
function playWrongMatchSound() {
    let wrongMatchSound = new Audio('sounds/wrong-match.mp3');
    wrongMatchSound.play();
}

// Correct Match Sound Effect
function playCorrectMatchSound() {
    let correctMatchSound = new Audio('sounds/correct-match.mp3');
    correctMatchSound.play();
}

// Card Click Sound Effect

function playCardClickSound() {
    cardClickSound = new Audio('sounds/card-click.mp3');

    cardClickSound.onended = function() {
        if (playWrongAfterClick) {
            playWrongAfterClick = false;
            playWrongMatchSound();
        }
    };

    cardClickSound.play();
}


// Stop Victory Sound Effects
function stopVictorySound() {
    if (victoryJingle) {
        victoryJingle.pause();
        victoryJingle.currentTime = 0;
    }

    if (snowflakeSparkle) {
        snowflakeSparkle.pause();
        snowflakeSparkle.currentTime = 0;
    }
}


function checkWin() {

    if (matches === 6) {

        playVictorySound();

        $('#snowflakes').removeClass('hidden');

        $('#final-attempts').text(
    `You completed ${currentMode.toUpperCase()} Mode!`
        );

        $('#victory-screen').removeClass('hidden');
    }
}

function unflipCards() {

    lockBoard = true;

    let flipBackDelay = currentMode === "hard" ? 2000: 1000;

    setTimeout(() => {

       firstCard.element
            .html('?')
            .removeClass('flipped');

        secondCard.element
            .html('?')
            .removeClass('flipped');
        resetBoardState();

    }, flipBackDelay);
}

function resetBoardState() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

// Restart Game

$('#restart-btn').click(function () {

    $('#snowflakes').addClass('hidden');

    $('#victory-screen').addClass('hidden');
    
    attempts = 0;
    matches = 0;
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    $('#attempts').text('0');
    $('#matches').text('0 / 6');
    
    currentMode = "";

    shuffledCards = [];

    $('#current-mode').addClass('hidden');

    $('#level-display').text('Choose a Mode');

    $('#mode-selection').show();

    $('#game-area').addClass('hidden');

renderBoard();
});

// Play Again Button
$('#play-again-btn').click(function () {
    stopVictorySound();
    $('#restart-btn').click();
});

// Background Music Toggle
const bgMusic = document.getElementById("bg-music");
const musicToggleBtn = document.getElementById("music-toggle-btn");

musicToggleBtn.addEventListener("click", async function () {
    if (bgMusic.paused) {
        try {
            await bgMusic.play();

            musicToggleBtn.classList.add("is-on");
            musicToggleBtn.setAttribute("aria-pressed", "true");
            musicToggleBtn.setAttribute("aria-label", "Turn music off");

        } catch (error) {
            console.log("Music could not play:", error);
        }
    } else {
        bgMusic.pause();

        musicToggleBtn.classList.remove("is-on");
        musicToggleBtn.setAttribute("aria-pressed", "false");
        musicToggleBtn.setAttribute("aria-label", "Turn music on");
    }
});