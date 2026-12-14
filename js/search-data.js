/* DỮ LIỆU GỢI Ý TÌM KIẾM MẪU */

const searchData = [

    {
        name: 'block blast',
        icon: 'search.png'
    },

    {
        name: 'bidv',
        icon: 'search.png'
    },

    {
        name: 'bump',
        icon: 'search.png'
    },

    {
        name: 'beauty cam',
        icon: 'search.png'
    },

    {
        name: 'bidv smart banking',
        icon: 'search.png'
    },

    {
        name: 'bilibili',
        icon: 'search.png'
    },

    {
        name: 'bách hóa xanh',
        icon: 'search.png'
    },

    {
        name: 'block blast trong Apple Arcade',
        icon: 'arcade.png'
    },

    {
        name: 'build a street food empire trong Câu chuyện',
        icon: 'appstore.png'
    },

    {
        name: 'bidv smartbanking trong ứng dụng Watch',
        icon: 'watch.png'
    },

    {
        name: 'chatgpt',
        icon: 'search.png'
    },

    {
        name: 'capcut',
        icon: 'search.png'
    },

    {
        name: 'camscanner',
        icon: 'search.png'
    },

    {
        name: 'facebook',
        icon: 'search.png'
    },

    {
        name: 'google gemini',
        icon: 'search.png'
    },

    {
        name: 'instagram',
        icon: 'search.png'
    },

    {
        name: 'tiktok',
        icon: 'search.png'
    },

    {
        name: 'telegram',
        icon: 'search.png'
    },

    {
        name: 'youtube',
        icon: 'search.png'
    },

    {
        name: 'zalo',
        icon: 'search.png'
    }

];


/* DỮ LIỆU GỢI Ý BỔ SUNG - DEMO */

const binanceSearchData = {
    "bin": [
        "binance",
        "bingo",
        "bingx",
        "binace",
        "bình dân học vụ số",
        "bing",
        "binh xập xám",
        "binh minh gps",
        "binance switzerland ag trong Nhà phát triển",
        "binance trong ứng dụng Watch"
    ],
    "binan": [
        "binance",
        "binanace",
        "binance authenticator",
        "binance pay",
        "binance wallet",
        "binan",
        "binanxe",
        "binance th",
        "binance switzerland ag trong Nhà phát triển",
        "binance trong ứng dụng Watch"
    ],
    "binanc": [
        "binance",
        "binance authenticator",
        "sàn binance",
        "binance wallet",
        "binance: buy bitcoin & crypto",
        "binance th",
        "binance pay",
        "binancr",
        "binance switzerland ag trong Nhà phát triển",
        "binance trong ứng dụng Watch"
    ],
    "binance": [
        "binance",
        "sàn binance",
        "binance authenticator",
        "binance: buy bitcoin & crypto",
        "binance wallet",
        "tải binance",
        "binance pay",
        "ví binance",
        "binance switzerland ag trong Nhà phát triển",
        "binance trong ứng dụng Watch"
    ]
};


function getSuggestionIcon(name) {

    if (name.includes('Nhà phát triển')) {
        return 'developer.png';
    }

    if (name.includes('Watch')) {
        return 'watch.png';
    }

    return 'search.png';

}

function normalizeSearchData(text) {

    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();

}

function getSearchSuggestions(keyword) {

    const query = normalizeSearchData(keyword);

    if (!query) {
        return [];
    }

    if (Object.prototype.hasOwnProperty.call(binanceSearchData, query)) {

        return binanceSearchData[query].map(function (name) {

            return {
                name: name,
                icon: getSuggestionIcon(name)
            };

        });

    }

    const additionalData = Object.values(binanceSearchData)
        .flat()
        .map(function (name) {

            return {
                name: name,
                icon: getSuggestionIcon(name)
            };

        });

    const combinedData = [
        ...searchData,
        ...additionalData
    ];

    const uniqueData = Array.from(
        new Map(
            combinedData.map(function (item) {
                return [item.name, item];
            })
        ).values()
    );

    const prefixMatches = uniqueData.filter(function (item) {
        return normalizeSearchData(item.name).startsWith(query);
    });

    const otherMatches = uniqueData.filter(function (item) {

        const name = normalizeSearchData(item.name);

        return !name.startsWith(query) && name.includes(query);

    });

    return [...prefixMatches, ...otherMatches].slice(0, 10);

}
