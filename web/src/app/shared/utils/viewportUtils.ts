export function isElementVisible(el: HTMLElement) {
  var rect = el.getBoundingClientRect();

  return (
    rect.bottom > 0 &&
    rect.right > 0 &&
    rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
    rect.left < (window.innerWidth || document.documentElement.clientWidth)
  );
}

export function isElementNotVisible(el: HTMLElement){
  return !isElementVisible(el);
}
