document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let fromTop = window.scrollY + 120;
        
        document.querySelectorAll('section, header').forEach(section => {
            if (
                section.offsetTop <= fromTop &&
                section.offsetTop + section.offsetHeight > fromTop
            ) {
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${section.getAttribute('id')}`) {
                        link.style.color = '#38bdf8';
                    } else {
                        link.style.color = '#94a3b8';
                    }
                })
            }
        });
    });
});