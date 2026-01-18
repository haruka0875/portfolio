/**
 *
 * @constructor
 */
import { createApp } from 'vue';

class Work {
  constructor() {
    this.init();
  }
  /**
   *
   */
  init() {
    this.app();
  }

  app(){
    const App = {
      data() {
        return {
          message: 'Hello Vue.js',
          selectedTag: null,
          //一覧データ
          workData: [
            {
              id: '1',
              link: 'https://himantohimansyo.city.chiba.jp/',
              img: 'https://himantohimansyo.city.chiba.jp/wp/wp-content/uploads/2025/11/ogp.webp',
              ttl: '千葉市 肥満と肥満症 ほっとかない！プロジェクト',
              text: '千葉市が推進する肥満症予防を目的とした情報発信サイトの制作',
              tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Vue.js', 'WordPress'],
            },
            {
              id: '2',
              link: 'https://e-nepia.com/products/premiumsoft/',
              img: 'https://e-nepia.com/products/premiumsoft/assets/img/og/ogp.jpg',
              ttl: 'ネピア トイレットロール＆ティシュ',
              text: 'ネピアのブランドLPをリニューアル。',
              tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Splide', 'Lenis'],
            },
            {
              id: '3',
              link: 'http://www.naltec.go.jp/',
              img: 'http://www.naltec.go.jp/hbh5ss0000000u9m-img/ogp.jpg',
              ttl: 'NALTEC 独立行政法人 自動車技術総合機構',
              text: 'デザインが古く、スマホ非対応だった既存サイトをフルリニューアル。',
              tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Splide', 'Webrelease'],
            },
            {
              id: '4',
              link: 'https://www.kgem.co.jp/',
              img: 'https://www.kgem.co.jp/assets/img/og/ogp.jpg',
              ttl: '加賀ソルネットEMカンパニー',
              text: 'Adobe・Apple製品の教育向け普及を目的に、導入事例やコラムを整理したわかりやすい情報サイトを構築。',
              tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Splide', 'Wordpress'],
            },
            {
              id: '5',
              link: 'https://www.asahiinryo.co.jp/wilkinson/sp/',
              img: 'https://www.asahiinryo.co.jp/wilkinson/sp/assets/img/wilkinson_ogp.jpg',
              ttl: 'ウィルキンソン',
              text: '運用、保守、管理を行っているサイト。',
              tags: ['HTML', 'CSS', 'Jquery', 'Node.js', 'Slick'],
            },
            {
              id: '6',
              link: 'https://www.digital.toppan.com/ja/erhoeht-x/',
              img: 'https://www.digital.toppan.com/ja/erhoeht-x/assets/img/og/ogp.jpg',
              ttl: 'TOPPANデジタル株式会社 Erhoeht-X',
              text: 'リニューアルサイト。TOPはfullpage.jsを使用した全画面スクロールサイト。',
              tags: ['HTML', 'CSS', 'Jquery', 'Node.js', 'Fullpage.js'],
            },
          ],
        };
      },
      computed: {
        filteredWorks() {
          if (!this.selectedTag) {
            return this.workData;
          }
          return this.workData.filter((work) => work.tags.includes(this.selectedTag));
        },

        //全タグ一覧（自動生成）
        allTags() {
          return Array.from(new Set(this.workData.flatMap((work) => work.tags)));
        },
      },
      mounted() {},
      methods: {
        filterByTag(tag) {
          this.selectedTag = tag;
        },
      },
    };

    const app = createApp(App);
    app.mount('#app');
  }
}

export default Work;
