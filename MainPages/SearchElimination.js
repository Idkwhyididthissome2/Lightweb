const searchInput = document.getElementById('searchInput');
const listItems = document.querySelectorAll('#search li')
const noContent = document.getElementById('noContent');


searchInput.addEventListener('input', search);	

function search(){
	const searchTerm = this.value;
	let visibleCount = 0;

	listItems.forEach((li) => {
		const text = li.textContent;
        const isVisible = text.includes(searchTerm);
        li.style.display = isVisible ? '' : 'none';
        if (isVisible) visibleCount++;
	});

	noContent.style.display = visibleCount === 0 ? 'block' : 'none';
}