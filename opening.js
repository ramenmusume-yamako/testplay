
/* =========================================================
   ラーメン屋さんの入店オープニング
========================================================= */

(function () {

    // 動きを減らす設定がある場合は演出しない
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // 今回のページ移動の種類を取得
    const navigation = performance.getEntriesByType("navigation")[0];
    const navigationType = navigation ? navigation.type : "navigate";

    // 同じHP内から移動してきたか確認
    let fromSameSite = false;

    if (document.referrer) {
        try {
            const referrerURL = new URL(document.referrer);
            fromSameSite = referrerURL.origin === location.origin;
        } catch (error) {
            fromSameSite = false;
        }
    }

    // ブラウザの戻る・進むなら演出しない
    if (navigationType === "back_forward") {
        return;
    }

    // 再読み込みなら演出する
    const isReload = navigationType === "reload";

    // HP内のページ移動なら演出しない
    if (fromSameSite && !isReload) {
        return;
    }

    // ページの読み込み完了後に演出を準備
    function startOpening() {

        // 2秒待ってから入口を表示
        setTimeout(() => {

            const opening = document.createElement("div");
            opening.id = "ramen-opening";
            opening.setAttribute("aria-hidden", "true");

            opening.innerHTML = `
                <div class="opening-scene">

                    <div class="opening-noren">
                        ラーメン娘
                    </div>

                    <div class="opening-door-frame">

                        <div class="opening-inside">
                            いらっしゃいませ
                        </div>

                        <div class="opening-door opening-door-left"></div>
                        <div class="opening-door opening-door-right"></div>

                    </div>

                    <div class="opening-sign">
                        準備中
                    </div>

                </div>
            `;

            document.body.appendChild(opening);

            // アニメーション開始
            requestAnimationFrame(() => {
                opening.classList.add("is-playing");
            });

            // 演出終了後に要素を削除
            setTimeout(() => {
                opening.remove();
            }, 5400);

        }, 2000);
    }

    // ページの読み込みが終わってから開始
    if (document.readyState === "complete") {
        startOpening();
    } else {
        window.addEventListener("load", startOpening, { once: true });
    }

})();
