/**
 * headerクラス
 * @constructor
 */
 class Header {
   constructor() {
     this.init();
   }
   /**
    *
    */
    init() {
      this.header();
      this.hamburger();
    }

    header() {
      //PC固定ヘッダー
      const header = document.querySelector('.js-header');

      window.addEventListener('scroll', () => {
        if (window.scrollY > 0) {
          header.classList.add('is-active');
        } else {
          header.classList.remove('is-active');
        }
      });
    }
    hamburger(){
      //SPハンバーガーメニュー
      const menu = document.querySelector('.js-menu');
      const nav = document.querySelector('.l-nav');

      menu.addEventListener('click', function () {
        menu.classList.toggle('is-active');
        nav.classList.toggle('is-open');
      });
      nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          menu.classList.remove('is-active');
          nav.classList.remove('is-open');
        });
      });
    }
 }

export default Header;
