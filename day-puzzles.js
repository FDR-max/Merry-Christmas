(() => {
  const match = window.location.pathname.match(/Day(\d+)\.html$/i);
  const day = match ? Number(match[1]) : 0;
  const content = document.getElementById("puzzle-content");
  const feedback = document.getElementById("puzzle-feedback");
  if (!content || !feedback || day < 1 || day > 12) return;

  const answerForm = (placeholder, check) => {
    content.innerHTML = `
      <form class="puzzle-controls">
        <label class="sr-only" for="puzzle-answer">Your answer</label>
        <input id="puzzle-answer" autocomplete="off" placeholder="${placeholder}" required>
        <button class="puzzle-button" type="submit">Check answer</button>
      </form>`;
    content.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      check(content.querySelector("input").value);
    });
  };

  const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const celebrationMessages = [
    "You found the partridge - may this first little victory start your Christmas with joy!",
    "Two turtle doves, one clever solver - beautifully done!",
    "Three French hens are cheering for you - what a lovely solve!",
    "Calling birds found! Let your success ring out.",
    "All the pairs are together - your memory is a gift!",
    "Six geese a-laying, and one puzzle expertly solved!",
    "Your swan, egg, and hatchling are in perfect order - wonderful work!",
    "Every match is made - what a naturally good solve!",
    "The dancers are ready to celebrate your crossword triumph!",
    "Twenty leaps and one brilliant answer - hooray!",
    "Eleven pipers piping a tune for your clever solve!",
    "The final verse is complete - what a joyful Christmas finale!"
  ];
  // Edit these lines to customize the second popup message for each day.
  const celebrationExtraMessages = [
    "Movie date, your choice of food and movie",
    "Full 'say anything' vent",
    "Back massage on me, for however long you decide",
    "Hours of cuddles in a bed of your choosing",
    "A day of no decisions, let me take care of you",
    "Let's make some biscuits together",
    "A dog walk with either or both dogs",
    "A lunch date on me, your choice of cafe or restaurant",
    "Go shopping in my wardrobe, entitled to one piece of clothing",
    "A day of matching outfits, your choice of clothing",
    "A day of shopping, for you, spennding my money.",
    "A complete 'YES DAY' doing anything you decide, when and where."
  ];
  let celebrationShown = false;
  const showCelebration = () => {
    if (celebrationShown) return;
    celebrationShown = true;

    const style = document.createElement("style");
    style.textContent = `
      .victory-dialog {
        width: min(420px, calc(100% - 32px));
        padding: 28px;
        border: 2px solid var(--gold);
        border-radius: 24px;
        color: var(--ink);
        background: var(--cream);
        box-shadow: 0 18px 48px rgb(18 61 50 / 30%);
        text-align: center;
      }
      .victory-dialog::backdrop { background: rgb(18 35 27 / 62%); }
      .victory-dialog h2 { margin: 0 0 8px; color: var(--forest); font-size: 1.8rem; }
      .victory-dialog p { margin: 0 0 12px; color: #4a5d50; font: 1rem/1.5 Arial, sans-serif; text-align: center; text-shadow: none; }
      .victory-dialog .victory-extra-message { margin-bottom: 20px; font-style: italic; }
      .victory-fireworks { display: flex; min-height: 82px; align-items: center; justify-content: center; gap: 14px; font-size: 2.5rem; }
      .victory-fireworks span { animation: victory-burst 1.1s ease-in-out 2 both; }
      .victory-fireworks span:nth-child(2) { animation-delay: 160ms; }
      .victory-fireworks span:nth-child(3) { animation-delay: 320ms; }
      @keyframes victory-burst {
        0% { opacity: 0; transform: translateY(12px) scale(0.35) rotate(-18deg); }
        55% { opacity: 1; transform: translateY(-8px) scale(1.2) rotate(10deg); }
        100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
      }
      @media (prefers-reduced-motion: reduce) {
        .victory-fireworks span { animation: none; }
      }
    `;
    document.head.append(style);

    const dialog = document.createElement("dialog");
    dialog.className = "victory-dialog";
    dialog.setAttribute("aria-labelledby", "victory-title");
    dialog.innerHTML = `<div class="victory-fireworks" aria-hidden="true"><span>🎆</span><span>✨</span><span>🎇</span></div><h2 id="victory-title">Day ${day} solved!</h2><p>${celebrationMessages[day - 1]}</p><p class="victory-extra-message">${celebrationExtraMessages[day - 1]}</p><button class="puzzle-button" type="button">Keep going</button>`;
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  };
  const report = (correct, success, retry = "Not quite - give it another try.") => {
    feedback.textContent = correct ? success : retry;
    if (correct) showCelebration();
  };
  const answer = (value, expected, success, accepted = []) => {
    const guess = normalize(value);
    report([expected, ...accepted].some((item) => normalize(item) === guess), success);
  };

  switch (day) {
    case 1:
      answerForm("What am I?", (value) =>
        answer(value, "partridge", "That's right! You solved the partridge riddle."));
      break;

    case 2:
      answerForm("Type the two-word gift", (value) =>
        answer(value, "turtle doves", "Lovely unscrambling - the gift is two turtle doves."));
      break;

    case 3: {
      const options = ["Three French hens", "Four calling birds", "Two turtle doves"];
      content.innerHTML = `<div class="puzzle-options">${options.map((option) =>
        `<button class="puzzle-option" type="button">${option}</button>`).join("")}</div>`;
      content.querySelectorAll(".puzzle-option").forEach((button) => {
        button.addEventListener("click", () => {
          report(button.textContent === options[0], "Correct! Three French hens are the third day's gift.");
        });
      });
      break;
    }

    case 4: {
      const word = "CALLINGBIRDS";
      const filler = "PINEHOLLYSTAR";
      const rows = Array.from({ length: word.length }, (_, rowIndex) =>
        Array.from({ length: word.length }, (_, columnIndex) =>
          columnIndex === rowIndex
            ? word[rowIndex]
            : filler[(rowIndex * word.length + columnIndex) % filler.length]
        ).join("")
      );
      const selected = new Set();
      content.innerHTML = `<div class="word-grid" aria-label="Letter grid">${rows.flatMap((row, rowIndex) =>
        [...row.slice(0, 12).padEnd(12, "X")].map((letter, columnIndex) =>
          `<button class="word-cell" type="button" aria-pressed="false" aria-label="Row ${rowIndex + 1}, column ${columnIndex + 1}, ${letter}">${letter}</button>`
        )).join("")}</div><div class="puzzle-controls"><button class="puzzle-button" type="button" data-check>Check word</button><button class="puzzle-option" type="button" data-clear>Clear selection</button></div>`;
      const cells = [...content.querySelectorAll(".word-cell")];
      const targetCells = new Set(cells.filter((_, index) =>
        Math.floor(index / 12) === index % 12));
      cells.forEach((cell) => cell.addEventListener("click", () => {
        const pressed = cell.getAttribute("aria-pressed") === "true";
        cell.setAttribute("aria-pressed", String(!pressed));
        if (pressed) selected.delete(cell);
        else selected.add(cell);
      }));
      content.querySelector("[data-clear]").addEventListener("click", () => {
        selected.clear();
        cells.forEach((cell) => cell.setAttribute("aria-pressed", "false"));
        feedback.textContent = "";
      });
      content.querySelector("[data-check]").addEventListener("click", () =>
        report(selected.size === targetCells.size && [...selected].every((cell) => targetCells.has(cell)), "You found CALLINGBIRDS!"));
      break;
    }

    case 5: {
      const pairs = [["💍", "ring"], ["⭐", "star"], ["🎁", "gift"], ["🔔", "bell"]];
      const shuffledPairs = [...pairs];
      for (let index = shuffledPairs.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffledPairs[index], shuffledPairs[swapIndex]] = [shuffledPairs[swapIndex], shuffledPairs[index]];
      }
      const cards = [...shuffledPairs, ...shuffledPairs.slice(1), shuffledPairs[0]]
        .map(([icon, pair]) => ({ icon, pair }));
      let first = null;
      let locked = false;
      let found = 0;
      content.innerHTML = `<div class="memory-grid">${cards.map((card, index) =>
        `<button class="memory-card" type="button" data-pair="${card.pair}" aria-label="Hidden card ${index + 1}">?</button>`
      ).join("")}</div>`;
      const buttons = [...content.querySelectorAll(".memory-card")];
      buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
          if (locked || button.classList.contains("is-matched") || button.textContent !== "?") return;
          button.textContent = cards[index].icon;
          button.setAttribute("aria-label", cards[index].pair);
          if (!first) {
            first = button;
            return;
          }
          if (first.dataset.pair === button.dataset.pair) {
            first.classList.add("is-matched");
            button.classList.add("is-matched");
            found += 1;
            first = null;
            if (found === pairs.length) report(true, "All four pairs found - the rings are sparkling!");
          } else {
            locked = true;
            const previous = first;
            first = null;
            window.setTimeout(() => {
              [previous, button].forEach((card) => {
                card.textContent = "?";
                card.setAttribute("aria-label", "Hidden card");
              });
              locked = false;
            }, 750);
          }
        });
      });
      break;
    }

    case 6:
      answerForm("Decode the message", (value) =>
        answer(value, "six geese a laying", "Decoded! Six geese a-laying."));
      break;

    case 7: {
      const steps = ["Swan", "Egg", "Hatchling"];
      const order = [];
      content.innerHTML = `<div class="puzzle-options">${steps.map((step) =>
        `<button class="order-option" type="button" data-step="${step}">${step}</button>`
      ).join("")}</div><div class="order-list" aria-live="polite" aria-label="Your chosen order"></div><div class="puzzle-controls"><button class="puzzle-button" type="button" data-check>Check order</button><button class="puzzle-option" type="button" data-reset>Start over</button></div>`;
      const orderDisplay = content.querySelector(".order-list");
      const updateOrder = () => {
        orderDisplay.replaceChildren(...order.map((step, index) => {
          const item = document.createElement("span");
          item.textContent = `${index + 1}. ${step}`;
          return item;
        }));
      };
      content.querySelectorAll("[data-step]").forEach((button) => {
        button.addEventListener("click", () => {
          if (!order.includes(button.dataset.step)) {
            order.push(button.dataset.step);
            button.disabled = true;
            updateOrder();
          }
        });
      });
      content.querySelector("[data-reset]").addEventListener("click", () => {
        order.length = 0;
        content.querySelectorAll("[data-step]").forEach((button) => { button.disabled = false; });
        updateOrder();
        feedback.textContent = "";
      });
      content.querySelector("[data-check]").addEventListener("click", () =>
        report(order.join(",") === "Egg,Hatchling,Swan", "Perfect order: egg, hatchling, then swan."));
      break;
    }

    case 8: {
      const matches = [
        ["Milk", "Cow"], ["Egg", "Hen"], ["Feather", "Goose"], ["Honey", "Bee"]
      ];
      const choices = ["Cow", "Hen", "Goose", "Bee"];
      content.innerHTML = `<div class="match-list">${matches.map(([gift], index) =>
        `<label class="match-row"><span>${gift}</span><select data-match="${index}" aria-label="Match ${gift}"><option value="">Choose a match</option>${choices.map((choice) => `<option>${choice}</option>`).join("")}</select></label>`
      ).join("")}</div><div class="puzzle-controls"><button class="puzzle-button" type="button" data-check>Check matches</button></div>`;
      content.querySelector("[data-check]").addEventListener("click", () => {
        const correct = [...content.querySelectorAll("[data-match]")].every((select, index) =>
          select.value === matches[index][1]);
        report(correct, "All matched! Milk, eggs, feathers, and honey are in the right place.");
      });
      break;
    }

    case 9: {
      const entries = [
        { word: "SWAY", cells: [[0, 1], [1, 1], [2, 1], [3, 1]] },
        { word: "WALTZ", cells: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]] }
      ];
      const letters = new Map();
      entries.forEach(({ word, cells }) => cells.forEach(([row, column], index) =>
        letters.set(`${row}-${column}`, word[index])));
      content.innerHTML = `<div class="crossword-clues"><p><strong>1 Down:</strong> Move gently from side to side to music.</p><p><strong>2 Across:</strong> A smooth ballroom dance.</p></div><div class="crossword-grid" role="group" aria-label="Mini dance crossword">${Array.from({ length: 25 }, (_, index) => {
        const row = Math.floor(index / 5);
        const column = index % 5;
        const key = `${row}-${column}`;
        return letters.has(key)
          ? `<input class="crossword-cell" data-letter="${letters.get(key)}" maxlength="1" autocomplete="off" aria-label="Row ${row + 1}, column ${column + 1}">`
          : `<span class="crossword-empty" aria-hidden="true"></span>`;
      }).join("")}</div><div class="puzzle-controls"><button class="puzzle-button" type="button" data-check>Check crossword</button></div>`;
      content.querySelector("[data-check]").addEventListener("click", () => {
        const correct = [...content.querySelectorAll("[data-letter]")].every((input) =>
          normalize(input.value) === normalize(input.dataset.letter));
        report(correct, "Crossword complete - the dancers are ready to celebrate!");
      });
      break;
    }

    case 10:
      answerForm("Number of leaps", (value) =>
        report(Number(value) === 20, "That's 20 leaps altogether."));
      break;

    case 11:
      answerForm("What is the gift?", (value) =>
        answer(value, "eleven pipers piping", "Exactly - eleven pipers piping."));
      break;

    case 12: {
      const answers = ["drummers drumming", "pipers piping", "lords leaping"];
      content.innerHTML = `<div class="cloze-list">${answers.map((_, index) =>
        `<label class="puzzle-controls"><span>${12 - index}.</span><input data-gap="${index}" autocomplete="off" placeholder="Complete this gift" aria-label="Gift ${12 - index}"></label>`
      ).join("")}</div><div class="puzzle-controls"><button class="puzzle-button" type="button" data-check>Finish the verse</button></div>`;
      content.querySelector("[data-check]").addEventListener("click", () => {
        const correct = [...content.querySelectorAll("[data-gap]")].every((input, index) =>
          normalize(input.value) === normalize(answers[index]));
        report(correct, "You completed the final verse - what a joyful finale!");
      });
      break;
    }
  }
})();
