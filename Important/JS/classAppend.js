/* 
	classAppend.js 
	Latest Update: Version 12, 12/25/26
*/

if(document.body.classList.contains("fullMilitaryTime")){
	document.body.classList.add("fullMilitaryTime");
}

if(localStorage.getItem("DeviceType") == 'PC'){
	document.body.classList.add('PC');
} else if (localStorage.getItem("DeviceType") == 'Phone'){
	document.body.classList.add('Phone');
} else if(localStorage.getItem("DeviceType") == 'Laptop'){
	document.body.classList.add('Laptop');	
}

if(localStorage.getItem("theme") === 'dark') {
	clearScreenType();
	document.body.classList.add('dark');
} else if(localStorage.getItem("theme") === 'AnalogScreen'){
	clearScreenType();
	document.body.classList.add('AnalogScreen');
} else if (localStorage.getItem("theme") === 'CRTBLUEScreen'){
	clearScreenType();
	document.body.classList.add('CRTBLUEScreen');
} else if(localStorage.getItem("theme") === 'default'){
	clearScreenType();
	document.body.classList.add('default');  
} else if(localStorage.getItem("theme") == 'squidGameScreen'){
	clearScreenType();
	document.body.classList.add('squidGameScreen');  
} else if(localStorage.getItem("theme") == 'chaosScreen'){
	clearScreenType();
	document.body.classList.add('chaosScreen');  
} else if(localStorage.getItem("theme") == 'christmasScreen'){
	clearScreenType();
	document.body.classList.add('christmasScreen');
} else {
	clearScreenType();
	document.body.classList.add('default');
	themeLS = "default"; 
}

function clearScreenType(){
	document.body.classList.remove('default', 'dark', 'AnalogScreen', 'CRTBLUEScreen', 'squidGameScreen', 'chaosScreen', 'christmasScreen');
}

if(localStorage.getItem('snowflakeToggle') === 'true'){
	document.body.classList.add('snowflakeToggleOn', true);
	if(snowflakeToggleCheckbox){
		snowflakeToggleCheckbox.checked = true;
	}
}
if (localStorage.getItem("CalendarType") === 'dashedCalendar') {
	document.body.classList.add('dashedCalendar');
} else {
	document.body.classList.remove('dashedCalendar');
} 	  
if (localStorage.getItem("toggleImageInversion") == 'imageInversionOn') {
	document.body.classList.add('imageInversionOn');
} else {
	document.body.classList.add('imageInversionOff');
}

if(toggleAnalogBtn){
	toggleAnalogBtn.addEventListener('click', () => {
		if (document.body.classList.contains('AnalogScreen')) {
			document.body.classList.remove('AnalogScreen');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		} else {
			clearScreenType();
			document.body.classList.add('AnalogScreen');
			localStorage.setItem('theme', 'AnalogScreen');
		}
	});
}
	
if(toggleCRTBlueScreen){
	toggleCRTBlueScreen.addEventListener('click', () => {
		if (document.body.classList.contains('CRTBLUEScreen')) {
			document.body.classList.remove('CRTBLUEScreen');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		} else {
			clearScreenType();
			document.body.classList.add('CRTBLUEScreen');
			localStorage.setItem('theme', 'CRTBLUEScreen');
		}
	});
}

if(toggleMilitaryBtn){
	toggleMilitaryBtn.addEventListener('click', () => {
		document.body.classList.toggle('militaryTime');
		localStorage.setItem('timeType', document.body.classList.contains('militaryTime') ? 'militaryTime' : '12-hour-clock');
	});
}

if(toggleSquidGameBtn){
	toggleSquidGameBtn.addEventListener('click', () => {
		if (document.body.classList.contains('squidGameScreen')) {
			document.body.classList.remove('squidGameScreen');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		} else {
			clearScreenType();
			document.body.classList.add('squidGameScreen');
			localStorage.setItem('theme', 'squidGameScreen');
		}
	});
}

if(toggleChaosScreenBtn){
	toggleChaosScreenBtn.addEventListener('click', () => {
		if (document.body.classList.contains('chaosScreen')) {
			document.body.classList.remove('chaosScreen');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		} else {
			clearScreenType();
			document.body.classList.add('chaosScreen');
			alert("EPLIPSY WARNING. CLICK E TO PAUSE CHAOS");
			localStorage.setItem('theme', 'chaosScreen');	
		}
	});
}

if(ImageInversionBtn){
	ImageInversionBtn.addEventListener('click', () => {
		if (document.body.classList.contains('imageInversionOn')) {
			document.body.classList.remove('imageInversionOn');
			localStorage.setItem('toggleImageInversion', 'imageInversionOff');
		} else {
			document.body.classList.add('imageInversionOn');
			localStorage.setItem('toggleImageInversion', 'imageInversionOn');
		}
	});
}