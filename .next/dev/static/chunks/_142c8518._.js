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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(72);
    if ($[0] !== "b8d49854ae3706e55793a84b7145262ba6497839d61f8333c36267401a073a63") {
        for(let $i = 0; $i < 72; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "b8d49854ae3706e55793a84b7145262ba6497839d61f8333c36267401a073a63";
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
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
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
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "Home[useEffect()]": ()=>{
                const handleScroll = {
                    "Home[useEffect() > handleScroll]": ()=>setScrollY(window.scrollY)
                }["Home[useEffect() > handleScroll]"];
                window.addEventListener("scroll", handleScroll);
                return ()=>window.removeEventListener("scroll", handleScroll);
            }
        })["Home[useEffect()]"];
        t3 = [];
        $[3] = t2;
        $[4] = t3;
    } else {
        t2 = $[3];
        t3 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t2, t3);
    let t4;
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "Home[useEffect()]": ()=>{
                fetch("/data/stats.json").then(_HomeUseEffectAnonymous).then({
                    "Home[useEffect() > (anonymous)()]": (data)=>{
                        setStats(data);
                    }
                }["Home[useEffect() > (anonymous)()]"]).catch(_HomeUseEffectAnonymous2);
            }
        })["Home[useEffect()]"];
        t5 = [];
        $[5] = t4;
        $[6] = t5;
    } else {
        t4 = $[5];
        t5 = $[6];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t4, t5);
    const t6 = `translateY(${scrollY * 0.5}px)`;
    let t7;
    if ($[7] !== t6) {
        t7 = {
            transform: t6
        };
        $[7] = t6;
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: "/DSC08424.jpg",
            alt: "Arvolution",
            fill: true,
            className: "object-cover opacity-70",
            priority: true
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 103,
            columnNumber: 10
        }, this);
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t9;
    if ($[10] !== t7) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 scale-110",
            style: t7,
            children: t8
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 110,
            columnNumber: 10
        }, this);
        $[10] = t7;
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    let t10;
    let t11;
    let t12;
    let t13;
    if ($[12] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-b from-[#0b2e1a]/60 via-transparent to-[#0b2e1a]"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 121,
            columnNumber: 11
        }, this);
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-r from-[#0b2e1a]/80 via-transparent to-[#0b2e1a]/80"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 122,
            columnNumber: 11
        }, this);
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-20 left-10 w-72 h-72 bg-lime-400/10 rounded-full blur-3xl animate-float"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 123,
            columnNumber: 11
        }, this);
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-20 right-10 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[12] = t10;
        $[13] = t11;
        $[14] = t12;
        $[15] = t13;
    } else {
        t10 = $[12];
        t11 = $[13];
        t12 = $[14];
        t13 = $[15];
    }
    let t14;
    let t15;
    let t16;
    if ($[16] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-6xl md:text-8xl font-extrabold mb-6 animate-slideUp",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent drop-shadow-2xl",
                children: "Arvolution"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 139,
                columnNumber: 84
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 139,
            columnNumber: 11
        }, this);
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xl md:text-2xl text-amber-200 mb-8 max-w-2xl mx-auto leading-relaxed animate-slideUp animation-delay-200",
            children: "Mencari asa untuk perubahan yang bermakna"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 140,
            columnNumber: 11
        }, this);
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-base md:text-lg text-gray-300 mb-10 max-w-3xl mx-auto animate-slideUp animation-delay-300",
            children: "Padukan semangat olahraga, seni, dan nilai islami dalam satu wadah penuh inovasi"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[16] = t14;
        $[17] = t15;
        $[18] = t16;
    } else {
        t14 = $[16];
        t15 = $[17];
        t16 = $[18];
    }
    let t17;
    if ($[19] !== router) {
        t17 = ({
            "Home[<button>.onClick]": ()=>router.push("/register")
        })["Home[<button>.onClick]"];
        $[19] = router;
        $[20] = t17;
    } else {
        t17 = $[20];
    }
    let t18;
    if ($[21] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Daftar Sekarang"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        $[21] = t18;
    } else {
        t18 = $[21];
    }
    let t19;
    if ($[22] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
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
                lineNumber: 169,
                columnNumber: 137
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 169,
            columnNumber: 11
        }, this);
        $[22] = t19;
    } else {
        t19 = $[22];
    }
    let t20;
    if ($[23] !== t17) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t17,
            className: "group px-8 py-4 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-2",
            "data-testid": "hero-register-button",
            children: [
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 176,
            columnNumber: 11
        }, this);
        $[23] = t17;
        $[24] = t20;
    } else {
        t20 = $[24];
    }
    let t21;
    if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: _HomeButtonOnClick,
            className: "px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105",
            "data-testid": "explore-competitions-button",
            children: "Jelajahi Lomba"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 184,
            columnNumber: 11
        }, this);
        $[25] = t21;
    } else {
        t21 = $[25];
    }
    let t22;
    if ($[26] !== t20) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10 text-center px-6 animate-fadeInUp",
            children: [
                t14,
                t15,
                t16,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex-row gap-4 justify-center animate-slideUp animation-delay-400",
                    children: [
                        t20,
                        t21
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 191,
                    columnNumber: 91
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 191,
            columnNumber: 11
        }, this);
        $[26] = t20;
        $[27] = t22;
    } else {
        t22 = $[27];
    }
    let t23;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    lineNumber: 199,
                    columnNumber: 181
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 199,
                columnNumber: 88
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[28] = t23;
    } else {
        t23 = $[28];
    }
    let t24;
    if ($[29] !== t22 || $[30] !== t9) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "relative w-full h-screen flex items-center justify-center overflow-hidden",
            children: [
                t9,
                t10,
                t11,
                t12,
                t13,
                t22,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 206,
            columnNumber: 11
        }, this);
        $[29] = t22;
        $[30] = t9;
        $[31] = t24;
    } else {
        t24 = $[31];
    }
    let t25;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-grid-pattern opacity-5"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 215,
            columnNumber: 11
        }, this);
        $[32] = t25;
    } else {
        t25 = $[32];
    }
    let t26;
    if ($[33] !== stats) {
        t26 = stats.map(_HomeStatsMap);
        $[33] = stats;
        $[34] = t26;
    } else {
        t26 = $[34];
    }
    let t27;
    if ($[35] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 bg-gradient-to-b from-[#0b2e1a] to-[#0e2417] relative overflow-hidden",
            children: [
                t25,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 relative z-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8",
                        children: t26
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 230,
                        columnNumber: 167
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 230,
                    columnNumber: 113
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        $[35] = t26;
        $[36] = t27;
    } else {
        t27 = $[36];
    }
    let t28;
    let t29;
    if ($[37] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-0 right-0 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-0 left-0 w-96 h-96 bg-lime-400/5 rounded-full blur-3xl"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 240,
            columnNumber: 11
        }, this);
        $[37] = t28;
        $[38] = t29;
    } else {
        t28 = $[37];
        t29 = $[38];
    }
    let t30;
    if ($[39] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center mb-12 animate-fadeInUp",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-5xl md:text-6xl font-extrabold mb-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent",
                        children: "Tentang Arvolution"
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 249,
                        columnNumber: 120
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 249,
                    columnNumber: 63
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 249,
                    columnNumber: 255
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 249,
            columnNumber: 11
        }, this);
        $[39] = t30;
    } else {
        t30 = $[39];
    }
    let t31;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            className: "text-lime-300",
            children: "Arvolution"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 256,
            columnNumber: 11
        }, this);
        $[40] = t31;
    } else {
        t31 = $[40];
    }
    let t32;
    if ($[41] === Symbol.for("react.memo_cache_sentinel")) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-amber-300 font-semibold",
            children: "olahraga"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 263,
            columnNumber: 11
        }, this);
        $[41] = t32;
    } else {
        t32 = $[41];
    }
    let t33;
    if ($[42] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-amber-300 font-semibold",
            children: " seni"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 270,
            columnNumber: 11
        }, this);
        $[42] = t33;
    } else {
        t33 = $[42];
    }
    let t34;
    if ($[43] === Symbol.for("react.memo_cache_sentinel")) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-20 px-6 bg-[#133b23]/40 backdrop-blur-md relative overflow-hidden",
            children: [
                t28,
                t29,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-4xl mx-auto relative z-10",
                    children: [
                        t30,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-br from-[#0e2417]/80 to-[#133b23]/80 backdrop-blur-xl border border-lime-400/20 rounded-3xl p-8 md:p-12 shadow-2xl animate-fadeInUp animation-delay-200",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg md:text-xl text-gray-200 leading-relaxed text-center",
                                children: [
                                    t31,
                                    " adalah ajang inovasi dan semangat muda yang memadukan kegiatan ",
                                    t32,
                                    ",",
                                    t33,
                                    ", serta",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-amber-300 font-semibold",
                                        children: " nilai-nilai islami"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 277,
                                        columnNumber: 512
                                    }, this),
                                    " dalam satu wadah. Melalui berbagai lomba menarik, kami ingin menghadirkan pengalaman penuh semangat, kebersamaan, dan inspirasi untuk semua peserta."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.js",
                                lineNumber: 277,
                                columnNumber: 349
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 277,
                            columnNumber: 165
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 277,
                    columnNumber: 111
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 277,
            columnNumber: 11
        }, this);
        $[43] = t34;
    } else {
        t34 = $[43];
    }
    let t35;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-grid-pattern opacity-5"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 284,
            columnNumber: 11
        }, this);
        $[44] = t35;
    } else {
        t35 = $[44];
    }
    let t36;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center mb-16 animate-fadeInUp",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-5xl md:text-6xl font-extrabold mb-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "bg-gradient-to-r from-lime-300 via-amber-300 to-lime-400 bg-clip-text text-transparent",
                        children: "Daftar Lomba"
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 291,
                        columnNumber: 120
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 291,
                    columnNumber: 63
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xl text-gray-300 max-w-2xl mx-auto",
                    children: "Pilih kategori lomba yang sesuai dengan passion dan bakatmu"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 291,
                    columnNumber: 249
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-24 h-1 bg-gradient-to-r from-lime-400 to-amber-400 mx-auto rounded-full mt-6"
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 291,
                    columnNumber: 367
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 291,
            columnNumber: 11
        }, this);
        $[45] = t36;
    } else {
        t36 = $[45];
    }
    let t37;
    if ($[46] !== router) {
        t37 = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$lombas$2e$json__$28$json$29$__["default"].map({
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
                                    lineNumber: 303,
                                    columnNumber: 110
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent group-hover:from-black/90 transition-all duration-500"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.js",
                                    lineNumber: 303,
                                    columnNumber: 358
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-t from-lime-400/0 to-lime-400/0 group-hover:from-lime-400/20 group-hover:to-transparent transition-all duration-500"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.js",
                                    lineNumber: 303,
                                    columnNumber: 504
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 303,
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
                                        lineNumber: 303,
                                        columnNumber: 834
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-gray-200 text-sm md:text-base mb-4 line-clamp-3 opacity-90 group-hover:opacity-100 transition-opacity duration-300",
                                        children: item.description
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 303,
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
                                                lineNumber: 303,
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
                                                    lineNumber: 303,
                                                    columnNumber: 1449
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.js",
                                                lineNumber: 303,
                                                columnNumber: 1310
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.js",
                                        lineNumber: 303,
                                        columnNumber: 1147
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.js",
                                lineNumber: 303,
                                columnNumber: 746
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 303,
                            columnNumber: 677
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 rounded-3xl border-2 border-lime-300/0 group-hover:border-lime-400/50 transition-all duration-500"
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 303,
                            columnNumber: 1571
                        }, this)
                    ]
                }, i_0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 299,
                    columnNumber: 47
                }, this)
        }["Home[lombaList.map()]"]);
        $[46] = router;
        $[47] = t37;
    } else {
        t37 = $[47];
    }
    let t38;
    if ($[48] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            id: "lomba-section",
            className: "py-24 bg-gradient-to-b from-[#0b2e1a] via-[#124426] to-[#0e2417] relative overflow-hidden",
            children: [
                t35,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 relative z-10",
                    children: [
                        t36,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8",
                            children: t37
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 312,
                            columnNumber: 205
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 312,
                    columnNumber: 146
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 312,
            columnNumber: 11
        }, this);
        $[48] = t37;
        $[49] = t38;
    } else {
        t38 = $[49];
    }
    let t39;
    let t40;
    let t41;
    let t42;
    if ($[50] === Symbol.for("react.memo_cache_sentinel")) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-gradient-to-br from-[#0b2e1a] via-[#124426] to-[#0e2417]"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 323,
            columnNumber: 11
        }, this);
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-grid-pattern opacity-5"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 324,
            columnNumber: 11
        }, this);
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-10 left-10 w-64 h-64 bg-lime-400/10 rounded-full blur-3xl animate-float"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 325,
            columnNumber: 11
        }, this);
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-10 right-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl animate-float-delayed"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 326,
            columnNumber: 11
        }, this);
        $[50] = t39;
        $[51] = t40;
        $[52] = t41;
        $[53] = t42;
    } else {
        t39 = $[50];
        t40 = $[51];
        t41 = $[52];
        t42 = $[53];
    }
    let t43;
    let t44;
    if ($[54] === Symbol.for("react.memo_cache_sentinel")) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-4xl md:text-5xl font-extrabold mb-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-gradient-to-r from-lime-300 to-amber-300 bg-clip-text text-transparent",
                children: "Siap Jadi Bagian dari Arvolution 2025?"
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 340,
                columnNumber: 68
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 340,
            columnNumber: 11
        }, this);
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-lg md:text-xl text-gray-300 mb-10 leading-relaxed",
            children: "Bergabunglah dalam semangat inovasi, olahraga, dan nilai islami! Tunjukkan potensi terbaikmu dan raih kesempatan emas ini."
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 341,
            columnNumber: 11
        }, this);
        $[54] = t43;
        $[55] = t44;
    } else {
        t43 = $[54];
        t44 = $[55];
    }
    let t45;
    if ($[56] !== router) {
        t45 = ({
            "Home[<button>.onClick]": ()=>router.push("/register")
        })["Home[<button>.onClick]"];
        $[56] = router;
        $[57] = t45;
    } else {
        t45 = $[57];
    }
    let t46;
    if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: "Daftar Sekarang"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 360,
            columnNumber: 11
        }, this);
        $[58] = t46;
    } else {
        t46 = $[58];
    }
    let t47;
    if ($[59] === Symbol.for("react.memo_cache_sentinel")) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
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
                lineNumber: 367,
                columnNumber: 137
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 367,
            columnNumber: 11
        }, this);
        $[59] = t47;
    } else {
        t47 = $[59];
    }
    let t48;
    if ($[60] !== t45) {
        t48 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t45,
            className: "group px-10 py-5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-green-900 font-bold text-lg rounded-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3",
            "data-testid": "cta-register-button",
            children: [
                t46,
                t47
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 374,
            columnNumber: 11
        }, this);
        $[60] = t45;
        $[61] = t48;
    } else {
        t48 = $[61];
    }
    let t49;
    if ($[62] !== router) {
        t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "Home[<button>.onClick]": ()=>router.push("/contact")
            }["Home[<button>.onClick]"],
            className: "px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 hover:border-white/50 text-white font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105",
            "data-testid": "contact-button",
            children: "Hubungi Kami"
        }, void 0, false, {
            fileName: "[project]/app/page.js",
            lineNumber: 382,
            columnNumber: 11
        }, this);
        $[62] = router;
        $[63] = t49;
    } else {
        t49 = $[63];
    }
    let t50;
    if ($[64] !== t48 || $[65] !== t49) {
        t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-24 relative overflow-hidden",
            children: [
                t39,
                t40,
                t41,
                t42,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-6 text-center relative z-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-3xl mx-auto animate-fadeInUp",
                        children: [
                            t43,
                            t44,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col sm:flex-row gap-4 justify-center",
                                children: [
                                    t48,
                                    t49
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.js",
                                lineNumber: 392,
                                columnNumber: 211
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 392,
                        columnNumber: 149
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/page.js",
                    lineNumber: 392,
                    columnNumber: 83
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 392,
            columnNumber: 11
        }, this);
        $[64] = t48;
        $[65] = t49;
        $[66] = t50;
    } else {
        t50 = $[66];
    }
    let t51;
    if ($[67] !== t24 || $[68] !== t27 || $[69] !== t38 || $[70] !== t50) {
        t51 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "bg-[#0b2e1a] text-stone-100 overflow-hidden",
            children: [
                t24,
                t27,
                t34,
                t38,
                t50
            ]
        }, void 0, true, {
            fileName: "[project]/app/page.js",
            lineNumber: 401,
            columnNumber: 11
        }, this);
        $[67] = t24;
        $[68] = t27;
        $[69] = t38;
        $[70] = t50;
        $[71] = t51;
    } else {
        t51 = $[71];
    }
    return t51;
}
_s(Home, "JSPfKmNTJr953EgWhBefdQLburk=", false, function() {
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
                lineNumber: 418,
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
                        lineNumber: 418,
                        columnNumber: 249
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-3xl md:text-4xl font-extrabold text-lime-300 mb-2 group-hover:text-amber-300 transition-colors duration-300",
                        children: stat.value
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 418,
                        columnNumber: 375
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm md:text-base text-gray-300 font-medium",
                        children: stat.label
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 418,
                        columnNumber: 523
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.js",
                lineNumber: 418,
                columnNumber: 218
            }, this)
        ]
    }, i, true, {
        fileName: "[project]/app/page.js",
        lineNumber: 416,
        columnNumber: 10
    }, this);
}
function _HomeButtonOnClick() {
    return document.getElementById("lomba-section").scrollIntoView({
        behavior: "smooth"
    });
}
function _HomeUseEffectAnonymous2(err) {
    return console.log("Using default stats");
}
function _HomeUseEffectAnonymous(res) {
    return res.json();
}
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_142c8518._.js.map