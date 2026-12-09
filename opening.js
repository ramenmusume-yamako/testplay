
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

    // オープニングを作成
    function startOpening() {

        const opening = document.createElement("div");
        opening.id = "ramen-opening";
        opening.setAttribute("aria-hidden", "true");

        opening.innerHTML = `
            <div class="opening-scene">

                <div class="opening-door-frame">

                    <img src="doorR.png"
                         class="opening-door opening-door-right"
                         alt="右の扉">

                    <img src="doorL.png"
                         class="opening-door opening-door-left"
                         alt="左の扉">

                </div>

                <img src="kanban.jpg"
                     class="opening-sign"
                     alt="準備中の看板">

            </div>
        `;

        // まず扉を画面に表示する
        document.body.appendChild(opening);

        // 扉を表示したまま2秒待つ
        setTimeout(() => {

            // アニメーション開始
            opening.classList.add("is-playing");

            // 演出終了後に要素を削除
            setTimeout(() => {
                opening.remove();
            }, 6500);

        }, 2000);
    }

    // ページの読み込みが終わってから開始
    if (document.readyState === "complete") {
        startOpening();
    } else {
        window.addEventListener("load", startOpening, { once: true });
    }

})();
