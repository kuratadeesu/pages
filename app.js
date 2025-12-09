// 公開するゲーム一覧
const games = [
  { title: "2048", path: "https://kuratadeesu.github.io/2048/" },
  { title: "オセロ", path: "https://kuratadeesu.github.io/othello/" },
  { title: "モグラ叩き", path: "https://kuratadeesu.github.io/moleGame/" },
  { title: "チェス", path: "https://kuratadeesu.github.io/chessGame/" },
];

// カードを自動生成
const gameList = document.getElementById("game-list");

games.forEach(game => {
  const card = document.createElement("div");
  card.className = "game-card";

  card.innerHTML = `
    <a href="${game.path}">
      ${game.title}
    </a>
  `;

  gameList.appendChild(card);
});
