/* 
	timeUpdate.js
	Latest Update: Version 12, 12/25/26
*/

let time, am_pm, day, hour, min, month, sec, year;
let hasMilitaryTime, hasDashedCalendar, fullMilitaryTimeLS;
let currentTime, currentDay;

const militaryTimeSettings = document.getElementById("militaryTimeSettings");

function update() {
	time = new Date();
	am_pm = "AM";
	day = String(time.getDate()).padStart(2, '0');
	hour = time.getHours();
	min = time.getMinutes();
	month = String(time.getMonth() + 1).padStart(2, '0');
	sec = time.getSeconds();
	year = String(time.getFullYear()).slice(-2);
	frameCount++;
	
	hasMilitaryTime = document.body.classList.contains('militaryTime');
    hasDashedCalendar = document.body.classList.contains('dashedCalendar');
	fullMilitaryTimeLS = localStorage.getItem('fMT');
	
	if(!hasMilitaryTime){
		if(hour >= 12) {
			am_pm = "PM"
			if(hour > 12){
				hour -= 12;
			}
		}
		if(hour == 0){
			hour = 12;
		}
	}
	
	if(militaryTimeSettings){
		if(!hasMilitaryTime){
			militaryTimeSettings.style.display = "none";
		} else {
			militaryTimeSettings.style.display = "block";
		}
    }
	
	if(hasMilitaryTime){
		am_pm = ""
	}
	
    min = min < 10 ? "0" + min : min; 
    sec = sec < 10 ? "0" + sec : sec;
	currentTime = `${hour}:${min}:${sec}`;
    currentDay = `${month}/${day}/${year}`;
	if(hasMilitaryTime){
		if(fullMilitaryTimeLS === 'true'){
			hour = hour < 10 ? "0" + hour : hour;
			currentTime = `${hour}:${min}`;	
		} else {
			currentTime = `${hour}:${min}:${sec} ${am_pm}`;  
		}
	} else {
		currentTime = `${hour}:${min} ${am_pm}`;
	}
	
	digitalClock.textContent = currentTime;
	digitalCalendar.textContent = currentDay;
}
if(localStorage.getItem("timeType") === 'militaryTime'){
	document.body.classList.add('militaryTime');
	if(fullMilitaryTimeLS === 'true'){
		if(fullMilitaryTimeCheckbox){
			fullMilitaryTimeCheckbox.checked = true;
		}
	}
} else {
	document.body.classList.remove('militaryTime');
} 

setInterval(update, 5);