const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson",
];
const upperName = (players) =>
  players
    .map((element) => element.toUpperCase())
    .forEach((element) => console.log(element));
upperName(playerNames);
