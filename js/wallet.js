document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    // =========================
    // KHAI BÁO PHẦN TỬ
    // =========================

    const historyBtn = document.getElementById("history-btn");

    const bottomSheet = document.getElementById("bottom-sheet");

    const overlay = document.getElementById("sheet-overlay");

    const closeBtn = document.getElementById("sheet-close");

    const eyeBtn = document.getElementById("eye-btn");

    const appContainer = document.querySelector(".app-container");

    const cryptoTab = document.querySelector(".crypto-tab");

    const accountTab = document.querySelector(".account-tab");

    const cryptoList = document.querySelector(".crypto-list");

    const accountList = document.querySelector(".account-list");

    const toast = document.getElementById("toast");

    let toastTimer = null;

    let balanceVisible = true;

    let scrollPosition = 0;


    // =========================
    // MỞ BẢNG LỊCH SỬ
    // =========================

    function openHistory() {

        if (!bottomSheet) return;

        if (bottomSheet.classList.contains("active")) {
            return;
        }

        scrollPosition = window.scrollY;

        bottomSheet.classList.add("active");

        bottomSheet.setAttribute("aria-hidden", "false");

        historyBtn?.setAttribute("aria-expanded", "true");

        document.body.classList.add("sheet-open");

        document.body.style.position = "fixed";

        document.body.style.top = `-${scrollPosition}px`;

        document.body.style.width = "100%";

        if (appContainer) {
            appContainer.inert = true;
        }

        closeBtn?.focus({
            preventScroll: true
        });

    }


    // =========================
    // ĐÓNG BẢNG LỊCH SỬ
    // =========================

    function closeHistory() {

        if (!bottomSheet) return;

        if (!bottomSheet.classList.contains("active")) {
            return;
        }

        bottomSheet.classList.remove("active");

        historyBtn?.setAttribute("aria-expanded", "false");

        document.body.classList.remove("sheet-open");

        document.body.style.position = "";

        document.body.style.top = "";

        document.body.style.width = "";

        if (appContainer) {
            appContainer.inert = false;
        }

        window.scrollTo(0, scrollPosition);

        historyBtn?.focus({
            preventScroll: true
        });

        bottomSheet.setAttribute("aria-hidden", "true");

    }


    // =========================
    // SỰ KIỆN LỊCH SỬ
    // =========================

    historyBtn?.addEventListener("click", openHistory);

    overlay?.addEventListener("click", closeHistory);

    closeBtn?.addEventListener("click", closeHistory);


    // =========================
    // PHÍM ESC VÀ TAB
    // =========================

    document.addEventListener("keydown", function (event) {

        if (!bottomSheet?.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {

            closeHistory();

            return;

        }

        if (event.key === "Tab") {

            const focusable = bottomSheet.querySelectorAll(
                "button:not([disabled]), a[href]"
            );

            if (!focusable.length) return;

            const first = focusable[0];

            const last = focusable[focusable.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === first
            ) {

                event.preventDefault();

                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {

                event.preventDefault();

                first.focus();

            }

        }

    });


    // =========================
    // HIỆU ỨNG NHẤN MENU
    // =========================

    const menuItems = document.querySelectorAll(
        ".sheet-menu-item"
    );

    menuItems.forEach(function (item) {

        item.addEventListener("pointerdown", function () {

            item.classList.add("pressed");

        });

        function removePressed() {

            item.classList.remove("pressed");

        }

        item.addEventListener("pointerup", removePressed);

        item.addEventListener("pointercancel", removePressed);

        item.addEventListener("pointerleave", removePressed);

    });


    // =========================
    // CHUYỂN TAB
    // =========================

    function switchTab(tabName) {

        if (
            !cryptoTab ||
            !accountTab ||
            !cryptoList ||
            !accountList
        ) {
            return;
        }

        const isCrypto = tabName === "crypto";

        cryptoTab.classList.toggle(
            "active",
            isCrypto
        );

        accountTab.classList.toggle(
            "active",
            !isCrypto
        );

        cryptoList.classList.toggle(
            "active",
            isCrypto
        );

        accountList.classList.toggle(
            "active",
            !isCrypto
        );

        cryptoTab.setAttribute(
            "aria-pressed",
            String(isCrypto)
        );

        accountTab.setAttribute(
            "aria-pressed",
            String(!isCrypto)
        );

    }


    // =========================
    // TAB TIỀN MÃ HÓA
    // =========================

    cryptoTab?.addEventListener("click", function () {

        switchTab("crypto");

    });


    // =========================
    // TAB TÀI KHOẢN
    // =========================

    accountTab?.addEventListener("click", function () {

        switchTab("account");

    });


    // =========================
    // TAB MẶC ĐỊNH
    // =========================

    switchTab("account");


    // =========================
    // ẨN VÀ HIỆN SỐ DƯ
    // =========================

    const sensitiveElements = document.querySelectorAll(
        ".sensitive"
    );

    const originalValues = new Map();

    sensitiveElements.forEach(function (element) {

        originalValues.set(
            element,
            Array.from(element.childNodes).map(function (node) {

                return node.cloneNode(true);

            })
        );

    });

    eyeBtn?.addEventListener("click", function () {

        balanceVisible = !balanceVisible;

        sensitiveElements.forEach(function (element) {

            if (balanceVisible) {

                const original = originalValues.get(element);

                element.replaceChildren(
                    ...original.map(function (node) {

                        return node.cloneNode(true);

                    })
                );

            } else {

                element.textContent = "••••••";

            }

        });

        eyeBtn.setAttribute(
            "aria-label",
            balanceVisible ? "Ẩn số dư" : "Hiện số dư"
        );

        eyeBtn.setAttribute(
            "aria-pressed",
            String(!balanceVisible)
        );

        const eyeIcon = eyeBtn.querySelector("img");

        if (eyeIcon) {

            eyeIcon.style.opacity = balanceVisible
                ? "1"
                : "0.45";

        }

    });


    // =========================
    // HIỂN THỊ THÔNG BÁO
    // =========================

    function showToast(message) {

        if (!toast) return;

        clearTimeout(toastTimer);

        toast.textContent = message;

        toast.classList.add("show");

        toastTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2000);

    }


    // =========================
    // CÁC CHỨC NĂNG DEMO
    // =========================

    const demoActions = document.querySelectorAll(
        ".demo-action"
    );

    demoActions.forEach(function (button) {

        button.addEventListener("click", function () {

            showToast("Đây là chức năng minh họa.");

        });

    });


    // =========================
    // KIỂM TRA ẢNH BỊ THIẾU
    // =========================

    document.querySelectorAll("img").forEach(function (img) {

        function handleImageError() {

            console.warn(
                "Không tìm thấy hình ảnh:",
                img.getAttribute("src")
            );

        }

        if (img.complete && img.naturalWidth === 0) {

            handleImageError();

        } else {

            img.addEventListener(
                "error",
                handleImageError,
                { once: true }
            );

        }

    });


    // =========================
    // XỬ LÝ KHI QUAY LẠI TRANG
    // =========================

    window.addEventListener("pageshow", function () {

        closeHistory();

        document.querySelectorAll(".pressed").forEach(
            function (item) {

                item.classList.remove("pressed");

            }
        );

        if (toast) {

            toast.classList.remove("show");

        }

    });

});