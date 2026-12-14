document.addEventListener('DOMContentLoaded', function () {

    const phone = document.querySelector('.phone');

    const backToday = document.getElementById('backToday');

    const searchInput = document.getElementById('searchInput');

    const appRows = document.querySelectorAll('.app-row');

    const actionButtons = document.querySelectorAll('[data-action]');

    const toast = document.getElementById('toast');

    let toastTimer;


    // ========================================
    // QUAY VỀ TRANG HÔM NAY
    // ========================================

    backToday.addEventListener('click', function () {

        phone.classList.add('page-exit');

        setTimeout(function () {

            window.location.href = './index.html';

        }, 220);

    });


    // ========================================
    // TÌM KIẾM ỨNG DỤNG
    // ========================================

    searchInput.addEventListener('input', function () {

        const keyword = searchInput.value

            .toLowerCase()

            .trim();


        appRows.forEach(function (row) {

            const appName = row

                .querySelector('h3')

                .textContent

                .toLowerCase();


            row.hidden = !appName.includes(keyword);

        });

    });


    // ========================================
    // THÔNG BÁO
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
    // TƯƠNG TÁC MÔ PHỎNG
    // ========================================

    actionButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            showToast(

                'Demo: ' + button.dataset.action

            );

        });

    });

});
/* ========================================
   SEARCH - IPHONE KEYBOARD
======================================== */

(function () {

    const phone =
        document.querySelector('.phone');

    const navigation =
        document.querySelector('.search-navigation');

    const searchGlass =
        document.querySelector('.search-glass');

    const searchInput =
        document.getElementById('searchInput');

    const closeSearch =
        document.getElementById('closeSearch');

    const backToday =
        document.getElementById('backToday');

    const viewport =
        window.visualViewport;


    if (
        !phone ||
        !navigation ||
        !searchGlass ||
        !searchInput ||
        !closeSearch
    ) {
        return;
    }


    let searching = false;

    let keyboardOpened = false;

    let normalHeight =
        viewport ? viewport.height : window.innerHeight;


    /* ========================================
       VỊ TRÍ THANH TÌM KIẾM
    ======================================== */

    function updateSearchPosition() {

        const visibleHeight =
            viewport ? viewport.height : window.innerHeight;

        const offsetTop =
            viewport ? viewport.offsetTop : 0;


        if (!searching) {

            normalHeight = visibleHeight;

            return;

        }


        const searchHeight =
            navigation.getBoundingClientRect().height;

        const keyboardGap =
            parseFloat(
                getComputedStyle(document.documentElement)
                    .getPropertyValue('--keyboard-gap')
            ) || 8;


        const searchTop =
            offsetTop +
            visibleHeight -
            searchHeight -
            keyboardGap;


        navigation.style.setProperty(

            '--search-keyboard-top',

            Math.max(0, searchTop) + 'px'

        );


        /* KIỂM TRA BÀN PHÍM */

        const heightDifference =
            normalHeight - visibleHeight;


        if (heightDifference > 100) {

            keyboardOpened = true;

        }


        /* KHI BÀN PHÍM ĐƯỢC ĐÓNG TỪ IOS */

        if (
            keyboardOpened &&
            heightDifference < 50
        ) {

            closeSearchMode(false);

        }

    }


    /* ========================================
       MỞ CHẾ ĐỘ TÌM KIẾM
    ======================================== */

    function openSearchMode() {

        if (!searching) {

            searching = true;

            keyboardOpened = false;

        }


        navigation.classList.add('is-searching');

        phone.classList.add('search-focused');

        closeSearch.disabled = false;


        if (backToday) {

            backToday.disabled = true;

        }


        searchInput.placeholder =
            'Trò chơi, ứng dụng, câu chuyện, v.v.';


        requestAnimationFrame(

            updateSearchPosition

        );

    }


    /* ========================================
       ĐÓNG CHẾ ĐỘ TÌM KIẾM
    ======================================== */

    function closeSearchMode(clearValue = true) {

        searching = false;

        keyboardOpened = false;


        searchInput.blur();


        if (clearValue) {

            searchInput.value = '';

            searchInput.dispatchEvent(

                new Event('input', {
                    bubbles: true
                })

            );

        }


        navigation.classList.remove('is-searching');

        phone.classList.remove('search-focused');


        navigation.style.removeProperty(
            '--search-keyboard-top'
        );


        closeSearch.disabled = true;


        if (backToday) {

            backToday.disabled = false;

        }


        searchInput.placeholder =
            'Trò chơi, ứng dụng, v.v.';

    }


    /* ========================================
       NHẤN VÀO Ô TÌM KIẾM
    ======================================== */

    searchGlass.addEventListener('click', function (event) {

        if (event.target.closest('.microphone-button')) {

            return;

        }


        searchInput.focus({
            preventScroll: true
        });

    });


    /* ========================================
       KÍCH HOẠT BÀN PHÍM
    ======================================== */

    searchInput.addEventListener('focus', function () {

        openSearchMode();

    });


    // ĐỒNG BỘ TRẠNG THÁI KHI BÀN PHÍM DEMO ĐÓNG

    searchInput.addEventListener('blur', function () {

        if (
            searching &&
            navigation.classList.contains('demo-keyboard-open')
        ) {
            closeSearchMode(false);
        }

    });


    /* ========================================
       NHẤN NÚT X
    ======================================== */

    closeSearch.addEventListener('pointerdown', function (event) {

        event.preventDefault();

    });


    closeSearch.addEventListener('click', function () {

        closeSearchMode(true);

    });


    /* ========================================
       THEO DÕI BÀN PHÍM IPHONE
    ======================================== */

    if (viewport) {

        viewport.addEventListener(

            'resize',

            updateSearchPosition

        );


        viewport.addEventListener(

            'scroll',

            updateSearchPosition

        );

    }


    window.addEventListener(

        'resize',

        updateSearchPosition

    );


    /* ========================================
       ĐÓNG BẰNG PHÍM ESC
    ======================================== */

    searchInput.addEventListener('keydown', function (event) {

        if (event.key === 'Escape') {

            closeSearchMode(true);

        }

    });

})();
/* ========================================
   BÀN PHÍM KIỂM THỬ TRÊN MACBOOK VÀ PC
======================================== */

