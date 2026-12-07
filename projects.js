
 // Filter projects without reloading the page.
const buttons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        buttons.forEach(item => {
            item.setAttribute(
                'aria-pressed',
                String(item === button)
            );
        });

        projects.forEach(project => {
            project.hidden =
                filter !== 'all' &&
                project.dataset.category !== filter;
        });
    });
});

// Automatically update the copyright year.
const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}
