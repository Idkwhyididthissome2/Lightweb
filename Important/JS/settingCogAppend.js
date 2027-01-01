/* 
	settingCogAppend.js
	Latest Update: Version 12.5, 12/31/26
*/

let isRotating = false;
if(!isSpecial){
	const settingCog = document.createElement("img");
	settingCog.style = 
	`
		position: absolute;
		top: 30px;
		right: 15px;
		overflow: hidden;
	`
	settingCog.addEventListener("mouseover", () => {
		if(isRotating) return;
		if(!isRotating) isRotating = true;
		for(let i = 1; i <= 360; i++){
			setTimeout(() => {
				settingCog.style.transform = 
				`
					rotate(${i}deg) 
					scale(${Math.max(((240 - i) / 200), 1)})
				`;
			}, (2 * i));
		}
	});
	settingCog.addEventListener("mouseleave", () => {
		if(isRotating) isRotating = false;
		settingCog.style.transform = 
		`
			rotate(0deg) 
			scale(1)
		`;
	});
	
	settingCog.addEventListener("click", () => {
		openSettings();
	});

	settingCog.src = directoryLevelA + "/Important/settingCog.png";
	
	document.body.appendChild(settingCog);
}