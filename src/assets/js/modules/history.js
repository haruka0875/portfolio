/**
 * headerクラス
 * @constructor
 */
 class History {
  constructor() {
    this.init();
  }
  /**
   *
   */
  init() {
    this.history();
  }

  history(){
    function scrollTimelineAnime() {
      const blocks = document.querySelectorAll('.p-topHistory__block');
      const scroll = window.scrollY;
      const windowHeight = window.innerHeight;
      const startPoint = 100; // 線をスタートさせる位置

      blocks.forEach(block => {
        const elemPos =
          block.getBoundingClientRect().top + scroll; // 要素のページ上の位置
        const H = block.offsetHeight; // 要素の高さ（余白込み）

        if (scroll >= elemPos - windowHeight - startPoint) {
          // スクロール量に応じた伸び率
          let percent = ((scroll + startPoint - elemPos) / (H / 2)) * 100;

          // 100%で止める
          if (percent > 100) percent = 100;
          if (percent < 0) percent = 0;

          // 線を伸ばす
          const line = block.querySelector('.p-topHistory__line');
          if (line) {
            line.style.height = percent + '%';
          }
        }
      });
    }

    // スクロール時
    window.addEventListener('scroll', scrollTimelineAnime);

    // 初期表示時（リロード対策）
    window.addEventListener('load', scrollTimelineAnime);
  }
}

export default History;
