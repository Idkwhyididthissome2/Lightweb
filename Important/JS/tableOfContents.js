/* 
	tableOfContents.js
	Latest Update: Version 12, 12/25/26
*/

const hyperlinks = document.querySelectorAll('a');
const title = document.querySelector('h1');
const heading2s = document.querySelectorAll('h2');
const tableOfContentsDiv = document.createElement("div");
		
if(title){
	tableOfContentsDiv.innerHTML += `<h2 style="font-family: ${localStorage.getItem("lightwebTextFont")}">${title.textContent}: Table of Contents</h2>`
}
tableOfContentsDiv.id = "tableOfContentsDiv";
if(title != null && 
		(
			window.location.pathname.includes("/Articles/") ||
			window.location.pathname.includes("/SubArticles/")
		)
){
	title.insertAdjacentElement("afterend", tableOfContentsDiv);
	let heading2Index = 1;
	heading2s.forEach(heading => {
		let heading3Index = 1;
		let heading4Index = 1;
		let heading5Index = 1;
		let heading6Index = 1;
		heading.id = `H2.${heading2Index}`;
		let heading2BookMark = document.createElement("a");
		heading2BookMark.href = `#H2.${heading2Index}`;
		heading2BookMark.innerHTML = document.getElementById(`H2.${heading2Index}`).innerHTML;
				
		heading2BookMark.style.display = "block";
		heading2BookMark.style.backgroundColor = "transparent";
		heading2BookMark.style.border = "none";
		heading2BookMark.style.marginBottom = "9px";
		heading2BookMark.style.fontFamily = localStorage.getItem("lightwebTextFont");
		heading2BookMark.style.textDecoration = "underline";

				
		heading2BookMark.classList.add("TableOfContentH2");
		if(heading2BookMark.innerHTML != "Screen Modes"){
			tableOfContentsDiv.appendChild(heading2BookMark);
		}
		let next = heading.nextElementSibling;
				
		while(next && next.tagName !== 'H2'){
			if(next.tagName === "H3") {
				next.id = `H2.${heading2Index}.H3.${heading3Index}`;
				let heading3BookMark = document.createElement("a");
				
				heading3BookMark.href = `#H2.${heading2Index}.H3.${heading3Index}`;
				heading3BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
				heading3BookMark.innerHTML += document.getElementById(`H2.${heading2Index}.H3.${heading3Index}`).innerHTML;
				
				heading3BookMark.style.display = "block";
				heading3BookMark.style.backgroundColor = "transparent";
				heading3BookMark.style.border = "none";
				heading3BookMark.style.fontSize = "17px";
				heading3BookMark.style.fontFamily = localStorage.getItem("lightwebTextFont");
				heading3BookMark.style.marginBottom = "9px";
						
						
				heading3BookMark.classList.add("TableOfContentH3");
				tableOfContentsDiv.appendChild(heading3BookMark);
					
				let next2 = next.nextElementSibling;	
				while(next2 && next2.tagName !== 'H3'){
					if(next2.tagName === "H4") {
						next2.id = `H2.${heading2Index}.H3.${heading3Index}.H4${heading4Index}`;
						let heading4BookMark = document.createElement("a");
						heading4BookMark.href = `#H2.${heading2Index}.H3.${heading3Index}`;
						heading4BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
						heading4BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
						heading4BookMark.innerHTML += document.getElementById(next2.id).innerHTML;
		
						heading4BookMark.style.display = "block";
						heading4BookMark.style.backgroundColor = "transparent";
						heading4BookMark.style.border = "none";
						heading4BookMark.style.fontSize = "15px";
						heading4BookMark.style.fontFamily = localStorage.getItem("lightwebTextFont");
						heading4BookMark.style.marginBottom = "9px";
						heading4BookMark.classList.add("heading4BookMark");
						tableOfContentsDiv.appendChild(heading4BookMark);

						let next3 = next2.nextElementSibling;
							while(next3 && next3.tagName !== 'H4'){
								if(next3.tagName === "H5") {
									next3.id = `H2.${heading2Index}.H3.${heading3Index}.H4${heading4Index}.H5${heading5Index}`;
									let heading5BookMark = document.createElement("a");
									heading5BookMark.href = `#H2.${heading2Index}.H3.${heading3Index}.H4${heading4Index}.H5${heading5Index}`;
									heading5BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
									heading5BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
									heading5BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
									heading5BookMark.innerHTML += document.getElementById(next3.id).innerHTML;
									
									heading5BookMark.style.display = "block";
									heading5BookMark.style.backgroundColor = "transparent";
									heading5BookMark.style.border = "none";
									heading5BookMark.style.fontSize = "13px";
									heading5BookMark.style.fontFamily = localStorage.getItem("lightwebTextFont");
									heading5BookMark.style.marginBottom = "9px";
									heading5BookMark.classList.add("heading5BookMark");
									tableOfContentsDiv.appendChild(heading5BookMark);
										
									let next4 = next3.nextElementSibling;
									while(next4 && next4.tagName !== 'H5'){
										if(next4.tagName === "H6") {
											next4.id = `H2.${heading2Index}.H3.${heading3Index}.H4${heading4Index}.H5${heading5Index}.H6${heading6Index}`;
											let heading6BookMark = document.createElement("a");
											heading6BookMark.href = `#H2.${heading2Index}.H3.${heading3Index}.H4${heading4Index}.H5${heading5Index}.H6${heading6Index}`;
											heading6BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
											heading6BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
											heading6BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
											heading6BookMark.innerHTML += "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0";
											heading6BookMark.innerHTML += document.getElementById(next4.id).innerHTML;
											
											heading6BookMark.style.display = "block";
											heading6BookMark.style.backgroundColor = "transparent";
											heading6BookMark.style.border = "none";
											heading6BookMark.style.fontSize = "11px";
											heading6BookMark.style.fontFamily = localStorage.getItem("lightwebTextFont");
											heading6BookMark.style.marginBottom = "7px";
											heading6BookMark.classList.add("heading6BookMark");
											tableOfContentsDiv.appendChild(heading6BookMark);
										}
										next4 = next4.nextElementSibling;
										heading6Index++;
									}
										
								}
								next3 = next3.nextElementSibling;
								heading5Index++;
							}
						}
						next2 = next2.nextElementSibling;
						heading4Index++;
					}
						heading3Index++;
				}
				next = next.nextElementSibling;
			}
			heading2Index++;
		});
	console.log(heading2s.length);
	if(heading2s.length <= 1){
		document.body.removeChild(document.getElementById("tableOfContentsDiv"));
	}
}