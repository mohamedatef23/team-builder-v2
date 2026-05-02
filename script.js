let players = JSON.parse(localStorage.getItem("players")) || [];

const ratingMap = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1
};

// حفظ البيانات
function savePlayers() {
  localStorage.setItem("players", JSON.stringify(players));
}

// إضافة لاعب
function addPlayer() {
  const name = document.getElementById("name").value.trim();
  const level = document.getElementById("level").value;

  if (!name) return alert("اكتب اسم اللاعب");

  players.push({ name, level });

  document.getElementById("name").value = "";

  savePlayers();
  renderPlayers();
}

// عرض اللاعبين
function renderPlayers() {
  const list = document.getElementById("players");
  list.innerHTML = "";

  players.forEach((p, index) => {
    list.innerHTML += `
      <li>
        <span>${index + 1}. ${p.name}</span>

        <div>
          <select onchange="updateLevel(${index}, this.value)">
            <option value="A" ${p.level === "A" ? "selected" : ""}>A</option>
            <option value="B" ${p.level === "B" ? "selected" : ""}>B</option>
            <option value="C" ${p.level === "C" ? "selected" : ""}>C</option>
            <option value="D" ${p.level === "D" ? "selected" : ""}>D</option>
            <option value="E" ${p.level === "E" ? "selected" : ""}>E</option>
          </select>

          <button onclick="removePlayer(${index})">❌</button>
        </div>
      </li>
    `;
  });
}

// تعديل المستوى
function updateLevel(index, newLevel) {
  players[index].level = newLevel;
  savePlayers();
  renderPlayers();
}

// حذف لاعب
function removePlayer(index) {
  players.splice(index, 1);
  savePlayers();
  renderPlayers();
}

// 🔀 ترتيب عشوائي
function shufflePlayers() {
  for (let i = players.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [players[i], players[j]] = [players[j], players[i]];
  }

  savePlayers();      // مهم جدًا
  renderPlayers();
}

// ⚽ تكوين الفرق (توزيع عادل)
function generateTeams() {
  const teamsCount = parseInt(document.getElementById("teamsCount").value);

  if (!teamsCount || teamsCount < 2) {
    alert("حدد عدد فرق صحيح");
    return;
  }

  let ratedPlayers = players.map(p => ({
    ...p,
    score: ratingMap[p.level]
  }));

  ratedPlayers.sort((a, b) => b.score - a.score);

  let teams = Array.from({ length: teamsCount }, () => []);
  let sums = new Array(teamsCount).fill(0);

  ratedPlayers.forEach(player => {
    let minIndex = 0;

    for (let i = 1; i < teamsCount; i++) {
      if (sums[i] < sums[minIndex]) {
        minIndex = i;
      }
    }

    teams[minIndex].push(player);
    sums[minIndex] += player.score;
  });

  let resultHTML = "";

  teams.forEach((team, i) => {
    resultHTML += `
      <h2>Team ${i + 1} (${sums[i]})</h2>
      ${team.map(p => p.name).join("<br>")}
    `;
  });

  document.getElementById("result").innerHTML = resultHTML;
}

// أول تحميل
renderPlayers();