document.addEventListener('DOMContentLoaded', function () {

    const keyboard =
        document.getElementById('demoKeyboard');

    const searchInput =
        document.getElementById('searchInput');

    const searchGlass =
        document.querySelector('.search-glass');

    const navigation =
        document.querySelector('.search-navigation');

    const closeSearch =
        document.getElementById('closeSearch');


    if (
        !keyboard ||
        !searchInput ||
        !searchGlass ||
        !navigation ||
        !closeSearch
    ) {
        return;
    }


    // CHỈ MÔ PHỎNG TRÊN MÁY TÍNH

    const desktop =
        /Mac|Win|Linux/i.test(navigator.platform) &&
        navigator.maxTouchPoints <= 1;


    const forcePreview =
        new URLSearchParams(window.location.search)
            .get('keyboard') === 'demo';


    if (!desktop && !forcePreview) {
        return;
    }


    let uppercase = true;

    let numberMode = false;


    /* ========================================
       TẠO TỪNG PHÍM
    ======================================== */

    function createKey(text, value, className = '') {

        const button =
            document.createElement('button');


        button.type = 'button';

        button.className =
            'keyboard-key ' + className;

        button.textContent = text;


        button.addEventListener('pointerdown', function (event) {

            event.preventDefault();

        });


        button.addEventListener('click', function () {

            handleKey(value);

        });


        return button;

    }


    /* ========================================
       TẠO TỪNG HÀNG PHÍM
    ======================================== */

    function createRow(letters, className = '') {

        const row =
            document.createElement('div');


        row.className =
            'keyboard-row ' + className;


        letters.split('').forEach(function (letter) {

            const character =
                uppercase
                    ? letter.toUpperCase()
                    : letter.toLowerCase();


            row.appendChild(

                createKey(character, character)

            );

        });


        return row;

    }


    /* ========================================
       HIỂN THỊ BÀN PHÍM
    ======================================== */

    function renderKeyboard() {

        keyboard.replaceChildren();


        const rows = numberMode

            ? ['1234567890', '@#$%&-+()', '!?.,/:;']

            : ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];


        // HÀNG 1

        keyboard.appendChild(

            createRow(rows[0])

        );


        // HÀNG 2

        keyboard.appendChild(

            createRow(rows[1], 'middle-row')

        );


        // HÀNG 3

        /* ========================================
   HÀNG 3 - SHIFT, Z, X, C, V, B, N, M, DELETE
======================================== */

const thirdRow =
    createRow(rows[2]);


// NÚT SHIFT

const shiftKey =
    createKey('⇧', 'SHIFT', 'special-key');

shiftKey.innerHTML = `

    <span class="keyboard-icon">

        <img
            src="../img/shift.png"
            class="shift-img"
            alt="">

    </span>

`;

shiftKey.setAttribute('aria-label', 'Shift');

thirdRow.prepend(shiftKey);


// NÚT DELETE

const deleteKey =
    createKey('⌫', 'DELETE', 'special-key');

deleteKey.innerHTML = `

    <span class="keyboard-icon">

        <img
            src="../img/delete.png"
            class="delete-img"
            alt="">

    </span>

`;

deleteKey.setAttribute('aria-label', 'Xóa');

thirdRow.appendChild(deleteKey);


// ĐƯA HÀNG 3 VÀO BÀN PHÍM

demoKeyboard.appendChild(thirdRow);

        // HÀNG 4: 123 - EMOJI - SPACE - TÌM KIẾM

        const lastRow =
            document.createElement('div');

        lastRow.className = 'keyboard-row';

        lastRow.appendChild(
            createKey(
                numberMode ? 'ABC' : '123',
                'NUMBER',
                'number-key'
            )
        );

        const emojiKey = document.createElement('button');

        emojiKey.type = 'button';
        emojiKey.className = 'keyboard-key emoji-key';
        emojiKey.textContent = '☺';
        emojiKey.disabled = true;

        emojiKey.setAttribute(
            'aria-label',
            'Biểu tượng cảm xúc'
        );

        lastRow.appendChild(emojiKey);

        lastRow.appendChild(
            createKey('', 'SPACE', 'space-key')
        );

        const submitKey = createKey(
            '',
            'SEARCH',
            'submit-key'
        );

        const submitImg = document.createElement('img');

        submitImg.src = '../img/search.png';
        submitImg.className = 'keyboard-submit-img';
        submitImg.alt = '';

        submitKey.setAttribute(
            'aria-label',
            'Tìm kiếm'
        );

        submitKey.appendChild(submitImg);
        lastRow.appendChild(submitKey);

        keyboard.appendChild(lastRow);


        // HÀNG DƯỚI CÙNG BÀN PHÍM

        const footer = document.createElement('div');

        footer.className = 'keyboard-footer';

        footer.innerHTML = `
          <span
    class="keyboard-footer-icon"
    aria-hidden="true">

    <img
        src="../img/globe.png"
        class="globe-img"
        alt="">

</span>

         

            <span class="keyboard-footer-icon">
                <img
                    src="../img/microphone.png"
                    class="keyboard-footer-img"
                    alt="">
            </span>
        `;

        keyboard.appendChild(footer);

        updateSearchKey();

    }


    /* ========================================
       XỬ LÝ KHI NHẤN TỪNG PHÍM
    ======================================== */

    function handleKey(value) {

        if (value === 'SHIFT') {

            uppercase = !uppercase;

            renderKeyboard();

            return;

        }


        if (value === 'NUMBER') {

            numberMode = !numberMode;

            renderKeyboard();

            return;

        }


        if (value === 'SEARCH') {

            if (!searchInput.value.trim()) {
                return;
            }

            searchInput.dispatchEvent(

                new KeyboardEvent('keydown', {
                    key: 'Enter',
                    bubbles: true,
                    cancelable: true
                })

            );

            searchInput.blur();

            hideKeyboard();

            return;

        }


        const characters =
            Array.from(searchInput.value);


        if (value === 'DELETE') {

            characters.pop();

            searchInput.value = characters.join('');

        } else if (value === 'SPACE') {

            searchInput.value += ' ';

        } else {

            searchInput.value += value;

        }


        searchInput.dispatchEvent(

            new Event('input', {
                bubbles: true
            })

        );


        uppercase =
            searchInput.value.length === 0;


        renderKeyboard();

    }


    /* ========================================
       CẬP NHẬT NÚT TÌM KIẾM
    ======================================== */

    function updateSearchKey() {

        const submitKey =
            keyboard.querySelector('.submit-key');


        if (submitKey) {

            submitKey.classList.toggle(

                'active',

                searchInput.value.trim().length > 0

            );

        }

    }


    /* ========================================
       MỞ BÀN PHÍM
    ======================================== */

    function showKeyboard() {

        uppercase =
            searchInput.value.length === 0;

        renderKeyboard();

        keyboard.hidden = false;

        navigation.classList.add(
            'demo-keyboard-open'
        );

    }


    /* ========================================
       ĐÓNG BÀN PHÍM
    ======================================== */

    function hideKeyboard() {

        keyboard.hidden = true;

        navigation.classList.remove(
            'demo-keyboard-open'
        );

    }


    /* ========================================
       SỰ KIỆN
    ======================================== */

    searchInput.addEventListener(

        'focus',

        showKeyboard

    );





    searchInput.addEventListener(

        'input',

        updateSearchKey

    );


    searchInput.addEventListener(

        'blur',

        hideKeyboard

    );


    closeSearch.addEventListener(

        'click',

        hideKeyboard

    );


    searchInput.addEventListener('keydown', function (event) {

        if (event.key === 'Escape') {

            hideKeyboard();

        }

    });
    

});
/* ========================================
   HIỂN THỊ GỢI Ý KHI NHẬP TỪ KHÓA
======================================== */

