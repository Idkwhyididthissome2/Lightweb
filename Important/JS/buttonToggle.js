/* 
	buttonToggle.js 
	Latest Update: Version 12, 12/25/26
*/

setInterval(update, 20)


function update(){
	if(toggleRelativePositionBtn){
		if(localStorage.getItem("lightwebRelativePositioning") === 'true'){
			toggleRelativePositionBtn.style.backgroundColor = "#bbbbbb";
		} else {
			toggleRelativePositionBtn.style.backgroundColor = "#aaaaaa";
		}
	}
	
	if(toggleScramblerBtn){
		if(localStorage.getItem("toggleScrambler") === 'true'){
			toggleScramblerBtn.style.backgroundColor = "#235235";
			toggleScramblerBtn.style.color = "#ffffff";
		} else {
			toggleScramblerBtn.style.backgroundColor = "#ffffff";
			toggleScramblerBtn.style.color = "#000000";
		}
	}
	
	if(christmasScreenSettings){
		if(document.body.classList.contains("christmasScreen")){
			christmasScreenSettings.style.display = "block";
		} else {
			christmasScreenSettings.style.display = "none";
		}
    }
	
	if(CRTBlueScreenSettings){
		if(document.body.classList.contains("CRTBLUEScreen")){
			CRTBlueScreenSettings.style.display = "block";
		} else {
			CRTBlueScreenSettings.style.display = "none";
		}
    }
	
	if(toggleCustomSpeakBtn){
		if(localStorage.getItem("toggleCustomSpeak") === 'true'){
			toggleCustomSpeakBtn.style.backgroundColor = "#191919";
			toggleCustomSpeakBtn.style.color = "#ffffff";
		} else {
			toggleCustomSpeakBtn.style.backgroundColor = "#dddddd";
			toggleCustomSpeakBtn.style.color = "#000000";
		}
		
		if(localStorage.getItem('toggleCustomSpeak') === 'true'){
			customSpeakSettings.style.display = "block";
		} else {
			customSpeakSettings.style.display = "none";
		}
	}
}

if(toggleDarkBtn){
	toggleDarkBtn.addEventListener('click', () => {
		if(document.body.classList.contains('dark')) {
			document.body.classList.remove('dark');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		} else {
			clearScreenType();
			document.body.classList.add('dark');
			localStorage.setItem('theme', 'dark');
		}
	});
}
	
if(toggleRelativePositionBtn){
	toggleRelativePositionBtn.addEventListener('click', () => {
		if(localStorage.getItem("lightwebRelativePositioning") === 'true'){
			localStorage.setItem("lightwebRelativePositioning", false);
		} else {
			localStorage.setItem("lightwebRelativePositioning", true);
		}
	})
}

if(toggleColorVomitButton){
	toggleColorVomitButton.addEventListener('click', () => {
		if(localStorage.getItem("colorVomitActivated") === 'true'){
			localStorage.setItem("colorVomitActivated", false);
		} else {
			localStorage.setItem("colorVomitActivated", true);
		}
	})
}

if(toggleScramblerBtn){
	toggleScramblerBtn.addEventListener('click', () => {
		if(localStorage.getItem("toggleScrambler") === 'true'){
			window.location.reload(true);
			localStorage.setItem("toggleScrambler", false);
		} else {
			window.location.reload(true);
			localStorage.setItem("toggleScrambler", true);
		}
	})
}

if(toggleCustomSpeakBtn){
	toggleCustomSpeakBtn.addEventListener('click', () => {
		if(localStorage.getItem("toggleCustomSpeak") === 'true'){
			localStorage.setItem("toggleCustomSpeak", false);
		} else {
			localStorage.setItem("toggleCustomSpeak", true);
		}
	})
}


