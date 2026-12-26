/* 
	loginCheck.js 
	Latest Update: Version 12, 12/25/26
*/

document.addEventListener("DOMContentLoaded", () => {
	if(localStorage.getItem("loginVerification") === null){
		localStorage.setItem("loginVerification", "false");
	}

	if( !localStorage.getItem("loginVerification") === "true" && (!path.includes('lightweb-main.github.io/Lightweb/') || path.includes('C:'))){
		if (!path.includes("index.html")){
			alert("Session expired. Please log in again."); 
			localStorage.setItem("loginVerification", "false");
			window.location.href = `${directoryLevelA}index.html`;
		}
	}
});
