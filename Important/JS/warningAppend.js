/* 
	warningAppend.js
	Latest Update: Version 12, 12/25/26
*/

const warningDiv = document.createElement("div");
warningDiv.id = "warningDiv";
warningDiv.style.cssText = `
	border: 3px solid var(--border);
	text-align: center;
	width: 900px;
	margin-left: auto;
	margin-right: auto;
	margin-bottom: 50px;
	margin-top: 50px;
	padding: 25px;
`;
let text = document.createElement("p");
if(document.querySelector("html").classList.contains("ALRT-LW")){
	warningDiv.appendChild(text);
	warningDiv.style.cssText += `
		background-color: #dcf5f8;
	`;
	text.innerHTML = `<span style="font-weight: bold;">WARNING</span><br>Warning Type: Light Warning<br>Topic, Subjects, or references within this article may be slightly sensitive to some viewers. Feel free to exit this site if necessary.`;
} else if(document.querySelector("html").classList.contains("ALRT-MW")){
	warningDiv.appendChild(text);
	warningDiv.style.cssText += `
		background-color: #ffb567;
	`;
	text.innerHTML = `<span style="font-weight: bold;">WARNING</span><br>Warning Type: Moderate Warning<br>Topic, Subjects, or references within this article may be sensitive to viewers. Viewer's discretion is recommended if necessary.`;
} else if(document.querySelector("html").classList.contains("ALRT-CW")){
	warningDiv.appendChild(text);
	warningDiv.style.cssText += `
		background-color: #fd2b2b;
	`;
	text.innerHTML = `<span style="font-weight: bold;">WARNING</span><br>Warning Type: Considerable Warning<br>Topic, Subjects, or references within this article may be very sensitive to viewers. Viewer's discretion is advised. Immediately click off this part of Lightweb if you start feeling nauseous.`;
}
if(["ALRT-CW", "ALRT-MW", "ALRT-CW"].some(war => {document.querySelector("html").classList.contains(war)} )){
	setTimeout( () => {
		document.querySelector("h1").insertAdjacentElement("beforeEnd", warningDiv);
	}, 100);
}