/* 
	faviconImport.js 
	Latest Update: Version 12, 12/25/26
*/

meta.setAttribute("charset", "UTF-8");
document.head.appendChild(meta);

meta2.setAttribute("name", "viewport");
meta2.content = "width=device-width, initial-scale=1.0";
document.head.appendChild(meta2);

faviconEl.rel = "icon";
faviconEl.type = "image/png";
faviconEl.href = `${directoryLevelA}Important/Lightweb.icon.png`;
document.head.appendChild(faviconEl);