/* 
	settingDialog.js 
	Latest Update: Version 12, 12/25/26
*/

let isClosed = true;
const settingDialog = document.createElement("dialog");
settingDialog.id = "settingDialog";
settingDialog.style.display = "none";
settingDialog.innerHTML = `
	<div id="verticalBar">
		<h1>Settings</h1>
		<div id="settingSections">
			<button open="ScreenSettings">Screen Settings</button>
			<button open="CalendarSettings">Calendar Settings</button>
			<button open="LoadingSettings">Loading Settings</button>
			<button open="TextSettings">Text Settings</button>
			<button open="OtherSettings">Other Settings</button>
			<button open="TrippySettings">Trippy Settings</button>
		</div>
		<button id="exitBtn">Exit</button>
	</div>
	<div id="settingDiv" style="overflow-y: scroll;">
		<div id="ScreenSettings">
			<h1>Screen Settings</h1>
			<h2>Screen Modes</h2>
			<div>
				<div style="display: flex; flex-direction: column;">
					<button id="dark-screen-toggle" class="settingButton" style="background-color: var(--darkScreenToggleButton); ">Toggle Dark Mode</button>
					<button id="analog-screen-button" class="settingButton" style="background-color: var(--AnalogScreenButton);">Toggle Analog Screen Mode</button>
					<button id="CRTBLUE-screen-button" class="settingButton" style="background-color: var(--CRTBlueScreenButton);">Toggle CRT Blue Screen Mode</button>
						<div id="CRTBlueScreenSettings">
							<input id="CRTBlueScreen-flicker-effect-button" type="checkbox">Toggle Flickering</input>
						</div>
					<button id="squidGame-screen-button" class="settingButton" style="background-color: var(--squidGameScreenButton);">Toggle Squid Game Screen Mode</button>
					<button id="chaos-screen-button" class="settingButton" style="background-color: var(--chaoScreenButton);">Toggle Chaos Screen Mode</button>
					<button id="christmas-screen-button" class="settingButton" style="background-color: var(--christmasScreenButton);">Toggle Christmas Screen Mode</button>
					<div id="christmasScreenSettings">
						<input id="snowflake-toggle-checkbox" type="checkbox">Toggle Snowflakes</input>
					</div>
				</div>
			</div>
		</div>
		<div id="CalendarSettings">
			<h1>Calendar Settings</h1>
			<button id="millitary-time-button" class="settingButton" style="background-color: var(--militaryTimeButton);">Toggle Military Time</button>
			<div id="militaryTimeSettings">
				<input id="full-military-time-button" type="checkbox">Full Clock Time</input>
			</div>
		</div>
		<div id="LoadingSettings">
			<h1>Loading Settings</h1>
			<p style="text-align: center;">Disable these settings if loading time takes too long.</p>
			<input id="load-custom-fonts-toggle" title="Required for google fonts, custom fonts, etc" type="checkbox">Load Custom Fonts</input>
		</div>
		<div id="TextSettings">
			<h1>Text Settings</h1>
			<div>
				<button id="toggleCustomSpeak" class="settingButton" style="background-color: #cccccc;">Toggle Custom Speak</button>
				<div id="customSpeakSettings">
					<input id="shakespearean-speak-checkbox" type="checkbox">Shakespearean Speak</input><br>
					<input id="greek-letter-speak-checkbox" type="checkbox">Greek Letter Speak</input>
				</div>
			</div>
			<br><br>
			<div>
				<p>Text Size:
				<select id="textSizeSelection">
					<optgroup label="Default">
						<option value="1">100%</option>
					</optgroup>
					<optgroup label="Custom">
						<option value="0.1">10%</option>
						<option value="0.2">20%</option>
						<option value="0.35">35%</option>
						<option value="0.5">50%</option>
						<option value="0.6">60%</option>
						<option value="0.85">85%</option>
						<option value="1">100%</option>
						<option value="1.25">125%</option>
						<option value="1.5">150%</option>
						<option value="2">200%</option>
						<option value="3">300%</option>
					</optgroup>
				</select>
				</p>
				<p>Not all fonts will be supported on your device</p>
				<p>Font:
				<select id="textFontSelection">
					<optgroup label="Default">
						<option value="Default">Default (No Change)</option>
					</optgroup>
					<optgroup label="Custom">
						<optgroup label="Cursive">
							<option style="font-family: 'Comic Sans MS' !important;" value="Comic Sans MS">Comic Sans</option>
							<option style="font-family: 'Pacifico' !important;" value="Pacifico">Pacifico</option>
						</optgroup>
						
						<optgroup label="Fantasy">
							<option style="font-family: 'Impact' !important;" value="Impact">Impact</option>
						</optgroup>
						
						
						<optgroup label="Monospace">
							<option style="font-family: 'Courier New' !important;" value="Courier New">Courier New</option>
							<option style="font-family: 'Lucida Console' !important;" value="Lucida Console">Lucida Console</option>
							<option style="font-family: 'Monaco' !important;" value="Monaco">Monaco</option>
						</optgroup>
					
						<optgroup label="Serif">
							<option style="font-family: 'Times New Roman' !important;" value="Times New Roman">Times New Roman</option>
							<option style="font-family: 'Georgia' !important;" value="Georgia">Georgia</option>
							<option style="font-family: 'Garamond' !important;" value="Garamond">Garamond</option>
						</optgroup>
						
						<optgroup label="San-Serif">
							<option style="font-family: 'Arial' !important;" value="Arial">Arial</option>
							<option style="font-family: 'Calibri' !important;" value="Calibri">Calibri</option>
							<option style="font-family: 'Gill Sans' !important;" value="Gill Sans">Gill Sans</option>
							<option style="font-family: 'Helvetica' !important;" value="Helvetica">Helvetica</option>
							<option style="font-family: 'Ink Free' !important;" value="Ink Free">Ink Free</option>
							<option style="font-family: 'Noto Sans' !important;" value="Noto Sans">Noto Sans</option>
							<option style="font-family: 'Optima' !important;" value="Optima">Optima</option>
							<option style="font-family: 'Oswald' !important;" value="Oswald">Oswald</option>
							<option style="font-family: 'Quicksand' !important;" value="Quicksand">Quicksand</option>
							<option style="font-family: 'Roboto' !important;" value="Roboto">Roboto</option>
							<option style="font-family: 'Trebuchet MS' !important;" value="Trebuchet MS">Trebuchet MS</option>
							<option style="font-family: 'Verdana' !important;" value="Verdana">Verdana</option>
						</optgroup>
						
						<optgroup label="Other">
							<option style="font-family: 'Lobster Two' !important;" value="Lobster Two">Lobster Two</option>
						</optgroup>
					</optgroup>
				</select>
				</p>
				<p>Line Height:
				<select id="textLineHeightSelection">
					<optgroup label="Default">
						<option value="normal">Normal</option>
					</optgroup>
					<optgroup label="Custom">
						<option value="1">Single</option>
						<option value="1.15">1.15</option>
						<option value="1.5">1.5</option>
						<option value="2">Double</option>
					</optgroup>
				</select>
				</p>
				<p>Hyperlink Hover Color: <input type="color" id="hyperlinkHoverColorSelection"></p>
			</div>
		</div>
		<div id="OtherSettings">
			<h1>Other Settings</h1>
			<h3>&darr; For Darker Screen Types &darr;</h3>
			<div> 
				<button id="image-inversion-button" class="settingButton" style="background-color: var(--ImageInvertButton); color: var(--ImageInvertTextColor)">Toggle Image Color Inversion</button>
			</div>
			<div>
				<button id="clear-local-storage-button" class="settingButton" style="background-color: #c2e4a7; color: white">Clear Local Storage</button>
			</div>
			<div>
				<button id="toggle-relative-position-button" class="settingButton" style="background-color: #aaaaaa;">Toggle Relative Positioning</button>
			</div>
		</div>
		<div id="TrippySettings">
			<h1>Trippy Settings</h1>
			<p>Warning: These settings can temporarily break the site, refresh when things get too out of hand</p>
			<div>
				<button id="toggle-scrambler-button" class="settingButton" style="background-color: #cccccc;">Scrambler</button>
				<button id="toggle-colorVomit-button" class="settingButton">Color Vomit</button>
			</div>
		</div>
	</div>
`

