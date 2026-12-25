// Menu and footer links point at sections of the home page. On other pages the
// section isn't there, so open the home page at that section instead.
export function scrollToSection(href: string) {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.assign(`/${href}`);
  }
}
