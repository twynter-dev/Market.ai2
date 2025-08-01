// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.navigation a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only handle hash links
            if (this.hash !== '') {
                e.preventDefault();
                const target = document.querySelector(this.hash);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Highlight nav links based on scroll position
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.navigation a');

    function setActiveLink() {
        let index = sections.length;
        while (--index && window.scrollY + 200 < sections[index].offsetTop) {}
        navItems.forEach(link => link.classList.remove('active'));
        navItems[index].classList.add('active');
    }

    setActiveLink();
    window.addEventListener('scroll', setActiveLink);
});