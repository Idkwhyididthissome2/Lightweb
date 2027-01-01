// This file is really really important. So don't delete it.
const path = window.location.pathname;
const specialPages = [
	"/LightwebHistory/LightwebHistory.html",
	"/index.html"
]
const isSpecial = specialPages.some(page => path.includes(page));

const meta1 = document.createElement("meta");
const meta2 = document.createElement("meta");

meta1.name = 'charset';
meta1.content = 'UTF-8';

meta2.name = "viewport";
meta2.content = "width=device-width, initial-scale=1.0";

document.head.appendChild(meta1);
document.head.appendChild(meta2);

let directoryLevel, directoryLevelA;
let faviconNum, frameCount = 0, flashbangIntervalIndex;

if(path.includes("/index.html")){
	directoryLevel = 0;
} else if(path.includes("/Articles/") ||
          path.includes("/Games%20&%20FunStuff/") ||
          path.includes("/MainPages/") ||
          path.includes("/LightwebHistory/") ||
          path.includes("/Other/") ||
          path.includes("/Simulations/") ||
          path.includes("/SubMainPages/") ||
          path.includes("/Utility/")){
	directoryLevel = 1;
} else if(path.includes("/SubSections/")){
	directoryLevel = 2;
	if(path.includes("/SubArticles/")){
		directoryLevel = 3;
	}
}
directoryLevelA = ("../").repeat(directoryLevel);

document.addEventListener('contextmenu', event => event.preventDefault());
document.addEventListener('keydown', event => {
	if (event.key === "F12" || event.keyCode === 123) {
		event.preventDefault();
	}
	if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'i') {
		event.preventDefault();
	}
	if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'j') {
		event.preventDefault();
	}
	if (event.ctrlKey && event.key.toLowerCase() === 'u') {
		event.preventDefault();
	}
});



// animation.js
const allA = document.querySelectorAll("a");

// buttonToggle.js
let toggleRelativePositionBtn = document.getElementById("toggle-relative-position-button");
let toggleColorVomitButton = document.getElementById("toggle-colorVomit-button");
let toggleScramblerBtn = document.getElementById("toggle-scrambler-button");
let christmasScreenSettings = document.getElementById("christmasScreenSettings");
let CRTBlueScreenSettings = document.getElementById("CRTBlueScreenSettings");
let customSpeakSettings = document.getElementById("customSpeakSettings");
let toggleCustomSpeakBtn = document.getElementById("toggleCustomSpeak");

// checkboxLS.js
let toggleGreekLetterSpeakCheckbox = document.getElementById("greek-letter-speak-checkbox");
let toggleShakespeareanSpeakCheckbox = document.getElementById("shakespearean-speak-checkbox");
let textFontSelection = document.getElementById("textFontSelection");
let textSizeSelection = document.getElementById("textSizeSelection");
let textLineHeightSelection = document.getElementById("textLineHeightSelection");
let darkScreenSettings = document.getElementById("darkScreenSettings");
let hyperlinkHoverColorSelection = document.getElementById("hyperlinkHoverColorSelection");
let toggleCRTBlueScreenFlickeringCheckbox = document.getElementById("CRTBlueScreen-flicker-effect-button");
let fullMilitaryTimeCheckbox = document.getElementById("full-military-time-button");
let toggleChristmasBtn = document.getElementById('christmas-screen-button');
let loadCustomFontsToggle = document.getElementById("load-custom-fonts-toggle");

// classAppend.js
let toggleAnalogBtn = document.getElementById('analog-screen-button');
let toggleChaosScreenBtn = document.getElementById('chaos-screen-button');
let toggleChristmasScreen = document.getElementById("christmas-screen-button");
let toggleCRTBlueScreen = document.getElementById('CRTBLUE-screen-button');
let toggleDarkBtn = document.getElementById('dark-screen-toggle');
let toggleMilitaryBtn = document.getElementById('millitary-time-button');
let toggleSquidGameBtn = document.getElementById('squidGame-screen-button');
let ImageInversionBtn = document.getElementById('image-inversion-button');
let snowflakeToggleCheckbox = document.getElementById("snowflake-toggle-checkbox");

// clockCalendarAppend.js
const digitalCalendar = document.createElement("div");
const digitalClock = document.createElement("div");
const digitalClockCalendarContainer = document.createElement('div');

// cssLoad.js
const lightwebHeader = document.querySelector("header");
const lightwebArticlesCSS = document.createElement("link");
const lightwebSpecialThemesCSS = document.createElement("link");
const lightwebSimulationsCSS = document.createElement("link");
const lightwebCSSLink = document.createElement("link");
const lightwebDeviceOptimizationCSSLink = document.createElement("link");
const lightwebThemesCSSLink = document.createElement("link");

// customFonts.js
let customFontLinks;

// DOMload.js
const linkText = document.createElement("h2");
const mainPageLink = document.createElement("a");
const informationalPageLink = document.createElement("a");
const mathJaxAPI = document.createElement("script");

mathJaxAPI.src = "https://cdn.jsdelivr.net/npm/mathjax@4/tex-mml-chtml.js";
mathJaxAPI.async = true;
document.head.appendChild(mathJaxAPI);

const articleTitle = document.createElement("title");
const bre = document.createElement("br");
const faviconEl = document.createElement("link");

faviconEl.rel = "icon";
faviconEl.type = "image/png";
faviconEl.href = `${directoryLevelA}Important/Lightweb.icon.png`;
document.head.appendChild(faviconEl);

// localstorage.js
let clearLS = document.getElementById("clear-local-storage-button");

