/* 
	DOMload.js
	Latest Update: Version 12, 12/25/26
*/
if(path.includes("/Articles/")){
	linkText.textContent = "Done? Here are other links.";
	document.body.appendChild(linkText);
		
	mainPageLink.href = "../MainPages/Lightweb%20MainPage.html";
	mainPageLink.textContent = "Back to Main Page";
	document.body.appendChild(mainPageLink);
		
	document.body.appendChild(document.createElement("br"));
	document.body.appendChild(document.createElement("br"));
		
	informationalPageLink.href = "../MainPages/Informational.html";
	informationalPageLink.textContent = "Back to Informational";
	document.body.appendChild(informationalPageLink);
	
	articleTitle.textContent = document.querySelector("h1").textContent;
	document.head.appendChild(articleTitle);
	
	for(let i = 0; i < 4; i++){
		document.querySelector("h1").insertAdjacentElement("afterBegin", bre);
	}
	
	allNotes = document.querySelectorAll(".note");
	noteIndex = 0;
	allNotes.forEach( (e) => {
		noteIndex++;
		let title = document.createElement("p");
		title.classList.add("noteTitle");
		title.textContent = "Note #" + noteIndex;
		e.prepend(title);
	});
} else if(path.includes("/SubArticles/Creepypastas/")){
	linkText.textContent = "Done? Here are other links.";
	document.body.appendChild(linkText);
		
	mainPageLink.href = "../../../MainPages/Lightweb%20MainPage.html";
	mainPageLink.textContent = "Back to Main Page";
	document.body.appendChild(mainPageLink);
		
	document.body.appendChild(document.createElement("br"));
	document.body.appendChild(document.createElement("br"));
		
	informationalPageLink.href = directoryLevelA + "SubMainPages/Creepypastas.html";
	informationalPageLink.textContent = "Back to Creepypastas Main Page";
	document.body.appendChild(informationalPageLink);
	
	articleTitle.textContent = document.querySelector("h1").textContent;
	document.head.appendChild(articleTitle);
} else if(path.includes("/SubArticles/Mandarin/")){
	linkText.textContent = "Done? Here are other links.";
	document.body.appendChild(linkText);
		
	mainPageLink.href = "../../../MainPages/Lightweb%20MainPage.html";
	mainPageLink.textContent = "Back to Main Page";
	document.body.appendChild(mainPageLink);
		
	document.body.appendChild(document.createElement("br"));
	document.body.appendChild(document.createElement("br"));
		
	informationalPageLink.href = directoryLevelA + "SubMainPages/Mandarin.html";
	informationalPageLink.textContent = "Back to Mandarin Main Page";
	document.body.appendChild(informationalPageLink);
	
	articleTitle.textContent = document.querySelector("h1").textContent;
	document.head.appendChild(articleTitle);
}

if(localStorage.getItem("lightwebRelativePositioning") === 'true'){
	if(document.getElementById("DigitalClock")){
		document.getElementById("DigitalClock").style.position = "fixed";
	}
	if(document.getElementById("DigitalCalendar")){
		document.getElementById("DigitalCalendar").style.position = "fixed";
	}
	if(document.getElementById("searchInput")){
		document.getElementById("searchInput").style.position = "fixed";
		let br = document.createElement("br");
		let br2 = document.createElement("br");
		let br3 = document.createElement("br");
		let br4 = document.createElement("br");
		if(document.getElementById("SearchInputVacuum")){
			document.getElementById("SearchInputVacuum").insertAdjacentElement("afterbegin", br);
			document.getElementById("SearchInputVacuum").insertAdjacentElement("afterbegin", br2);
			document.getElementById("SearchInputVacuum").insertAdjacentElement("afterbegin", br3);
			document.getElementById("SearchInputVacuum").insertAdjacentElement("afterbegin", br4);
		}
	}
} else {
	if(document.getElementById("DigitalClock")){
		document.getElementById("DigitalClock").style.position = "absolute";
	}
	if(document.getElementById("DigitalCalendar")){
		document.getElementById("DigitalCalendar").style.position = "absolute";
	}
	if(document.getElementById("LightwebHeader")){
		document.getElementById("LightwebHeader").style.position = "absolute";
	}
}