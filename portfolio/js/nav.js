
const toggler = document.querySelector('#nav-toggle');
const menu = document.querySelector('nav ul');
const links = document.querySelectorAll('nav a');



navbarListeners();


function navbarListeners() {
  
  toggler.addEventListener('click', toggleNav);
 
  links.forEach( elem => elem.addEventListener('click', linkClick));
}

function toggleNav() {
    toggler.classList.toggle('toggler-open');
    menu.classList.toggle('open');
}


function linkClick() {
  if(menu.classList.contains('open')) {
    toggler.click();
  }
}
