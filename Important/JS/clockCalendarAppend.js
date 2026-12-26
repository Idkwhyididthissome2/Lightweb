/* 
	clockCalendarAppend.js
	Latest Update: Version 12, 12/25/26
*/
if(!path.includes("/LightwebHistory/")){
	digitalClock.id = "DigitalClock";
	digitalCalendar.id = "DigitalCalendar";
	
	document.body.appendChild(digitalClockCalendarContainer);
	digitalClockCalendarContainer.appendChild(digitalClock);
	digitalClockCalendarContainer.appendChild(digitalCalendar);
	
	digitalClock.style.left = "0px";
	digitalClock.style.top = "0px";
	digitalClock.style.border = "2px solid var(--DigitalClockBackground)";
	digitalClock.style.width = "300px";
	digitalClock.style.fontSize = "50px"
	digitalClock.style.borderRadius = "15px";
	digitalClock.style.textAlign = "center";
		
	digitalCalendar.style.left = "0px";
	digitalCalendar.style.top = "60px";
	digitalCalendar.style.border = "2px solid var(--DigitalClockBackground)";
	digitalCalendar.style.width = "300px";
	digitalCalendar.style.fontSize = "25px";
	digitalCalendar.style.borderRadius = "15px";
	digitalCalendar.style.textAlign = "center";
		
	if(path.includes("TicTacToe")){
		digitalClock.style.left = "0px";
		digitalClock.style.top = "1000px";
		digitalCalendar.style.left = "0px";
		digitalCalendar.style.top = "1060px";
	}
	
	digitalClock.style.position = localStorage.getItem("lightwebRelativePositioning") === 'true' ? "fixed" : "absolute";
	digitalCalendar.style.position = localStorage.getItem("lightwebRelativePositioning") === 'true' ? "fixed" : "absolute";
}