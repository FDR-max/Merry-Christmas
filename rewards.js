(() => {
  const grid = document.getElementById("reward-grid");
  const status = document.getElementById("reward-status");
  const unlockedDays = new Set();
  let epiphanyOpened = false;

  try {
    for (let day = 1; day <= 12; day += 1) {
      if (window.localStorage.getItem(`merry-christmas-puzzle-reward-${day}`) === "true") {
        unlockedDays.add(day);
      }
    }
    epiphanyOpened = window.localStorage.getItem("merry-christmas-epiphany-opened") === "true";
    status.textContent = "Unlocked presents are saved in this browser.";
  } catch (error) {
    console.error("Unable to read saved puzzle rewards.", error);
    unlockedDays.clear();
    status.textContent = "This browser couldn't access saved rewards. Enable site storage to view unlocked presents.";
  }

  for (let day = 1; day <= 12; day += 1) {
    const unlocked = unlockedDays.has(day);
    const card = document.createElement("li");
    card.className = `reward-card reward-card--${unlocked ? "unlocked" : "locked"}`;

    const heading = document.createElement("h2");
    heading.textContent = `Day ${day}`;

    const present = document.createElement("div");
    present.className = "present";
    present.setAttribute("aria-hidden", "true");
    const bow = document.createElement("span");
    bow.className = "present-bow";
    const lid = document.createElement("span");
    lid.className = "present-lid";
    lid.append(bow);
    const body = document.createElement("span");
    body.className = "present-body";
    present.append(lid, body);

    const message = document.createElement("p");
    message.className = unlocked ? "reward-message" : "reward-locked-message";
    message.textContent = unlocked
      ? window.christmasRewards[day - 1]
      : `Solve Day ${day}'s puzzle to open this present.`;

    card.append(heading, present, message);
    grid.append(card);
  }

  const epiphanyCard = document.createElement("li");
  epiphanyCard.className = `reward-card reward-card--epiphany reward-card--${epiphanyOpened ? "unlocked" : "locked"}`;

  const epiphanyHeading = document.createElement("h2");
  epiphanyHeading.textContent = "Day 13 · Epiphany";

  const epiphanyPresent = document.createElement("div");
  epiphanyPresent.className = "present";
  epiphanyPresent.setAttribute("aria-hidden", "true");
  const epiphanyBow = document.createElement("span");
  epiphanyBow.className = "present-bow";
  const epiphanyLid = document.createElement("span");
  epiphanyLid.className = "present-lid";
  epiphanyLid.append(epiphanyBow);
  const epiphanyBody = document.createElement("span");
  epiphanyBody.className = "present-body";
  epiphanyPresent.append(epiphanyLid, epiphanyBody);

  const epiphanyMessage = document.createElement("p");
  epiphanyMessage.className = epiphanyOpened ? "reward-message" : "reward-locked-message";
  epiphanyMessage.textContent = epiphanyOpened
    ? window.christmasRewards[12]
    : "Press the Epiphany button to open this special present.";

  epiphanyCard.append(epiphanyHeading, epiphanyPresent, epiphanyMessage);
  grid.append(epiphanyCard);
})();
