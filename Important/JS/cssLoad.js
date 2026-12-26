/* 
	cssLoad.js 
	Latest Update: Version 12, 12/25/26
*/
if(lightwebHeader){
	lightwebHeader.style.top = "14px";
	lightwebHeader.style.right = "14px";
	lightwebHeader.id = "LightwebHeader";
}

if(
	path.includes("/Articles/") ||
	path.includes("/SubArticles/")
){
	lightwebArticlesCSS.rel = "stylesheet";
	lightwebArticlesCSS.href = directoryLevelA + "CSS/LightwebArticles.css";
	
	lightwebSpecialThemesCSS.rel = "stylesheet";
	lightwebSpecialThemesCSS.href = directoryLevelA + "CSS/SpecialLightwebThemes.css";
	
	document.head.appendChild(lightwebArticlesCSS);
	document.head.appendChild(lightwebSpecialThemesCSS);
	
	
} else if(path.includes("/Simulations/")){
	lightwebSimulationsCSS.rel = "stylesheet";
	lightwebSimulationsCSS.href = directoryLevelA + "CSS/LightwebSimulations.css";
	
	document.head.appendChild(lightwebSimulationsCSS);
}

lightwebCSSLink.href = `${directoryLevelA}CSS/Lightweb.css`;
lightwebCSSLink.rel = "stylesheet";


lightwebThemesCSSLink.href = `${directoryLevelA}CSS/LightwebThemes.css`;
lightwebThemesCSSLink.rel = "stylesheet";

lightwebDeviceOptimizationCSSLink.href = `${directoryLevelA}CSS/LightwebDeviceOptimization.css`;
lightwebDeviceOptimizationCSSLink.rel = "stylesheet";



document.head.appendChild(lightwebCSSLink);
document.head.appendChild(lightwebDeviceOptimizationCSSLink);
document.head.appendChild(lightwebThemesCSSLink);


/* Document Class List Remove: REREORWOEPRJ */
document.body.classList.remove('default', 'dark', 'AnalogScreen', 'CRTBLUEScreen', 'default', 'chaos', 'christmasScreen');
document.body.classList.remove('fullMilitaryTime', 'snowflakeToggleOn');
document.body.classList.remove('dashedCalendar');
document.body.classList.remove('InverseInversionOn');
document.body.classList.remove('PC', 'Phone', 'Laptop');
document.body.classList.remove('modernEnglishSpeak', 'shakespeareanEnglishSpeak', "greekLetterSpeak"); 
