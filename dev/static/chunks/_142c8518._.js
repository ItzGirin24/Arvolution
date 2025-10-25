(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/data/lombas.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v([{"title":"Lomba Futsal","slug":"futsal","description":"Adu ketangkasan dan sportivitas di lapangan hijau — tunjukkan kerja sama dan semangat tim terbaikmu! Pertandingan futsal antar tim yang mengutamakan kekompakan dan strategi. Setiap tim akan bersaing untuk memperebutkan gelar juara dalam turnamen yang penuh gairah ini.","heroImage":"/DSC08424.jpg","icon":"futsal"},{"title":"Fun Run","slug":"fun-run","description":"Nikmati kebersamaan dalam lomba lari santai penuh energi dan keceriaan di pagi hari! Acara lari santai ini terbuka untuk semua kalangan, dengan rute yang menyegarkan dan suasana yang penuh semangat. Bukan hanya tentang kecepatan, tapi juga tentang partisipasi dan kegembiraan bersama.","heroImage":"/DSC08424.jpg","icon":"run"},{"title":"MTQ (Tilawah Qur’an)","slug":"mtq","description":"Lomba seni membaca Al-Qur’an dengan penuh penghayatan dan keindahan suara. Peserta akan dinilai berdasarkan tajwid, fashahah, dan keindahan lantunan ayat-ayat suci Al-Qur’an. Sebuah ajang untuk meningkatkan kecintaan pada Al-Qur’an dan mengasah kemampuan tilawah.","heroImage":"/DSC08424.jpg","icon":"quran"},{"title":"Lomba Adzan","slug":"adzan","description":"Ajang menyalurkan suara merdu dalam menyeru umat menuju ibadah. Lomba ini mencari muadzin-muadzin terbaik yang mampu mengumandangkan adzan dengan lafal yang benar, suara yang merdu, dan penghayatan yang mendalam.","heroImage":"/DSC08424.jpg","icon":"adzan"},{"title":"Ceramah Islami","slug":"ceramah","description":"Sampaikan pesan kebaikan dan inspirasi dengan tutur kata yang bijak. Lomba ini memberikan kesempatan bagi para da’i muda untuk menunjukkan kemampuan mereka dalam menyampaikan dakwah yang mencerahkan, informatif, dan menginspirasi pendengar.","heroImage":"/DSC08424.jpg","icon":"ceramah"},{"title":"Musik Religi","slug":"musik-religi","description":"Tampilkan kreativitas dalam musik bernuansa islami yang menyentuh hati. Lomba ini terbuka bagi individu atau grup yang ingin menyajikan karya musik religi, baik dalam bentuk aransemen ulang maupun lagu ciptaan sendiri.","heroImage":"/DSC08424.jpg","icon":"musik"}]);}),
"[project]/app/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$lombas$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/data/lombas.json (json)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function Home() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(67);
    if ($[0] !== "49912c8b06aa25973ce6c0b3b5dd0116f802e808bc5e1fa72e42092d6a5308b2") {
        for(let $i = 0; $i < 67; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "49912c8b06aa25973ce6c0b3b5dd0116f802e808bc5e1fa72e42092d6a5308b2";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [scrollY, setScrollY] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {};
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    let t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "Home[useEffect()]": ()=>{
                const handleScroll = {
                    "Home[useEffect() > handleScroll]": ()=>setScrollY(window.scrollY)
                }["Home[useEffect() > handleScroll]"];
                window.addEventListener("scroll", handleScroll);
                return ()=>window.removeEventListener("scroll", handleScroll);
            }
        })["Home[useEffect()]"];
        t2 = [];
        $[2] = t1;
        $[3] = t2;
    } else {
        t1 = $[2];
        t2 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [
            {
                label: "Peserta",
                value: "500+",
                icon: "\uD83D\uDC65"
            },
            {
                label: "Lomba",
                value: __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$lombas$2e$json__$28$json$29$__["default"].length,
                icon: "\uD83C\uDFC6"
            },
            {
                label: "Hadiah",
                value: "50Jt+",
                icon: "\uD83D\uDCB0"
            },
            {
                label: "Partner",
                value: "20+",
                icon: "\uD83E\uDD1D"
            }
        ];
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const stats = t3;
    const t4 = `translateY(${scrollY * 0.5}px)`;
    let t5;
    if ($[5] !== t4) {
        t5 = {
            transform: t4
        };
        $[5] = t4;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: "/DSC08424.jpg",
            alt: "Arvolution",
            fill: true,
            className: "object-cover opacity-70",
            priority: true
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 83,
            columnNumber: 10
        }, this);
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== t5) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 scale-110",
            style: t5,
            children: t6
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 90,
            columnNumber: 10
        }, this);
        $[8] = t5;
        $[9] = t7;
    } else {
        t7 = $[9];
    }
    let t10;
    let t11;
    let t8;
    let t9;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-b from-[#0b2e1a]/60 via-transparent to-[#0b2e1a]"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 101,
            columnNumber: 10
        }, this);
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-r from-[#0b2e1a]/80 via-transparent to-[#0b2e1a]/80"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 102,
            columnNumber: 10
        }, this);
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-20 left-10 w-72 h-72 bg-lime-400/10 rounded-full blur-3xl animate-float"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 104,
            columnNumber: 11
        }, this);
        $[10] = t10;
        $[11] = t11;
        $[12] = t8;
        $[13] = t9;
    } else {
        t10 = $[10];
        t11 = $[11];
        t8 = $[12];
        t9 = $[13];
    }
    let t12;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "inline-block mb-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "px-6 py-2 bg-lime-400/20 backdrop-blur-sm border border-lime-400/30 rounded-full text-lime-300 text-sm font-semibold animate-pulse-slow",
                children: "🎉 Arvolution 2025 - Segera Dibuka!"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 117,
                columnNumber: 46
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 117,
            columnNumber: 11
        }, this);
        $[14] = t12;
    } else {
        t12 = $[14];
    }
    let t13;
    let t14;
    let t15;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-6xl md:text-8xl font-extrabold mb-6 animate-slideUp",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent drop-shadow-2xl",
                children: "Arvolution"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 126,
                columnNumber: 84
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 126,
            columnNumber: 11
        }, this);
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xl md:text-2xl text-amber-200 mb-8 max-w-2xl mx-auto leading-relaxed animate-slideUp animation-delay-200",
            children: "Mencari asa untuk perubahan yang bermakna"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 127,
            columnNumber: 11
        }, this);
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-base md:text-lg text-gray-300 mb-10 max-w-3xl mx-auto animate-slideUp animation-delay-300",
            children: "Padukan semangat olahraga, seni, dan nilai islami dalam satu wadah penuh inovasi"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 128,
            columnNumber: 11
        }, this);
        $[15] = t13;
        $[16] = t14;
        $[17] = t15;
    } else {
        t13 = $[15];
        t14 = $[16];
        t15 = $[17];
    }
    let t16;
    if ($[18] !== router) {
        t16 = ({
            "Home[<button>.onClick]": ()=>router.push("/register")
        })["Home[<button>.onClick]"];
        $[18] = router;
        $[19] = t16;
    } else {
        t16 = $[19];
    }
    let t17;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Daftar Sekarang"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 149,
            columnNumber: 11
        }, this);
        $[20] = t17;
    } else {
        t17 = $[20];
    }
    let t18;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-5 h-5 group-hover:translate-x-1 transition-transform",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M13 7l5 5m0 0l-5 5m5-5H6"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 156,
                columnNumber: 137
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[21] = t18;
    } else {
        t18 = $[21];
    }
    let t19;
    if ($[22] !== t16) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t16,
            className: "group px-8 py-4 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-2",
            "data-testid": "hero-register-button",
            children: [
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 163,
            columnNumber: 11
        }, this);
        $[22] = t16;
        $[23] = t19;
    } else {
        t19 = $[23];
    }
    let t20;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: _HomeButtonOnClick,
            className: "px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105",
            "data-testid": "explore-competitions-button",
            children: "Jelajahi Lomba"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 171,
            columnNumber: 11
        }, this);
        $[24] = t20;
    } else {
        t20 = $[24];
    }
    let t21;
    if ($[25] !== t19) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10 text-center px-6 animate-fadeInUp",
            children: [
                t12,
                t13,
                t14,
                t15,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex-row gap-4 justify-center animate-slideUp animation-delay-400",
                    children: [
                        t19,
                        t20
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 178,
                    columnNumber: 96
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[25] = t19;
        $[26] = t21;
    } else {
        t21 = $[26];
    }
    let t22;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "w-6 h-6 text-lime-300",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M19 14l-7 7m0 0l-7-7m7 7V3"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 186,
                    columnNumber: 181
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 186,
                columnNumber: 88
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 186,
            columnNumber: 11
        }, this);
        $[27] = t22;
    } else {
        t22 = $[27];
    }
    let t23;
    if ($[28] !== t21 || $[29] !== t7) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "relative w-full h-screen flex items-center justify-center overflow-hidden",
            children: [
                t7,
                t8,
                t9,
                t10,
                t11,
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 193,
            columnNumber: 11
        }, this);
        $[28] = t21;
        $[29] = t7;
        $[30] = t23;
    } else {
        t23 = $[30];
    }
    let t24;
    if ($[31] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-grid-pattern opacity-5"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 202,
            columnNumber: 11
        }, this);
        $[31] = t24;
    } else {
        t24 = $[31];
    }
    let t25;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 bg-gradient-to-b from-[#0b2e1a] to-[#0e2417] relative overflow-hidden",
            children: [
                t24,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 relative z-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8",
                        children: stats.map(_HomeStatsMap)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 209,
                        columnNumber: 167
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 209,
                    columnNumber: 113
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 209,
            columnNumber: 11
        }, this);
        $[32] = t25;
    } else {
        t25 = $[32];
    }
    let t26;
    let t27;
    if ($[33] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 217,
            columnNumber: 11
        }, this);
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-0 left-0 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 218,
            columnNumber: 11
        }, this);
        $[33] = t26;
        $[34] = t27;
    } else {
        t26 = $[33];
        t27 = $[34];
    }
    let t28;
    if ($[35] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center mb-12 animate-fadeInUp",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-5xl md:text-6xl font-extrabold mb-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent",
                        children: "Tentang Arvolution"
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 227,
                        columnNumber: 120
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 227,
                    columnNumber: 63
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 227,
                    columnNumber: 255
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 227,
            columnNumber: 11
        }, this);
        $[35] = t28;
    } else {
        t28 = $[35];
    }
    let t29;
    if ($[36] === Symbol.for("react.memo_cache_sentinel")) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            className: "text-lime-300",
            children: "Arvolution"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 234,
            columnNumber: 11
        }, this);
        $[36] = t29;
    } else {
        t29 = $[36];
    }
    let t30;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-amber-300 font-semibold",
            children: "olahraga"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 241,
            columnNumber: 11
        }, this);
        $[37] = t30;
    } else {
        t30 = $[37];
    }
    let t31;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-amber-300 font-semibold",
            children: " seni"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 248,
            columnNumber: 11
        }, this);
        $[38] = t31;
    } else {
        t31 = $[38];
    }
    let t32;
    if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 px-6 bg-[#133b23]/40 backdrop-blur-md relative overflow-hidden",
            children: [
                t26,
                t27,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto relative z-10",
                    children: [
                        t28,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-[#0e2417]/80 to-[#133b23]/80 backdrop-blur-xl border border-lime-400/20 rounded-3xl p-8 md:p-12 shadow-2xl animate-fadeInUp animation-delay-200",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg md:text-xl text-gray-200 leading-relaxed text-center",
                                children: [
                                    t29,
                                    " adalah ajang inovasi dan semangat muda yang memadukan kegiatan ",
                                    t30,
                                    ",",
                                    t31,
                                    ", serta",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-amber-300 font-semibold",
                                        children: " nilai-nilai islami"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 255,
                                        columnNumber: 512
                                    }, this),
                                    " dalam satu wadah. Melalui berbagai lomba menarik, kami ingin menghadirkan pengalaman penuh semangat, kebersamaan, dan inspirasi untuk semua peserta."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.js",
                                lineNumber: 255,
                                columnNumber: 349
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 255,
                            columnNumber: 165
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 255,
                    columnNumber: 111
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 255,
            columnNumber: 11
        }, this);
        $[39] = t32;
    } else {
        t32 = $[39];
    }
    let t33;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-grid-pattern opacity-5"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 262,
            columnNumber: 11
        }, this);
        $[40] = t33;
    } else {
        t33 = $[40];
    }
    let t34;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center mb-16 animate-fadeInUp",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-5xl md:text-6xl font-extrabold mb-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent",
                        children: "Daftar Lomba"
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 269,
                        columnNumber: 120
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 269,
                    columnNumber: 63
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xl text-gray-300 max-w-2xl mx-auto",
                    children: "Pilih kategori lomba yang sesuai dengan passion dan bakatmu"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 269,
                    columnNumber: 249
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-6"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 269,
                    columnNumber: 367
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 269,
            columnNumber: 11
        }, this);
        $[41] = t34;
    } else {
        t34 = $[41];
    }
    let t35;
    if ($[42] !== router) {
        t35 = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$lombas$2e$json__$28$json$29$__["default"].map({
            "Home[lombaList.map()]": (item, i_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    onClick: {
                        "Home[lombaList.map() > <div>.onClick]": ()=>router.push(`/lomba/${item.slug}`)
                    }["Home[lombaList.map() > <div>.onClick]"],
                    className: "group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-lime-400/20 transition-all duration-500 cursor-pointer animate-fadeInUp transform hover:scale-105 hover:-translate-y-2",
                    style: {
                        animationDelay: `${i_0 * 100}ms`
                    },
                    "data-testid": `competition-card-${item.slug}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative h-80 w-full overflow-hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: item.heroImage || "/DSC08424.jpg",
                                    alt: item.title,
                                    fill: true,
                                    className: "object-cover transition-transform duration-700 ease-out group-hover:scale-125 group-hover:rotate-2",
                                    onError: _HomeLombaListMapImageOnError,
                                    unoptimized: true
                                }, void 0, false, {
                                    fileName: "[project]/app/page.js",
                                    lineNumber: 281,
                                    columnNumber: 110
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent group-hover:from-black/90 transition-all duration-500"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.js",
                                    lineNumber: 281,
                                    columnNumber: 358
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-lime-400/0 to-lime-400/0 group-hover:from-lime-400/20 group-hover:to-transparent transition-all duration-500"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.js",
                                    lineNumber: 281,
                                    columnNumber: 504
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 281,
                            columnNumber: 56
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 flex flex-col justify-end p-6 z-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "transform transition-transform duration-300 group-hover:-translate-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-2xl md:text-3xl font-bold text-lime-300 drop-shadow-lg mb-3 group-hover:text-amber-300 transition-colors duration-300",
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 281,
                                        columnNumber: 834
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-gray-200 text-sm md:text-base mb-4 line-clamp-3 opacity-90 group-hover:opacity-100 transition-opacity duration-300",
                                        children: item.description
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 281,
                                        columnNumber: 990
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center text-lime-400 font-semibold group-hover:text-amber-300 transition-colors duration-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mr-2",
                                                children: "Selengkapnya"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.js",
                                                lineNumber: 281,
                                                columnNumber: 1268
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-5 h-5 group-hover:translate-x-2 transition-transform duration-300",
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M13 7l5 5m0 0l-5 5m5-5H6"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.js",
                                                    lineNumber: 281,
                                                    columnNumber: 1449
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.js",
                                                lineNumber: 281,
                                                columnNumber: 1310
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 281,
                                        columnNumber: 1147
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.js",
                                lineNumber: 281,
                                columnNumber: 746
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 281,
                            columnNumber: 677
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 rounded-3xl border-2 border-lime-300/0 group-hover:border-lime-400/50 transition-all duration-500"
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 281,
                            columnNumber: 1571
                        }, this)
                    ]
                }, i_0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 277,
                    columnNumber: 47
                }, this)
        }["Home[lombaList.map()]"]);
        $[42] = router;
        $[43] = t35;
    } else {
        t35 = $[43];
    }
    let t36;
    if ($[44] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "lomba-section",
            className: "py-24 bg-gradient-to-b from-[#0b2e1a] via-[#124426] to-[#0e2417] relative overflow-hidden",
            children: [
                t33,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 relative z-10",
                    children: [
                        t34,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8",
                            children: t35
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 290,
                            columnNumber: 205
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 290,
                    columnNumber: 146
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 290,
            columnNumber: 11
        }, this);
        $[44] = t35;
        $[45] = t36;
    } else {
        t36 = $[45];
    }
    let t37;
    let t38;
    let t39;
    let t40;
    if ($[46] === Symbol.for("react.memo_cache_sentinel")) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-br from-[#0b2e1a] via-[#124426] to-[#0e2417]"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 301,
            columnNumber: 11
        }, this);
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-grid-pattern opacity-5"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 302,
            columnNumber: 11
        }, this);
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-10 left-10 w-64 h-64 bg-lime-400/10 rounded-full blur-3xl animate-float"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 303,
            columnNumber: 11
        }, this);
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-10 right-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 304,
            columnNumber: 11
        }, this);
        $[46] = t37;
        $[47] = t38;
        $[48] = t39;
        $[49] = t40;
    } else {
        t37 = $[46];
        t38 = $[47];
        t39 = $[48];
        t40 = $[49];
    }
    let t41;
    let t42;
    if ($[50] === Symbol.for("react.memo_cache_sentinel")) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-4xl md:text-5xl font-extrabold mb-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent",
                children: "Siap Jadi Bagian dari Arvolution 2025?"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 318,
                columnNumber: 68
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 318,
            columnNumber: 11
        }, this);
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-lg md:text-xl text-gray-300 mb-10 leading-relaxed",
            children: "Bergabunglah dalam semangat inovasi, olahraga, dan nilai islami! Tunjukkan potensi terbaikmu dan raih kesempatan emas ini."
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 319,
            columnNumber: 11
        }, this);
        $[50] = t41;
        $[51] = t42;
    } else {
        t41 = $[50];
        t42 = $[51];
    }
    let t43;
    if ($[52] !== router) {
        t43 = ({
            "Home[<button>.onClick]": ()=>router.push("/register")
        })["Home[<button>.onClick]"];
        $[52] = router;
        $[53] = t43;
    } else {
        t43 = $[53];
    }
    let t44;
    if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Daftar Sekarang"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 338,
            columnNumber: 11
        }, this);
        $[54] = t44;
    } else {
        t44 = $[54];
    }
    let t45;
    if ($[55] === Symbol.for("react.memo_cache_sentinel")) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-6 h-6 group-hover:translate-x-1 transition-transform",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M13 7l5 5m0 0l-5 5m5-5H6"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 345,
                columnNumber: 137
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 345,
            columnNumber: 11
        }, this);
        $[55] = t45;
    } else {
        t45 = $[55];
    }
    let t46;
    if ($[56] !== t43) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t43,
            className: "group px-10 py-5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold text-lg rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3",
            "data-testid": "cta-register-button",
            children: [
                t44,
                t45
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 352,
            columnNumber: 11
        }, this);
        $[56] = t43;
        $[57] = t46;
    } else {
        t46 = $[57];
    }
    let t47;
    if ($[58] !== router) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "Home[<button>.onClick]": ()=>router.push("/contact")
            }["Home[<button>.onClick]"],
            className: "px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/50 text-white font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105",
            "data-testid": "contact-button",
            children: "Hubungi Kami"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 360,
            columnNumber: 11
        }, this);
        $[58] = router;
        $[59] = t47;
    } else {
        t47 = $[59];
    }
    let t48;
    if ($[60] !== t46 || $[61] !== t47) {
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-24 relative overflow-hidden",
            children: [
                t37,
                t38,
                t39,
                t40,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 text-center relative z-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-3xl mx-auto animate-fadeInUp",
                        children: [
                            t41,
                            t42,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row gap-4 justify-center",
                                children: [
                                    t46,
                                    t47
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.js",
                                lineNumber: 370,
                                columnNumber: 211
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 370,
                        columnNumber: 149
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 370,
                    columnNumber: 83
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 370,
            columnNumber: 11
        }, this);
        $[60] = t46;
        $[61] = t47;
        $[62] = t48;
    } else {
        t48 = $[62];
    }
    let t49;
    if ($[63] !== t23 || $[64] !== t36 || $[65] !== t48) {
        t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "bg-[#0b2e1a] text-stone-100 overflow-hidden",
            children: [
                t23,
                t25,
                t32,
                t36,
                t48
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 379,
            columnNumber: 11
        }, this);
        $[63] = t23;
        $[64] = t36;
        $[65] = t48;
        $[66] = t49;
    } else {
        t49 = $[66];
    }
    return t49;
}
_s(Home, "HToTmBi1xbRoCFrIBjMpbv8xi58=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = Home;
function _HomeLombaListMapImageOnError(e) {
    e.currentTarget.style.display = "none";
}
function _HomeStatsMap(stat, i) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "group relative bg-gradient-to-br from-[#133b23]/60 to-[#0e2417]/60 backdrop-blur-lg border border-lime-400/20 rounded-2xl p-6 md:p-8 text-center hover:border-lime-400/40 transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fadeInUp",
        style: {
            animationDelay: `${i * 100}ms`
        },
        "data-testid": `stat-card-${i}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-br from-lime-400/0 to-lime-400/0 group-hover:from-lime-400/10 group-hover:to-amber-400/10 rounded-2xl transition-all duration-500"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 395,
                columnNumber: 37
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-4xl md:text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300",
                        children: stat.icon
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 395,
                        columnNumber: 249
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-3xl md:text-4xl font-extrabold text-lime-300 mb-2 group-hover:text-amber-300 transition-colors duration-300",
                        children: stat.value
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 395,
                        columnNumber: 375
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm md:text-base text-gray-300 font-medium",
                        children: stat.label
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 395,
                        columnNumber: 523
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.js",
                lineNumber: 395,
                columnNumber: 218
            }, this)
        ]
    }, i, true, {
        fileName: "[project]/app/page.js",
        lineNumber: 393,
        columnNumber: 10
    }, this);
}
function _HomeButtonOnClick() {
    return document.getElementById("lomba-section").scrollIntoView({
        behavior: "smooth"
    });
}
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_142c8518._.js.map