document.body.appendChild(settingDialog);
document.addEventListener("keydown", (e) => {
	if(e.key == "Tab" && !isSpecial){
		openSettings();
	}
});

function openSettings(){
	if(isSpecial || !isClosed) return;
	isClosed = false;
	settingDialog.style.animation = "settingsScroll 0.6s ease-out";
	settingDiv.style.animation = "settingsSwipe 0.5s ease-in-out";
	settingDialog.showModal();
	settingDiv.style.display = "none";
	settingDialog.style.display = "flex";
}

Array.from(settingSections.children).forEach(button => {
	document.getElementById(button.textContent.replaceAll(" ", "")).style.display = "none";
	button.addEventListener("click", () => {
		let bool = false;
		Array.from(settingDiv.children).forEach(div => {
			if(div.id == button.getAttribute("open")){
				div.style.display = "block";
				bool = true;
			} else {
				div.style.display = "none";
			}
		});
		settingDiv.style.display = bool ? "block" : "none";
	});
});

exitBtn.addEventListener("click", () => {
	if(isClosed){
		return;
	} else {
		isClosed = true;
	};
	if(settingDiv.style.display == "block"){
		settingDiv.animate([
			{ transform: "scaleX(1) scaleY(1)" },
			{ transform: "scaleX(0) scaleY(0)" }
		], {
			duration: 700,
			easing: 'ease-in-out',
			iterations: 1
		});
		
		setTimeout( () => {
			settingDiv.style.display = "none";
			setTimeout( () => {
				verticalBar.animate([
					{ transform: "translateX(0)" },
					{ transform: "translateX(-400px)" }
				], {
					duration: 500,
					easing: 'ease-in-out',
					iterations: 1
				});
			}, 50)
		}, 650);

		setTimeout(() => {
			settingDialog.close();
			settingDialog.style.display = "none";
		}, 1150);
	} else {
		verticalBar.animate([
			{ transform: "translateX(0)" },
			{ transform: "translateX(-400px)" }
		], {
			duration: 500,
			easing: 'ease-in-out',
			iterations: 1
		});
		
		setTimeout(() => {
			settingDialog.close();
			settingDialog.style.display = "none";
		}, 450);
	}
});