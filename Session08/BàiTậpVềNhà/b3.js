const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];
const position = prompt("Nhập vị trí của cầu thue: ");
const filterPlayers = (position, players) => {
  players.forEach((player) => {
    if (player.includes(position)) {
      console.log(player);
    }
  });
};
filterPlayers(position, players);
