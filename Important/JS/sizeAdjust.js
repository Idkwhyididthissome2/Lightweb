/* 
	sizeAdjust.js
	Latest Update: Version 12, 12/25/26
*/

document.addEventListener("DOMContentLoaded", () => setSize(0));
const onDOMAdded = new MutationObserver(() => { setSize(); });

onDOMAdded.observe(document.body, {
    childList: true,
    subtree: true
});

function setSize(toggle){
	
	let deviceType = localStorage.getItem("DeviceType");

	if(textSizeSelection && toggle === 1){
		localStorage.setItem("lightwebTextSize", Number(textSizeSelection.value));
	}
	
	if(textLineHeightSelection && toggle === 1){
		localStorage.setItem("lightwebLineHeight", textLineHeightSelection.value);
	}
	
	const val = localStorage.getItem("lightwebTextSize");
	if(isNaN(val) || val == null || val == undefined){
		localStorage.setItem("lightwebTextSize", 1);
	}
	
	if(textFontSelection && toggle === 1){
		localStorage.setItem("lightwebTextFont", textFontSelection.value);
		textFontSelection.value = localStorage.getItem("lightwebTextFont");
	}
	
	if(hyperlinkHoverColorSelection && toggle === 1){
		localStorage.setItem("lightwebHyperlinkHoverColorSelection", hyperlinkHoverColorSelection.value);
	}
	
	const scales = [
		{ elements: "a.heading6BookMark", size: 11 },
		{ elements: "a.heading5BookMark", size: 13 },
		{ elements: "h6:not([class])", size: 14 },
		{ elements: "p, a.textLink, a.articleLink, span, input, select, option, optgroup, textarea, h5:not([class]), a.heading4BookMark label", size: 15 },
		{ elements: "h4:not([class]), a.TableOfContentH3, #warningDiv p", size: 17 },
		{ elements: ".note .noteTitle", size: 18 },
		{ elements: "h3:not([class]), #infoScroll p, body a.TableOfContentH2, #verticalBar h1", size: 20 },
		{ elements: "h2:not([class]), example, a:not([class])", size: 25 },
		{ elements: "a.articles, a.MainPages", size: 30 },
		{ elements: "math", size: 35 },
		{ elements: "#exitSettingsBtn", size: 50 },
		{ elements: "h1", size: 60 },
		
	]
	
	const allElementsAffected = [
		{font: "p, a, div:not(#DigitalClock):not(#DigitalCalendar), span, input, select, option, optgroup, textarea, table, h1, h2, h3, h4, h5, h6, label, example, math"},
		{lineHeight: "p, div:not(#DigitalClock):not(#DigitalCalendar), span, input, select, option, optgroup, textarea, h1, h2, h3, h4, h5, h6, label, example, math"}
	]

	let textSizeMultiplier = localStorage.getItem("lightwebTextSize");
	
	if(localStorage.getItem("DeviceType") == "Phone"){
		textSizeMultiplier *= 0.5;
	} else if(localStorage.getItem("DeviceType") == "Laptop"){
		textSizeMultiplier *= 0.9;
	} else if(localStorage.getItem("DeviceType") == "PC"){
		textSizeMultiplier *= 1.0;
	}

	scales.forEach(group => {
		document.querySelectorAll(group.elements).forEach(element => {
			element.style.fontSize = `${group.size * textSizeMultiplier}px`;
		});
	});
	
	allElementsAffected.forEach(group => {
		document.querySelectorAll(group.lineHeight).forEach(element => {
			element.style.lineHeight = `${localStorage.getItem("lightwebLineHeight")}em`;
		});
	});
	allElementsAffected.forEach(group => {
		document.querySelectorAll(group.font).forEach(element => {
			element.style.fontFamily = localStorage.getItem("lightwebTextFont");
		});
		
		document.querySelectorAll("button").forEach(button => {
			if(!button.classList.contains("settingButton")){
				button.style.fontFamily = localStorage.getItem("lightwebTextFont");
			}
		});
	});
}

if(textSizeSelection){
	textSizeSelection.addEventListener("change", () => setSize(1));
}
if(textFontSelection){
	textFontSelection.addEventListener("change", () => setSize(1));
}

if(textLineHeightSelection){
	textLineHeightSelection.addEventListener("change", () => setSize(1));
}

if(hyperlinkHoverColorSelection){
	hyperlinkHoverColorSelection.addEventListener("change", () => setSize(1));
}
