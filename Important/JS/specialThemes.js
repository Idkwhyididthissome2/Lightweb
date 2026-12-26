/* 
	specialThemes.js 
	Latest Update: Version 12, 12/25/26
*/

let nodeScrambledText, noteIndex;
let scramblerBtnTextIndexA, scramblerBtnTextIndexB;
let toggleScramblerBtnText;
const fontFamilies = ["Arial", "Georgia", "Open Sans", "Comic Sans", "Lucida Console", "Times New Roman", "Serif", "Calibri", "Courier New", "Helvetica Neue", "Oswald", "Impact"];
const fontWeights = ["normal", "bold", "lighter", "bolder"];
const textAligns = ["left", "middle", "right"];
const textDecorations = ["overline", "underline", "line-through", "overline underline"];
const allElementsWithinScene = document.querySelectorAll("*");

setInterval(update, 5)
function update(){
	if(document.body.classList.contains("christmasScreen") && (frameCount % 15 === 0)){
		snowflakeChristmasScreen();
	}
	
	if(document.body.classList.contains('chaosScreen')){
		if(frameCount % 6 === 0){		
			allElementsWithinScene.forEach(el => {
				el.style.backgroundColor = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`
				el.style.color = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`
				el.style.borderColor = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`
				el.style.borderRadius = `${Math.floor(Math.random() * 100)}%`
				el.style.borderWidth = `${Math.floor(Math.random() * 45)}px`
				el.style.fontFamily = `${fontFamilies[Math.floor(Math.random() * fontFamilies.length)]}, san-serif`;
				el.style.fontWeight = `${fontWeights[Math.floor(Math.random() * fontWeights.length)]}`;
				el.style.textAlign = `${textAligns[Math.floor(Math.random() * textAligns.length)]}`;
				el.style.textDecoration = `${textDecorations[Math.floor(Math.random() * textDecorations.length)]}`;
			});
			
			document.documentElement.style.setProperty('--bg', `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`);
			document.body.style.transitionDuration = '0s'
		}
	}
	
	if(document.body.classList.contains('CRTBLUEScreen') || document.body.classList.contains('chaosScreen')){
		if(localStorage.getItem('CRTBlueFlicker') === 'true'){
			allElementsWithinScene.forEach(el => {
				if(frameCount % (50 * (Math.floor(Math.random() * 25) + 30)) === 0){
					setTimeout( () => {
						el.style.visibility = "hidden";
					}, 100);
					setTimeout( () => {
						el.style.visibility = "visible";
					}, 125);
				}
			});
		}
	}
	
	if(localStorage.getItem("darkScreenFlashbangSetting") === 'true' && localStorage.getItem("theme") === "dark"){
		flashbangIntervalIndex = 500 + Math.floor(Math.random() * 500);
		if(frameCount % flashbangIntervalIndex === 0){
			flashbangIntervalIndex = 500 + Math.floor(Math.random() * 500);
			allElementsWithinScene.forEach(function(el){
				el.style.transitionDuration = "0.1s";
				if(el == document.body){
					el.style.color = flashbangColor;
					el.style.backgroundColor = flashbangColor;
				} else if(el.tagName === "A"){
					el.style.color = flashbangColor;
					el.style.backgroundColor = flashbangColor;
					el.style.borderColor = flashbangColor;
				} else {
					el.style.color = flashbangColor;
				}
				setTimeout(function(){
					el.style.transitionDuration = "3s";
					if(el == document.body){
						el.style.color = "var(--text)";
						el.style.backgroundColor = "var(--bg)";
					} else if(el.tagName === "A"){
						el.style.color = "var(--text)";
						el.style.borderColor = "var(--border)";
						el.style.backgroundColor = "var(--border)";
					} else {
						el.style.color = "var(--text)";
					}
					setTimeout(function(){
						el.style.transitionDuration = "0.3s";
					}, 3000);
				}, 800);
			});
			
		}
	}
	
	if(toggleColorVomitButton){
		if(frameCount % 60 === 0){
			toggleColorVomitButton.style.backgroundColor = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`;
			toggleColorVomitButton.style.color = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`;
		}
	}
	
	if(toggleScramblerBtn){
		if(frameCount % 350 === 0){
			toggleScramblerBtnText = toggleScramblerBtn.textContent.split('');
			for(let i = 0; i < 25; i++){
				let scramblerBtnTextIndexA = Math.floor(Math.random() * toggleScramblerBtnText.length);
				let scramblerBtnTextIndexB = Math.floor(Math.random() * toggleScramblerBtnText.length);
				[toggleScramblerBtnText[scramblerBtnTextIndexB], toggleScramblerBtnText[scramblerBtnTextIndexA]] = [toggleScramblerBtnText[scramblerBtnTextIndexA], toggleScramblerBtnText[scramblerBtnTextIndexB]]
			}
			toggleScramblerBtn.textContent = toggleScramblerBtnText.join('');
			setTimeout(function(){
				toggleScramblerBtn.textContent = "Scrambler";
			}, 100);
		}
	}
	
	if(localStorage.getItem("colorVomitActivated") === 'true'){
		allElementsWithinScene.forEach(el => {
			if(frameCount % 14 === 0){
				el.style.backgroundColor = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`;
				el.style.color = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`; 
				el.style.borderColor = `#${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}${(Math.floor(Math.random() * 256)).toString(16)}`; 
			}
		});
	}
}

