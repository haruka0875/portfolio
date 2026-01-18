'use strict';

// require
const { src, dest, lastRun, series, watch } = require('gulp');
const plumber = require('gulp-plumber');
const gulpif = require('gulp-if');
const autoprefixer = require('gulp-autoprefixer');
const browserSync = require('browser-sync');
const notify = require('gulp-notify');
const ejs = require('gulp-ejs');
const rename = require('gulp-rename');
const data = require('gulp-data');
const cleanCSS = require('gulp-clean-css');
const del = require('del');
const replace = require('gulp-replace');
const connectSSI = require('connect-ssi');
const sourcemaps = require('gulp-sourcemaps');
const sass = require('gulp-dart-sass');
const bulkSass = require('gulp-sass-glob-use-forward');
const webp = require('gulp-webp');
const fs = require('fs');
const webpackStream = require('webpack-stream');
const webpack = require('webpack');

// path
const SRC = './src/';
const PUBLIC = './public/';
const DISTROOT = './dist/';
const DIST = DISTROOT;
const BASE_PATH = '/';

// 本番環境フラグ
let isProduction = false;

// -----------------
// CSSコンパイル
// -----------------
const sassComp = (done) => {
  const outPath = isProduction ? `${DIST}assets/css/` : `${PUBLIC}assets/css/`;
  const writeMaps = !isProduction;

  src([`${SRC}assets/scss/**/*.scss`, `!${SRC}assets/scss/_**/**`])
    .pipe(plumber({ errorHandler: notify.onError('Error: <%= error.message %>') }))
    .pipe(sourcemaps.init())
    .pipe(bulkSass())
    .pipe(sass())
    .pipe(autoprefixer({ grid: true }))
    .pipe(cleanCSS())
    .pipe(gulpif(writeMaps, sourcemaps.write('./')))
    .pipe(dest(outPath))
    .pipe(browserSync.stream());
  done();
};

// -----------------
// JSコンパイル
// -----------------
const jsComp = (done) => {
  const outPath = isProduction ? `${DIST}assets/js/` : `${PUBLIC}assets/js/`;
  const webpackConfig = isProduction ? './webpack.prd.js' : './webpack.dev.js';

  src(`${SRC}assets/js/main.js`, { since: lastRun(jsComp) })
    .pipe(
      webpackStream(require(webpackConfig), webpack).on('error', function () {
        this.emit('end');
      })
    )
    .pipe(plumber())
    .pipe(dest(outPath));
  done();
};

// -----------------
// HTML(EJS)コンパイル
// -----------------
const ejsComp = (done) => {
  const outPath = isProduction ? DISTROOT : PUBLIC;

  src([`${SRC}**/*.ejs`, `!${SRC}**/_*.ejs`], { since: lastRun(ejsComp) })
    .pipe(plumber({ errorHandler: notify.onError('Error: <%= error.message %>') }))
    .pipe(
      data((file) => {
        const confPath = `${SRC}json/config.json`;
        const pagesPath = `${SRC}json/pages.json`;

        const conf = fs.existsSync(confPath) ? JSON.parse(fs.readFileSync(confPath, 'utf8')) : {};
        const pages = fs.existsSync(pagesPath) ? JSON.parse(fs.readFileSync(pagesPath, 'utf8')) : {};

        const filePath = {};
        let meta = pages.default || {};

        if (file.path.length !== 0) {
          let filepath = file.path.split('¥').join('/').split('\\').join('/');
          const filename = filepath.match(/^.+\/src\/(.+)\.ejs$/)[1];
          filePath.dir = filepath.match(/^.+\/src\//)[0];

          if (pages[filename]) meta = pages[filename];
        }

        return { filePath, meta, conf };
      })
    )
    .pipe(ejs())
    .pipe(rename({ extname: '.html' }))
    .pipe(replace('\r\n', '\n'))
    .pipe(replace(/(\n){2,}/g, '\n\n'))
    .pipe(dest(outPath))
    .on('end', done);
};

// -----------------
// 画像処理
// -----------------
const imageWebp = (done) => {
  const outPath = isProduction ? DIST : PUBLIC;

  src('./src/**/webp/**/*.+(jpg|jpeg|png)', { base: './src/' })
    .pipe(plumber())
    .pipe(webp())
    .pipe(
      rename((path) => {
        path.dirname = path.dirname.replace('webp', 'img');
        return path;
      })
    )
    .pipe(dest(outPath))
    .on('end', () => {
      browserSync.reload();
      done();
    });
};

const imageNoComp = (done) => {
  const outPath = isProduction ? DIST : PUBLIC;

  src('./src/**/img/**/*.+(gif|svg|jpg|jpeg|png|webp)', { base: './src/' })
    .pipe(plumber())
    .pipe(dest(outPath))
    .on('end', () => {
      browserSync.reload();
      done();
    });
};

// -----------------
// その他コピー
// -----------------
const other = (done) => {
  const outPath = isProduction ? DIST : PUBLIC;

  src(['./src/**/*.+(pdf|mov|json|mp4|mp3|ico)', '!./src/json/*.json'], { base: './src/' }).pipe(plumber()).pipe(dest(outPath));
  done();
};

// -----------------
// サーバー + watch
// -----------------
const server = (done) => {
  browserSync({
    server: { baseDir: PUBLIC, middleware: [connectSSI({ baseDir: PUBLIC, ext: '.html' })] },
    ghostMode: false,
  });

  watch(`${SRC}assets/scss/**/*.scss`).on('change', series(sassComp));
  watch(`${SRC}assets/js/**/*.js`).on('change', series(jsComp, browserSync.reload));
  watch('./src/**/img/**/*.+(gif|svg|jpg|jpeg|png|webp)', series(imageNoComp));
  watch('./src/**/webp/**/*.+(jpg|jpeg|png)', series(imageWebp));
  watch([`${SRC}**/*.ejs`]).on('change', series(ejsComp, browserSync.reload));
  watch('./src/**/*.+(pdf|mov|json|mp4|mp3|ico)', series(other));

  done();
};

// -----------------
// clean
// -----------------
const clean = () => del([`${DIST}**/*`, `${DISTROOT}**/*.html`]);

// -----------------
// exports
// -----------------
exports.build = (done) => {
  isProduction = true;
  return series(clean, sassComp, jsComp, imageNoComp, imageWebp, ejsComp, other)(done);
};
exports.default = series(sassComp, jsComp, imageNoComp, imageWebp, other, ejsComp, server);
exports.ejs = series(ejsComp);
