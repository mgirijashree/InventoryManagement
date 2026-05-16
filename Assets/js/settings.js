document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('themeToggle');

    if (themeToggleBtn) {
        // Initialize explicit button wording based on the active state
        if (document.documentElement.classList.contains('dark')) {
            themeToggleBtn.textContent = 'Switch to Light Mode';
        } else {
            themeToggleBtn.textContent = 'Switch to Dark Mode';
        }

        // Click interaction handler
        themeToggleBtn.addEventListener('click', () => {
            // Toggle the 'dark' variant on html element
            document.documentElement.classList.toggle('dark');
            
            // Sync with local storage context strings
            if (document.documentElement.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.textContent = 'Switch to Light Mode';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.textContent = 'Switch to Dark Mode';
            }
        });
    }
});