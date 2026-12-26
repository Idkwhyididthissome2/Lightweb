/* 
	customFonts.js
	Latest Update: Version 12, 12/25/26
*/


customFontLinks = [
	"https://fonts.googleapis.com/css2?family=Oswald",
	"https://fonts.googleapis.com/css2?family=Noto+Sans",
	"https://fonts.googleapis.com/css2?family=Quicksand",
	"https://fonts.googleapis.com/css2?family=Pacifico",
	"https://fonts.googleapis.com/css2?family=Lobster+Two",
	"https://fonts.googleapis.com/css2?family=Roboto",
]

customFontLinks.forEach(customFontLink => {
	if(localStorage.getItem("loadCustomFonts") === 'true'){
		let customFontHyperlink = document.createElement("link");
		customFontHyperlink = document.createElement("link");
		customFontHyperlink.rel = "stylesheet";
		customFontHyperlink.href = customFontLink;
		document.head.appendChild(customFontHyperlink);
	}
});