document.addEventListener('DOMContentLoaded', function () {

    const phone =
        document.querySelector('.phone');

    const searchInput =
        document.getElementById('searchInput');

    const searchGlass =
        document.querySelector('.search-glass');

    const navigation =
        document.querySelector('.search-navigation');

    const searchSuggestions =
        document.getElementById('searchSuggestions');

    const suggestionList =
        document.getElementById('suggestionList');

    const clearSearch =
        document.getElementById('clearSearch');


    if (
        !phone ||
        !searchInput ||
        !searchGlass ||
        !navigation ||
        !searchSuggestions ||
        !suggestionList ||
        !clearSearch
    ) {
        return;
    }


    /* ========================================
       CHUẨN HÓA TỪ KHÓA
    ======================================== */

    function normalizeText(text) {

        return text

            .toLowerCase()

            .normalize('NFD')

            .replace(/[\u0300-\u036f]/g, '')

            .replace(/đ/g, 'd')

            .trim();

    }


    /* ========================================
       CĂN VỊ TRÍ DANH SÁCH GỢI Ý
    ======================================== */

  function updateSuggestionPosition() {

    if (searchSuggestions.hidden) {

        return;

    }


    const viewportTop =
        window.visualViewport
            ? window.visualViewport.offsetTop
            : 0;


    const top =
        viewportTop + 30;


    const navigationTop =
        navigation.getBoundingClientRect().top;


    const height =
        Math.max(
            0,
            navigationTop - top - 12
        );


    searchSuggestions.style.setProperty(

        '--suggestions-top',

        top + 'px'

    );


    searchSuggestions.style.setProperty(

        '--suggestions-height',

        height + 'px'

    );

}


    /* ========================================
       TẠO TỪNG DÒNG GỢI Ý
    ======================================== */

    function createSuggestion(item, keyword) {

        const isBinance = item.name.trim().toLowerCase() === 'binance';

        const row = document.createElement(
            isBinance ? 'a' : 'button'
        );

        row.className = 'suggestion-row';

        if (isBinance) {

            row.href = './binance.html';

            row.style.textDecoration = 'none';

        } else {

            row.type = 'button';

        }


        /* ICON */

        const icon =
            document.createElement('span');

        icon.className = 'suggestion-icon';


        const image =
            document.createElement('img');

        image.src = '../img/' + item.icon;

        image.className = 'suggestion-img';

        image.alt = '';


        image.addEventListener('error', function () {

            image.src = '../img/search.png';

        }, {
            once: true
        });


        icon.appendChild(image);


        /* NỘI DUNG */

        const text =
            document.createElement('span');

        text.className = 'suggestion-text';


        /* TÔ MÀU KÝ TỰ TRÙNG TỪ KHÓA */

        const name = item.name;

        const matchIndex = name
            .toLowerCase()
            .indexOf(keyword.toLowerCase());

        if (matchIndex !== -1) {

            const before = document.createElement('span');
            before.textContent = name.slice(0, matchIndex);

            const match = document.createElement('span');
            match.className = 'suggestion-match';
            match.textContent = name.slice(
                matchIndex,
                matchIndex + keyword.length
            );

            const remaining = document.createElement('span');
            remaining.textContent = name.slice(
                matchIndex + keyword.length
            );

            text.appendChild(before);
            text.appendChild(match);
            text.appendChild(remaining);

        } else {

            text.textContent = name;

        }

        row.appendChild(icon);

        row.appendChild(text);


        /* LIÊN KẾT MỞ TRANG KẾT QUẢ DEMO */

        if (isBinance) {

            return row;

        }

        /* GIỮ BÀN PHÍM KHI CHỌN GỢI Ý */

        row.addEventListener('pointerdown', function (event) {

            event.preventDefault();

        });


        row.addEventListener('click', function () {

            searchInput.value = item.name;

            searchInput.focus({
                preventScroll: true
            });

            searchInput.dispatchEvent(

                new Event('input', {
                    bubbles: true
                })

            );

        });


        return row;

    }


    /* ========================================
       ĐỔ DỮ LIỆU RA GIAO DIỆN
    ======================================== */

    function renderSuggestions() {

        const keyword =
            searchInput.value.trim();

        const normalizedKeyword =
            normalizeText(keyword);


        suggestionList.replaceChildren();


        /* KHI CHƯA NHẬP CHỮ */

        if (!normalizedKeyword) {

            phone.classList.remove(
                'has-suggestions'
            );

            searchGlass.classList.remove(
                'has-value'
            );

            searchSuggestions.hidden = true;

            clearSearch.hidden = true;

            return;

        }


        /* KHI BẮT ĐẦU NHẬP CHỮ */

        phone.classList.add(
            'has-suggestions'
        );

        searchGlass.classList.add(
            'has-value'
        );

        searchSuggestions.hidden = false;

        clearSearch.hidden = false;


        /* LỌC DỮ LIỆU */

        const results = getSearchSuggestions(keyword);


        /* HIỂN THỊ KẾT QUẢ */

        results.forEach(function (item) {

            suggestionList.appendChild(

                createSuggestion(item, keyword)

            );

        });


        /* KHÔNG CÓ KẾT QUẢ */

        if (results.length === 0) {

            const empty =
                document.createElement('div');

            empty.className = 'suggestion-empty';

            empty.textContent =
                'Không có gợi ý phù hợp';

            suggestionList.appendChild(empty);

        }


        searchSuggestions.scrollTop = 0;


        requestAnimationFrame(

            updateSuggestionPosition

        );

    }


    /* ========================================
       KHI NHẬP TỪ BÀN PHÍM
    ======================================== */

    searchInput.addEventListener(

        'input',

        renderSuggestions

    );


    /* ========================================
       NÚT XÓA TỪ KHÓA
    ======================================== */

    clearSearch.addEventListener('pointerdown', function (event) {

        event.preventDefault();

    });


    clearSearch.addEventListener('click', function (event) {

        event.stopPropagation();

        searchInput.value = '';

        searchInput.focus({
            preventScroll: true
        });

        searchInput.dispatchEvent(

            new Event('input', {
                bubbles: true
            })

        );

    });


    /* ========================================
       ĐỒNG BỘ VỚI VỊ TRÍ BÀN PHÍM
    ======================================== */

    const observer = new MutationObserver(function () {

        requestAnimationFrame(

            updateSuggestionPosition

        );

    });


    observer.observe(navigation, {

        attributes: true,

        attributeFilter: [
            'class',
            'style'
        ]

    });


    navigation.addEventListener(

        'transitionend',

        updateSuggestionPosition

    );


    window.addEventListener(

        'resize',

        updateSuggestionPosition

    );


    if (window.visualViewport) {

        window.visualViewport.addEventListener(

            'resize',

            updateSuggestionPosition

        );


        window.visualViewport.addEventListener(

            'scroll',

            updateSuggestionPosition

        );

    }


    renderSuggestions();

});
/* ========================================
   FIX VỊ TRÍ BÀN PHÍM TRÊN IPHONE
======================================== */

