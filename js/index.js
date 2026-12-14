document.addEventListener('DOMContentLoaded', function () {

    const toast = document.getElementById('toast');

    const actionButtons = document.querySelectorAll('[data-action]');

    const tabButtons = document.querySelectorAll('[data-tab]');

    let toastTimer;


    // ========================================
    // HIỂN THỊ THÔNG BÁO
    // ========================================

    function showToast(message) {

        clearTimeout(toastTimer);

        toast.textContent = message;

        toast.classList.add('active');

        toastTimer = setTimeout(function () {

            toast.classList.remove('active');

        }, 1800);

    }


    // ========================================
    // TƯƠNG TÁC ỨNG DỤNG VÀ BANNER
    // ========================================

    actionButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const action = button.dataset.action;

            showToast('Demo: ' + action);

        });

    });


    // ========================================
    // THANH ĐIỀU HƯỚNG
    // ========================================

    const tabs = {

        today: 'Hôm nay',

        games: 'Trò chơi',

        apps: 'Ứng dụng',

        arcade: 'Arcade',

        search: 'Tìm kiếm'

    };


    tabButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const tab = button.dataset.tab;


            if (tab === 'today') {

                window.scrollTo({

                    top: 0,

                    behavior: 'smooth'

                });

                return;

            }


            showToast(

                tabs[tab] + ' - Trang chưa xây dựng'

            );

        });

    });

});
tabButtons.forEach(function (button) {

    button.addEventListener('click', function () {

        const tab = button.dataset.tab;


        // TAB HÔM NAY

        if (tab === 'today') {

            window.scrollTo({

                top: 0,

                behavior: 'smooth'

            });

            return;

        }


        // TAB TÌM KIẾM

        if (tab === 'search') {

            const phone = document.querySelector('.phone');

            button.classList.add('is-opening');

            phone.classList.add('page-exit');


            setTimeout(function () {

                window.location.href = './search.html';

            }, 220);


            return;

        }


        showToast(

            tabs[tab] + ' - Trang chưa xây dựng'

        );

    });

});