/**
 * Smooth scroll to a section with offset for fixed navbar
 */
export function scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const navbarHeight = 140; // Adjust based on your navbar height (44px promo + ~80px navbar)
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}
