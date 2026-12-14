/* PEGFIT: BASEの商品ページにオーダープレビューを差し込む */
(function () {
  // 棚の商品ID（増えたらここに追加）
  var ITEMS = ['169365593', '169365638', '169365661'];
  var m = location.pathname.match(/\/items\/(\d+)/);
  // 管理画面の商品プレビュー（/shop_preview/...）では編集画面のURLから商品IDを取る
  if (!m && /^\/shop_preview\//.test(location.pathname)) {
    m = (document.referrer || '').match(/\/items\/edit\/(\d+)/);
  }
  if (!m || ITEMS.indexOf(m[1]) < 0) return;

  function mount() {
    if (document.getElementById('pegfit-embed')) return;
    var wrap = document.createElement('section');
    wrap.id = 'pegfit-embed';
    wrap.style.cssText = 'width:100%;margin:16px 0 20px;box-sizing:border-box';
    var h = document.createElement('h2');
    h.textContent = 'サイズを入力して3Dで確認';
    h.style.cssText = 'font-size:16px;margin:0 0 4px';
    var p = document.createElement('p');
    p.textContent = 'お使いの有孔ボードと棚のサイズを入れると、その場で形が変わります。表示された仕様コードを注文時の「仕様コード」欄に貼り付けてください。';
    p.style.cssText = 'font-size:13px;line-height:1.7;margin:0 0 12px;color:#555';
    var f = document.createElement('iframe');
    f.src = 'https://pegfit.github.io/preview/?embed=1&item=' + m[1];
    f.title = 'PEGFIT オーダープレビュー';
    f.loading = 'lazy';
    f.allow = 'clipboard-write';
    f.style.cssText = 'width:100%;height:900px;border:0;display:block';
    wrap.appendChild(h); wrap.appendChild(p); wrap.appendChild(f);

    // 価格表示のすぐ下（商品説明より上）に置く。PCでは右列、スマホでは写真の下になる
    var desc = document.querySelector('[class*="item-detail_description"]');
    var order = document.querySelector('[class*="item-detail_itemOrder"]');
    var detail = document.querySelector('[class*="item-detail_container"]');
    if (desc && desc.parentNode) desc.parentNode.insertBefore(wrap, desc);
    else if (order && order.parentNode) order.parentNode.insertBefore(wrap, order);
    else if (detail && detail.parentNode) detail.parentNode.insertBefore(wrap, detail.nextSibling);
    else (document.querySelector('main') || document.body).appendChild(wrap);

    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://pegfit.github.io') return;
      var d = e.data;
      if (d && typeof d.pegfitHeight === 'number') f.style.height = Math.ceil(d.pegfitHeight) + 'px';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
