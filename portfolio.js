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

// Professional email copy button

const copyEmailButton =
    document.getElementById('copy-email');

const copyStatus =
    document.getElementById('copy-status');

if (copyEmailButton && copyStatus) {

    copyEmailButton.addEventListener('click', async () => {

        try {
            await navigator.clipboard.writeText(
                'carlos.rosadowgu@gmail.com'
            );

            copyStatus.textContent = 'Email copied!';
            copyEmailButton.textContent = 'Copied!';

            setTimeout(() => {
                copyEmailButton.textContent = 'Copy email';
                copyStatus.textContent = '';
            }, 2500);

        } catch (error) {
            copyStatus.textContent =
                'Please copy the email address manually.';
        }

    });

}
