const fs = require('node:fs');
const path = require('node:path');
const photos = require('./assets/photos/credits.json');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
function dataUrl(file, mime) {
  const bytes = fs.readFileSync(path.join(__dirname, 'assets', file));
  return 'data:' + mime + ';base64,' + bytes.toString('base64');
}

const credits = photos.map(({author, license, source}, i) => [i, author, license, source]);
const images = Object.fromEntries(photos.map(({id}) => [id, dataUrl('photos/' + id + '.jpg', 'image/jpeg')]));
images.word = dataUrl('brand/word.png', 'image/png');
images.mark = dataUrl('brand/mark.png', 'image/png');

const weights = ['m400', 'm500', 'm600', 'm700', 'm800', 'hy400', 'hy600', 'hy800', 'h500'];
const fonts = weights.map(key => {
  const url = dataUrl('fonts/' + key + '.woff', 'font/woff');
  return '@font-face{font-family:' + key.slice(0,-3) + ';font-weight:' + key.slice(-3) +
    ';font-display:swap;src:url("' + url + '") format("woff")}';
}).join('\n');
const licenses = ['manrope','notosansarmenian','caveat']
  .map(name => read('assets/fonts/' + name + '.txt')).join('\n');

const css = read('src/fluid.css') + '\n' +
  read('src/store.css').replace('PHOTOSHEET', () => dataUrl('products.webp', 'image/webp'));
const script = [
  read('src/site.js'),
  read('src/store.js'),
  read('src/modals.js').replace('/*CREDITS*/[]', () => JSON.stringify(credits))
].join('\n');

// Bundle everything required to open the site into a single portable HTML file.
const html = read('src/site.htm')
  .replace('/*FONTS*/', () => fonts)
  .replace('/*CSS*/', () => css)
  .replace('/*DATA*/{}', () => JSON.stringify(images))
  .replace('/*SCRIPT*/', () => script)
  .replace('<!--FONT-LICENSES-->', () => '<script type="text/plain" id="licences">' + licenses + '</script>');

fs.writeFileSync(path.join(__dirname, 'index.html'), html);
