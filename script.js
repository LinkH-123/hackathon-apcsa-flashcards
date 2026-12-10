const APCSA_DECK = [
  {
    id: 1,
    unit: "Strings",
    front: "What is the difference between == and .equals()?",
    back: "== compares object references; .equals() compares actual String content.",
    hint: "Think about memory location versus actual content."
  },
  {
    id: 2,
    unit: "ArrayList",
    front: "What happens when removing items from an ArrayList inside a forward for-loop?",
    back: "Removing index i shifts elements left, causing i++ to skip the next element.",
    hint: "Iterate backward or decrement i after remove()."
  },
  {
    id: 3,
    unit: "ForLoop",
    front: "Fix the logic: for (int i = 0; i > 10; i++)",
    back: "Change i > 10 to i < 10. Otherwise, the loop never executes.",
    hint: "Check whether the initial condition is true."
  },
  {
    id: 4,
    unit: "WhileLoop",
    front: "What causes an infinite while-loop?",
    back: "An infinite loop occurs when the loop condition never becomes false.",
    hint: "Check whether the loop variable is updated."
  },
  {
    id: 5,
    unit: "Strings",
    front: 'What does "computer".substring(1, 4) return?',
    back: '"omp"',
    hint: "The starting index is included, but the ending index is excluded."
  },
  {
    id: 6,
    unit: "NestedLoop",
    front: "How many times does the inner loop execute? for (int i = 0; i < 3; i++) { for (int j = 0; j < 4; j++) {} }",
    back: "12 times.",
    hint: "Multiply the outer and inner loop iterations."
  },
  {
    id: 7,
    unit: "Math",
    front: "What is the result of 7 / 2 in Java?",
    back: "3, because integer division truncates the decimal portion.",
    hint: "Both operands are integers."
  },
  {
    id: 8,
    unit: "Boolean",
    front: "What is the opposite of (x > 5 && y < 10)?",
    back: "x <= 5 || y >= 10",
    hint: "Use De Morgan's Law."
  },
  {
    id: 9,
    unit: "Math",
    front: "what does (double) (2/4)+3 return?",
    back: "3.0",
    hint: "The expression (2/4) is integer division, resulting in 0. Adding 3 gives 3.0, which is then cast to a double."
  },
  {
    id: 10,
    unit: "Methods",
    front: "What is the difference between a void method and a non-void method?",
    back: "A void method does not return a value, while a non-void method must return a value matching its declared return type.",
    hint: "Look at the return type before the method name."
  }
];
let currentCardIndex = 0;


// Updates the webpage with the current flashcard.
function updateCard(){
    const currentCard = APCSA_DECK[currentCardIndex];

    document.getElementById("question").textContent = currentCard.front;

    document.querySelector(".unit").textContent = currentCard.unit;

    document.getElementById("card-counter").textContent =
        "Card " + (currentCardIndex + 1) + " of " + APCSA_DECK.length;

    document.getElementById("answer").hidden = true;
    document.getElementById("hint").hidden = true;
}

function nextCard(){
    if (currentCardIndex < APCSA_DECK.length - 1) {
        currentCardIndex++;
        updateCard();
    }
}

function prevCard(){
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
    }
}

function showHint(){
    const hintElement = document.getElementById("hint");
    const currentCard = APCSA_DECK[currentCardIndex];

    hintElement.textContent = currentCard.hint;
    hintElement.hidden = false;
}

function flipCard(){
    const answerElement = document.getElementById("answer");
    const currentCard = APCSA_DECK[currentCardIndex];

    answerElement.textContent = currentCard.back;
    answerElement.hidden = !answerElement.hidden;
}

function updateCard(){
    const currentCard = APCSA_DECK[currentCardIndex];

    document.getElementById("question").textContent = currentCard.front;

    document.getElementById("unit").textContent = currentCard.unit;

    document.getElementById("card-counter").textContent =
        "Card " + (currentCardIndex + 1) + " of " + APCSA_DECK.length;

    document.getElementById("answer").textContent = "";

    document.getElementById("hint").textContent = "";
}

updateCard();