document.addEventListener('DOMContentLoaded', function () {

    const isIOS =
        /iPhone|iPad|iPod/i.test(
            navigator.userAgent
        ) ||
        (
            navigator.platform === 'MacIntel' &&
            navigator.maxTouchPoints > 1
        );


    const forceDemo =
        new URLSearchParams(
            window.location.search
        ).get('keyboard') === 'demo';


    if (!isIOS || forceDemo) {

        return;

    }


    const phone =
        document.querySelector('.phone');

    const searchInput =
        document.getElementById('searchInput');

    const navigation =
        document.querySelector('.search-navigation');

    const viewport =
        window.visualViewport;


    if (!phone || !searchInput || !navigation) {

        return;

    }


    document.documentElement.classList.add(
        'ios-search-page'
    );


    /* ========================================
       TẠO VÙNG CUỘN RIÊNG
    ======================================== */

    const scrollContent =
        document.createElement('div');

    scrollContent.className =
        'ios-scroll-content';


    const contentSections = [

        phone.querySelector('.header'),

        phone.querySelector('.recommended-section'),

        phone.querySelector('.discover-section')

    ];


    phone.insertBefore(
        scrollContent,
        contentSections.find(Boolean) || navigation
    );


    contentSections.forEach(function (section) {

        if (section) {

            scrollContent.appendChild(section);

        }

    });


    /* ========================================
       CẬP NHẬT CHIỀU CAO MÀN HÌNH
    ======================================== */

    function updateIOSViewport() {

        const visibleHeight =
            viewport
                ? viewport.height
                : window.innerHeight;


        const visibleTop =
            viewport
                ? viewport.offsetTop
                : 0;


        phone.style.setProperty(

            '--ios-viewport-height',

            visibleHeight + 'px'

        );


        phone.style.setProperty(

            '--ios-viewport-top',

            visibleTop + 'px'

        );

    }


    /* ========================================
       KHI NHẤN VÀO THANH TÌM KIẾM
    ======================================== */

    searchInput.addEventListener('focus', function () {

        scrollContent.scrollTop = 0;


        window.scrollTo({

            top: 0,

            left: 0,

            behavior: 'instant'

        });


        requestAnimationFrame(

            updateIOSViewport

        );

    });


    /* ========================================
       KHI BÀN PHÍM THAY ĐỔI KÍCH THƯỚC
    ======================================== */

    if (viewport) {

        viewport.addEventListener(

            'resize',

            updateIOSViewport

        );


        viewport.addEventListener(

            'scroll',

            updateIOSViewport

        );

    }


    window.addEventListener(

        'resize',

        updateIOSViewport

    );


    /* ========================================
       KHỞI TẠO
    ======================================== */

    updateIOSViewport();

});