// replaceWords.js
let dateRightNow = new Date();
let monthNow = dateRightNow.getMonth();
let dayNow = dateRightNow.getDate();
const speakSetting = localStorage.getItem("customSpeakSetting");


const linksArray = [
	`${directoryLevelA}Important/JS/settingDialog.js`,
	`${directoryLevelA}Important/JS/settingCogAppend.js`,
	`${directoryLevelA}Important/JS/sizeAdjust.js`,	
	`${directoryLevelA}Important/JS/cssLoad.js`,
	`${directoryLevelA}Important/JS/classAppend.js`,
	`${directoryLevelA}Important/JS/DOMload.js`,
	`${directoryLevelA}Important/JS/clockCalendarAppend.js`,
	`${directoryLevelA}Important/JS/timeUpdate.js`,
	`${directoryLevelA}Important/JS/buttonToggle.js`,
	`${directoryLevelA}Important/JS/checkboxLS.js`,
	`${directoryLevelA}Important/JS/replaceWords.js`,
	`${directoryLevelA}Important/JS/tableOfContents.js`,
	`${directoryLevelA}Important/JS/loginCheck.js`,
	`${directoryLevelA}Important/JS/customFonts.js`,
	`${directoryLevelA}Important/JS/localstorage.js`,
	`${directoryLevelA}Important/JS/noteAppend.js`,
	`${directoryLevelA}Important/JS/highlightStyle.js`,
	`${directoryLevelA}Important/JS/warningAppend.js`,
	`${directoryLevelA}Important/JS/specialThemes.js`
]


function settingDialogEl(){
	if(!isSpecial){
		const dialog = document.getElementById("settingDialog");
		const screenSettings = dialog?.querySelector("#ScreenSettings");
		
		if(screenSettings == null){
			setTimeout(settingDialogEl, 60);
			return;
		}

		const calendarSettings = document.getElementById("settingDialog").querySelector("#CalendarSettings");
		const loadingSettings = document.getElementById("settingDialog").querySelector("#LoadingSettings");
		const textSettings = document.getElementById("settingDialog").querySelector("#TextSettings");
		const otherSettings = document.getElementById("settingDialog").querySelector("#OtherSettings");
		const trippySettings = document.getElementById("settingDialog").querySelector("#TrippySettings");
	
		toggleDarkBtn = screenSettings.querySelector("#dark-screen-toggle");
		toggleAnalogBtn = screenSettings.querySelector("#analog-screen-button");
		toggleCRTBlueScreen = screenSettings.querySelector("#CRTBLUE-screen-button");
		CRTBlueScreenSettings = screenSettings.querySelector("#CRTBlueScreenSettings");
		toggleCRTBlueScreenFlickeringCheckbox = screenSettings.querySelector("#CRTBlueScreen-flicker-effect-button");
		toggleChaosScreenBtn = screenSettings.querySelector("#chaos-screen-button");
		toggleChristmasScreen = screenSettings.querySelector("#christmas-screen-button");
		toggleChristmasBtn = screenSettings.querySelector("#christmas-screen-button");
		toggleSquidGameBtn = screenSettings.querySelector("#squidGame-screen-button");
		snowflakeToggleCheckbox = screenSettings.querySelector("#snowflake-toggle-checkbox");
		christmasScreenSettings = screenSettings.querySelector("#christmasScreenSettings");
	
		toggleMilitaryBtn = calendarSettings.querySelector("#millitary-time-button");
		fullMilitaryTimeCheckbox = calendarSettings.querySelector("#full-military-time-button");
		
		loadCustomFontsToggle = loadingSettings.querySelector("#load-custom-fonts-toggle");
		
		toggleCustomSpeakBtn = textSettings.querySelector("#toggleCustomSpeak");
		customSpeakSettings = textSettings.querySelector("#customSpeakSettings");
		toggleGreekLetterSpeakCheckbox = textSettings.querySelector("#greek-letter-speak-checkbox");
		toggleShakespeareanSpeakCheckbox = textSettings.querySelector("#shakespearean-speak-checkbox");
		textFontSelection = textSettings.querySelector("#textFontSelection");
		textSizeSelection = textSettings.querySelector("#textSizeSelection");
		textLineHeightSelection = textSettings.querySelector("#textLineHeightSelection");
		hyperlinkHoverColorSelection = textSettings.querySelector("#hyperlinkHoverColorSelection");
		
		
		ImageInversionBtn = otherSettings.querySelector("#image-inversion-button");
		clearLS = otherSettings.querySelector("#clear-local-storage-button");
		toggleRelativePositionBtn = otherSettings.querySelector("#toggle-relative-position-button");
	
		toggleColorVomitButton = trippySettings.querySelector("#toggle-colorVomit-button");
		toggleScramblerBtn = trippySettings.querySelector("#toggle-scrambler-button");
	}
}


const scriptContainer = document.createElement("div");
document.body.appendChild(scriptContainer);
for(let i = 0; i < linksArray.length; i++){
	setTimeout( () => {
		const script = document.createElement("script");
		script.src = linksArray[i];
		script.async = false;
		scriptContainer.appendChild(script);
		if(i == 0){
			setTimeout( () => {
				settingDialogEl();
			}, 80);
		}
	}, i * 35);
}
window.MathJax = {
	startup: {
		ready: () => {
			MathJax.startup.defaultReady();
		}
	}
};

if(window.location.pathname.includes("/Articles/")){
	document.querySelectorAll("mathJax").forEach(exa => {
		exa.textContent = exa.textContent.replaceAll(" * ", "\u00D7");
	});
}