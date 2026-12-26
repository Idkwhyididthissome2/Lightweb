/* 
	checkboxLS.js 
	Latest Update: Version 12, 12/25/26
*/

setInterval(update, 20)

function update(){
	if(toggleGreekLetterSpeakCheckbox){
		if(localStorage.getItem('customSpeakSetting') === 'greekLetterSpeak'){
			toggleGreekLetterSpeakCheckbox.checked = true;
		} else {
			toggleGreekLetterSpeakCheckbox.checked = false;
		}
	}
	if(toggleShakespeareanSpeakCheckbox){
		if(localStorage.getItem('customSpeakSetting') === 'shakespeareanEnglishSpeak'){
			toggleShakespeareanSpeakCheckbox.checked = true;
		} else {
			toggleShakespeareanSpeakCheckbox.checked = false;
		}
	}
	
	if(localStorage.getItem("theme") === 'dark'){
		if(darkScreenSettings){
			darkScreenSettings.style.display = "block";
		}
	} else {
		if(darkScreenSettings){
			darkScreenSettings.style.display = "none";
		}
	}
}

if(textSizeSelection){
	textSizeSelection.value = localStorage.getItem("lightwebTextSize");
}
if(textFontSelection){
	textFontSelection.value = localStorage.getItem("lightwebTextFont");
}
if(textLineHeightSelection){
	textLineHeightSelection.value = localStorage.getItem("lightwebLineHeight");
}
if(hyperlinkHoverColorSelection){
	hyperlinkHoverColorSelection.value = localStorage.getItem("lightwebHyperlinkHoverColorSelection");
}

if(loadCustomFontsToggle){
	if(localStorage.getItem('loadCustomFonts') === 'true'){
		loadCustomFontsToggle.checked = true;
	} else {
		loadCustomFontsToggle.checked = false;
	}
	
	loadCustomFontsToggle.addEventListener('click', () => {
		if(localStorage.getItem("loadCustomFonts") === 'true'){
			localStorage.setItem("loadCustomFonts", false);
		} else {
			localStorage.setItem("loadCustomFonts", true);
		}
	});
}

if(toggleCRTBlueScreenFlickeringCheckbox){
	toggleCRTBlueScreenFlickeringCheckbox.addEventListener('click', () => {
		if(localStorage.getItem('CRTBlueFlicker') === 'true') {
			localStorage.setItem('CRTBlueFlicker', 'false');
		} else {
			localStorage.setItem('CRTBlueFlicker', 'true');
		}
	}) 
}

if(toggleShakespeareanSpeakCheckbox){
	if(localStorage.getItem('customSpeakSetting') === 'shakespeareanEnglishSpeak'){
		toggleShakespeareanSpeakCheckbox.checked = true;
	} else {
		toggleShakespeareanSpeakCheckbox.checked = false;
	}
	
	toggleShakespeareanSpeakCheckbox.addEventListener('click', () => {
		if(localStorage.getItem('customSpeakSetting') === 'shakespeareanEnglishSpeak') {
			localStorage.setItem('customSpeakSetting', 'modernEnglishSpeak');
		} else {
			window.location.reload(true);
			localStorage.setItem('customSpeakSetting', 'shakespeareanEnglishSpeak');
		}
	})
}

 
if(toggleGreekLetterSpeakCheckbox){
	if(localStorage.getItem('customSpeakSetting') === 'greekLetterSpeak'){
		toggleGreekLetterSpeakCheckbox.checked = true;
	} else {
		toggleGreekLetterSpeakCheckbox.checked = false;
	}
	
	toggleGreekLetterSpeakCheckbox.addEventListener('click', () => {
		if(localStorage.getItem('customSpeakSetting') === 'greekLetterSpeak') {
			localStorage.setItem('customSpeakSetting', 'modernEnglishSpeak');
		} else {
			window.location.reload(true);
			localStorage.setItem('customSpeakSetting', 'greekLetterSpeak');
		}
	})
}

if(fullMilitaryTimeCheckbox){
	fullMilitaryTimeCheckbox.addEventListener('click', () => {
		if(localStorage.getItem("fMT") === 'true'){
			localStorage.setItem("fMT", false);
		} else {
			localStorage.setItem("fMT", true);
		}
	})
}

if(snowflakeToggleCheckbox){
	snowflakeToggleCheckbox.addEventListener('click', () => {
		if(localStorage.getItem("snowflakeToggle") === 'true'){
			localStorage.setItem("snowflakeToggle", false);
		} else {
			localStorage.setItem("snowflakeToggle", true);
		}
	})
}	  
	  
if(toggleCRTBlueScreenFlickeringCheckbox){
	if(localStorage.getItem('CRTBlueFlicker') === 'true'){
		toggleCRTBlueScreenFlickeringCheckbox.checked = true;
	} else {
		toggleCRTBlueScreenFlickeringCheckbox.checked = false;
	}
}

if(toggleChristmasBtn){
	toggleChristmasBtn.addEventListener('click', () => {
		if (document.body.classList.contains('christmasScreen')) {
			document.body.classList.remove('christmasScreen');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		} else {
			clearScreenType();
			document.body.classList.add('christmasScreen');
			localStorage.setItem('theme', 'christmasScreen');
		}
	});
}
