const factText = document.getElementById("factOfTheHour");

const facts = [
    "The first step on the moon was on July 20, 1969 during the Apollo 11 mission by Neil Armstrong and secondly by Buzz Aldrin.",
    "Earth's gravity is approximately 9.8 m/s².",
    "Four Presidents of the United States have been assassinated.",
    "HTML, or HyperText Markup Language, was first proposed in 1989, then implemented in 1991.",
    "These facts were originally labeled 'Fun Facts', but were renamed 'Fact of the Hour'.",
    "The Declaration of Independence was signed in Philadelphia.",
    "Water is called the universal solvent because it can dissolve more substances than any other liquid.",
	"Minecraft was officially released in November 18th, 2011.",
	"A centipede despite being named with the prefix centi- meaning 100, always never has a hundred legs.",
	"This is a fact",
	"Since the debut of GIF (or Graphics Interchange Format), people have been calling it, 'Jif' or 'Gif'.",
	"PNG stands for Portable Network Graphics.",
	"The universe has three spacial dimensions.",
	"Earth 600 millions years ago, only had days that were 21 hours long.",
	"The shortest battle in history was the Anglo-Zanzibar War that lasted between 38 and 45 minutes on 27 August 1896.",
	"The Statue of Liberty originally wasn't green originally. Instead it was a different color, possibly brownish due to it being made out of copper. Then over time, the copper that made up the Statue of Liberty reacted with the air and water around it which formed patina, slowly shifting it's color to the green hue we know now in 1920.",
	"Pareidolia is the illusion of seeing randomly/accidentally recognizable patterns of lines and shapes, most referred to faces.",
	"The Seven Years' War was actually nine years in length.",
	"The Articles of Confederation was the first United States Constitution, however it failed to govern for long between 1781 to 1879 and was eventually replaced the same year.",
	"The song, Stairway to Heaven by Led Zeppelin is prohibited to be played in guitar stores.",
	"The Three Branches of Government in the United States uses a system of Checks and Balances to keep the three branches without too much power.",
	"CAPTCHA stands for Completely Automated Public Turing test to tell Computers and Humans Apart.",
	"AP Physics is widely considered to be the hardest AP course to take.",
	"The Black Plague that spread throughout Europe killed about half of it's population or about 30 million people.",
	"Dead Internet Theory is a popular theory regarding the widespread appearences of bots, suggesting that the internet is mostly comprised of bot-generated content or bot activity.",
	"Lightweb was originally a google document project, most of the articles are from google document Lightweb, but in July 2025, Lightweb had been declared an actual site.",
	"The lake with the longest name in the world is called, Lake Chargoggagoggmanchauggagoggchaubunagungamaugg, or called Webster Lake.",
	"Garry's Mod is the best game.",
	"1 + 1 = 2",
	"Antidisestablishmentarianism refers to the opposition of the disestablishment of the Church of England.",
	"The sun is a deadly laser.",
	"Laser stands for <b>L</b>ight <b>A</b>mplification by <b>S</b>imulated <b>E</b>missions of <b>R</b>adiation.",
	`<a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" style="font-size: 12px; border: none; background-color: transparent;">Rickrolling is a popular internet meme that refers to misleading hyperlinks, or any digital links, that links to the song, "Never Gonna Give You Up" by Rick Ashley.</a>`,
	`Light travels at 299,792,458 meters per second, or about 874 thousand times faster than sound.`,
	`The Mitochondria is the powerhouse of the cell as it breaks down sugars into energy.`,
	`The Roman Empire as its peak is smaller than the United States.`,
	`For a brief period of time, you were the youngest person in the world.`,
	`Color is an illusion as it's created by cone cells in your retina that send signals to your brain which makes you see color.`,
	`Hot air rises while cold air sinks.`,
	`Idkwhyididthissome says hi.`,
	`Notch got banned from his own game.`,
	`Hydrogen is the first element in The Periodic Table.`,
	`Coding is cool`,
	`Programming is cool`,
	`Tipping is apparently mandatory.`,
	`Hantavirus kills.`,
	`Tesseracts are 4D hypercubes that cannot be physically assembled in the real world as a real shape.`,
	`TicTacs are cool.`,
	`<a href="https://www.youtube.com/watch?v=tPEE9ZwTmy0">Click here</a>`,
	`1011001 1101111 1110101 100000 1101011 1101110 1101111 1110111 100000 1100010 1101001 1101110 1100001 1110010 1111001 101110`,
	`Coding and programming are not the same.`,
	`One Ring to rule them all, One Ring to find them, <br>One Ring to bring them all and in the darkness bind them. - One Ring`,
	`"I neither know nor think I know" - Socrates`,
];

function tick(){
	const currentDay = new Date();
	const JanuaryFirst = new Date(currentDay.getFullYear(), 0, 0); 
	const timeElapsed = currentDay - JanuaryFirst;
	const oneHour = 1000 * 60 * 60; 
	const hourOfYear = Math.floor(timeElapsed / oneHour);

	const Num = hourOfYear % facts.length;
	factText.innerHTML = facts[Num];
}

factText.addEventListener("click", () => {
	factText.innerHTML = facts[Math.floor(Math.random() * facts.length)];
	factText.style.animation = "boing 0.1s ease-in-out";
	setTimeout( () => {
		factText.style.animation = "none";
	}, 300);
});

tick();
setInterval(tick, 1000 * 60 * 60);