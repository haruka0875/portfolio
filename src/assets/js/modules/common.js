/**
 * コモンクラス
 * @constructor
 */
class Common {
  constructor() {
    this.init();
  }
  /**
   * コモン
   */
  init() {
    this.scroll();
  }

  scroll(){
    // js-target
    const targets = document.querySelectorAll('.js-target');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // js-target 内の子要素に is-active を付ける
            entry.target.querySelectorAll('.m-titleLv2, .js-block').forEach((el) => {
              el.classList.add('is-active');
            });
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10px 0px',
      }
    );

    targets.forEach((target) => {
      observer.observe(target);
    });
  }
}

export default Common;
