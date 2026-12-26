/* 
	highlightStyle.js
	Latest Update: Version 12, 12/25/26
*/

document.documentElement.style.setProperty("--hyperlinkHoverColor", localStorage.getItem("lightwebHyperlinkHoverColorSelection"));
setInterval( () => {
	document.documentElement.style.setProperty("--hyperlinkHoverColor", localStorage.getItem("lightwebHyperlinkHoverColorSelection"));
}, 500);
