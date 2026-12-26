let listItemsArray = [];
let sortedArray = [];



Array.from(SearchInputVacuum.children).forEach((li, index) => {
	listItemsArray.push(
		[
			li.querySelector("a").getAttribute("href"),
			li.textContent.replaceAll("\n", "").replaceAll("\t", ""),
			li.classList
		]
	);
});

listItemsArray.pop();

sortingSetting.value = "alphabeticalLength";


function sort(searchToggle){
	let type = sortingSetting.value;
	SearchInputVacuum.innerHTML = "";
	if(searchToggle){
		search();
	}
	switch(type){
		case "alphabetical":
			sortedArray = listItemsArray.sort((a, b) => {
				return a[1].toLowerCase().localeCompare(b[1].toLowerCase());
			});
		break;
		case "length":
			sortedArray = listItemsArray.sort((a, b) => {
				return a[1].length - b[1].length;
			});
		break;
		case "alphabeticalLength":
			sortedArray = listItemsArray.sort((a, b) => {
				const alphabetOrder = a[1][0].localeCompare(b[1][0]);
				if(alphabetOrder !== 0){
					return alphabetOrder;
				}
				return a[1].length - b[1].length;
			});
		break;
	} 
	sortedArray.forEach((listObj) => {
		const li = document.createElement("li");
		const a = document.createElement("a");
	
		a.textContent = listObj[1];
		a.href = listObj[0];
	
		if(listObj[2].length > 0){
			listObj[2].forEach(cls => {
				li.classList.add(cls);
			});
		}
	
		li.appendChild(a);
		SearchInputVacuum.appendChild(li);
	});
	
	const li = document.createElement("li");
	const a = document.createElement("a");
	
	a.textContent = "Back to Main Page";
	a.href = "../MainPages/Lightweb%20MainPage.html";
	li.appendChild(a);
	SearchInputVacuum.appendChild(li);
	
	
}

sort(false);

function search(){
	const searchTerm = searchInput.value;
	let searchTags = [];
	let visibleCount = 0;
	const visibleListItems = document.querySelectorAll('#SearchInputVacuum li');
	
	document.getElementById("topicSorting").querySelectorAll("input").forEach(cb => {
		if(cb.checked){searchTags.push(cb.getAttribute("filt"))};
	});
	
	visibleListItems.forEach(li => {
		const text = li.querySelector("a").textContent;
		const meetSearchTags = searchTags.every(tag => li.classList.contains(tag.trim().toLowerCase()));
		let isVisible = false;
		
		if(meetSearchTags){
			isVisible = text.startsWith(searchTerm);
		}
		li.style.display = isVisible ? '' : 'none';
		if (isVisible) visibleCount++;
	});
}

searchInput.addEventListener('input', search);
sortingSetting.addEventListener("change", () => sort(true));
sortingSetting.addEventListener('change', search);
topicSorting.querySelectorAll("input").forEach(input => {
	input.addEventListener('change', treeSearch);
	treeSearch();
	function treeSearch(){
		search();
		const sibling = input.parentElement.nextElementSibling;
		if(sibling && sibling.nodeName == "UL"){
			if(input.checked){
				sibling.style.display = "block";
			} else {
				sibling.style.display = "none";
			}
		}
	}
});