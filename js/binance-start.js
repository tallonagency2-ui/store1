document.addEventListener('DOMContentLoaded', function () {

    const splash =
        document.querySelector('.start-phone');


    if (!splash) {

        return;

    }


    /* ========================================
       THỜI GIAN HIỂN THỊ LOGO
    ======================================== */

    const splashDuration = 1200;

    const transitionDuration =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 0
            : 350;


    /* ========================================
       TỰ ĐỘNG CHUYỂN TRANG
    ======================================== */

    setTimeout(function () {

        splash.classList.add('splash-exit');


        setTimeout(function () {

            window.location.replace('../index-extra.html');

        }, transitionDuration);

    }, splashDuration);

});