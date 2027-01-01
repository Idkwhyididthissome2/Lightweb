/* 
	localstorage.js 
	Latest Update: Version 12, 12/25/26
*/

function defaultSettings(){
	localStorage.clear();
	console.log("E");
	localStorage.setItem("snowflakeToggle", false);
	localStorage.setItem("toggleCustomSpeak", false);
	localStorage.setItem("customSpeakSetting", "modernEnglishSpeak");
	localStorage.setItem("lightwebTextSize", 1);
	localStorage.setItem("lightwebHyperlinkHoverColorSelection", "#ff0000");
	localStorage.setItem("lightwebTextFont", "Default");
	localStorage.setItem("lightwebLineHeight", "normal");
	localStorage.setItem("theme", "default");
	localStorage.setItem('timeType', '12-hour-clock');
	localStorage.setItem('calendarType', 'defaultCalendar');
	localStorage.setItem('darkScreenFlashbangSetting', false);
	localStorage.setItem("loginVerification", false);
	
	/* December Christmas Check */
	if(monthNow == 11){
		localStorage.setItem("theme", "christmasScreen");
		localStorage.setItem("snowflakeToggle", true);
	}
	window.location.reload(true);
}


if(localStorage.length <= 4){
	defaultSettings();
}


if(clearLS){
	clearLS.addEventListener("click", defaultSettings);
}