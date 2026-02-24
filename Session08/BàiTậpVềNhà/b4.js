const players = [
  "Messi - Forward - 25",
  "Ronaldo - Forward - 30",
  "Neymar - Forward - 18",
  "De Bruyne - Midfielder - 8",
  "Kante - Midfielder - 2",
  "Van Dijk - Defender - 5",
  "Alisson - Goalkeeper - 0",
];
const getReversedNames = (players) => {
  const name = players.map((element) => element.split(" - ").reverse());
  name.forEach((element) => {
    console.log(element[0]);
  });
};
getReversedNames(players);
