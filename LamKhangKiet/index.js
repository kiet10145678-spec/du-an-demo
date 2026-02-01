const symbols = ['🍎', '🍌', '🍇', '🍓', '🍍', '🥝', '🍉', '🍑'];
  let deck = [];
  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let matchesFound = 0;

  const gameBoard = document.getElementById('game-board');
  const statusDiv = document.getElementById('status');

  function shuffle(array) {
    for (let i = array.length -1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  function createDeck() {
    deck = [];
    for (let symbol of symbols) {
      deck.push({symbol: symbol, matched: false});
      deck.push({symbol: symbol, matched: false});
    }
    shuffle(deck);
  }

  function renderBoard() {
    gameBoard.innerHTML = '';
    for (let i = 0; i < deck.length; i++) {
      const cardDiv = document.createElement('div');
      cardDiv.className = 'card';
      cardDiv.dataset.index = i;
      cardDiv.innerHTML = '';
      cardDiv.addEventListener('click', handleCardClick);
      gameBoard.appendChild(cardDiv);
    }
  }

  function handleCardClick(e) {
    if (lockBoard) return;

    const index = e.currentTarget.dataset.index;
    const cardData = deck[index];
    const cardDiv = e.currentTarget;

    if (cardDiv.classList.contains('flipped') || cardDiv.classList.contains('matched')) {
      return;
    }

    flipCard(cardDiv, cardData.symbol);

    if (!firstCard) {
      firstCard = {div: cardDiv, data: cardData};
    } else if (!secondCard && cardDiv !== firstCard.div) {secondCard = {div: cardDiv, data: cardData};
      checkForMatch();
    }
  }

  function flipCard(div, symbol) {
    div.innerHTML = symbol;
    div.classList.add('flipped');
  }

  function unflipCards() {
    setTimeout(() => {
      firstCard.div.innerHTML = '';
      secondCard.div.innerHTML = '';
      firstCard.div.classList.remove('flipped');
      secondCard.div.classList.remove('flipped');
      resetSelection();
    }, 1000);
  }

  function disableCards() {
    firstCard.div.classList.add('matched');
    secondCard.div.classList.add('matched');
  }

  function checkForMatch() {
    if (firstCard.data.symbol === secondCard.data.symbol) {
      disableCards();
      matchesFound++;
      if (matchesFound === symbols.length) {
        statusDiv.innerHTML = 'Congratulations! You found all pairs!';
      }
      resetSelection();
    } else {
      lockBoard = true;
      unflipCards();
      lockBoard = false;
    }
  }

  function resetSelection() {
    firstCard = null;
    secondCard = null;
  }

  function restartGame() {
    createDeck();
    renderBoard();
    matchesFound = 0;
    statusDiv.innerHTML = 'Find all pairs!';
  }
// Reset selection
  function resetSelection() {
    firstCard = null;
    secondCard = null;
  }

  // Update score
  function updateScore() {
    score++;
    scoreDisplay.innerText = `Score: ${score}`;
  }
  // Initialize game
  restartGame();