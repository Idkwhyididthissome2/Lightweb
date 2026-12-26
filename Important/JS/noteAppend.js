/* 
	noteAppend.js 
	Latest Update: Version 12, 12/25/26
*/

document.querySelectorAll(".note").forEach(note => {
	note.style.transition = "opacity 0.3s ease-in-out";
	note.addEventListener("mousedown", () => {
		if(note.style.opacity == 1){
			note.style.opacity = 0.2;
		} else {
			note.style.opacity = 1;
		}
	});
});