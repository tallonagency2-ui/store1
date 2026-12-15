document.addEventListener('DOMContentLoaded', function () {

    const detailHeader =
        document.getElementById('detailHeader');

    const appOverview =
        document.getElementById('appOverview');

    const moreButton =
        document.getElementById('moreButton');

    const appDescription =
        document.getElementById('appDescription');

    const shareButton =
        document.getElementById('shareButton');

    const detailToast =
        document.getElementById('detailToast');

    const demoActions =
        document.querySelectorAll('.demo-action');

    let toastTimer;


    /* ========================================
       HEADER THAY ĐỔI KHI CUỘN
    ======================================== */

    function updateHeader() {

        if (!detailHeader || !appOverview) {

            return;

        }

        const overviewPosition =
            appOverview.getBoundingClientRect();

        const headerPosition =
            detailHeader.getBoundingClientRect();

        const isCompact =
            overviewPosition.bottom <= headerPosition.bottom;

        detailHeader.classList.toggle(
            'compact',
            isCompact
        );

    }

    window.addEventListener(
        'scroll',
        updateHeader,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        updateHeader
    );

    updateHeader();


    /* ========================================
       XEM THÊM MÔ TẢ
    ======================================== */

    moreButton?.addEventListener('click', function () {

        const isExpanded =
            appDescription.classList.toggle('expanded');

        moreButton.textContent =
            isExpanded ? 'thu gọn' : 'thêm';

        moreButton.setAttribute(
            'aria-expanded',
            String(isExpanded)
        );

    });


    /* ========================================
       THÔNG BÁO
    ======================================== */

    function showToast(message) {

        if (!detailToast) {

            return;

        }

        clearTimeout(toastTimer);

        detailToast.textContent = message;

        detailToast.hidden = false;

        toastTimer = setTimeout(function () {

            detailToast.hidden = true;

        }, 2000);

    }


    /* ========================================
       NÚT CHIA SẺ
    ======================================== */

    shareButton?.addEventListener(
        'click',
        async function () {

            if (!navigator.share) {

                showToast('Thiết bị chưa hỗ trợ chia sẻ.');

                return;

            }

            try {

                await navigator.share({

                    title: 'Finance UI Demo',

                    text: 'Dự án minh họa giao diện',

                    url: window.location.href

                });

            } catch (error) {

                if (error.name !== 'AbortError') {

                    showToast('Không thể chia sẻ.');

                }

            }

        }
    );


    /* ========================================
       CÁC NÚT TƯƠNG TÁC DEMO
    ======================================== */

    demoActions.forEach(function (button) {

        button.addEventListener('click', function () {

            showToast('Đây là chức năng minh họa.');

        });

    });

});