if(localStorage.getItem("toggleScrambler") === "true"){
	function scrambleText(node){
		node.childNodes.forEach(child => {
			if (child.nodeType === Node.TEXT_NODE) {
				nodeScrambledText = child.textContent.split('');
				for (let i = 0; i < 100; i++) {
					let j = Math.floor(Math.random() * nodeScrambledText.length);
					let k = Math.floor(Math.random() * nodeScrambledText.length);
					[nodeScrambledText[j], nodeScrambledText[k]] = [nodeScrambledText[k], nodeScrambledText[j]];
				}
				child.textContent = nodeScrambledText.join('');
			} else if (child.nodeType === Node.ELEMENT_NODE) {
				scrambleText(child);
			}
		})
	}
	scrambleText(document.body);
	let scrambledTitleText = document.querySelector("title").textContent.split('');
	for (let i = 0; i < 25; i++) {
		let j = Math.floor(Math.random() * scrambledTitleText.length);
		let k = Math.floor(Math.random() * scrambledTitleText.length);
		[scrambledTitleText[j], scrambledTitleText[k]] = [scrambledTitleText[k], scrambledTitleText[j]];
	}
	document.querySelector("title").textContent = scrambledTitleText.join('');	
}



let snowflakeAmount = 0;
	let snowflakeContainer = document.createElement("div");
	snowflakeContainer.id = "snowflakeContainerChristmasScreen";
	document.body.appendChild(snowflakeContainer);

document.addEventListener("keydown", (e) => {
	if(localStorage.getItem('theme') === "chaosScreen"){
		if(e.key.toLowerCase() === 'e'){
			document.body.classList.remove('chaosScreen');
			document.body.classList.add('default');
			localStorage.setItem('theme', 'default');
		}
	}
});

function snowflakeChristmasScreen(){
		let snowflakeNum = 0;
		
		const snowflakeContainer = document.getElementById("snowflakeContainerChristmasScreen");
		function iterateSnowflake(){
			if(document.body.classList.contains("christmasScreen") && snowflakeAmount < 100){
			if(localStorage.getItem("snowflakeToggle") === 'true'){
			let snowflake = document.createElement("img");
			const randomNumber = Math.floor(Math.random() * 3) + 1;
			snowflake.src = `${directoryLevelA}Images/Snowflake.img${randomNumber}.png`;
			snowflake.id = `snowflake${snowflakeNum}`
			snowflake.className = "snowflakeChristmasScreen";
			snowflakeContainer.appendChild(snowflake);
			snowflakeNum++;
			snowflakeAmount++;
			
			
			
			let x = Math.floor(Math.random() * document.documentElement.scrollWidth);
			let diameter = Math.floor(Math.random() * 25) + 3;
			snowflake.style.width = `${diameter}px`;
			snowflake.style.height = `${diameter}px`;
			snowflake.style.position = "absolute";
			snowflake.style.top = "0vh";
			snowflake.style.left = `${x}px`;
			snowflake.style.filter = `none`;
			let y = 0;
			let currentHeight = document.documentElement.scrollHeight;
			let yChange = currentHeight / 500;
			let z = 0;
			const snowflakeMovementInterval = setInterval(snowflakeMovement, 25);
			if(x >= document.documentElement.scrollWidth - 40 || x <= 40){
					clearInterval(snowflakeMovementInterval);
					snowflake.remove();
					snowflakeAmount--;
					return;
			}
			function snowflakeMovement(){
				let currentHeight = document.documentElement.scrollHeight;
				yChange *= 1.02;
				if(yChange > 35){
					yChange = 35;
				}
				y += yChange;
				if(Math.floor(Math.random() * 100) <= 50){
					x += 0.15 * Math.random();
				} else {
					x -= 0.15 * Math.random();
				}
				snowflake.style.top = `${y}px`;
				snowflake.style.left = `${x}px`;
				if(document.body.classList.contains("christmasScreen")){
					snowflake.style.display = "block";
				} else {
					snowflake.style.display = "none";
				}
				if(x >= document.documentElement.scrollWidth - 40 || x <= 40){
					clearInterval(snowflakeMovementInterval);
					snowflake.remove();
					snowflakeAmount--;
					return;
				}
				if(y >= currentHeight / 1.01 - 25){
					clearInterval(snowflakeMovementInterval);
					snowflake.remove();
					snowflakeAmount--;
					return;
				}
			}
			}
			}
			
		}
		iterateSnowflake();
		snowflakeNum = 0;
}