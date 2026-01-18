/**
 * import modules
 */
import Common from './modules/common';
import Header from './modules/header';
import History from './modules/history';
import Work from './modules/work';
/**
 * Mainクラス
 * @constructor
 */
class Main {
  constructor() {
    this.setup();
  }
  /**
   * インスタンス生成時に実行する処理
   */
  setup() {
    document.addEventListener('DOMContentLoaded', () => {
      this.created();
    });
    window.addEventListener('load', () => {
      this.mounted();
    });
  }
  /**
   * ページ読み込み時に実行する処理
   */
  created() {
    new Common();
    new Header();
    new History();
    new Work();
  }
}

export default new Main();
