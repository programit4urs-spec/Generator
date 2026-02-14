const styles = {
  gaming: ["xX", "Pro", "Ultra", "Dark", "K1ng", "Z3r0", "Vortex", "Blaze"],
  aesthetic: ["luv", "vibe", "moon", "sky", "angel", "dream", "soft", "glow"],
  dark: ["void", "shadow", "crypt", "night", "grim", "phantom", "hex", "reaper"],
  short: ["rx", "zx", "ix", "ox", "ax", "qx", "vx"]
};

const leetMap = {
  a: ["4", "@"],
  e: ["3"],
  i: ["1", "!"],
  o: ["0"],
  s: ["5", "$"]
};

let currentStyle = "gaming";
let usedNicknames = new Set();

window.onload = loadFavorites;

function mutateWord(word) {
  let newWord = "";
  for (let char of word.toLowerCase()) {
    if (leetMap[char] && Math.random() > 0.5) {
      const options = leetMap[char];
      newWord += options[Math.floor(Math.random() * options.length)];
    } else {
      newWord += char;
    }
  }
  return newWord;
}

function generate() {
  const wordInput = document.getElementById("inputWord").value.trim();
  if (!wordInput) return;

  const results = document.getElementById("results");
  results.innerHTML = "";

  const styleArray = styles[currentStyle];
  const generatedNow = new Set();

  while (generatedNow.size < 100) {
    const baseWord = Math.random() > 0.5
      ? mutateWord(wordInput)
      : wordInput;

    const randomWord =
      styleArray[Math.floor(Math.random() * styleArray.length)];

    const randomNumber = Math.floor(Math.random() * 99999);

    const symbols = ["_", ".", "x", "", "-"];
    const randomSymbol =
      symbols[Math.floor(Math.random() * symbols.length)];

    const formats = [
      `${randomWord}${randomSymbol}${baseWord}`,
      `${baseWord}${randomNumber}`,
      `${randomWord}${baseWord}${randomNumber}`,
      `${baseWord}${randomSymbol}${randomWord}`,
      `${randomWord}${randomNumber}${baseWord}`,
      `${baseWord}${randomNumber}${randomWord}`
    ];

    const nickname =
      formats[Math.floor(Math.random() * formats.length)];

    if (!usedNicknames.has(nickname)) {
      generatedNow.add(nickname);
      usedNicknames.add(nickname);
    }
  }

  generatedNow.forEach(nickname => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="nickname-text">${nickname}</span>

      <button class="copy-btn" onclick="copyText('${nickname}', this)">
        Copy nickname
      </button>

      <button class="fav-btn" onclick="addFavorite('${nickname}')">
        ⭐
      </button>
    `;

    results.appendChild(li);
  });
}

function randomMode() {
  const randomWords = [
    "ghost", "shadow", "nova", "storm",
    "phantom", "blade", "frost", "echo"
  ];

  const randomWord =
    randomWords[Math.floor(Math.random() * randomWords.length)];

  document.getElementById("inputWord").value = randomWord;
  generate();
}

function copyText(text, button) {
  navigator.clipboard.writeText(text);

  button.innerText = "Copied!";
  button.style.backgroundColor = "#00ff99";

  setTimeout(() => {
    button.innerText = "Copy nickname";
    button.style.backgroundColor = "";
  }, 1500);
}

function addFavorite(text) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites.push(text);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  loadFavorites();
}

function loadFavorites() {
  const favoritesList = document.getElementById("favorites");
  favoritesList.innerHTML = "";

  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  favorites.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    favoritesList.appendChild(li);
  });
}

function clearFavorites() {
  localStorage.removeItem("favorites");
  loadFavorites();
}