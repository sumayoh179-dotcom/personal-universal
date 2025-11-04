// script.js
function generateProfile() {
  const career = document.getElementById("career").value;
  const location = document.getElementById("location").value;
  const personality = document.getElementById("personality").value;
  const profile = document.getElementById("profile");

  const stories = {
    astronaut: "You pilot starships through wormholes and discover alien civilizations.",
    chef: "You run a floating kitchen serving cosmic cuisine to travelers from every galaxy.",
    hacker: "You decode encrypted dreams and rewrite digital destinies.",
    wizard: "You conjure spells that bend time and tame dragons in the sky."
  };

  const places = {
    tokyo: "a neon-lit skyline where tech and tradition dance together.",
    mars: "a red desert colony where humans and robots co-create the future.",
    atlantis: "a shimmering underwater city of crystal towers and ancient magic.",
    cybercity: "a glowing metropolis of circuits, holograms, and endless possibility."
  };

  const traits = {
    bold: "You face every challenge head-on, fearless and unstoppable.",
    mysterious: "You speak in riddles and move like shadows, always one step ahead.",
    joyful: "You radiate laughter and light, turning every moment into celebration.",
    wise: "You guide others with ancient knowledge and a calm, knowing smile."
  };

  profile.innerHTML = `
    <h2>Your Parallel Self</h2>
    <p><strong>Career:</strong> ${career}</p>
    <p><strong>Location:</strong> ${location}</p>
    <p><strong>Personality:</strong> ${personality}</p>
    <p>${stories[career]} You live in ${places[location]} ${traits[personality]}</p>
  `;
}
