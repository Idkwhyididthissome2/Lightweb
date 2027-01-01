const programDivs = document.querySelectorAll(".programDiv");

const keywords = [
	{
		"Yellow": [
			"print",
			"int",
			"String",
			"println",
			"cout",
			"range"
		],
		
		"Cyan": [
			"std",
			"System",
			"out",
			"void"
		],
		
		"Purple": [
			"#include",
			"public",
			"return",
			"import",
			"static",
			"elif",
			"if",
			"else",
			"using",
			"class",
			"while",
			"for",
		]
	}
]
function changeHTML(div){
	let html = div.textContent;
	
	let programmingHTML = html;
	programmingHTML = programmingHTML.replaceAll("/t", "     ");
	keywords[0]["Yellow"].forEach(keyword => {
		programmingHTML = programmingHTML.replaceAll(new RegExp(`\\b${keyword}\\b`, "g"), `<span style="color: #f7f08b;">${keyword}</span>`);
	});
	keywords[0]["Cyan"].forEach(keyword => {
		programmingHTML = programmingHTML.replaceAll(new RegExp(`\\b${keyword}\\b`, "g"), `<span style="color: #6ce7ee;">${keyword}</span>`);
	});
	keywords[0]["Purple"].forEach(keyword => {
		programmingHTML = programmingHTML.replaceAll(new RegExp(`${keyword}\\b`, "g"), `<span style="color: #af33bb;">${keyword}</span>`);
	});
	div.innerHTML = programmingHTML;
}
programDivs.forEach(div => {
	Array.from(div.children[0].children).forEach(divA => {
		changeHTML(divA);
	});
	if(div.children[1]){
		Array.from(div.children[1].children).forEach(divA => {
			changeHTML(divA);
		});
	}
	/*
	let programmingHTML = html
		.replace("print", "<span color='#f7f08b'>print</span>")
		.replace(/\t/g, "     ");
	div.innerHTML = programmingHTML;
	*/
});