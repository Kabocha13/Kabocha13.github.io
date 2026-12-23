// 日本語と英語を 1 つのページに入れてあり、片方だけを見せる。
// URL の ?lang=ja / ?lang=en が先。なければブラウザの言葉に合わせる（日本語のほかは英語）。動かないときは両方が見える。
(function () {
  var root = document.documentElement;
  var asked = (location.search.match(/[?&]lang=(ja|en)/) || [])[1];
  root.lang = asked || (/^ja/i.test(navigator.language || "") ? "ja" : "en");
  root.className = "one";
  document.title = root.getAttribute("data-" + root.lang);
})();
