/* 
	replaceWords.js 
	Latest Update: Version 12, 12/25/26
*/

function replaceSigns(node, target, replacement){
		let regexp = target;
		if(speakSetting === 'greekLetterSpeak' || (dateRightNow.getMonth() === 2 && dateRightNow.getDate() == 14)){
			let regexp = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		} else {
			
		}
		let regexp1 = new RegExp(regexp, 'g');
		
		if(node.nodeType === Node.TEXT_NODE){
			node.textContent = node.textContent.replaceAll(regexp1, replacement);
		} else {
			node.childNodes.forEach(child => replaceSigns(child, target, replacement));
		}
	}
	if(localStorage.getItem("toggleScrambler") === 'true'){
		const allLinks = document.querySelectorAll("a");
		let linkContents = [];
		allLinks.forEach(function(a){
			linkContents.push(a.textContent);
		});
		allLinks.forEach(function(a){
			let linkContentsIndex = Math.floor(Math.random() * linkContents.length);
			a.textContent = linkContents[linkContentsIndex];
			linkContents.splice(linkContentsIndex, 1);
		});
	}
	
if(monthNow === 2 && dayNow === 14){
	replaceSigns(document.body, 'p', '\u03C0');
	replaceSigns(document.body, 'P', '\u03A0');
}
	
	if(localStorage.getItem("toggleCustomSpeak") === 'true'){
	if(speakSetting === 'shakespeareanEnglishSpeak'){
		replaceSigns(document.body, '\\byou\\b', 'thee');
		replaceSigns(document.body, '\\bYou\\b', 'Thee');
		replaceSigns(document.body, '\\byour\\b', 'thine');
		replaceSigns(document.body, '\\bYour\\b', 'Thine');
		replaceSigns(document.body, '\\bbefore\\b', 'ere');
		replaceSigns(document.body, '\\bBefore\\b', 'Ere');
		replaceSigns(document.body, '\\byes\\b', 'aye');
		replaceSigns(document.body, '\\bYes\\b', 'Aye');
		replaceSigns(document.body, '\\bno\\b', 'nay');
		replaceSigns(document.body, '\\bNo\\b', 'Nay');
		replaceSigns(document.body, '\\balways\\b', 'alway');
		replaceSigns(document.body, '\\bAlways\\b', 'Alway');
		replaceSigns(document.body, '\\bif\\b', 'an');
		replaceSigns(document.body, '\\bIf\\b', 'An');
		replaceSigns(document.body, '\\bthere\\b', 'thither');
		replaceSigns(document.body, '\\bThere\\b', 'Thither');
		replaceSigns(document.body, '\\bwhere\\b', 'whither');
		replaceSigns(document.body, '\\bWhere\\b', 'Whither');
		replaceSigns(document.body, '\\bare\\b', 'art');
		replaceSigns(document.body, '\\bAre\\b', 'Art');
		replaceSigns(document.body, '\\bover\\b', "ov'r");
		replaceSigns(document.body, '\\bOver\\b', "Ov'r");
		replaceSigns(document.body, '\\bthat\\b', 'yond');
		replaceSigns(document.body, '\\bThat\\b', 'Yond');
		replaceSigns(document.body, '\\bhave\\b', 'hast');
		replaceSigns(document.body, '\\bHave\\b', 'Hast');
		replaceSigns(document.body, '\\bhas\\b', 'hath');
		replaceSigns(document.body, '\\bHas\\b', 'Hath');
		replaceSigns(document.body, '\\bwas\\b', 'wast');
		replaceSigns(document.body, '\\bWas\\b', 'Wast');
		replaceSigns(document.body, '\\bit\\b', 't');
		replaceSigns(document.body, '\\bIt\\b', 'T');
		replaceSigns(document.body, '\\bBack\\b', 'T');
		replaceSigns(document.body, '\\bdid\\b', 'didst');
		replaceSigns(document.body, '\\bDid\\b', 'Didst');
		replaceSigns(document.body, '\\bdo\\b', 'dost');
		replaceSigns(document.body, '\\bDo\\b', 'Dost');
		replaceSigns(document.body, '\\bshall\\b', 'shalt');
		replaceSigns(document.body, '\\bShall\\b', 'Shalt');
		replaceSigns(document.body, '\\bdoes\\b', 'doth');
		replaceSigns(document.body, '\\bDoes\\b', 'Doth');
		replaceSigns(document.body, '\\bit\\s+is\\b', 'tis');
		replaceSigns(document.body, '\\bIt\\s+is\\b', 'Tis');
		replaceSigns(document.body, '\\byou\\s+all\\b', 'Ye');
		replaceSigns(document.body, '\\bYou\\s+all\\b', 'Ye');
		
	}
	
	if(speakSetting === 'greekLetterSpeak'){
		replaceSigns(document.body, 'th', '\u03B8');
		replaceSigns(document.body, 'Th', '\u0398');
		replaceSigns(document.body, 'ch', '\u03C7');
		replaceSigns(document.body, 'Ch', '\u03A7');
		replaceSigns(document.body, 'ps', '\u03C8');
		replaceSigns(document.body, 'Ps', '\u03A8');
		replaceSigns(document.body, 'a', '\u03B1');
		replaceSigns(document.body, 'a', '\u03B1');
		replaceSigns(document.body, 'b', '\u03B2');
		replaceSigns(document.body, 'd', '\u03B4');
		replaceSigns(document.body, 'D', '\u0394');
		replaceSigns(document.body, 'e', '\u03B5');
		replaceSigns(document.body, 'f', '\u03C6');
		replaceSigns(document.body, 'F', '\u03A6');
		replaceSigns(document.body, 'g', '\u03B3');
		replaceSigns(document.body, 'G', '\u0393');
		replaceSigns(document.body, 'h', '\u03B7');
		replaceSigns(document.body, 'i', '\u03B9');
		replaceSigns(document.body, 'k', '\u03BA');
		replaceSigns(document.body, 'l', '\u03BB');
		replaceSigns(document.body, 'L', '\u039B');
		replaceSigns(document.body, 'm', '\u03BC');
		replaceSigns(document.body, 'n', '\u03BD');
		replaceSigns(document.body, 'o', '\u03C9');
		replaceSigns(document.body, 'O', '\u03A9');
		replaceSigns(document.body, 'p', '\u03C0');
		replaceSigns(document.body, 'P', '\u03A0');
		replaceSigns(document.body, 'r', '\u03A1');
		replaceSigns(document.body, 'R', 'P');
		replaceSigns(document.body, 's\\b', '\u03C4');
		replaceSigns(document.body, 's', '\u03C3');
		replaceSigns(document.body, 'S', '\u03A3');
		replaceSigns(document.body, 't', '\u03C4');
		replaceSigns(document.body, 'T', '\u03A4');
		replaceSigns(document.body, 'u', '\u03C5');
		replaceSigns(document.body, 'U', '\u03A5');
		replaceSigns(document.body, 'x', '\u03BC');
		replaceSigns(document.body, 'X', '\u039C');
		replaceSigns(document.body, 'z', '\u03A6');
		replaceSigns(document.body, 'Z', '\u0396');
	}
	}
	
	if(window.location.pathname.includes("/Articles/")){
		document.querySelectorAll("math").forEach(math => {
			math.setAttribute("display", "block");
		});
	}
