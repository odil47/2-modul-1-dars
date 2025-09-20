let bodyy = document.querySelector('body');
let left1Data = document.querySelector('.left-1-data');
let left1Item = document.querySelector('.left-1-item');
let headerLinkk = document.querySelector('.header-linkk');
let headerLinkkk = document.querySelector('.header-linkkk');
let headerLinkHome = document.querySelector('.header-link-home');
let headerLinkAbout = document.querySelector('.header-link-about')
let headerLinkNews = document.querySelector('.header-link-news')
let headerLinkPortfolio = document.querySelector('.header-link-portfolio')

function darkMode() {
    bodyy.classList.remove('active')
    left1Data.classList.remove('blackk')
    left1Item.classList.remove('blackk')
    headerLinkk.classList.remove('blackk')
    headerLinkkk.classList.remove('blackk')
    headerLinkHome.classList.remove('blackk')
    headerLinkAbout.classList.remove('blackk')
    headerLinkPortfolio.classList.remove('blackk')
    headerLinkNews.classList.remove('blackk')
    
}

function lightMode() {
    bodyy.classList.add('active');
    left1Data.classList.add('blackk')
    left1Item.classList.add('blackk')
    headerLinkk.classList.add('blackk')
    headerLinkkk.classList.add('blackk')
    headerLinkHome.classList.add('blackk')
    headerLinkAbout.classList.add('blackk')
    headerLinkPortfolio.classList.add('blackk')
    headerLinkNews.classList.add('blackk')
    
}
