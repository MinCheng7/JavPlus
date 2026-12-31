// ==UserScript==
// @name         Jav Plus
// @namespace    https://github.com/MinCheng7
// @version      1.4.70
// @source       https://github.com/MinCheng7
// @description  JavDB/JavBus 优化脚本：已在库中角标、115片库缓存、两站详情页双栏布局、瀑布流卡片与磁链卡片、主题色与字体自定义。基于 Hobby 的 JAV老司机 修改，只保留 JavDB 与 JavBus 两站。
// @author       MinCheng7 (https://github.com/MinCheng7)
// @icon         https://raw.githubusercontent.com/MinCheng7/JavPlus/main/icon.png
// @updateURL    https://raw.githubusercontent.com/MinCheng7/JavPlus/main/JavPlus.user.js
// @downloadURL  https://raw.githubusercontent.com/MinCheng7/JavPlus/main/JavPlus.user.js
//
// 原作者信息（保留）：本脚本基于 Hobby 的「JAV老司机」修改，原项目 https://github.com/hobbyfang/javOldDriver ，
// Sleazy Fork 发布页 https://sleazyfork.org/zh-CN/scripts/25781 ，原作者主页 https://sleazyfork.org/zh-CN/users/25794 ，协议 GPL-3.0。
//
// 本脚本做出的优化：
// 【通用】
// 1. 只保留 JavDB 与 JavBus 两站，移除其他站点的代码与匹配规则（115 匹配保留，离线下载依赖）；
//    瀑布流默认开启。
// 2. 115 片库已有的影片在封面/海报左上角显示「✓ 已在库中」角标，不再在封面下方显示大横幅、不挪动原封面。
// 3. 115 片库本地缓存：有片缓存 30 天、无片缓存 1 天；列表页先查缓存，未缓存的滚动到附近才逐个排队查询
//    （间隔 350ms）；点「115离线」自动失效该番号缓存，Tampermonkey 菜单可清除全部缓存。
// 4. 115 离线结果在页面右上角提示：成功「已加入云下载」，失败显示具体原因，不再自动刷新页面。
// 5. 设置融合在一个界面单页显示（无导航标签），标题「脚本设置」背景跟随主题背景且无圆角；
//    颜色设置分组在上（主题色/主题文字/瀑布流文字/已点影片文字），标签右对齐不加粗、小标题加粗，
//    主题背景/主题文字独立设置并共用于两站，六个圆形色块每行三个，标题与保存随主题实时生效；两站设置字号一致、卡片紧凑。
// 【JavDB】
// 6. 详情页左右两栏：左侧封面/影片信息/磁链/评论，右侧约 1/3 为剧照（每行四个，顶部与封面区对齐），
//    下方接「TA(們)還出演過」「你可能也喜歡」两栏推荐（各自一行四个）；标题单独一行，
//    横跨封面信息卡片左边界到磁链卡片右边界；窗口变窄时竖直排列，影片信息在海报下方，各区域等宽。
//    没有横版封面的影片详情封面等比适应框架、不强行拉宽。
// 7. 磁链每行四个白底卡片，复制/下载/115离线按钮对齐；列表页点海报/标题在新标签页打开详情。
// 8. 搜索筛选默认「全部」，结果页顶部显示演员搜索行（未搜到演员时隐藏该区域）；
//    筛选类型行「全部」在「影片」之前，筛选下拉菜单与按钮等宽、选中/悬停跟随主题色；
//    搜索框与内容区域等宽对齐，页面变窄时输入框持续缩小、检索按钮右边距固定、热搜关键词换行，
//    按钮悬停提示在下方完整显示（无小箭头）；移除黑色导航下方的灰色长条。
//    搜索导航区域（全部→预览图）底部主题色线条贴底、只到「预览图」右端，未选中不加粗、
//    选中与悬停背景/文字跟随主题色；右侧筛选区域五板块（相关度/发布日期排序、评分人数排序、
//    JAV评分排序、「评分人数＞输入框人」）底端与导航对齐、右端与搜索框右端对齐，主题色框线
//    重合只保留一根，高度/字号与导航一致，排序默认黑字，评分板块选中主题底加粗、
//    输入框够三位数字无上下箭头、悬停整区主题色而输入框保持白色；
//    宽度减小到筛选区域碰到导航区域时才下移到导航下方、左对齐留间距，不堆叠时五板块水平对齐。
// 9. 主题色可不启用（斜线色块）或选预置原生 #2F80ED / JavDB #EE008C / bilibili #FF6699 /
//    pornhub #FF9000 / 自定义颜色，同步搜索框、磁链按钮与选中态；主题文字白/黑可选；
//    全局字体、瀑布流字号、瀑布流与已点影片文字颜色（本地记录番号）均可自定义。
// 10. 减少 JavDB 请求：瀑布流不再重复请求当前列表页，下一页加载间隔至少 2.5 秒；
//     限流页「Please take a rest.」自动退避重试（45/90/180 秒，最多 3 次）。
// 11. 移除顶部推广信息行与右下角「磁鏈下載」/「TOP」；详情页打开时防闪烁（先隐藏、布局完成后显示）；
//     点击评论时隐藏左下角「加载中」提示。
// 12. JavDB简洁模式（设置里开启）：不显示剧照/推荐且图片不请求、省加载，磁链/短评/相关清单
//     移到右侧区域（磁链每行三个），导航固定、面板内部滑动，左右卡片顶底对齐并向下延长
//     （底边距与左卡左距一致），一屏显示全时无滑动条，窄宽竖排时恢复整体滑动。
// 13. 短评/相关清单/评论下滑瀑布流续载（接下一页内容、不翻页）；相关清单每行四个、
//     白底、主题色内边框、黑字。普通模式磁链/短评/相关清单底部与右侧「你可能也喜歡」
//     卡片底部对齐、初始即校准无动画，灰色背景铺满面板、滑动到底部不上移，
//     详情页底部空组件压高、下边距减小。磁链筛选菜单与导航细线跟随主题色、菜单与筛选框等宽。
// 【JavBus】
// 14. 有码/无码列表统一：每行六个固定宽度卡片居中，横版完整封面（缩至背景 96% 居中、背景加高），
//     标题两行省略，番号加粗、日期在番号下方，标签在日期右方且底端对齐；
//     新影片在下方依次追加、从左到右日期递减；窗口缩小时卡片不自适应、左右拖动查看；
//     横版封面直接请求、不先加载海报，网格布局提前注入、慢网不先闪竖排。
//     搜索页上方提示条、白色导航栏与卡片行两端对齐，结果不足一行时卡片左对齐。
// 15. 导航栏加入「高清」「字幕」，移除 VR / FC2 / 类别 / 欧美入口、汉堡图标、广告与底部黑色横幅；导航背景/文字跟随主题，选中/悬停灰白半透明无圆角，下拉跟随主题；女优页保持原生每行十一个；语言默认中文；论坛导航项移除、链接新标签打开；
//     全局字体、瀑布流字号、瀑布流与已点影片文字颜色可自定义（默认黑字、已点 #C81919）。
// 16. 详情页仿 JavDB 双栏：标题单独一行，左侧封面/影片信息（约 66%），磁链在封面信息下方；
//     右侧样品图像独立卡片（每行四个），下方论坛热帖独立卡片（每行两个、封面撑满）；
//     同类影片显示横版封面（每行三个，番号加粗在标题上方，标题单行省略），宽度与磁链卡片一致。
// 17. 磁链每行最多四个卡片（最小宽度时上下单列排列），复制/115离线背景与文字跟随主题，刷新时一出现就是横排卡片；JavBus简洁模式（设置开启）移除同类影片/论坛热帖/磁力投稿，同类影片普通模式标题与列表同入白色卡片；
//     磁链区与封面信息区左右对齐，投稿输入框保留原生（点加号出现）；
//     移除封面下方区域与「投放廣告」行，评分显示为「JavDB评分」。
// 保留的原有功能：列表瀑布流无限滚动、已阅番号标色、评分展示、磁链聚合搜索、115 离线下载、各站互跳链接。
// 自动更新指向 GitHub 仓库 MinCheng7/JavPlus。

// @require      https://lib.baomitu.com/jquery/2.2.4/jquery.min.js
// @require      https://lib.baomitu.com/lovefield/2.1.12/lovefield.min.js
// @require      https://lib.baomitu.com/limonte-sweetalert2/9.17.2/sweetalert2.all.min.js
// @require      https://cdn.jsdelivr.net/npm/jquery@2.2.4/dist/jquery.min.js
// @require      https://cdn.jsdelivr.net/npm/lovefield@2.1.12/dist/lovefield.min.js
// @require      https://cdn.jsdelivr.net/npm/sweetalert2@9.17.2/dist/sweetalert2.all.min.js
// @resource     icon https://cdn.jsdelivr.net/gh/hobbyfang/javOldDriver@master/115helper_icon_001.jpg

// JavBus（含镜像域名）
// @include      *://*javbus.com/*
// @include      *://www.*bus*/*
// @include      *://www.*javsee*/*
// @include      *://www.*seejav*/*

// JavDB
// @include      *://*javdb*.com/*

// 115 网盘（离线下载依赖）
// @include      *://115.com/*

// @run-at       document-start
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_notification
// @grant        GM_setClipboard
// @grant        GM_getResourceURL
// @grant        GM_registerMenuCommand
// @grant        GM_info
// @grant        GM_openInTab
// @grant        GM_webRequest

// @connect      *
// @copyright    hobby 2016-12-18
// @license      GPL-3.0
// @compatible   chrome V52+ & Tampermonkey
// ==/UserScript==
/* jshint -W097 */
(function () {
    if (/javdb/i.test(location.hostname) && !location.search.includes('locale=zh-CN')) { let u=new URL(location.href); u.searchParams.set('locale','zh-CN'); location.replace(u.href); return; }
    // JavDB 详情页保留原有防闪烁逻辑，JavBus 不再隐藏整个页面
    if (/\/v\//.test(location.pathname) &&
        !/bus|javsee|seejav/i.test(location.hostname)) {
        document.documentElement.style.visibility = "hidden";
        setTimeout(() => {
            document.documentElement.style.visibility = "";
        }, 1500);
    }

    // JavBus 封面在图片请求发出前就改成横版封面，避免先加载海报再替换
    if (/bus|javsee|seejav/i.test(location.hostname)) {
        if (typeof GM_webRequest === 'function') GM_webRequest([{selector:{include:'*://www.javbus.com/pics/thumb/*'},action:{redirect:{from:'(.*)/pics/thumb/(.*)\.jpg',to:'$1/pics/cover/$2_b.jpg'}}}],()=>{});
        let fixImg = (img) => {
            let src = img.getAttribute && img.getAttribute('src');
            if (src && src.includes('/pics/thumb/')) img.setAttribute('src', src.replace('/pics/thumb/', '/pics/cover/').replace(/(\.jpe?g)$/i, '_b$1'));
        };
        new MutationObserver((muts) => {
            for (let m of muts) {
                if (m.type === 'attributes') fixImg(m.target);
                m.addedNodes && m.addedNodes.forEach((node) => {
                    if (node.tagName === 'IMG') fixImg(node);
                    else if (node.querySelectorAll) node.querySelectorAll('img').forEach(fixImg);
                });
            }
        }).observe(document.documentElement, {childList: true, subtree: true, attributes: true, attributeFilter: ['src']});
                GM_addStyle('#toptb .nav-title{display:none!important;}'); GM_addStyle('#search-loading,#movie-loading{display:none!important;}#waterfall_h{visibility:hidden!important;}'); setTimeout(()=>GM_addStyle('#waterfall_h{visibility:visible!important;}'),600);

        GM_addStyle(`
            /* 整个磁链表格使用四列网格 */
            html body table#magnet-table {
                display: grid !important;
                grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
                grid-auto-flow: row !important;
                gap: 10px !important;
                width: 100% !important;
                max-width: 100% !important;
                visibility: hidden !important;
                box-sizing: border-box !important;
            }

            /* 所有 tbody 取消独立布局，让磁链卡片统一参与网格 */
            html body table#magnet-table > tbody {
                display: contents !important;
            }

            /* 每条磁链卡片 */
            html body table#magnet-table tr {
                display: block !important;
                width: auto !important;
                min-width: 0 !important;
                margin: 0 !important;
                padding: 10px !important;
                background: #fff !important;
                border: 1px solid #ddd !important;
                border-radius: 8px !important;
                box-sizing: border-box !important;
            }

            /* 卡片内容 */
            html body table#magnet-table td {
                display: block !important;
                width: 100% !important;
                min-width: 0 !important;
                box-sizing: border-box !important;
                overflow-wrap: anywhere !important;
            }

            /* 复制和115离线按钮 */
            html body table#magnet-table td:nth-child(4),
            html body table#magnet-table td:nth-child(5) {
                display: inline-block !important;
                width: auto !important;
            }

            /* 只隐藏第一个 tbody 中的表头，不影响其他磁链 */
            html body table#magnet-table > tbody:first-of-type > tr:first-child {
                display: none !important;
            }
        `);

        if (/actress/i.test(location.pathname)) {
            GM_addStyle('body #waterfall_h.row{display:block!important;width:100%!important;min-width:0!important;margin:0!important;}#waterfall{min-width:100%!important;display:grid!important;grid-template-columns:repeat(11,minmax(0,1fr))!important;width:100%!important;height:auto!important;gap:12px!important;}#waterfall_h .item{position:static!important;margin:0!important;width:auto!important;min-width:0!important;}#waterfall_h .movie-box{width:100%!important;margin:0!important;box-sizing:border-box!important;}');
        }

        if (!/actress/i.test(location.pathname)) {
            GM_addStyle('body #waterfall_h,body #waterfall{display:grid!important;grid-template-columns:repeat(6,310px)!important;justify-content:center!important;gap:8px!important;grid-auto-flow:row!important;min-width:1840px!important;}#waterfall_h .item,#waterfall .item{position:static!important;margin:0!important;float:none!important;}#waterfall_h .movie-box{margin:0!important;width:310px!important;box-sizing:border-box!important;}body #waterfall .photo-frame,body #waterfall_h .photo-frame{width:calc(100% - 16px)!important;margin:0 auto!important;aspect-ratio:800/610!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:hidden!important;}#waterfall .photo-frame img,#waterfall_h .photo-frame img{width:96%!important;height:96%!important;object-fit:contain!important;}#waterfall_h img[src*="/pics/thumb/"]{visibility:hidden!important;}');
        }
    }

    // JavDB 简洁模式：剧照/推荐图片在请求前就去掉地址，省加载
    if (/javdb/i.test(location.hostname) && /\/v\//.test(location.pathname) && GM_getValue('db_simple', 0)) {
        GM_addStyle('.tile-images,.preview-images,.sample-images{display:none!important;}');
        let strip = (img) => { if (img.closest && img.closest('.tile-images,.preview-images,.sample-images,.movie-list')) img.removeAttribute('src'); };
        new MutationObserver((muts) => {
            for (let m of muts) m.addedNodes && m.addedNodes.forEach((node) => {
                if (node.tagName === 'IMG') strip(node);
                else if (node.querySelectorAll) node.querySelectorAll('img').forEach(strip);
            });
        }).observe(document.documentElement, {childList: true, subtree: true});
    }

    'use strict';
    const EMPTY_IMAGE_DATA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAB4CAMAAABsOSjPAAAAn1BMVEUAAAD/lgD/x3f/zoj/nRH/3Kr/+e7/sD//68z/1Zj/qzP/skT/uVX/9eX/pCL/oh3/wGb/8d3/4LL/5Lv/2aL/tUv/kAD/0o//9uj/v2L/mQn//vv//Pf/rjf/+vL/1pn/2pT/mAX/kwD/+/X/9OH/4rb/qzD/qSX/mAH/6sn/6cL/26f/y4D/nxr/vV7/uU//wnH/7tb/1YX/wEL/nypWdfcGAAAAAXRSTlMAQObYZgAABOdJREFUeNrs2F1TgkAYhmGeRMRWLbDlS5BAUPysqf7/b6sYt600dQ8a3nW4T3Teo2uWHRYw2tquMOiU5mhDl64ADR36jdZhsVv0X7XoFn2iFt2iT9Si/wG93AxY73Q8fLAooW2GizI7MRm0j4tLCiJoBTPyN4sE2s6h0o4EmkMprySAXmaK6CcC6A0UG1nNowdQLFo2j2aQmTxMKpyrbB7dk5rd54VfLXAmlxI6NOqKrUZocygOG43QXEycSB90KCZTUx90Mvk6bvRBV+P95F6jPY1RUQ9SrW55uPOdqR3id3kUEUYDkZkdmu8da731KrLoI3mPxkfDV486Ovthrps800aPUrs7l2ZR6uV00XPrc2GZMMtWC7Lo26Aez7gwyyxGFJ0MxWHOhVlmlW7pugE1dL03hPpl/y/wA2KfxX6gk++62cSoixkShxba9fuywjgsfgKwHZNCHyuYfVtvjjqfOHqdSWHMsG8XU0Z3I6Av98ZXi5vOR5uNQxDtVoBQzzhk+f63Sw+9juQenjKiz9Pj/oNsnQ4qYeNpZ0H1JYBBsWzVPPoZim2L5tElFOsRuOXFc6iVEkAbXSiVTCigjRAKmTaNE/G9nfNtbRsGwnjudBKW5Gk2ZtCtsJcb7N2+/5ebHv1JXROEkkFxih6IkSr57ufrnaQ2Ia93UP/4c5pt3Ar16dvfE509XpT/Hb62FX593852YHp9+dLWz3MfTfc686cQbmpAD+iGBvSAbmhAD+iGBvSAbmhAD+iGBvSAbuhjoDdKErYPmDSBttISWRvzhJI899m1tDShFRW5B6AnomBqSzXn3fWWANPchDbMMxF74segq3khf/h3X3g3b+Ek02V3aUFX+2QuD2l9e6vFH35VimjaQaPTr7mVHtW+XB6TAXRO5uVgRP8fNPdCM81WyCsp0dOeiBaDGY4o28GgqB00C7l8s5RhHx8iUFK4BW0dkdMpoyY493E4TJ5ydFUgCoFUL/RMQkViriXKGKgIS26pN2ht4a1Az7WkpZg5FuIGs8XBlrocp2uC59LNsv3QlO/2uH9DgwEINws7kmSdWWqZAE7jQRSMlGGPJULzgnv0EVqn1W9B6WP2CqcuuaJkZioOSN8BHVZHHoZtZIELXEL8cQ7JQrIiVXgPfXGYBCOeJKWGOmYEoANHpUBbuPKANrUFCy6aVWkJNdIPzYBzIArx4hBPQJucDj72HYVdduThtMXQpsjF4SVX0RFaJ9LqJLl0FTqatQgDPNdlowNaXyPtk5EKyPl2kzyuggdBytj96pGjKiTLFdqRugFt3kFzju+a/Sm0MnTOvP5IAzVlAeotxF6YLlYigaDAHfh8gpw8rhU6Q0U5pIdGKekMvd2ABqCCWcYMC9S5ACAxVS38diEaR1kqBwoGcImvrAAbUC7J2ny/eVtAgw1yZUjfgjZCZXE3lOUL9BxdrVIdNKEnKuIYX1egLZy4sphMBq0ggAB13bprOCu1zwsWCqORHmiXM8hSn9HCZ/aspdC000Nx1npZGVXFKl0AwmwvVuU5a4lcXgOqlLqy8ARUZnUcgnjXMdcjiI4ty7q4W9kWHjXx2oDul+rdiU/yR4C28SV9B5SzQJtr0nfoLNDlIOFNz9zTQKfi031TzwN9hwb0gG5oQA/oDxR9iq80ehI9PfQT6amhh4Y+k/4BYXA+w/0JM4sAAAAASUVORK5CYII=';
    const JAVDB_ITEM_SELECTOR = '.movie-list.v.cols-4.vcols-8 .item, .movie-list.v.cols-4.vcols-5 .item, .movie-list.h.cols-4.vcols-8 .item, .movie-list.h.cols-4.vcols-5 .item';
    const BTSOW_DOMAIN = 'btsow.motorcycles';
    const JAVDB_DOMAIN = 'javdb.com';
    const TORRENTKITTY_DOMAIN = 'www.torrentkitty.one';
    const MMTV_DOMAIN = '7mmtv.sx';
    const JAVLIB_DOMAIN = 's87n.com';

    // 115用户ID
    let jav_userID = GM_getValue('jav_user_id', 0);
    // icon图标
    let icon = GM_getResourceURL('icon');
    // 瀑布流状态：1：开启、0：关闭
    let waterfallScrollStatus = GM_getValue('scroll_status', 1);
    // 当前网页域名
    let domain = location.host;
    // 数据库
    let javDb;
    // 表
    let myMovie;

    /**
     * 对Date的扩展，将 Date 转化为指定格式的String
     * 月(M)、日(d)、小时(h)、分(m)、秒(s)、季度(q) 可以用 1-2 个占位符，/';
     * 年(y)可以用 1-4 个占位符，毫秒(S)只能用 1 个占位符(是 1-3 位的数字)
     * 例子：(new Date()).Format("yyyy-MM-dd hh:mm:ss.S") ==> 2006-07-02 08:09:04.423f
     * (new Date()).Format("yyyy-M-d h:m:s.S")      ==> 2006-7-2 8:9:4.18
     * @param {string} fmt 日期格式
     * @returns {void | string} 格式化后的日期字符串
     */
    Date.prototype.Format = function (fmt) { //author: meizz
        var o = {
            "M+": this.getMonth() + 1, //月份
            "d+": this.getDate(), //日
            "h+": this.getHours(), //小时
            "m+": this.getMinutes(), //分
            "s+": this.getSeconds(), //秒
            "q+": Math.floor((this.getMonth() + 3) / 3), //季度
            "S": this.getMilliseconds() //毫秒
        };
        if (/(y+)/.test(fmt))
            fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt))
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
    };

    /**
     * 多线程异步队列 依赖 jQuery 1.8+
     * @param {Number} n 正整数, 线程数量
     */
    function Queue(n) {
        n = parseInt(n, 10);
        return new Queue.prototype.init((n && n > 0) ? n : 1)
    }

    Queue.prototype = {
        init: function (n) {
            this.threads = [];
            this.taskList = [];
            while (n--) {
                this.threads.push(new this.Thread)
            }
        },
        /**
         * @param {Function} callback promise对象done时的回调函数，它的返回值必须是一个promise对象
         */
        push: function (callback) {
            if (typeof callback !== 'function') return;
            var index = this.indexOfIdle();
            if (index != -1) {
                this.threads[index].idle(callback);
                //try { console.log('Thread-' + (index+1) + ' accept the task!') } catch (e) {}
            } else {
                this.taskList.push(callback);
                for (var i = 0, l = this.threads.length; i < l; i++) {
                    ((thread, self, id) => {
                        thread.idle(() => {
                            if (self.taskList.length > 0) {
                                //try { console.log('Thread-' + (id+1) + ' accept the task!') } catch (e) {}
                                let promise = self.taskList.shift()(); // 正确的返回值应该是一个promise对象
                                return promise.promise ? promise : $.Deferred().resolve().promise();
                            } else {
                                return $.Deferred().resolve().promise();
                            }
                        })
                    })(this.threads[i], this, i);

                }
            }
        },
        indexOfIdle: function () {
            var threads = this.threads,
                thread = null,
                index = -1;
            for (var i = 0, l = threads.length; i < l; i++) {
                thread = threads[i];
                if (thread.promise.state() === 'resolved') {
                    index = i;
                    break;
                }
            }
            return index;
        },
        Thread: function () {
            this.promise = $.Deferred().resolve().promise();
            this.idle = (callback) => {
                this.promise = this.promise.then(callback)
            }
        }
    };
    Queue.prototype.init.prototype = Queue.prototype;

    /**
     * 公用类
     */
    class Common {
        static init() {
            // 是否新版本
            let isNewVersion = Common.compareVersions(GM_info.script.version, GM_getValue("javOldDriver_version", "0.0.1"));

            // 磁链访问地址初始化
            if (isNewVersion || GM_getValue('btsow_url', undefined) === undefined) {
                GM_setValue('btsow_url', BTSOW_DOMAIN);
            }
            if (isNewVersion || GM_getValue('btdig_url', undefined) === undefined) {
                GM_setValue('btdig_url', 'www.btdig.com');
            }
            if (isNewVersion || GM_getValue('nyaa_url', undefined) === undefined) {
                GM_setValue('nyaa_url', 'sukebei.nyaa.si');
            }
            if (isNewVersion || GM_getValue('torrentkitty_url', undefined) === undefined) {
                GM_setValue('torrentkitty_url', TORRENTKITTY_DOMAIN);
            }
            if (isNewVersion || GM_getValue('javdb_url', undefined) === undefined) {
                GM_setValue('javdb_url', JAVDB_DOMAIN);
            }
            if (isNewVersion || GM_getValue('javlib_url', undefined) === undefined) {
                GM_setValue('javlib_url', 'www.javlibrary.com');
            }
            if (isNewVersion || GM_getValue('javbus_url', undefined) === undefined) {
                GM_setValue('javbus_url', 'www.javbus.com');
            }
            if (isNewVersion || GM_getValue('avsox_url', undefined) === undefined) {
                GM_setValue('avsox_url', 'avsox.click');
            }
            GM_setValue("javOldDriver_version", GM_info.script.version);

            GM_registerMenuCommand('设置', () => { Common.openSystemConfig() });
            GM_registerMenuCommand('清除115片库缓存', () => { Common.clear115Cache(); alert('115片库缓存已清除，刷新页面后重新查询'); });
        }

        static openSystemConfig(site = /bus/i.test(location.hostname) ? 'javbus' : 'javdb') {
            let scroll_true = '';
            if (GM_getValue('scroll_status', 1) !== 0) {
                GM_setValue('scroll_status', 1);
                scroll_true = "checked";
            }

            let dom = `<div class="sky-settings-grid" style="min-height:0;">
                       
                       <label class="tm-setting"><span class="sky-label">javbus网址</span><input type="text" id="javbus_url" class="tm-text" value="${GM_getValue('javbus_url')}"></label>
                       <div class="tm-setting" id="theme_circles" style="justify-content:flex-start;gap:10px;">
                         <span class="sky-label">主题背景</span>
                         <span class="theme-off" title="不启用" style="width:28px;height:28px;min-width:28px;flex:0 0 28px;border-radius:50%;cursor:pointer;display:inline-block;border:3px solid ${GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? '#ddd' : '#333'};box-sizing:border-box;background:linear-gradient(to top right,transparent calc(50% - 1.5px),#e11d48 calc(50% - 1.5px),#e11d48 calc(50% + 1.5px),transparent calc(50% + 1.5px)),#fff;"></span>
                         ${[['原生颜色','#2F80ED'],['JavDB','#EE008C'],['bilibili','#FF6699'],['pornhub','#FF9000']].map(([n,c]) => `<span class="theme-circle" data-color="${c}" title="${n} ${c}" style="width:28px;height:28px;min-width:28px;flex:0 0 28px;border-radius:50%;background:${c};cursor:pointer;display:inline-block;border:3px solid ${GM_getValue('search_theme_color','').toUpperCase()===c?'#333':'#ddd'};box-sizing:border-box;"></span>`).join('')}
                         <span class="sky-color-dot" id="theme_custom_dot" title="自定义颜色" style="background:conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);overflow:hidden;position:relative;"><input type="color" id="search_theme_custom" value="#FFFFFF" style="position:absolute;inset:-10px;width:60px;height:60px;opacity:0;cursor:pointer;"></span>
                                                </div>
                       <div class="tm-setting" style="justify-content:flex-start;gap:10px;">
                         <span class="sky-label">主题文字</span>
                         ${[['白色','#FFFFFF'],['黑色','#000000']].map(([n,c]) => `<span class="text-circle" data-color="${c}" title="${n}" style="width:28px;height:28px;min-width:28px;flex:0 0 28px;border-radius:50%;background:${c};cursor:pointer;display:inline-block;border:3px solid ${GM_getValue('theme_text_color','#FFFFFF')===c?'#90EE90':'#ddd'};box-sizing:border-box;"></span>`).join('')}
                       </div>
                       <label class="tm-setting"><span class="sky-label">瀑布流文字</span><span class="sky-color-dot" style="background:${GM_getValue('flow_color','#3273dc')};overflow:hidden;position:relative;"><input type="color" id="flow_color" value="${GM_getValue('flow_color','#3273dc')}" style="position:absolute;inset:-10px;width:60px;height:60px;opacity:0;cursor:pointer;"></span></label>
                       <label class="tm-setting"><span class="sky-label">已点影片文字</span><span class="sky-color-dot" style="background:${GM_getValue('flow_visited','#8a8a8a')};overflow:hidden;position:relative;"><input type="color" id="flow_visited" value="${GM_getValue('flow_visited','#8a8a8a')}" style="position:absolute;inset:-10px;width:60px;height:60px;opacity:0;cursor:pointer;"></span></label>
                    <label class="tm-setting"><span class="sky-label">javdb网址</span><input type="text" id="javdb_url" class="tm-text" value="${GM_getValue('javdb_url')}"></label>
                       <label class="tm-setting"><span class="sky-label">全局字体</span><select id="flow_font" class="tm-text">${['默认','微软雅黑','苹方-简','MiSans','思源黑体','宋体'].map(f=>`<option value="${f}" ${GM_getValue('flow_font','默认')===f?'selected':''}>${f}</option>`).join('')}</select></label>
                       <label class="tm-setting"><span class="sky-label">瀑布流字号</span><input type="number" id="flow_size" class="tm-text" min="10" max="24" value="${GM_getValue('flow_size',14)}"></label>
                       <label class="tm-setting"><span class="sky-label">JavDB简洁模式</span><input type="checkbox" id="db_simple" ${GM_getValue('db_simple',0) ? 'checked' : ''} class="tm-checkbox"></label>
                       <label class="tm-setting"><span class="sky-label">JavBus简洁模式</span><input type="checkbox" id="bus_simple" ${GM_getValue('bus_simple',0) ? 'checked' : ''} class="tm-checkbox"></label>
                    </div>`;
            let $dom = $(dom);
            (() => { let grid = $dom[0]; let colorRows = [...grid.querySelectorAll('#theme_circles,.text-circle,#flow_color,#flow_visited,#flow_font,#flow_size')].map(e => e.closest('label,div.tm-setting')).filter((v,i,a)=>v&&a.indexOf(v)===i); let divider = document.createElement('div'); divider.style.cssText = 'border-top:1px solid #ddd;margin:12px 0 4px;'; let heads = [...grid.querySelectorAll('div.tm-setting')].filter(e => e.textContent.trim() === '样式设置');   heads.forEach(h => h.remove()); colorRows.forEach(r => { r.classList.add('sky-color-row'); grid.appendChild(r); }); let div2 = document.createElement('div'); div2.className='sky-color-row'; div2.style.cssText='border-top:1px solid #ddd;margin:12px 0 4px;'; grid.appendChild(div2); ['javdb_url','db_simple','javbus_url','bus_simple'].forEach(id=>{let e=grid.querySelector('#'+id); if(e){let r=e.closest('label,div.tm-setting'); r.classList.remove('sky-javdb-row','sky-javbus-row'); r.classList.add('sky-color-row'); grid.appendChild(r);}}); let spacer = document.createElement('div'); spacer.className = 'tm-setting sky-javbus-row'; spacer.style.height = '0px'; grid.appendChild(spacer); })();
            $dom.find('#javdb_url,#db_simple').closest('label,div').addClass('sky-javdb-row');
            $dom.find('#javbus_url').closest('label').addClass('sky-javbus-row');
            let themeEnabled = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? 1 : 0;
            let selectedTheme = GM_getValue('search_theme_color', '') || '#2F80ED';
            let selectedText = GM_getValue('theme_text_color', '#FFFFFF');
            let $tabs = $('<div style="display:flex;gap:8px;margin-bottom:2px;justify-content:center;"></div>');
            let showSite = (which) => {
                site = which;
                $dom.find('.sky-javdb-row').each((i, el) => el.style.setProperty('display', 'flex', 'important'));
                $dom.find('.sky-javbus-row').each((i, el) => el.style.setProperty('display', 'flex', 'important'));
                $dom.find('.sky-color-row').each((i, el) => el.style.setProperty('display', 'flex', 'important'));
                $tabs.children().css({background:'#eee',color:'#333'});
                $tabs.find('[data-site="' + which + '"]').css({background:selectedTheme,color:selectedText});
                let $tt = $('.swal2-title'); if ($tt.length) { $tt[0].style.setProperty('background',selectedTheme,'important'); $tt[0].style.setProperty('color',selectedText,'important'); } let $cf = $('.swal2-confirm'); if ($cf.length) { $cf[0].style.setProperty('background',selectedTheme,'important'); $cf[0].style.setProperty('color',selectedText,'important'); $cf[0].style.setProperty('border','none','important'); $cf[0].style.setProperty('box-shadow','none','important'); }
            };
            ['color','javdb','javbus'].forEach((which) => {
                let $b = $('<button type="button"></button>').text(which === 'javdb' ? 'JavDB设置' : which === 'javbus' ? 'JavBus设置' : '样式设置').attr('data-site', which);
                $b.css({flex:1,padding:'6px',whiteSpace:'nowrap',height:'40px',border:'none',borderRadius:'6px',cursor:'pointer'});
                $b.on('click', () => showSite(which));
                $tabs.append($b);
            });
            $tabs.hide(); $dom.prepend($tabs);
            showSite(site);
            $dom.find('.theme-circle').on('click', function () {
                selectedTheme = $(this).data('color');
                themeEnabled = 1;
                $dom.find('.theme-off').css('border-color', '#ddd');
                $dom.find('.theme-circle').css('border-color', '#ddd');
                $(this).css('border-color', '#333');
                showSite(site);
            });
            $dom.find('.text-circle').on('click', function () {
                selectedText = $(this).data('color');
                $dom.find('.text-circle').css('border-color', '#ddd');
                $(this).css('border-color', '#90EE90');
                showSite(site);
            });
            $dom.find('#search_theme_custom').on('input', function () {
                selectedTheme = this.value.toUpperCase();
                themeEnabled = 1;
                $dom.find('.theme-off').css('border-color', '#ddd');
                $dom.find('#theme_custom_dot').css('background', selectedTheme);
                $dom.find('.theme-circle').css('border-color', '#ddd');
                showSite(site);
            });
            $dom.find('.theme-off').on('click', function () {
                themeEnabled = 0;
                $dom.find('.theme-circle').css('border-color', '#ddd');
                $(this).css('border-color', '#333');
            });
            $dom.on('input', '.sky-color-dot input[type=color]', function () {
                $(this).closest('.sky-color-dot').css('background', this.value);
            });
            GM_addStyle('.swal2-confirm{color:' + selectedText + '!important;border:none!important;box-shadow:none!important;}.swal2-popup{overflow:hidden!important;}.swal2-content{margin-top:14px!important;}.swal2-header{padding:0!important;align-items:stretch!important;margin:-17.5px -17.5px 0!important;}.swal2-title{margin:0!important;background:' + selectedTheme + '!important;color:' + selectedText + '!important;display:block!important;align-self:stretch!important;width:auto!important;text-align:center!important;box-sizing:border-box!important;padding:14px!important;border-radius:0!important;justify-content:center!important;}');
            Swal.fire({
                title: '脚本设置',
                html: $dom[0],
                confirmButtonText: '保存',
                confirmButtonColor: selectedTheme,
                didOpen: () => { $('.swal2-confirm').css({background:selectedTheme,color:selectedText}); $('.swal2-title').css({background:selectedTheme,color:selectedText,width:'100%',boxSizing:'border-box',padding:'10px',borderRadius:'6px'}); },
                width: 430
            }).then((result) => {
                if (result.value) {
                    GM_setValue('scroll_status', 1);
                    if ($('#javdb_url').length) GM_setValue('javdb_url', $('#javdb_url').val());
                    if ($('#javbus_url').length) GM_setValue('javbus_url', $('#javbus_url').val());
                    GM_setValue('theme_enabled', themeEnabled);
                    GM_setValue('search_theme_color', selectedTheme);
                    GM_setValue('theme_text_color', selectedText);
                    if ($('#flow_font').length) GM_setValue('flow_font', $('#flow_font').val());
                    if ($('#flow_size').length) GM_setValue('flow_size', $('#flow_size').val());
                    if ($('#db_simple').length) GM_setValue('db_simple', $('#db_simple')[0].checked ? 1 : 0); if ($('#bus_simple').length) GM_setValue('bus_simple', $('#bus_simple')[0].checked ? 1 : 0);
                    if ($('#flow_color').length) GM_setValue('flow_color', $('#flow_color').val());
                    if ($('#flow_visited').length) GM_setValue('flow_visited', $('#flow_visited').val());
                    if ($('#bus_font').length) GM_setValue('bus_font', $('#bus_font').val());
                    if ($('#bus_size').length) GM_setValue('bus_size', $('#bus_size').val());
                    if ($('#bus_color').length) GM_setValue('bus_color', $('#bus_color').val());
                    if ($('#bus_visited').length) GM_setValue('bus_visited', $('#bus_visited').val());
                    history.go(0);
                }
            })
        }
        /**
         * 版本号比较方法
         * 传入两个字符串，当前版本号：curV；比较版本号：reqV
         * @param {string} curV 当前版本号
         * @param {string} reqV 比较版本号
         * @returns {boolean} 调用方法举例：compare("3.1.10","3.1.9")，将返回true
         */
        static compareVersions(curV, reqV) {
            if (curV && reqV) {
                //将两个版本号拆成数字
                var arr1 = curV.split('.'),
                    arr2 = reqV.split('.');
                var minLength = Math.min(arr1.length, arr2.length),
                    position = 0,
                    diff = 0;
                //依次比较版本号每一位大小，当对比得出结果后跳出循环（后文有简单介绍）
                while (position < minLength && ((diff = parseInt(arr1[position]) - parseInt(arr2[position])) == 0)) {
                    position++;
                }
                diff = (diff != 0) ? diff : (arr1.length - arr2.length);
                //若curV大于reqV，则返回true
                return diff > 0;
            } else {
                //输入为空
                console.log("版本号不能为空");
                return false;
            }
        }
        /**
         * 设置cookie
         * @param {string} cname  名字
         * @param {string} cvalue 值
         */
        static setCookie(cname, cvalue) {
            let d = new Date();
            d.setTime(d.getTime() + (30 * 24 * 60 * 60 * 1000));
            let expires = "expires=" + d.toUTCString();
            document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
        }
        /**
         * html文本转换为Document对象 https://jsperf.com/domparser-vs-createelement-innerhtml/3
         * @param {string} text
         * @returns {Document}
         */
        static parsetext(text) {
            try {
                let doc = document.implementation.createHTMLDocument('');
                doc.documentElement.innerHTML = text;
                return doc;
            } catch (e) {
                alert('parse error');
            }
        }

        /**
         * 判断日期是否最近X个月份的日期
         * @param {String} DateStr 日期
         * @param {Number} MonthNum 月数(X)
         * @returns {boolean}
         */
        static isLastXMonth(DateStr, MonthNum) {
            let now = new Date(); //当前日期
            let compDate = new Date(DateStr);
            let m2 = now.getFullYear() * 12 + now.getMonth();
            let m1 = compDate.getFullYear() * 12 + compDate.getMonth();
            if ((m2 - m1) < MonthNum) {
                return true;
            }
            return false;
        }

        /**
         * 方法: 通用chrome通知
         * @param {string} title
         * @param {string} body
         * @param {string} icon
         * @param {string} click_url
         */
        static notifiy(title, body, icon, click_url) {
            var notificationDetails = {
                text: body,
                title: title,
                timeout: 3000,
                image: icon,
                onclick: () => {
                    window.open(click_url);
                }
            };
            GM_notification(notificationDetails);
        }

        /**
         * 发起网络请求
         * @param {string} url 对象参数
         * @param {string} referrer
         * @param {number} timeoutInt 超时毫秒数
         * @returns {Promise}
         */
        static request(url, referrerStr, timeoutInt) {
            return new Promise((resolve, reject) => {
                console.log(`发起网址请求：${url}`);
                GM_xmlhttpRequest({
                    url,
                    method: 'GET',
                    headers: {
                        "Cache-Control": "no-cache",
                        referrer: referrerStr
                    },
                    timeout: timeoutInt > 0 ? timeoutInt : 20000,
                    onload: response => { //console.log(url + " reqTime:" + (new Date() - time1));
                        response.loadstuts = true;
                        resolve(response);
                    },
                    onabort: response => {
                        console.log(url + " abort");
                        response.loadstuts = false;
                        resolve(response);
                    },
                    onerror: response => {
                        console.log(url + " error");
                        console.log(response);
                        response.loadstuts = false;
                        resolve(response);
                    },
                    ontimeout: response => {
                        console.log(`${url} ${timeoutInt > 0 ? timeoutInt : 20000}ms timeout`);
                        response.loadstuts = false;
                        response.finalUrl = url;
                        resolve(response);
                    },
                });
            });
        }

        /**
         * 发起网络请求
         * @param {*} details 对象参数
         * @returns {Promise}
         */
        static requestGM_XHR(details) {
            return new Promise((resolve, reject) => {
                console.log(`发起网址请求：${details.url}`);
                let req = GM_xmlhttpRequest({
                    method: details.method ? details.method : "GET",
                    url: details.url,
                    headers: details.headers,
                    timeout: details.timeout > 0 ? details.timeout : 20000,
                    onprogress: rsp => {
                        if (details.onprogress && details.onprogress(rsp)) {
                            resolve(rsp);
                            req.abort();
                        }
                    },
                    onload: rsp => resolve(rsp),
                    onerror: rsp => {
                        console.log(`${details.url} : error`);
                        reject(`error`);
                    },
                    ontimeout: rsp => {
                        console.log(`${details.url} ${details.timeout > 0 ? details.timeout : 20000}ms timeout`);
                        reject(`timeout`);
                    }
                });
            });
        }

        /**
         * 获取带-的番号
         * @param {String} avid 番号如:ABP888
         * @returns {String}  带-的番号
         */
        static getAvCode(avid) {
            //debugger;
            // 带-的番号不处理，除了-0 如：DSVR-01167
            if (avid.match(/-[^0]/g)) return avid;
            // 999999_001,999999-001 不处理
            if (avid.match(/^[0-9-_]+$/g)) return avid;
            // crazyasia99999,sm999,video_999,BrazzersExxtra.99.99.99 不处理
            if (avid.match(/^(crazyasia|sm|video_|BrazzersExxtra)+/gi)) return avid;
            //去除开头的FC2
            avid = avid.replace(/\b(FC2+)/gi, "");
            let letter = avid.match(/[a-z|A-Z]+/gi);
            let num = avid.match(/\d+$/gi)[0];
            if (num.length > 3) {
                num = num.replace(/\b(0+)/gi, ""); //去除开头的0
                if (num.length < 3) {
                    num = (Array(3).join(0) + num).slice(-3);
                }
            }
            return letter.toString().replace(/,/g, "-") + "-" + num;
        }
        /**
         * 通过图片或视频url解析出DmmId
         * @param {String} url 带DmmId的图片或视频url
         * @returns {String}  DmmId的番号
         */
        static getDmmId(url) {
            //let url = "https://pics.dmm.co.jp/digital/video/1mtall028/1mtall028-2.jpg";
            let array = url.split("/");
            let dmmId = array[array.length - 2];
            //结尾数字串
            let num = dmmId.match(/\d+$/gi);
            //前缀
            let prefix = dmmId.replace(num, "");

            if (num) {
                //非00开头的数字同时字符数小于5的，添加00开头
                if (!num[0].match(/^00/) && num[0].length < 5) {
                    num = '00' + num;
                }
                return prefix + num;
            } else {
                return null;
            }
        }
        /**
         * 根据avid转成dmmId即cid
         * @param {string} avid 番号
         * @returns {string}  dmmId dmm的cid番号
         */
        static avIdToDmmId(avid) {
            // todo:待优化
            return avid;
        }
        /**
         * 获取查询onejav的url
         * @param {string} avid 番号
         * @returns {string}  返回符合onejav查询番号参数的url
         */
        static getOneJavSearchUrl(avid) {
            //FC2-PPV-9999999 => 9999999 , ABP-999 => ABP999
            avid = avid.replace(/-|FC2|PPV/g, "");
            return "https://onejav.com/search/" + avid;
        }
        /**
         * 获取查询blogjav的番号处理过后的查询字符
         * @param {string} avid 番号
         * @returns {string}  返回番号处理过后的查询字符
         */
        static getBlogJavSearchVal(avid) {
            //FC2-PPV-9999999 => FC2+PPV+9999999 , HEYZO-9999 => HEYZO+9999
            let cd = avid.replace(/-/g, "+");
            // 不含空格的情况,同时只含有字母与数字
            if (!(/\s+/g).test(cd) && (/^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]+$/g).test(cd)) {
                // ABP999 => ABP+999
                // 取结尾数字
                let num = cd.match(/\d+$/gi);
                //前缀
                let prefix = cd.replace(num, "");
                cd = prefix + "+" + num;
            }
            return cd;
        }
        /**
         * 获取查询jav321的url
         * @param {string} avid 番号
         * @returns {Promise}  返回符合Jav321查询番号参数的url
         */
        static getJav321SearchUrl(avid) {
            // 测试 todo
            return new Promise((resolve, reject) => {
                GM_xmlhttpRequest({
                    method: "POST",
                    url: 'https://www.jav321.com/search',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    data: "sn=" + avid,
                    timeout: 20000,
                    onload: (r) => resolve(r.finalUrl),
                    onerror: (r) => reject(`查找jav321的 ${avid} 出错了`),
                    ontimeout: (r) => reject(`查找jav321的 ${avid} 超时了`)
                });
            });
        }
        /**
         * 获取查询javstore的url
         * @param {string} avid 番号
         * @returns {Promise}  返回符合JavStore查询番号参数的url
         */
        static getJavStoreSearchUrl(avid) {
            let promise1 = Common.request(`https://javstore.net/search/${avid}.html`);
            return promise1.then((result) => {
                if (!result.loadstuts) return;
                let doc = Common.parsetext(result.responseText);
                // 查找包含avid番号的a标签数组
                let a_array = $(doc).find(`.news_1n li h3 span a`);
                let a = a_array[0];
                //如果找到全高清大图优先获取全高清的
                for (let i = 0; i < a_array.length; i++) {
                    // 筛选匹配的番号数据  FC2-PPV-9999999 => 正则/FC2.*PPV.*9999999/gi
                    let reg = RegExp(avid.replace(/-/g, ".*"), "gi");
                    if (a_array[i].title.search(reg) > 0) {
                        if (!a) a = a_array[i];
                        let search_idx = a_array[i].title.search(/Uncensored|FHD|4K|Mosaic/i);
                        // 是否更新的链接
                        if ( parseInt(a_array[i].href.match(/\d+/)[0]) > parseInt(a.href.match(/\d+/)[0]) && search_idx >= 0) {
                            a = a_array[i];
                        }
                    }
                }

                return a ? `https://javstore.net${a.pathname}` : null;
            });
        }
        /**
         * jav321链接加入鼠标点击打开页面事件
         * @param {jQuery} $ele 链接元素
         * @param {String} avid 番号
         * @returns {jQuery} 链接元素
         */
        static jav321LinkMousedown($ele, avid) {
            $ele.mousedown((e) => {
                //鼠标左键 0  鼠标中键滚轮 1
                if (e.button < 2) {
                    Common.getJav321SearchUrl(avid).then((url) => {
                        if (url && !(/https:\/\/www.jav321.com\/search/).test(url)) {
                            GM_openInTab(url, { active: !e.button, insert: true, setParent: true });
                        } else {
                            Common.notifiy(`Jav321查无此番号: ${avid}`, '换个JAV站点查找试试吧!', icon, "");
                        }
                    }).catch((errMsg) => Common.notifiy(errMsg));
                }
            });
            return $ele;
        }
        /**
         * javstore链接加入鼠标点击打开页面事件
         * @param {jQuery} $ele 链接元素
         * @param {String} avid 番号
         * @returns {jQuery} 链接元素
         */
        static javstoreLinkMousedown($ele, avid) {
            $ele.mousedown((e) => {
                //鼠标左键 0  鼠标中键滚轮 1
                if (e.button < 2) {
                    //FC2-PPV-9999999 => FC2+PPV+9999999 , HEYZO-9999 => HEYZO+9999
                    avid = avid.replace(/-/g, "+");
                    Common.getJavStoreSearchUrl(avid).then((url) => {
                        if (url) {
                            GM_setValue(url, avid);
                            GM_openInTab(url, { active: !e.button, insert: true, setParent: true });
                        } else {
                            Common.notifiy(`JavStore查无此番号: ${avid}`, '换个JAV站点查找试试吧!', icon, "");
                        }
                    });
                }
            });
            return $ele;
        }
        /**
         * 加入AV预览内容图使用的CSS
         */
        static addAvImgCSS() {
            GM_addStyle(`
                    .min {max-height: 535px;height:auto;cursor: pointer;} /*Common.addAvImg使用*/
                    .max {min-width: 1520px;} /*Common.addAvImg使用*/
                `);
        }
        /**
         * 加入AV预览内容图
         * @param {string} avid av唯一码
         * @param {function} func 函数
         * @param {boolean} isZoom 是否放大,默认true
         */
        static addAvImg(avid, func, isZoom) {
            let p = Common.getBigPreviewImgUrlFromBlogjav(avid);
            let p2 = Common.getBigPreviewImgUrlFromJavStore(avid);
            p.then(imgUrl => {

                if (!imgUrl || imgUrl === null) {
                    addJavArchiveImg.call(this);
                    return;
                }

                Common.requestGM_XHR({
                    method: 'HEAD',
                    url: imgUrl,
                    headers: { 'referrer': imgUrl.replace(/^(https?:\/\/[^\/#&]+).*$/, '$1') },
                    timeout: 5000
                }).then(result => {
                    if (result.status == 200 && (imgUrl.replace(/^https?:\/\//, '') == result.finalUrl.replace(/^https?:\/\//, '') || result.finalUrl.search(/removed.png/i) < 0)) {
                        GM_deleteValue(`temp_img_url_${avid}`);
                        addImg(imgUrl, func, isZoom);
                        Promise.resolve();
                    } else {
                        return Promise.reject("error");
                    }
                }).catch(msg => {
                    console.log("blogjav获取的图片地址已经被移除或加载失败" + msg);
                    addJavArchiveImg.call(this);
                });

                function addJavArchiveImg() {
                    p2.then(url => {
                        imgUrl = GM_getValue(`temp_img_url_${avid}`, "");
                        if (imgUrl === "") {
                            console.log(`${avid} 没有找到预览图`);
                            addImg(EMPTY_IMAGE_DATA, func, false);
                        } else {
                            GM_deleteValue(`temp_img_url_${avid}`);
                            addImg(imgUrl, func, isZoom);
                        }
                    });
                }

                function addImg(targetImgUrl, func, isZoom) {
                    console.log("显示的图片地址:" + targetImgUrl);
                    //创建img元素,加载目标图片地址
                    //创建新img元素
                    let className = "max";
                    if (isZoom != undefined && !isZoom) {
                        className = "min";
                    }
                    let $img = $(`<img id="javRealImg" title="点击可放大缩小 (图片正常时)" class="${className}"></img>`);
                    $img.attr("src", targetImgUrl);
                    $img.attr("style", "float: left;cursor: pointer;");
                    $img.click(function () {
                        if ($(this).hasClass('max')) {
                            $(this).attr("class", 'min');
                            this.parentElement.parentElement.scrollIntoView();
                        }
                        else {
                            $(this).attr("class", 'max');
                        }
                    });
                    //将新img元素插入指定位置
                    func($img);
                }
            });
        }
        /**
         * 根据番号从blogjav获取大预览图Url
         * @param {string} avid av唯一码
         * @returns {Promise} 大预览图Url地址
         */
        static getBigPreviewImgUrlFromBlogjav(avid) {
            // oneJav 取消获取blogjav预览图
            if ((/(OneJAV)/g).test(document.title)) {
                return Promise.resolve(null);
            }
            //请求搜索blogjav.net的番号
            return Common.searchBing(Common.getBlogJavSearchVal(avid),"blogjav.net","&mkt=zh-TW")
            // .then(a => {
            //     if (a) {
            //         return Promise.resolve(a);
            //     } else {
            //         return Common.request(`https://blogjav.net/?s=${Common.getBlogJavSearchVal(avid)}`, "", 15000).then((result) => {
            //             if (!result.loadstuts) {
            //                 console.log("从blogjav查找番号出错");
            //                 return null;
            //             }
            //             var doc = Common.parsetext(result.responseText);
            //             let a_array = $(doc).find(".entry-title a");
            //             let a = null;
            //             console.log("avid:" + avid);
            //             //如果找到全高清大图优先获取全高清的
            //             for (let i = 0; i < a_array.length; i++) {
            //                 if (i == 5) break;
            //                 // 筛选匹配的番号数据  mium-999 => 正则/mium.*999/gi
            //                 let reg = RegExp(avid.replace(/-/g, ".*"), "gi");
            //                 if (a_array[i].innerHTML.search(reg) > 0) {
            //                     if (!a) a = a_array[i];
            //                     var fhd_idx = a_array[i].innerHTML.search(/FHD/i);
            //                     if (fhd_idx > 0) {
            //                         a = a_array[i];
            //                         break;
            //                     }
            //                 }
            //             };
            //             return Promise.resolve(a);
            //         });
            //     }
            //})
            .then(url => {
                let targetImgUrl = "";
                if (url.length > 0) {
                    //请求调用内页详情的访问地址
                    return Common.request(url, "https://pixhost.to/", 15000).then((result) => {
                        if (!result.loadstuts) return null;
                        let doc = Common.parsetext(result.responseText);
                        let img_array = $(doc).find('.entry-content a img[data-lazy-src*="imagetwist."],.entry-content a img[data-lazy-src*="pixhost."],.entry-content a img[data-src*="pixhost."]');

                        //如果找到内容大图
                        if (img_array.length > 0) {
                            //debugger;
                            var new_img_src = $(img_array[img_array.length - 1]).data('src')//.data('lazySrc');
                            targetImgUrl = new_img_src.replace('thumbs', 'images').replace('//t', '//img').replace(/[\?*\"*]/, '').replace('/th/', '/i/');
                            if (/imagetwist/gi.test(targetImgUrl)) targetImgUrl = targetImgUrl.replace('.jpg', '.jpeg');
                            console.log("blogjav获取的图片地址:" + targetImgUrl);
                            if (targetImgUrl.length === 0) {
                                return null;
                            } else {
                                return targetImgUrl;
                            }
                        } else {
                            return null;
                        }
                    });
                } else {
                    return Promise.resolve(null);
                }
            });
        }
        /**
         * 根据番号从JavStore获取大预览图Url，并且缓存到GM中
         * @param {string} avid av唯一码
         */
        static getBigPreviewImgUrlFromJavStore(avid) {
            //异步请求搜索JavStore的番号
            GM_setValue(`temp_img_url_${avid}`, "");
            return Common.searchBing(avid,"javstore.net","&mkt=ja-JP").then(javUrl => {
                if (javUrl.length > 0) {
                    //异步请求调用内页详情的访问地址
                    return Common.request(javUrl, "http://pixhost.to/").then((result) => {
                        if (!result.loadstuts) return;
                        let doc = Common.parsetext(result.responseText);
                        let img_array = $(doc).find('.news a font[size*="+1"],.news a img[alt*=".th"]');
                        if (img_array.length > 0) {
                            let imgUrl = img_array[img_array.length - 1].parentElement.href;
                            if(img_array[0].tagName === 'IMG'){
                                imgUrl = img_array[img_array.length - 1].src;
                                imgUrl = imgUrl ? imgUrl : img_array[0].dataset.src;
                                imgUrl = imgUrl.replace('pixhost.org', 'pixhost.to').replace('.th', '')
                                    .replace('thumbs', 'images').replace('//t', '//img').replace(/[\?*\"*]/, '');
                            }

                            return Common.requestGM_XHR({
                                method: 'HEAD',
                                url: imgUrl,
                                headers: { 'referrer': imgUrl.replace(/^(https?:\/\/[^\/#&]+).*$/, '$1') },
                                timeout: 5000
                            }).then(result => {
                                if (result.status == 200 && (imgUrl.replace(/^https?:\/\//, '') == result.finalUrl.replace(/^https?:\/\//, '') || result.finalUrl.search(/removed.png/i) < 0)) {
                                    console.log("javstore获取的图片地址:" + imgUrl);
                                    GM_setValue(`temp_img_url_${avid}`, imgUrl);
                                    return Promise.resolve(imgUrl);
                                } else {
                                    console.log("javstore获取的图片地址已经被移除或加载失败");
                                    return Promise.resolve();
                                }
                            });
                        }
                    });
                } else {
                    return Promise.resolve();
                }
            });
        }
        /**
         *
         * @param {string} key
         * @param {string} site
         * @returns {Promise}  Promise内实现异步返回参数url
         */
        static searchBing(key,site,other) {
            return Common.request(`https://www.bing.com/search?q=site:${site}+${key}${other}`, "", 3000).then((result) => {
                if (!result.loadstuts) {
                    console.log(`从bing查找${site}番号出错`);
                    return Promise.resolve("");
                }
                var doc = Common.parsetext(result.responseText);
                let a_array = $(doc).find("#b_results .b_algo h2 a"); //$(doc).find("#rso span a");google
                let url = "",b = true;
                //如果找到全高清大图优先获取全高清的
                for (let i = 0; i < a_array.length; i++) {
                    if (i == 5)
                        break;
                    // 筛选匹配的番号数据  mium-999 => 正则/mium.*999/gi
                    let reg = RegExp(key.replace(/\+/g, ".*").replace(/-/g, ".*"), "gi");
                    if (a_array[i].innerHTML.search(reg) >= 0) {
                        if (url.length == 0) url = a_array[i].href;
                        var search_idx = a_array[i].innerHTML.search(/Uncensored|FHD|4K|Mosaic/i);
                        // 是否更新的链接，针对javstore
                        if((/(javstore)/g).test(site) && parseInt(a_array[i].href.match(/\d+/)[0]) < parseInt(url.match(/\d+/)[0])) b = false ;
                        if ( b && search_idx >= 0) {
                            url = a_array[i].href;
                        }
                    }
                };
                return new Promise(resolve => { resolve(url)});
            });
        }

        /**
         * 获取Dmm对应番号的数据
         * @param {string} dmmIdUrl DmmId网址
         * @returns {Promise}  Promise内实现异步返回参数dmmData
         */
        static getDmmData(dmmIdUrl) {
            if (!dmmIdUrl) return Promise.resolve(null);
            //异步请求dmm的番号页面
            return Common.requestGM_XHR({
                url: dmmIdUrl,
                timeout: 15000,
                headers: {
                    "Accept-Language": "ja-JP", //突破dmm地区访问限制，部分作品限制日本ip访问，例如STARS-706
                    "cookie": "age_check_done=1;" //跳过18岁以上限制
                },
            }).then((result) => {
                var doc = Common.parsetext(result.responseText);
                let dmmData = {};
                dmmData.collect_num = $(doc).find(".tx-count span").text();
                dmmData.score = $(doc).find(".d-review__average strong").text();
                dmmData.user_num = $(doc).find(".d-review__evaluates strong").text();
                dmmData.url = dmmIdUrl;
                dmmData.finalUrl = result.finalUrl;
                return dmmData;
            }).catch(msg => {
                return {};
            });
        }
        /**
         * 获取JavDb对应番号的数据
         * @param {string} avid av编号
         * @returns {Promise}  Promise内实现异步返回参数javdbData
         */
        static getJavDbData(avid) {
            return new Promise((resolve, reject) => {
                let promise = Common.request("https://" + GM_getValue('javdb_url') + "/search?f=all&q=" + avid);
                promise.then((result) => {
                    if (!result.loadstuts) {
                        console.log("javdb获取番号数据出错");
                    }
                    let doc = Common.parsetext(result.responseText);
                    let a = $(doc).find(`.box .video-title:contains('${avid.toUpperCase()}')`);
                    if (a.length) {
                        let javdbData = {};
                        javdbData.score = $(a[0].parentElement).find('.score>span').text();
                        if(a[0].parentElement.href.indexOf("http") >= 0) {
                            javdbData.url = a[0].parentElement.href.replace(location.origin, 'https://' + [GM_getValue('javdb_url')]);
                        } else {
                            javdbData.url = 'https://' + [GM_getValue('javdb_url')] + a[0].parentElement.href;
                        }
                        resolve(javdbData);
                    } else {
                        reject("javdb没查找到此番号");
                    }
                });
            });
        }
        /**
         * 查询115网盘是否拥有番号
         * @param {string} javId 番号
         * @param {Function} callback 回调函数
         */
        // 115片库缓存：番号 -> {h:是否有片, u:在线播放地址, p:pickcode, t:记录时间}
        // 有片缓存30天，无片缓存1天（无片可能之后离线入库，不能缓存太久）。
        static cacheKey115(javId) {
            return String(javId || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        }
        static get115CacheMap() {
            try {
                return JSON.parse(GM_getValue("115_have_cache_v1", "{}")) || {};
            } catch (e) {
                return {};
            }
        }
        static save115Cache(javId, have, playUrl, pickcode) {
            let map = Common.get115CacheMap();
            map[Common.cacheKey115(javId)] = { h: have ? 1 : 0, u: playUrl || "", p: pickcode || "", t: Date.now() };
            let keys = Object.keys(map);
            if (keys.length > 3000) { // 只保留最近3000条，删最旧的
                keys.sort((a, b) => (map[a].t || 0) - (map[b].t || 0));
                keys.slice(0, keys.length - 3000).forEach(k => delete map[k]);
            }
            GM_setValue("115_have_cache_v1", JSON.stringify(map));
        }
        static clear115Cache(javId) {
            if (!javId) {
                GM_setValue("115_have_cache_v1", "{}");
                return;
            }
            let map = Common.get115CacheMap();
            delete map[Common.cacheKey115(javId)];
            GM_setValue("115_have_cache_v1", JSON.stringify(map));
        }
        static peek115Cache(javId) {
            // 只看本地缓存、不发请求；返回未过期的缓存记录或 null
            let cached = Common.get115CacheMap()[Common.cacheKey115(javId)];
            if (!cached) return null;
            let ttl = cached.h ? 30 * 24 * 3600 * 1000 : 24 * 3600 * 1000;
            return (Date.now() - (cached.t || 0) < ttl) ? cached : null;
        }
        static search115Data(javId, callback) {
            // 先查本地缓存，命中且未过期就不再请求115
            let cached = Common.get115CacheMap()[Common.cacheKey115(javId)];
            if (cached) {
                let ttl = cached.h ? 30 * 24 * 3600 * 1000 : 24 * 3600 * 1000;
                if (Date.now() - (cached.t || 0) < ttl) {
                    callback(!!cached.h, cached.u || null, cached.p || null);
                    return;
                }
            }
            //异步请求搜索115番号 //115查询
            let javId2 = javId.replace(/(-)/g, ""); //把番号-去除，例如ABC-123 =》 ABC123
            let javId3 = javId.replace(/(-)/g, "00"); //把番号-替换为00，例如CCVR-065 =》 CCVR00065
            let javId4 = javId.replace(/(-)/g, "-0"); //把番号-替换为-0，例如DSVR-584 =》 DSVR-0584
            let javId5 = javId.replace(/(-0)/g, "-"); //把番号-替换为-0，例如VRKM-01057 =》 VRKM-1057
            let javId6 = javId.replace(/(-)/g, "0"); //把番号-替换为0，例如VRKM-1192 =》 VRKM01192
            let javId_Key = javId.replace(/(-)/g, "+"); //把番号-替换为+，例如VRKM-1192 =》 VRKM+1192

            //保存查询关键词参数
            GM_setValue("115_search_var", `${javId}|${javId2}|${javId3}|${javId4}|${javId5}|${javId6}`);
            let promise1 = Common.request(`https://webapi.115.com/files/search?search_value=${javId_Key}&format=json&limit=100`,"",3000);
            promise1.then((result) => {
                if (result.loadstuts) {
                    try {
                        let resultJson = JSON.parse(result.responseText);
                        // 只有请求成功且返回正常结果时才写缓存；
                        // 未登录/超时/接口异常不缓存，避免把失败误记为无片。
                        if (resultJson && typeof resultJson.count !== "undefined") {
                            if (resultJson.count > 0 && Array.isArray(resultJson.data)) {
                                let reg = new RegExp(GM_getValue("115_search_var"), "gi");
                                for (let i = 0; i < resultJson.data.length; i++) {
                                    let row = resultJson.data[i];
                                    if (row.play_long && (row.n.search(reg) >= 0)) { //iv vdi ico play_long
                                        let playUrl = `https://v.anxia.com/?pickcode=${row.pc}`;
                                        Common.save115Cache(javId, true, playUrl, row.pc);
                                        callback(true, playUrl, row.pc);
                                        return;
                                    }
                                }
                            }
                            Common.save115Cache(javId, false, null, null);
                            callback(false, null, null);
                            return;
                        }
                    } catch (e) {
                        console.log("115查询结果解析失败，不写缓存", e);
                    }
                }
                callback(false, null, null);
            });
        }
        /**
         * 查询夸克网盘是否拥有番号
         * @param {string} javId 番号
         * @returns {Promise}  Promise内返回参数resultData
         */
        static searchQuarkData(javId) {
            //异步请求搜索夸克番号
            let javId2 = javId.replace(/(-)/g, " "); //把番号-去除，例如ABC-123 =》 ABC 123
            let javId3 = javId.replace(/(-)/g, "00"); //把番号-替换为00，例如CCVR-065 =》 CCVR00065
            let javId4 = javId.replace(/(-)/g, "-0"); //把番号-替换为-0，例如DSVR-584 =》 DSVR-0584
            //保存查询关键词参数
            GM_setValue("quark_search_var", `${javId}|${javId2}|${javId3}|${javId4}`);
            let p1 = Common.request(`https://drive.quark.cn/1/clouddrive/file/search?pr=ucpro&fr=pc&q=${javId2}&_page=1&_size=50&_fetch_total=1&_sort=file_type:desc,updated_at:desc&_is_hl=1`,"",3000);
            return p1.then((result) => {
                if(result.loadstuts){
                    let resultJson = JSON.parse(result.responseText);
                    if (resultJson.status == 200 && resultJson.metadata._count > 0) {
                        let reg = new RegExp(GM_getValue("quark_search_var"), "gi");
                        for (let i = 0; i < resultJson.data.list.length; i++) {
                            let row = resultJson.data.list[i];
                            if (row.duration && (row.file_name.search(reg) >= 0)) { //时长、文件名判断
                                return Promise.resolve({
                                    isHave: true,
                                    playUrl: `https://pan.quark.cn/list#/video/${row.fid}`,
                                    pickcode: row.fid
                                });
                            }
                        }
                    }
                }
                return Promise.resolve({ isHave: false });
            });
        }
        /**
         * 查找番号是否存在于缓存
         * @param {string} javId 番号
         * @returns {boolean}
         */
        static browseJavidHasCache(javId) {
            return GM_getValue("myBrowseJavidArray", '[]').indexOf(javId) > 0 ? true : false;
        }
        /**
         * 保存番号到GM缓存
         * @param {string} javId 番号
         */
        static addBrowseJavidCache(javId) {
            if (!this.browseJavidHasCache(javId)) {
                let myBrowseJavidArray = JSON.parse(GM_getValue("myBrowseJavidArray", '[]'));
                myBrowseJavidArray.push(javId);
                GM_setValue("myBrowseJavidArray", JSON.stringify(myBrowseJavidArray));
            }
        }
        static getSchemaBuilder() {
            // 构造jav库
            let ds = lf.schema.create('jav_v3', 5);
            // 创建MyMovie表
            ds.createTable('MyMovie').
                //addColumn('id', lf.Type.INTEGER).
                //索引编码 如javlikqu54
                addColumn('index_cd', lf.Type.STRING).
                //识别编码 如CHN-141 番号
                addColumn('code', lf.Type.STRING).
                //缩略图路径
                addColumn('thumbnail_url', lf.Type.STRING).
                //片名
                addColumn('movie_name', lf.Type.STRING).
                //演员
                addColumn('actor', lf.Type.STRING).
                //封面图路径
                addColumn('cover_img_url', lf.Type.STRING).
                //预览图路径
                addColumn('prev_img_url', lf.Type.STRING).
                //发布日期
                addColumn('release_date', lf.Type.STRING).
                //评分
                addColumn('score', lf.Type.STRING).
                //片长(分钟)
                addColumn('duration', lf.Type.INTEGER).
                //导演
                addColumn('director', lf.Type.STRING).
                //制作商
                addColumn('maker', lf.Type.STRING).
                //发行商
                addColumn('publisher', lf.Type.STRING).
                //加入时间
                addColumn('add_time', lf.Type.STRING).
                //115的pickcode
                addColumn('pick_code', lf.Type.STRING).
                //是否已阅
                addColumn('is_browse', lf.Type.BOOLEAN).
                //是否想要 0:否 1：是 2：未知
                addColumn('is_want', lf.Type.INTEGER).
                //是否看过 0:否 1：是 2：未知
                addColumn('is_seen', lf.Type.INTEGER).
                //是否拥有 0:否 1：是 2：未知
                addColumn('is_have', lf.Type.INTEGER).
                //是否同步
                addColumn('is_sync', lf.Type.BOOLEAN).
                //定义主键
                addPrimaryKey(['index_cd']).
                //定义索引
                addIndex('idxaddtime', ['add_time'], false, lf.Order.DESC);
            return ds;
        }
    };

    class Jav {
        /**
         * 加载数据  todo 改进
         * @param {String} pageName 访问网页名
         */
        static loadData(pageName, queue) {
            Common.toString();// 无此步骤Common作用域失效,暂时未知原因
            let todo = async () => {    // todo 190628
                await this.loadPageNumData(pageName, 1);
                for (let i = 2; i < GM_getValue(pageName + "_pageNum") + 1; i++) {
                    queue.push(() => {
                        let defer = $.Deferred();
                        this.loadPageNumData(pageName, i).then(() => {
                            defer.resolve();
                        });
                        return defer.promise();
                    });
                }
            };
            return todo();
        }

        static loadPageNumData(pageName, PageNum) {
            let url = location.origin + "/cn/" + pageName + ".php?&sort=added&page=" + PageNum;// console.log("打开链接url:" + url);
            let commonClass = Common;// 无此步骤Common作用域失效,暂时未知原因
            let promise1 = Common.request(url);
            promise1.then((result) => {
                return new Promise(resolve => {
                    if ($.type(result) !== "function" && result.status !== 200) {
                        return resolve();
                    }
                    let doc = result.responseText;
                    //设置初始化总页数
                    if (PageNum == 1) {
                        let docArr = doc.split("的影片: ");
                        let totalNum = parseInt(docArr[1].substring(0, docArr[1].search(/<\/div/)));
                        GM_setValue(pageName + "_pageNum", parseInt((totalNum + 19) / 20));
                    }
                    let tableText = doc.substring(doc.search(/<table class="videotextlist">/), doc.search(/<table style="width: 95%; margin: 10px auto;">/));
                    //<table class="videotextlist">  //<table style="width: 95%; margin: 10px auto;">
                    let $movList = $(commonClass.parsetext(tableText)).find("tr");
                    let indexArrStr = "0";
                    let timeArrStr = "0";
                    let myBrowseJson = "";
                    for (let i = 1; i < $movList.length; i++) {
                        let movie = $movList.get(i);
                        let $aEle = $($(movie).children("td.title").find("a").get(0));
                        // 索引编码
                        let index_cd = $aEle.attr("href").split("=")[1];
                        // 番号
                        let code = $aEle.attr("title").match(/^[A-Za-z0-9-]+/g);
                        // 创建时间
                        let add_time = $($(movie).children("td").get(2)).text();
                        indexArrStr = indexArrStr + index_cd + ',';
                        timeArrStr = timeArrStr + add_time + "|";
                        myBrowseJson = myBrowseJson + `{"index_cd":"${index_cd}","code":"${code}","add_time":"${add_time}"},`;
                    }

                    // 保存当前页的json格式数据
                    GM_setValue(pageName + "_myBrowseJson" + result.finalUrl.split("page=")[1], myBrowseJson);
                    console.log("处理完url:" + location.origin + "/ja/" + pageName + ".php?&sort=added&page=" + PageNum);
                    resolve();
                });
            });
            return promise1;
        }

        /**
         * 合并json数据
         * @param {string} pageName 访问网页名
         */
        static mergeJson(pageName) {
            // 读取访问指定网页的页数量
            var p = GM_getValue(pageName + "_pageNum");
            if (p > 0) {
                GM_setValue(pageName + "_myBrowseJsonAll", "");
                // 循环合并Json,以同步方式保存.
                let loopMerge = async () => {
                    for (let i = 1; i < p; i++) {
                        let tempJson = GM_getValue(pageName + "_myBrowseJson" + i);
                        if (tempJson && tempJson !== "") {
                            await new Promise(resolve => {
                                GM_setValue(pageName + "_myBrowseJsonAll", GM_getValue(pageName + "_myBrowseJsonAll") + tempJson);
                                resolve();
                            })
                        }
                    }
                };
                return loopMerge().then(() => {
                    console.log("doNum:" + (GM_getValue("doNum") + 1) + "  --" + pageName);
                    GM_setValue("doNum", GM_getValue("doNum") + 1);
                });
            }
        }

        /**
          * JSON数组去重
          * @param {Array} array Array
          * @param {string} key 唯一的key名，根据此键名进行去重
          * @param {function} func
          */
        static uniqueArray(array, key, func) {
            var result = [array[0]];
            for (var i = 1; i < array.length; i++) {
                var item = array[i];
                var repeat = false;
                for (var j = 0; j < result.length; j++) {
                    if (item[key] == result[j][key]) {
                        func(item, result[j]);
                        repeat = true;
                        break;
                    }
                }
                if (!repeat) {
                    result.push(item);
                }
            }
            return result;
        }



        /**
         * JavBus 详情页磁链列表增加复制、115离线快捷键
         * 支持重复调用，不重复添加按钮和事件
         */
        static javbusUs() {
            const table = document.querySelector('#magnet-table');
            if (!table) return;

            // 修正合并单元格
            table.querySelectorAll('td[colspan="4"]').forEach(td => {
                td.setAttribute('colspan', '5');
            });

            // 只处理真正的磁链数据行
            const rows = table.querySelectorAll('tr[height="35px"]');

            rows.forEach(tr => {
                const link = tr.querySelector('td a');
                if (!link || !link.href) return;

                const magnetUrl = link.href;

                // 保存磁链地址
                tr.setAttribute('maglink', magnetUrl);

                // 复制按钮：不存在时才添加
                if (!tr.querySelector('.nong-copy')) {
                    const td = document.createElement('td');
                    td.style.textAlign = 'center';

                    const div = document.createElement('div');
                    const a = document.createElement('a');

                    a.className = 'nong-copy';
                    a.href = magnetUrl;
                    a.textContent = '复制';

                    div.appendChild(a);
                    td.appendChild(div);
                    tr.appendChild(td);
                }

                // 115离线按钮：不存在时才添加
                if (!tr.querySelector('.nong-offline-download')) {
                    const td = document.createElement('td');
                    const div = document.createElement('div');
                    const a = document.createElement('a');

                    div.className = 'nong-offline';
                    a.className = 'nong-offline-download';
                    a.target = '_blank';
                    a.href = 'http://115.com/?tab=offline&mode=wangpan';
                    a.textContent = '115离线';

                    div.appendChild(a);
                    td.appendChild(div);
                    tr.appendChild(td);
                }

                // 事件只绑定一次
                tr.querySelectorAll('.nong-copy, .nong-offline-download').forEach(a => {
                    if (a.dataset.skyEventBound === '1') return;

                    a.dataset.skyEventBound = '1';
                    a.addEventListener(
                        'click',
                        thirdparty.nong.magnet_table.handle_event,
                        false
                    );
                });
            });
        }

        /**
         * 初始化同步保存数据方法
         */
        static syncSaveData() {
            GM_setValue("doNum", 0);//console.log("saveData");
            let pm1 = this.mergeJson("mv_wanted");
            let pm2 = this.mergeJson("mv_watched");
            let pm3 = this.mergeJson("mv_owned");

            Promise.all([pm1, pm2, pm3]).then(() => {
                console.log("mergeJson处理完毕");
                if (GM_getValue("doNum") === 3) {
                    let j1 = GM_getValue("mv_wanted_myBrowseJsonAll");
                    let j2 = GM_getValue("mv_watched_myBrowseJsonAll");
                    let j3 = GM_getValue("mv_owned_myBrowseJsonAll");
                    //let myBrowseAll = j3.substring(0, j3.length - 1);
                    let myBrowseAll = j1 + j2 + j3.substring(0, j3.length - 1);
                    let myBrowseArray = JSON.parse("[" + myBrowseAll + "]");

                    //json数组去重
                    myBrowseArray = this.uniqueArray(myBrowseArray, "index_cd", (item, resultObj) => {
                        if (item["add_time"] < resultObj["add_time"]) {
                            resultObj["add_time"] = item["add_time"];
                        }
                    });
                    GM_setValue("myBrowseAllData", JSON.stringify(myBrowseArray));
                    //应同步的总数
                    GM_setValue("myBrowseAllNum", myBrowseArray.length);//console.log(JSON.stringify(myBrowseArray));

                    let startTime = new Date();//console.log("startTime: " + startTime);
                    let b = GM_getValue(domain + "_stepTwo_V3", false);
                    if (!b) {
                        let jsonObj;
                        let row;
                        for (let i = 0; i < myBrowseArray.length; i++) {
                            jsonObj = myBrowseArray[i];
                            row = myMovie.createRow({
                                'index_cd': jsonObj.index_cd,
                                'code': jsonObj.code,
                                'release_date': '',
                                'duration': '',
                                'director': '',
                                'maker': '',
                                'score': '',
                                'actor': '',
                                'cover_img_url': '',
                                'thumbnail_url': '',
                                'prev_img_url': '',
                                'movie_name': '',
                                'publisher': '',
                                'add_time': jsonObj.add_time,
                                'pick_code': '',
                                'is_browse': true,
                                'is_want': 2,
                                'is_seen': 2,
                                'is_have': 2,
                                'is_sync': false
                            });
                            javDb.insertOrReplace().into(myMovie).values([row]).exec();
                            Common.addBrowseJavidCache(jsonObj.code);
                        }
                        // 如果保存影片数量大于等于需同步总数，则同步完成
                        if (GM_getValue(domain + "_saveMovieNum", 0) >= myBrowseArray.length) {
                            GM_setValue(domain + "_stepTwo_V3", true);
                            GM_setValue(domain + "_doDataSyncStepAll_V3", true);
                        }
                        console.log(domain + "_stepTwoTime:" + (new Date() - startTime));
                        return Promise.resolve();
                    }
                }
            });
        }

        static getMovie($doc) {
            return {
                index_cd: $('#video_title a', $doc).attr('href').split("v=")[1],
                code: $('.header', $doc)[0].nextElementSibling.textContent,
                release_date: $('#video_date .text', $doc).text(),
                duration: $('#video_length .text', $doc).text(),
                director: $('#video_director .text', $doc).text(),
                maker: $('#video_maker .text', $doc).text(),
                score: $('#video_review .text .score', $doc).text(),
                actor: $('#video_cast .text', $doc).text(),
                cover_img_url: $('#video_jacket_img', $doc).attr("src").replace("http://", "").replace("https://", ""),
                thumbnail_url: $('#video_jacket_img', $doc).attr("src").replace("http://", "").replace("https://", "").replace("pl", "ps"),
                prev_img_url: "",
                movie_name: $('#video_title a', $doc).text(),
                publisher: $('#video_label .text a', $doc).text(),
                add_time: (new Date()).Format("yyyy-MM-dd hh:mm:ss"),
                pick_code: '',
                is_browse: true,
                is_want: ($('#subscribed .smallbutton.hidden', $doc).length > 0) ? 1 : 0,
                is_seen: ($('#watched .smallbutton.hidden', $doc).length > 0) ? 1 : 0,
                is_have: ($('#owned .smallbutton.hidden', $doc).length > 0) ? 1 : 0,
                is_sync: true
            }
        }
        /**
         * 同步movie信息到myMovie表中
         * @param result 页面响应结果
         */
        static syncMovie(result) {
            let commonClass = Common;// 无此步骤Common作用域失效,暂时未知原因
            let $doc = $(commonClass.parsetext(result.responseText));
            let movie = Jav.getMovie($doc);
            let myBrowseJsonArray = JSON.parse(GM_getValue("myBrowseAllData", "[]"));
            if (myBrowseJsonArray.length > 0) {
                let jsonObj = myBrowseJsonArray.filter((p) => {
                    return p.index_cd == result.finalUrl.split("v=")[1];
                });
                if (jsonObj.length > 0) movie.add_time = jsonObj[0].add_time;
            }
            let row = myMovie.createRow(movie);
            javDb.insertOrReplace().into(myMovie).values([row]).exec();
        }

        /**
         * javlib记录已阅影片
         */
        static javlibSaveData(AVID, pickcode, pm_mater) {
            //console.log($(document));
            let movie = Jav.getMovie($(document));
            movie.pick_code = pickcode;
            let newId = Common.getAvCode(AVID);
            Common.addBrowseJavidCache(AVID);
            if(AVID !== newId) Common.addBrowseJavidCache(newId);
            pm_mater.then(() => {
                //查找是否存在此番号数据
                return javDb.select().from(myMovie).where(myMovie.index_cd.eq(movie.index_cd)).exec()
                    .then((results) => {
                        if (results.length > 0) movie.add_time = results[0].add_time;
                        let row = myMovie.createRow(movie);
                        javDb.insertOrReplace().into(myMovie).values([row]).exec();
                        console.log(`${movie.code} 已经存入已阅影片`);
                    });
            });
        }

        /**
         * 针对页面的番号信息增加功能及样式修改. javlib和javbus共同使用
         * @returns {string} 番号
         */
        static getAvidAndChgPage() {
            let AVID = $('.header')[0].nextElementSibling.textContent;
            // 实现点击番号复制到系统剪贴板 todo 181221v1
            $('.header')[0].nextElementSibling.id = "avid";
            $('#avid').empty().attr("title", "点击复制番号").attr("avid", AVID);
            let a_avid = document.createElement('a');
            $(a_avid).attr("href", "#").append(AVID);
            $(a_avid).click(() => {
                GM_setClipboard($('#avid').attr("avid"));
            });
            $('#avid').append(a_avid);
            $('#avid').after("<span style='color:red;'>(←点击复制)</span>");
            $($('.header')[0]).attr("class", "header_hobby");
            return AVID;
        }

        static waterfallButton() {
            // 瀑布流ui按钮
            let a3 = document.createElement('a');
            (waterfallScrollStatus > 0) ? $(a3).append('关闭瀑布流&nbsp;&nbsp;') : $(a3).append('开启瀑布流&nbsp;&nbsp;');
            $(a3).css({
                "color": "blue",
                "font": "bold 12px monospace"
            });
            $(a3).attr("href", "#");
            $(a3).click(function () {
                if ((/关闭/g).test($(this).html())) {
                    GM_setValue('scroll_status', 0);
                } else {
                    GM_setValue('scroll_status', 1);
                }
                window.location.reload();
            });
            return a3;
        }


        static javBusScript() {
            GM_addStyle('footer,.footer{display:none!important;}#toptb .nav-title{display:none!important;}'); if(location.pathname.includes('/forum')) document.querySelectorAll('a[href]').forEach(a=>{a.target='_blank';a.rel='noopener';}); if (GM_getValue('bus_simple',0)) GM_addStyle('body #related-waterfall.mb20,body .sky-forum-card,body .sky-related-card{display:none!important;}h4:has(+#related-waterfall),#mag-submit-show,#mag-submit{display:none!important;}'); if (GM_getValue('theme_enabled',1)) GM_addStyle(".navbar,.navbar-default{border:none!important;background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;background-image:none!important;}.navbar a,.navbar-nav li a{color:" + GM_getValue('theme_text_color','#fff') + "!important;}.navbar-nav li.active a{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;font-weight:bold!important;}.navbar-nav li a:hover{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;}.navbar-nav li.open a{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;}.navbar .dropdown-menu{padding:0!important;background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;}.navbar .dropdown-menu li a:hover{background-color:rgba(255,255,255,.35)!important;background-image:none!important;}.navbar .dropdown-menu li a{background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;color:" + GM_getValue('theme_text_color','#fff') + "!important;}"); document.querySelectorAll(".navbar-nav li a").forEach(a => { if (a.textContent.includes("類別") || a.textContent.includes("类别") || a.textContent.includes("歐美") || a.textContent.includes("欧美")) a.parentElement.remove(); }); document.querySelectorAll("a").forEach(a => { if (a.textContent.trim() === "English" && a.getAttribute("href") === "#") a.innerHTML = a.innerHTML.replace("English", "中文"); }); if (/^\/en(\/|$)/.test(location.pathname)) { location.replace(location.pathname.replace(/^\/en/, "") + location.search + location.hash); return; }
            let a3 = this.waterfallButton();
            if ((/(JavBus|AVMOO|AVSOX)/g).test(document.title) || $("footer:contains('JavBus')").length) {
                GM_addStyle(`
                    .info p {line-height: 18px!important;}
                    .screencap img{width:100%;max-width:1000px;}
                `);
                (() => {
                    let font = GM_getValue('flow_font', '默认');
                    let size = GM_getValue('flow_size', 14);
                    let color = GM_getValue('flow_color', '#000000');
                    let visited = GM_getValue('flow_visited', '#C81919');
                    GM_addStyle(`
                        body,body *:not(.glyphicon){${font!=='默认'?`font-family:"${font}",sans-serif!important;`:''}}
                        #waterfall_h .item,#waterfall_h .item *{font-size:${size}px!important;}
                        #waterfall_h .item .photo-info span{color:${color}!important;}
                        #waterfall_h .item a:visited .photo-info span{color:${visited}!important;}
                    `);
                })();
                // 指定站点页面加入瀑布流控制按钮
                // JavBus
                // AVMOO|AVSOX
                (() => {
                    let $menu = $('#navbar ul.nav.navbar-nav').first();
                    let $hd = $('a[href*="hd"],a:contains("高清")').filter((i, el) => $.trim($(el).text()) === '高清').first();
                    let $sub = $('a[href*="subtitle"],a:contains("字幕")').filter((i, el) => $.trim($(el).text()) === '字幕').first();
                    [['高清', $hd], ['字幕', $sub]].forEach(([name, $a]) => {
                        if ($a.length) $menu.append($('<li></li>').append($a.clone()));
                    });
                    let restructure = () => {
                        $(".photo-info").each((i, el) => {
                            let $info = $(el);
                            if ($info.data("skyDone")) return;
                            let $span = $info.find("> span").first();
                            let $dates = $span.find("date");
                            if ($dates.length < 2) return;
                            let code = $.trim($dates.eq(0).text());
                            let date = $.trim($dates.eq(1).text());
                            let title = "";
                            $span.contents().each((j, node) => { if (node.nodeType === 3) title += node.textContent; });
                            title = $.trim(title).replace(/^\/\s*/, "");
                            let $tags = $span.find(".item-tag").clone(); if (!$tags.length) $tags = $span.find("div").clone(); $tags.addClass("sky-bus-tags");
                            $info.data("skyDone", 1);
                            $span.empty().append($('<span class="sky-bus-title"></span>').text(title)).append($tags)
                                .append('<span class="sky-bus-code">' + code + '</span>')
                                .append('<span class="sky-bus-date">' + date + '</span>');
                        });
                    };
                    GM_addStyle('#waterfall_h{display:grid!important;grid-template-columns:repeat(10,1fr);gap:12px;align-items:start;grid-auto-flow:row!important;}body.sky-uncensored{overflow-x:auto!important;}body.sky-uncensored .container-fluid,body.sky-uncensored .row{padding-left:16px!important;padding-right:16px!important;margin:0!important;min-width:1872px!important;}body.sky-uncensored #waterfall_h{display:grid!important;grid-template-columns:repeat(6,310px)!important;justify-content:center!important;gap:8px!important;grid-auto-flow:row!important;padding:0!important;min-width:1840px!important;width:auto!important;height:auto!important;margin:0 auto!important;}body.sky-uncensored .photo-info{height:auto!important;overflow:visible!important;}body.sky-uncensored .photo-info span>div{height:26px!important;min-height:26px!important;overflow:visible!important;}body.sky-uncensored #waterfall_h{grid-auto-flow:row!important;}body.sky-uncensored .sky-bus-title{-webkit-line-clamp:2!important;height:calc(1.4em * 2)!important;line-height:1.4!important;}body.sky-uncensored #waterfall_h .photo-frame{margin:0 auto!important;width:calc(100% - 16px)!important;} .movie-box{padding-top:8px!important;box-sizing:border-box!important;} body.sky-uncensored #waterfall_h .item{margin:0!important;display:block!important;width:100%!important;min-width:0!important;height:auto!important;box-sizing:border-box!important;}body.sky-uncensored #waterfall_h img{max-width:100%!important;width:100%!important;height:auto!important;}body.sky-uncensored #waterfall_h{padding-top:16px!important;}body.sky-uncensored #waterfall_h .item,body.sky-uncensored .movie-box{padding-top:0!important;margin-top:0!important;}body.sky-uncensored .movie-box{display:block!important;width:100%!important;box-sizing:border-box!important;}body.sky-uncensored .photo-frame{width:100%!important;aspect-ratio:800/610!important;overflow:hidden!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;}body.sky-uncensored #waterfall_h .photo-frame img{width:96%!important;height:96%!important;object-fit:contain!important;object-position:center!important;background:#fff!important;}#waterfall_h .item,#waterfall .item{position:static!important;top:auto!important;left:auto!important;width:auto!important;height:auto!important;margin:0!important;float:none!important;} .sky-bus-title{display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden!important;}.sky-bus-code{font-weight:bold!important;display:inline-block!important;}.item-tag{float:right!important;margin-top:18px!important;} .sky-bus-code{margin-top:6px!important;} .sky-bus-date{display:block!important;margin-top:-4px!important;padding-bottom:2px!important;line-height:1.2!important;}#waterfall_h .photo-frame{aspect-ratio:800/610!important;overflow:hidden!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;}#waterfall_h .photo-frame img{width:96%!important;height:96%!important;object-fit:contain!important;object-position:center!important;}#waterfall_h .item-tag{float:right!important;margin-top:18px!important;}#waterfall_h .sky-bus-tags{float:right!important;margin-top:18px!important;}#waterfall_h .sky-bus-code{margin-top:6px!important;display:inline-block!important;}#waterfall_h .sky-bus-date{padding-bottom:2px!important;}.search-header{width:1900px!important;padding:0!important;margin-left:auto!important;margin-right:auto!important;}.search-header .nav-tabs{width:1900px!important;margin:0!important;box-sizing:border-box!important;}#waterfall_h .movie-box{margin:0!important;}.alert-common{width:1900px!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}');
                    $('.glyphicon-menu-hamburger').closest('li.dropdown,li').remove();
                    if (document.querySelector('#waterfall_h') && !/actress/i.test(location.pathname)) document.body.classList.add('sky-uncensored');
                    let fixCovers = () => {
                        
                        document.querySelectorAll('#waterfall_h img,#related-waterfall img').forEach(img => {
                            if (img.src.includes('/thumb/')) img.src = img.src.replace('/thumb/', '/cover/').replace(/(\.jpe?g)$/i, '_b$1');
                        });
                    };
                    document.querySelectorAll('#related-waterfall .movie-box').forEach(b=>{if(b.querySelector('.sky-rel-code')||b.href.includes('forum'))return;let c=b.href.split('/').pop();let d=document.createElement('div');d.className='sky-rel-code';d.textContent=c;d.style.cssText='font-weight:bold;text-align:left;padding:0;';let info=b.querySelector('.photo-info');if(info)info.prepend(d);});
                    let sortItems = () => {
                        let c = document.querySelector('#waterfall_h');
                        if (!c) return;
                        let items = [...c.querySelectorAll('.item')];
                        let key = el => el.querySelector('.sky-bus-date')?.textContent || '';
                        let sorted = [...items].sort((a,b)=>key(b).localeCompare(key(a)));
                        if (items.some((el,i)=>el!==sorted[i])) sorted.forEach(el=>c.appendChild(el));
                    };
                    let enforce = () => { let wc = document.querySelector('#waterfall_h'); if (wc && !/actress/i.test(location.pathname)) { document.body.classList.add('sky-uncensored'); let few = wc.querySelectorAll('.item').length < 6; wc.style.setProperty('justify-content', few ? 'start' : 'center', 'important'); if (few) { let it = wc.querySelector('.item'), tb = document.querySelector('.nav-tabs'); if (it && tb) { let diff = tb.getBoundingClientRect().left - it.getBoundingClientRect().left; if (Math.abs(diff) > 0.5) wc.style.setProperty('margin-left', ((parseFloat(getComputedStyle(wc).marginLeft) || 0) + diff) + 'px', 'important'); } } else { let it2 = wc.querySelector('.item'), tb2 = document.querySelector('.nav-tabs'); if (it2 && tb2) { let d2 = tb2.getBoundingClientRect().left - it2.getBoundingClientRect().left; if (Math.abs(d2) > 0.5) wc.style.setProperty('margin-left', ((parseFloat(getComputedStyle(wc).marginLeft) || 0) + d2) + 'px', 'important'); } else wc.style.setProperty('margin-left', 'auto', 'important'); } } fixCovers(); restructure(); sortItems();
                        $("#waterfall_h .item").each((i, el) => {
                            el.style.setProperty("position", "static", "important");
                            el.style.setProperty("top", "auto", "important");
                            el.style.setProperty("left", "auto", "important");
                        });
                        restructure();
                    };
                    enforce();
                    setInterval(enforce, 200);
                })();
                GM_addStyle("#nong-table-new,#javRealImg{display:none!important;}#magnet-table{display:block!important;width:66%!important;}@media(max-width:900px){#magnet-table tbody{grid-template-columns:1fr!important;}} #magnet-table tbody{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important;}#magnet-table tr{display:block!important;background:#fff!important;border:1px solid #ddd!important;border-radius:8px!important;padding:10px!important;height:auto!important;overflow:visible!important;}#magnet-table td{display:block!important;border:none!important;padding:3px 0!important;text-align:left!important;}#magnet-table td:nth-child(4),#magnet-table td:nth-child(5){display:inline-block!important;margin-right:8px!important;}#magnet-table td:nth-child(4) a,#magnet-table td:nth-child(5) a{display:inline-block!important;background:" + GM_getValue('search_theme_color','#3273dc') + "!important;color:" + GM_getValue('theme_text_color','#fff') + "!important;padding:4px 12px!important;border-radius:4px!important;text-decoration:none!important;}"); // JavBus 磁链区域：只在初始化时整理一次，不再轮询
                // JavBus 磁链区域广告清理
                (() => {
                    document.querySelectorAll('#nong-table-new, #javRealImg, .ad-box')
                        .forEach(el => el.remove());

                    document.querySelectorAll('h4').forEach(h => {
                        if (h.textContent.includes('投放廣告')) {
                            h.remove();
                        }
                    });
                })(); $(".ad-box").remove();
                (() => {
                    if (!document.querySelector('.bigImage')) return;
                    GM_addStyle('#related-waterfall{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;width:66%!important;} #related-waterfall .movie-box{width:100%!important;padding:8px!important;box-sizing:border-box!important;} #related-waterfall .photo-info{padding:4px 16px!important;height:auto!important;width:calc(100% + 16px)!important;margin:0 -8px -8px!important;box-sizing:border-box!important;text-align:left!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;} #related-waterfall .photo-frame{width:calc(100% - 16px)!important;margin:0 auto!important;aspect-ratio:800/565!important;height:auto!important;} #related-waterfall img{width:100%!important;height:auto!important;aspect-ratio:800/565!important;object-fit:contain!important;} #mag-submit-show{width:66%!important;} #mag-submit{width:66%!important;box-sizing:border-box!important;} .container{width:calc(100% - 32px)!important;max-width:none!important;} .container>h3{width:100%!important;} .sky-bus-side #sample-waterfall{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;width:100%!important;} .sky-bus-side #related-waterfall{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;width:100%!important;} .sky-bus-side #sample-waterfall>*{width:100%!important;min-width:0!important;box-sizing:border-box!important;} .sky-forum-card #related-waterfall .photo-frame.bforum{margin:0!important;width:100%!important;height:auto!important;aspect-ratio:16/9!important;} .sky-forum-card #related-waterfall .photo-frame.bforum img.mforum{margin:0!important;width:100%!important;height:100%!important;object-fit:cover!important;} .sky-forum-card img{width:100%!important;height:auto!important;} .sky-forum-card{background:#fff;padding:12px;box-shadow:0 1px 4px rgba(0,0,0,.2);margin-top:16px;} .sky-bus-side{position:absolute;width:calc(34% - 16px);} .sky-sample-card img{width:100%!important;height:auto!important;} .sky-related-card{margin-bottom:16px;background:#fff;padding:12px;box-shadow:0 1px 4px rgba(0,0,0,.2);width:66%;box-sizing:border-box;}.sky-related-card #related-waterfall{width:100%!important;margin-bottom:0!important;}.sky-related-card #related-waterfall .movie-box{margin:0!important;}.sky-related-card h4{margin-top:0!important;}.sky-sample-card{background:#fff;padding:12px 20px 12px 12px;box-shadow:0 1px 4px rgba(0,0,0,.2);} .sky-bus-side h4{margin-top:0!important;} .sky-bus-side img{max-width:100%!important;height:auto!important;}');
                    let row = document.querySelector('.row.movie');
                    if (!row || document.querySelector('.sky-bus-side')) return;
                    row.style.width = '66%';
                    let side = document.createElement('div');
                    side.className = 'sky-bus-side';
                    row.parentElement.style.position = 'relative';
                    row.parentElement.appendChild(side); side.style.top = row.offsetTop + 'px'; let align=()=>{let r=row.getBoundingClientRect(),c=row.parentElement.getBoundingClientRect(); side.style.left=(r.right-c.left+16)+'px'; side.style.top=(r.top-c.top)+'px'; side.style.width=(c.width-(r.right-c.left)-32)+'px';}; align(); window.addEventListener('resize',align);
                    ['樣品圖像','論壇熱帖'].forEach(name => {
                        document.querySelectorAll('h4').forEach(h => {
                            if (h.textContent.trim() === name) {
                                let next = h.nextElementSibling;
                                side.appendChild(h);
                                if (next) side.appendChild(next);
                            }
                        });
                    });
                    let sh=[...side.querySelectorAll('h4')].find(x=>x.textContent.includes('樣品')); if(sh){let sc=document.createElement('div');sc.className='sky-sample-card';sh.before(sc);let sn=sh.nextElementSibling; sc.appendChild(sh); if(sn)sc.appendChild(sn);}
                    let rh=[...document.querySelectorAll('h4')].find(x=>x.textContent.includes('同類')&&!side.contains(x)); if(rh&&!GM_getValue('bus_simple',0)){let rc=document.createElement('div');rc.className='sky-related-card';rh.before(rc);let rn=rh.nextElementSibling;rc.appendChild(rh);if(rn)rc.appendChild(rn);} let fh=[...side.querySelectorAll('h4')].find(x=>x.textContent.includes('論壇')); if(fh){let card=document.createElement('div');card.className='sky-forum-card';fh.before(card);let fn=fh.nextElementSibling; card.appendChild(fh); if(fn)card.appendChild(fn);}
                    let magnet = document.querySelector('#magnet-table');
                    if (magnet) { let h=[...document.querySelectorAll('h4')].find(x=>x.textContent.includes('磁力連結投稿')); if(h){let box=h.nextElementSibling; if(box){let bar=box.nextElementSibling; while(bar&&!(bar.classList&&bar.classList.contains('movie')))bar=bar.nextElementSibling; if(bar){bar.prepend(magnet); bar.style.cssText+='width:66%!important;height:auto!important;overflow:visible!important;'; magnet.style.width='100%';} else h.after(magnet);} else h.after(magnet);} else row.after(magnet); magnet.style.width='66%'; }
                })();


                // 瀑布流脚本
                thirdparty.waterfallScrollInit();

                //获取番号影片详情页的番号  例如：https://www.javbus.com/AVVR-323
                if ($('.header').length && $('meta[name="keywords"]').length) {
                    let AVID = this.getAvidAndChgPage();
                    Common.addBrowseJavidCache(AVID);

                    //加入坐标div，辅助插入元素
                    $('p.header').before('<p id="zuobiao"></p>');
                    let $p_zuobiao = $('#zuobiao');

                    console.log("番号输出:" + AVID);
                    Common.addAvImg(AVID, ($img) => {
                        //https://www.javbus.com/CHN-141
                        let divEle = $("div[class='col-md-3 info']")[0];
                        $(divEle).attr("id", "video_info");
                        if (divEle) {
                            $(divEle.parentElement).append($img);
                        }
                    }, false);//javbus 默认不放大


                    //加入dmm评分数据
                    let a_imgs = $('#sample-waterfall>a');
                    if (a_imgs.length && !$('a.avatar-box[href*="uncensored"]').length && !location.hostname.includes('javbus.org')
                        && $('#sample-waterfall>a[href*="pics.dmm"]').length) {
                        let p1 = Common.getDmmData(`https://www.dmm.co.jp/digital/videoa/-/detail/=/cid=${Common.getDmmId(a_imgs[0].href)}/`);
                        p1.then((dmmData) => {
                            $p_zuobiao.before(`
                                <p>
                                    <span class="header">
                                        <a target="_blank" href="${dmmData.url}" style="color: blue;">
                                        DMM&nbsp;评:</a>
                                    </span>
                                    ${dmmData.score.replace("点", "分")}, ${dmmData.user_num}人评, ${dmmData.collect_num}收藏
                                </p>
                            `);
                        });
                    }

                    //加入javdb评分数据
                    Common.getJavDbData(AVID).then((javdbData) => {
                        let score = javdbData.score.trim().replace("由", "").replace("人評價", "人评");
                        $p_zuobiao.after(`
                            <p>
                                <span class="header"><a target="_blank" href="${javdbData.url}" style="color: blue;">JavDB评分:</a></span>
                                ${score}
                            </p>
                        `);
                    });

                    //查找115是否有此番号
                    Common.search115Data(AVID, (BOOLEAN_TYPE, playUrl, pc) => {
                        if (BOOLEAN_TYPE) {
                            let $imgObj = $('.bigImage');
                            $imgObj.parent().css('position','relative');
                            $imgObj.after(`<div style="position:absolute;top:10px;left:30px;background:rgba(22,163,74,.92);color:#fff;font-size:14px;font-weight:700;padding:4px 12px;border-radius:999px;box-shadow:0 1px 4px rgba(0,0,0,.3);z-index:5;">✓ 已在库中</div>`);
                        }

                    });

                    //查找夸克是否有此番号
                    Common.searchQuarkData(AVID).then(result => {
                        if (result.isHave) {
                            let $imgObj = $('.bigImage');
                            $imgObj.after(`
                                <div style="position: absolute;width: 100%;height: 12%;background: rgba(0,0,0,0.5);top: 88%;left: 0;">
                                    <p style="color: white;font-size: 46px;margin: 0 0 0px;display: inline-block;text-align: left;">夸克网盘已有此片</p>
                                    <a target="_blank" href="${result.playUrl}">
                                    <p style="color: white;font-size: 46px;margin: 0 0 0px;display: inline-block;text-align: right;width: 50%;">夸克在线播放 ►</p></a>
                                </div>
                            `);
                        }
                    });

                    //加入在线预览跳转
                    $('.col-md-3.info').append(`
                        <p>
                            <span class="header">在线预览:</span>
                            <a href="https://missav.com/cn/${AVID}" target="_blank" style="color: rgb(204, 0, 0);" title="需解封印">missav&nbsp;</a>
                            <a href="https://${MMTV_DOMAIN}/zh/censored_search/all/${AVID}/1.html" target="_blank" style="color: rgb(204, 0, 0);" title="需解封印">7mmtv&nbsp;</a>
                            <a href="https://supjav.com/zh/?s=${AVID}" target="_blank" style="color: rgb(204, 0, 0);" title="需解封印">supjav&nbsp;</a>
                        </p>
                    `);
                    // 加入javlib的跳转链接
                    $('.col-md-3.info').append(`
                        <p id="linkJump">
                            <span class="header">JAV跳转:</span>
                            <a href="https://${GM_getValue('javlib_url')}/cn/vl_searchbyid.php?keyword=${AVID}" target="_blank" style="color: rgb(204, 0, 0);">JavLib&nbsp;</a>
                        </p>
                    `);
                    // javstoreLink
                    let $a = $(`<a title="综合 JAV资源站" href="javascript:void(0);" style="color: rgb(204, 0, 0);">JavStore&nbsp;</a>`);
                    $('#linkJump').append(Common.javstoreLinkMousedown($a, AVID));


                    // 先执行一次，针对已经提前加载出磁链列表结果时有效
                    this.javbusUs();
                    // 针对为提前加载出磁链列表结果，通过dom元素是否改变事件来判断是否执行功能。
                    // $('#magnet-table').on("DOMNodeInserted", () => {
                    //     // 触发后关闭监听事件
                    //     $('#magnet-table').off();
                    //     this.javbusUs();
                    // });

                    // JavBus 磁链表格监听：统一处理初始数据和异步数据
                    const targetNode = document.getElementById('magnet-table');

                    if (targetNode) {
                        const processMagnetTable = () => {
                            this.javbusUs();

                            const rows = targetNode.querySelectorAll('tr[height="35px"]');

                            if (rows.length > 0) {
                                targetNode.style.setProperty(
                                    'visibility',
                                    'visible',
                                    'important'
                                );
                            }
                        };

                        // 先处理已经加载的磁链
                        processMagnetTable();

                        // 再监听后续异步加载的磁链
                        const observer = new MutationObserver(() => {
                            processMagnetTable();
                        });

                        observer.observe(targetNode, {
                            childList: true,
                            subtree: true
                        });
                    }
                }
            }
        }


        static javDBScript() {
            if ((/(JavDB)/g).test(document.title)) {
                if ($('.app-desktop-banner').length) $('.app-desktop-banner').remove();
                if ($('.modal.is-active.over18-modal').length) $('.modal.is-active.over18-modal').remove();

                // 修改FC2菜单入口
                $('.navbar-dropdown.is-boxed .navbar-item:contains("FC2")')
                .attr("href","/advanced_search?type=3&score_min=4.2&score_max=&released_start=&released_end=&actors%5B%5D=&tags%5B%5D=&p=0&d=0&d=1&c=0&s=0&i=0&v=0&commit=檢索&lm=h").attr("style","color: red;");
                // 新增VR菜单入口
                $('.navbar-dropdown.is-boxed .navbar-item:eq(0)')
                .after('<a class="navbar-item" href="/advanced_search?type=0&score_min=4.2&score_max=&released_start=&released_end=&actors%5B%5D=&tags%5B%5D=&tags%5B%5D=212%7CVR&p=0&d=0&d=1&c=0&s=0&i=0&v=0&commit=檢索&lm=h" style="color: red;">VR</a>');


                // 瀑布流脚本
                thirdparty.waterfallScrollInit();

                // 设置弹窗打开时不让页面右边界内缩（Swal 滚动条补偿）
                GM_addStyle(`body.swal2-shown{padding-right:0!important;overflow:auto!important;}`);
                // 主题色同步磁链按钮与选中态
                (() => {
                    let tc = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                    if (!tc) return;
                    let tx = GM_getValue('theme_text_color', '#FFFFFF');
                    GM_addStyle(`
                        #magnets-content .button,#magnets-content button,#magnets-content a.button{background-color:${tc}!important;border-color:${tc}!important;color:${tx}!important;}
                        .tabs li.is-active a{background-color:${tc}!important;border-color:${tc}!important;color:${tx}!important;}
                        .button.is-info,.button.is-primary,.button.is-link,.button.is-selected,.buttons .is-active,a.button.is-active{background-color:${tc}!important;border-color:${tc}!important;color:${tx}!important;font-weight:bold!important;}
                        .toolbar .button:hover,.buttons .button:hover{background-color:${tc}!important;color:${tx}!important;}
                        select{accent-color:${tc};}
                        #search-bar-container .search-bar-wrap *:not(input):not(select):not(button):not(.sky-filter-btn){color:${tx}!important;border-color:${tx}!important;}
                        #search-bar-container input[type='text']{color:inherit!important;}
                        #search-bar-container .search-bar-wrap .button,#search-bar-container .search-bar-wrap button:not(.sky-filter-btn){border:1px solid ${tx}!important;background:transparent!important;color:${tx}!important;height:100%!important;align-self:stretch!important;margin-left:8px!important;box-sizing:border-box!important;}
                    `);
                })();
                // 排序按钮仅选中时应用主题色（内联蓝色为选中标志）
                (() => {
                    let tc = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                    if (!tc) return;
                    let tx = GM_getValue('theme_text_color', '#FFFFFF');
                    let apply = () => {
                        $(".main-tabs-wrap .is-active > a").each((i, el) => {
                            if (getComputedStyle(el).backgroundColor === "rgb(50, 115, 220)") {
                                el.style.setProperty("background-color", tc, "important");
                                el.style.setProperty("color", tx, "important");
                            }
                        });
                    };
                    apply();
                    setTimeout(apply, 800);
                    $(document).on("click.skySort", ".main-tabs-wrap a", () => setTimeout(apply, 100));
                })();
                // 全局字体/颜色自定义 + 推荐文字去下划线
                (() => {
                    let font = GM_getValue('flow_font', '默认');
                    let size = GM_getValue('flow_size', 14);
                    let color = GM_getValue('flow_color', '#3273dc');
                    let visited = GM_getValue('flow_visited', '#8a8a8a');
                    GM_addStyle(`
                        body,body *{${font!=='默认'?`font-family:"${font}",sans-serif!important;`:''}}
                        .movie-list .item,.movie-list .item *,.sky-related-grid,.sky-related-grid *{font-size:${size}px!important;}
                        .movie-list .item .video-title,.movie-list .item .video-title a{color:${color}!important;}
                        .movie-list .item .video-title a:visited,.movie-list .item .video-title a:visited *{color:${visited}!important;}
                        .sky-related-grid a,.sky-side-col a{text-decoration:none!important;color:${color}!important;}
                        .sky-related-grid strong,.sky-side-col .video-title strong{font-weight:bold!important;}
                        .material-scroll-magnets{display:none!important;}
                    `);
                })();
                // 移除右下角磁链下载/TOP，顶部推广信息移到底部
                (() => {
                    $("a,button,div").filter((i, el) => ["磁鏈下載","磁链下载","TOP"].includes($.trim(el.textContent || "")) && $(el).children().length === 0).hide();
                    GM_addStyle("a.material-scrolltop.reveal,a.material-scrolltop{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important;}");
                    setInterval(() => document.querySelectorAll(".material-scrolltop").forEach(e => e.remove()), 1000);
                    // 磁链排序默认由新到旧
                    let magnetSortTries = 0;
                    let magnetSortTimer = setInterval(() => {
                        magnetSortTries++;
                        let $ms = $("select").filter((i, el) => $(el).find("option").filter((j, op) => /日期.*新.*舊|日期.*新.*旧/.test(op.text)).length > 0).first();
                        if ($ms.length) {
                            let op = $ms.find("option").filter((j, o) => /日期.*新.*舊|日期.*新.*旧/.test(o.text)).first()[0];
                            if (op && $ms.val() !== op.value) $ms.val(op.value).trigger("change");
                            clearInterval(magnetSortTimer);
                        } else if (magnetSortTries > 20) clearInterval(magnetSortTimer);
                    }, 500);
                    let $promo = $("nav.sub-header .content, .sub-header .content").filter((i, el) => /官方App/.test(el.textContent || "")).first();
                    if (!$promo.length) $promo = $("div.content").filter((i, el) => /官方App/.test(el.textContent || "")).first();
                    if ($promo.length) $promo.remove();
                })();
                // 已点影片标题变色（本地记录番号）
                (() => {
                    let visitedColor = GM_getValue('flow_visited', '#8a8a8a');
                    let seen = GM_getValue('sky_visited_codes', []);
                    let mark = () => {
                        $(".movie-list .item").each((i, el) => {
                            let code = $.trim($(el).find(".video-title strong").first().text()).toUpperCase();
                            if (code && seen.includes(code)) {
                                $(el).find(".video-title,.video-title *").each((j, t) => t.style.setProperty("color", visitedColor, "important"));
                            }
                        });
                    };
                    $(document).on("click.skyVisited", ".movie-list .item a", function () {
                        let code = $.trim($(this).closest(".item").find(".video-title strong").first().text()).toUpperCase();
                        if (code && !seen.includes(code)) { seen.push(code); GM_setValue('sky_visited_codes', seen.slice(-3000)); }
                    });
                    mark();
                    setInterval(mark, 2000);
                })();
                // 推荐影片：文字颜色、番号加粗、已点变色
                (() => {
                    let color = GM_getValue('flow_color', '#3273dc');
                    let visitedColor = GM_getValue('flow_visited', '#8a8a8a');
                    let seen = GM_getValue('sky_visited_codes', []);
                    let apply = () => {
                        $(".sky-related-grid a.tile-item, .sky-side-col a.tile-item").each((i, el) => {
                            let $a = $(el);
                            let text = $.trim($a.text());
                            let m = text.match(/^([A-Z]{2,}-?\d{2,})/i);
                            if (m && !$a.find("strong").length) {
                                $a.html($a.html().replace(m[1], "<strong>" + m[1] + "</strong>"));
                            }
                            let code = m ? m[1].toUpperCase() : "";
                            let c = code && seen.includes(code) ? visitedColor : color;
                            $a[0].style.setProperty("color", c, "important");
                            $a.find("*").each((j, t) => t.style.setProperty("color", c, "important"));
                        });
                    };
                    apply();
                    setTimeout(apply, 1000);
                    setTimeout(apply, 2500);
                })();
                // 详情页防闪烁：布局完成前隐藏，标题栏颜色用 CSS 提前生效
                (() => {
                    if (!$("div.video-detail").length) return;
                    let tc = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                    let tx = GM_getValue('theme_text_color', '#FFFFFF');
                    document.documentElement.style.visibility = "hidden";
                    setTimeout(() => { document.documentElement.style.visibility = ""; }, 600);
                })();
                // 搜索框与内容等宽：#search-bar-container 内 .column 自带左右内边距，清零
                GM_addStyle(`
                    #search-bar-container{margin-left:0!important;margin-right:0!important;width:100%!important;max-width:100%!important;}
                    #search-bar-container>.column{padding-left:0!important;padding-right:0!important;}
                    #search-bar-container .search-bar-wrap{width:100%!important;max-width:100%!important;box-sizing:border-box!important;}
                `);
                // 搜索筛选新增「全部」并设为默认：搜演员/片商等不用再切换筛选
                (() => {
                    let $sel = $("#search-bar-container select").first();
                    if (!$sel.length || $sel.find("option[value='sky-all']").length) return;
                    $sel.prepend('<option value="sky-all">全部</option>');
                    $sel.val("sky-all");
                    let form = $sel.closest("form")[0];
                    if (form) form.addEventListener("submit", (e) => {
                        if ($sel.val() !== "sky-all") return;
                        e.preventDefault();
                        let q = $(form).find("input[type='text'],input[name='q']").first().val() || "";
                        location.href = "/search?q=" + encodeURIComponent(q) + "&f=all";
                    }, true);
                })();
                // 搜索筛选改自定义下拉，选中颜色跟随主题色（原生下拉无法改色）
                (() => {
                    let tc = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                    if (!tc) return;
                    let $sel = $("#search-bar-container select").first();
                    if (!$sel.length || $sel.data("skyCustom")) return;
                    $sel.data("skyCustom", 1);
                    let $btn = $('<button type="button" class="sky-filter-btn"></button>');
                    $btn.text($sel.find("option:selected").text());
                    $btn.css({background:"#fff",border:"1px solid #dbdbdb",height:"100%",padding:"0 32px 0 12px",cursor:"pointer",fontSize:"inherit",whiteSpace:"nowrap",textAlign:"left"});
                    let $menu = $('<div class="sky-filter-menu"></div>');
                    $menu.css({position:"absolute",background:"#fff",border:"1px solid #dbdbdb",zIndex:9999,display:"none",boxShadow:"0 2px 8px rgba(0,0,0,.15)"});
                    $sel.find("option").each((i, op) => {
                        let $item = $('<div></div>').text(op.text);
                        $item.css({padding:"8px 14px",cursor:"pointer"});
                        if (op.selected) $item.css({background:tc,color:GM_getValue('theme_text_color','#FFFFFF')});
                        $item.on("mouseenter", () => { if (!op.selected) $item.css({background:tc,color:GM_getValue('theme_text_color','#FFFFFF')}); });
                        $item.on("mouseleave", () => { if (!op.selected) $item.css({background:"#fff",color:"inherit"}); });
                        $item.on("click", () => {
                            $sel.val(op.value).trigger("change");
                            $btn.text(op.text);
                            $menu.hide();
                            $menu.children().css({background:"#fff",color:"inherit"});
                            $item.css({background:tc,color:GM_getValue('theme_text_color','#FFFFFF')});
                        });
                        $menu.append($item);
                    });
                    $sel.hide().after($btn);
                    document.body.appendChild($menu[0]);
                    $btn.on("click", (e) => {
                        e.stopPropagation();
                        let r = $btn[0].getBoundingClientRect();
                        $menu.css({left:(r.left+window.scrollX)+"px",top:(r.bottom+window.scrollY)+"px",display:"block",width:r.width+"px",boxSizing:"border-box"});
                    });
                    $(document).on("click.skyFilter", () => $menu.hide());
                })();
                // 全站容器撑宽与瀑布流列表页一致
                GM_addStyle(`
                    section.section>.container{max-width:calc(100% - 32px)!important;width:auto!important;}
                `);
                // 筛选类型行第一个「影片」改「全部」
                (() => {
                    if (!location.pathname.startsWith("/search")) return;
                    let $first = $(".tabs.is-boxed li a").filter((i, el) => $(el).text().trim() === "影片").first();
                    if ($first.length && !$first.prev().is(".sky-all-tab")) {
                        let $all = $first.clone().addClass("sky-all-tab").text("全部");
                        $all[0].href = $first[0].href + ($first[0].href.includes("?") ? "&" : "?") + "f=all";
                        let $li = $first.closest("li");
                        let $allLi = $('<li></li>').append($all);
                        if (new URLSearchParams(location.search).get("f") === "all") {
                            $li.removeClass("is-active");
                            $allLi.addClass("is-active");
                        }
                        if ($li.length) $li.before($allLi);
                        else $first.before($all);
                    }
                })();
                // 搜索结果页顶部加一行演员结果：借用页面「演員」标签链接抓取，不猜参数
                (() => {
                    if (!location.pathname.startsWith("/search")) return;
                    let $tab = $("a").filter((i, el) => $(el).text().trim() === "演員" && /[?&]f=/.test(el.href)).first();
                    if (!$tab.length || $(".sky-actor-row").length) return;
                    fetch($tab[0].href, { credentials: "same-origin" })
                        .then(r => r.text())
                        .then(html => {
                            let doc = new DOMParser().parseFromString(html, "text/html");
                            let items = $(doc).find(".movie-list .item, .actors .item, .actor-list .item, a[href*='/actors/']").slice(0, 8);
                            let $row = $('<div class="sky-actor-row" style="background:#fff;padding:12px 16px;margin:0 0 16px;"></div>');
                            $row.append('<div style="font-weight:bold;margin-bottom:8px;">演員</div>');
                            let $flex = $('<div style="display:flex;gap:16px;flex-wrap:wrap;"></div>');
                            items.each((i, el) => {
                                let $a = $(el).is("a") ? $(el) : $(el).find("a").first();
                                if (!$a.length || !$a.find("img").length) return;
                                if (["有碼", "無碼", "歐美"].includes($a.text().trim())) return;
                                let $clone = $a.clone();
                                $clone.attr({ target: "_blank", rel: "noopener" });
                                $clone.find("img").css({ width: "90px", height: "auto", display: "block" });
                                $flex.append($('<div style="width:90px;text-align:center;font-size:13px;"></div>').append($clone));
                            });
                            if (!$flex.children().length) $row.hide();
                            $row.append($flex);
                            let $anchor = $(".movie-list").first();
                            if ($anchor.length) $anchor.before($row);
                            else {
                                let $empty = $("*").filter((i, el) => $(el).children().length === 0 && $(el).text().trim() === "暫無內容").first();
                                if ($empty.length) $empty.before($row);
                                else $(".container").first().append($row);
                            }
                        })
                        .catch(() => {});
                })();
                // 全站搜索框样式：列表页等其他界面同步应用主题色与等高对齐
                (() => {
                    let themeColor = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                    let $input = $("input[type='text'],input[name='q']").filter((i, el) => $(el).is(":visible")).first();
                    if (!$input.length) return;
                    let $node = $input;
                    for (let up = 0; up < 6 && $node.length; up++) {
                        if ($node.parent().hasClass("container")) break;
                        $node = $node.parent();
                    }
                    $node.find("select, input[type='text'], input:not([type])").each((i, el) => {
                        el.style.setProperty("height", "auto", "important");
                        el.style.setProperty("align-self", "stretch", "important");
                        el.style.setProperty("box-sizing", "border-box", "important");
                        let p = el.parentElement;
                        if (p) {
                            p.style.setProperty("display", "flex", "important");
                            p.style.setProperty("align-items", "stretch", "important");
                        }
                    });
                    if (themeColor) {
                        let themeText = GM_getValue('theme_text_color', '#FFFFFF');
                        GM_addStyle("#lists a.item.box{background-color:#fff!important;color:#000!important;box-shadow:inset 0 0 0 2px " + themeColor + "!important;}#lists a.item.box,#lists a.item.box *{color:#000!important;}#lists .plain-grid-list{display:grid!important;grid-template-columns:repeat(4,1fr)!important;gap:12px!important;}#tabs-container{border-top-color:" + themeColor + "!important;}.tabs.is-boxed,#search-bar-container.columns{display:flex!important;overflow:visible!important;max-width:100%!important;box-sizing:border-box!important;overflow:hidden!important;}section.section .container,#search-bar-container,#search-bar-container>.column{min-width:0!important;}.search-panel .control.is-expanded{flex:1 1 auto!important;min-width:0!important;}#video-search{width:100%!important;min-width:0!important;}nav.sub-header{display:none!important;}.loading,.is-loading-text{display:none!important;}#search-bar-container .tooltip::after{display:none!important;}#search-bar-container .tooltip::before{top:100%!important;bottom:auto!important;transform:translate(-85%,8px)!important;}.search-bar-wrap{max-width:100%!important;box-sizing:border-box!important;padding-right:16px!important;}#offusernum::-webkit-outer-spin-button,#offusernum::-webkit-inner-spin-button{-webkit-appearance:none!important;margin:0!important;}.tabs.is-boxed{border-bottom:none!important;}.tabs.is-boxed a:hover,.toolbar .button:hover{background-color:" + themeColor + "!important;color:" + themeText + "!important;}.tabs.main-tabs ul,.main-tabs-wrap{border-bottom:none!important;}.toolbar{padding-bottom:0!important;}.toolbar .buttons{margin-bottom:0!important;}.toolbar .button{color:#000!important;border:1px solid " + themeColor + "!important;margin-right:-1px!important;}.toolbar .button.is-selected,.toolbar .button.is-info{color:" + themeText + "!important;font-weight:bold!important;}.sky-sort-btn{background-color:#fff!important;color:#000!important;}.sky-sort-btn.is-selected{background-color:" + themeColor + "!important;color:" + themeText + "!important;font-weight:bold!important;}.sky-sort-btn:hover{background-color:" + themeColor + "!important;color:" + themeText + "!important;}.tabs.is-boxed ul{flex:none!important;border-bottom:none!important;}.tabs.is-boxed a{border:none!important;font-weight:normal!important;}.tabs.is-boxed ul{border-bottom:1px solid " + themeColor + "!important;}.tabs.is-boxed li.is-active a{background-color:" + themeColor + "!important;color:" + themeText + "!important;font-weight:bold!important;}.tabs,.tabs ul,.tabs a{border-bottom-color:" + themeColor + "!important;}.magnet-view{position:relative!important;}.magnet-view-menu{left:0!important;right:0!important;width:auto!important;min-width:100%!important;}.magnet-view-menu .dropdown-content{width:100%!important;}.magnet-view-menu button.dropdown-item.is-active{background-color:" + themeColor + "!important;color:" + themeText + "!important;}.magnet-view-menu button.dropdown-item:hover{background-color:" + themeColor + "!important;color:" + themeText + "!important;}");
                        $node.find("*").addBack().each((i, el) => {
                            let bg = getComputedStyle(el).backgroundColor;
                            if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent"
                                && bg !== "rgb(255, 255, 255)") {
                                el.style.setProperty("background-color", themeColor, "important");
                            }
                        });
                    }
                })();

                // 详情页版面：适应页面宽度；左栏封面/信息/磁链/评论，
                // 右栏约1/3放剧照图，下方接两栏推荐（TA還出演過 / 你可能也喜歡）
                // 实现：主内容各区块内联限宽66%靠左，边栏挂在body上绝对定位右侧。
                if ($("div.video-detail").length && !$(".sky-side-col").length) {
                    document.body.classList.add("sky-javdb-detail");
                    GM_addStyle(`
                        body.sky-javdb-detail .container{max-width:calc(100% - 32px)!important;width:auto!important;margin-left:16px!important;margin-right:16px!important;padding-left:0!important;padding-right:0!important;}
                        .sky-side-col{position:absolute;right:30px;width:calc(33% - 30px);z-index:3;}
                        .sky-side-col *{max-width:100%!important;box-sizing:border-box;}
                        .sky-detail-columns{display:flex!important;align-items:flex-start;}
                        .sky-cover-column{flex:1 1 auto!important;max-width:none!important;min-width:0;}
                        .sky-cover-column img.video-cover{width:100%!important;height:100%!important;object-fit:contain!important;}
                        .sky-info-column{flex:0 0 240px!important;max-width:240px!important;}
                        .sky-side-col .movie-list{display:grid!important;grid-template-columns:repeat(3,1fr);gap:10px;}
                        .sky-side-col .movie-list .item{width:auto!important;max-width:none!important;margin:0!important;}
                        .sky-side-col .movie-list .item img{width:100%!important;height:auto!important;}
                        .sky-side-col .video-title{font-size:13px;}
                        body.sky-javdb-detail{overflow-x:hidden;}
                        body.sky-javdb-detail .container{box-sizing:border-box!important;}
                        body.sky-javdb-detail h1,body.sky-javdb-detail h2{overflow-wrap:anywhere!important;}
                        .sky-cover-column{max-width:calc(100% - 256px)!important;min-width:0!important;}
                        .sky-cover-column img{max-width:100%!important;height:auto!important;}
                        @media (max-width:1250px){
                            .sky-side-col{position:static!important;width:auto!important;margin:16px 0!important;}
                            .sky-detail-columns{flex-direction:column!important;}
                            body.sky-javdb-detail .container>*{width:100%!important;max-width:100%!important;}
                            .sky-cover-column,.sky-info-column{flex:1 1 auto!important;max-width:none!important;width:100%!important;}
                            .sky-magnet-grid>.sky-magnet-cell{flex:0 0 calc((100% - 10px)/2)!important;max-width:calc((100% - 10px)/2)!important;}
                            body.sky-javdb-detail input[type='text'],body.sky-javdb-detail input[name='q']{display:block!important;}
                        }
                    `);
                    let $detail = $("div.video-detail").first();
                    let $container = $detail.closest(".container");
                    if (!$container.length) $container = $detail.parent();
                    // 找剧照图容器
                    let $stills = $(".tile-images,.preview-images,.sample-images").filter((i, el) => $(el).find("img").length >= 2).first();
                    if (!$stills.length) {
                        let best = null, bestLen = Infinity;
                        $("div").each((i, el) => {
                            if ($(el).closest(".movie-list").length) return;
                            let imgs = $(el).find("img").filter((j, img) => /sample|thumb/i.test(img.src || ""));
                            if (imgs.length < 4) return;
                            let len = $(el).html().length;
                            if (len < bestLen) { bestLen = len; best = el; }
                        });
                        if (best) $stills = $(best).addClass("sky-stills");
                    }
                    // 边栏挂body，剧照在上、推荐在下，顶部与标题对齐
                    let skySimple = GM_getValue('db_simple', 0);
                    let $sideCol = $(`<aside class="sky-side-col"></aside>`);
                    document.body.appendChild($sideCol[0]);
                    if (skySimple && $stills.length) { $stills.hide(); }
                    if (!skySimple && $stills.length) {
                        $stills[0].style.setProperty("display", "grid", "important");
                        $stills[0].style.setProperty("grid-template-columns", "1fr 1fr 1fr 1fr", "important");
                        $stills[0].style.setProperty("gap", "8px", "important");
                        $stills[0].style.setProperty("margin-bottom", "0", "important");
                        $stills.find("a,div").each((i, el) => {
                            el.style.setProperty("width", "auto", "important");
                            el.style.setProperty("margin", "0", "important");
                        });
                        $stills.find("img").each((i, img) => {
                            img.style.setProperty("width", "100%", "important");
                            img.style.setProperty("height", "auto", "important");
                            img.style.setProperty("display", "block", "important");
                        });
                        // 记下剧照原位置的祖先链，移走后隐藏留下的背景空壳
                        let stillsAncestors = $stills.parentsUntil("body").toArray();
                        // 剧照区加标题和浅灰背景，样式同推荐栏
                        let $stillsWrap = $(`<div class="sky-stills-wrap"></div>`);
                        $stillsWrap[0].style.setProperty("margin-bottom", "20px", "important");
                        let $stillsTitle = $(`<div>劇照</div>`);
                        $stillsTitle[0].style.setProperty("background", "#8a8a8a", "important");
                        $stillsTitle[0].style.setProperty("color", "#fff", "important");
                        $stillsTitle[0].style.setProperty("font-weight", "bold", "important");
                        $stillsTitle[0].style.setProperty("font-size", "18px", "important");
                        $stillsTitle[0].style.setProperty("padding", "12px 16px", "important");
                        let $stillsBody = $(`<div></div>`);
                        $stillsBody[0].style.setProperty("background", "#fff", "important");
                        $stillsBody[0].style.setProperty("padding", "12px", "important");
                        $stillsBody.append($stills);
                        $stillsWrap.append($stillsTitle).append($stillsBody);
                        $sideCol.append($stillsWrap);
                        stillsAncestors.forEach(el => {
                            let $el = $(el);
                            if ($el.is($container) || $el.closest(".sky-side-col").length) return;
                            if (!$el.find("img,input,#magnets-content").length
                                && $.trim($el.text()).length < 5
                                && $el.height() < 250) {
                                $el.hide();
                            }
                        });
                    }
                    // 找两栏推荐并移入边栏：按标题文字定位区块，找不到再按影片列表定位；
                    // 推荐栏可能是页面加载后才渲染的，延迟重试几次。
                    let moveRelated = () => {
                        let sections = [];
                        $("h1,h2,h3,h4,div,span,p").each((i, el) => {
                            let t = $.trim(el.textContent || "");
                            if (!/^(TA\(們\)還出演過|TA\(们\)还出演过|你可能也喜歡|你可能也喜欢)$/.test(t)) return;
                            if ($(el).closest(".sky-side-col").length) return;
                            let $sec = $(el);
                            for (let up = 0; up < 6; up++) {
                                let $parent = $sec.parent();
                                if (!$parent.length || $parent.is("body")) break;
                                $sec = $parent;
                                if ($sec.find("a[href*='/v/']").length >= 4) break;
                            }
                            if ($sec.find("a[href*='/v/']").length >= 4
                                && !sections.some(x => x[0] === $sec[0] || $.contains(x[0], $sec[0]))) {
                                sections.push($sec);
                            }
                        });
                        if (!sections.length) {
                            $(".movie-list").filter((i, el) => $(el).find(".item").length >= 4
                                && !$(el).closest(".sky-side-col").length).each((i, list) => {
                                sections.push($(list));
                            });
                        }
                        sections.forEach($sec => {
                            $sec[0].style.removeProperty("width");
                            $sec[0].style.removeProperty("max-width");
                            $sec[0].style.setProperty("margin-bottom", "20px", "important");
                            $sideCol.append($sec);
                            // 海报重建为五列网格，9张正好两行显示，海报更大
                            let itemRoots = [];
                            $sec.find("img").each((i, img) => {
                                let $root = $(img);
                                for (let up = 0; up < 6; up++) {
                                    let $parent = $root.parent();
                                    if (!$parent.length || $parent.is($sec)) break;
                                    let siblings = $parent.children().filter((j, k) => $(k).find("img").length);
                                    if (siblings.length >= 4) break;
                                    $root = $parent;
                                }
                                if ($root.find("img").length === 1
                                    && !itemRoots.some(x => x[0] === $root[0] || $.contains(x[0], $root[0]))) {
                                    itemRoots.push($root);
                                }
                            });
                            console.log("[Jav Plus] 推荐海报条目:", itemRoots.length);
                            if (itemRoots.length >= 4) {
                                let $grid = $(`<div class="sky-related-grid"></div>`);
                                $grid[0].style.setProperty("display", "grid", "important");
                                $grid[0].style.setProperty("grid-template-columns", "repeat(4,minmax(0,1fr))", "important");
                                $grid[0].style.setProperty("width", "100%", "important");
                                $grid[0].style.setProperty("box-sizing", "border-box", "important");
                                $grid[0].style.setProperty("gap", "8px", "important");
                                $grid[0].style.setProperty("align-items", "start", "important");
                                $grid[0].style.setProperty("padding", "10px", "important");
                                $grid[0].style.setProperty("background", "#fff", "important");
                                $sec.append($grid);
                                $sec.children().each((i, el) => {
                                    if (el !== $grid[0] && i > 0) $(el).hide();
                                });
                                itemRoots.slice(4).forEach($root => $root.hide());
                                itemRoots.slice(0, 4).forEach($root => {
                                    $root[0].style.setProperty("width", "auto", "important");
                                    $root[0].style.setProperty("min-width", "0", "important");
                                    $root[0].style.setProperty("max-width", "100%", "important");
                                    $root[0].style.setProperty("margin", "0", "important");
                                    $root[0].style.setProperty("float", "none", "important");
                                    $root[0].style.setProperty("overflow", "hidden", "important");
                                    // 条目内部可能有固定宽度的封面容器，一并压到格子宽度内
                                    $root.find("*").each((i, el) => {
                                        el.style.setProperty("max-width", "100%", "important");
                                        el.style.setProperty("min-width", "0", "important");
                                    });
                                    $root.find("img").each((i, img) => {
                                        img.style.setProperty("width", "100%", "important");
                                        img.style.setProperty("height", "auto", "important");
                                        img.style.setProperty("display", "block", "important");
                                    });
                                    $root[0].style.setProperty("align-self", "start", "important");
                                    // 文字部分最多三行，超出省略号
                                    let $textEl = null;
                                    $root.find("a,div,span,p").each((i, el) => {
                                        let t = $.trim($(el).text());
                                        if (t.length > 20 && !$(el).find("img").length) {
                                            if (!$textEl || t.length <= $.trim($textEl.text()).length) $textEl = $(el);
                                        }
                                    });
                                    if ($textEl) {
                                        $textEl[0].style.setProperty("display", "-webkit-box", "important");
                                        $textEl[0].style.setProperty("-webkit-line-clamp", "3", "important");
                                        $textEl[0].style.setProperty("-webkit-box-orient", "vertical", "important");
                                        $textEl[0].style.setProperty("overflow", "hidden", "important");
                                    }
                                    $grid.append($root);
                                });
                            }
                        });
                        $sideCol.find("a[href*='/v/']").attr({ target: "_blank", rel: "noopener" });
                        console.log("[Jav Plus] 推荐栏移入边栏:", sections.length);
                        return sections.length;
                    };
                    if (skySimple) {
                        let hideRelated = () => {
                            $(".movie-list").hide(); GM_addStyle(".video-detail > .columns:not([data-controller]){height:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;}");
                            $("article.message.video-panel").filter((i, el) => /TA\(們\)還出演過|TA\(们\)还出演过|你可能也喜歡|你可能也喜欢/.test(el.textContent || "")).hide();
                            $(".message-body").filter((i, el) => !$(el).find("img:visible,input,a:visible").length && $.trim(el.textContent || "").length < 5).closest("article.message").hide();
                        };
                        hideRelated(); [600,1500,3000].forEach(ms => setTimeout(hideRelated, ms));
                        let $mag = $("#magnets-content").first();
                        if ($mag.length) {
                            let $block = $mag;
                            for (let up = 0; up < 6; up++) { let $p = $block.parent(); if (!$p.length || $p.is($container) || $p.is("body")) break; $block = $p; if ($block.find(".tabs").length) break; }
                            $block[0].style.setProperty("width", "100%", "important");
                            $block[0].style.setProperty("max-width", "100%", "important");
                            let $ctrl = $block.closest("[data-controller='movie-tab']"); $sideCol.append($ctrl.length ? $ctrl : $block);
                            $sideCol[0].style.setProperty("background", "#fff", "important");
                            $sideCol[0].style.setProperty("overflow-y", "auto", "important");
                            $sideCol[0].style.setProperty("padding", "12px 0 12px 12px", "important");
                            $sideCol[0].style.setProperty("box-sizing", "border-box", "important");
                            let fitSide = () => { let mc = document.getElementById("magnets-content"); if (mc) { mc.style.setProperty("width", "100%", "important"); mc.style.setProperty("max-width", "100%", "important"); } let r = $detail[0].getBoundingClientRect(); let c = ($detail.find(".sky-detail-columns").first()[0] || $detail.find("img.video-cover").first()[0]).getBoundingClientRect(); let h = Math.max(0, window.innerHeight - c.top - Math.max(0, c.left)); $sideCol.css({top: (c.top + window.scrollY) + "px", height: h + "px"}); let lc = $detail.find(".sky-detail-columns").first()[0]; if (lc) { lc.style.setProperty("min-height", h + "px", "important"); lc.style.setProperty("height", h + "px", "important"); lc.style.setProperty("box-sizing", "border-box", "important"); let ci = $detail.find("img.video-cover").first()[0]; if (ci) { ci.style.setProperty("height", (h - 24) + "px", "important"); ci.style.setProperty("max-height", (h - 24) + "px", "important"); } let t = $detail.find("h2").first()[0] || document.querySelector(".video-detail h2"); if (t) { t.style.setProperty("width", lc.getBoundingClientRect().width + "px", "important"); t.style.setProperty("max-width", "100%", "important"); } } };
                            fitSide(); requestAnimationFrame(fitSide); let fitN = 0; let fitTimer = setInterval(() => { fitSide(); if (++fitN > 30) clearInterval(fitTimer); }, 100); $detail.find("img.video-cover").first().on("load", fitSide); ["reviews","lists"].forEach(id => { let rev = document.getElementById(id); if (rev) { let loading = false; let loadMore = async () => { if (loading || rev.scrollTop + rev.clientHeight < rev.scrollHeight - 300) return; let btn = rev.querySelector("a.pagination-next"); if (!btn) return; loading = true; try { let html = await (await fetch(btn.href, {headers: {"X-Requested-With": "XMLHttpRequest"}})).text(); let doc = new DOMParser().parseFromString(html, "text/html"); let src = doc.querySelector("#" + id) || doc.body; let anchor = btn.closest("nav") || btn; let curArt = rev.querySelector("article"); let srcArt = src.querySelector("article"); if (curArt && srcArt) { [...srcArt.children].forEach(e => curArt.appendChild(document.importNode(e, true))); } else { [...src.children].filter(e => !e.querySelector("a.pagination-next") && !e.classList.contains("pagination")).forEach(e => rev.insertBefore(document.importNode(e, true), anchor)); } let next = src.querySelector("a.pagination-next"); if (next) btn.href = next.href; else anchor.remove(); } catch (e) {} loading = false; }; rev.addEventListener("scroll", loadMore); setInterval(() => { if (rev.offsetParent) loadMore(); }, 1000); } });
                                let lastW = window.innerWidth; window.addEventListener("resize", () => { if (Math.abs(window.innerWidth - lastW) > 2) { lastW = window.innerWidth; fitSide(); } });
                            
                            GM_addStyle("html,body.sky-javdb-detail{overflow:hidden!important;}.sky-side-col{overflow:hidden!important;}.sky-side-col [data-controller='movie-tab'],.sky-side-col .column{height:100%!important;width:100%!important;max-width:100%!important;display:flex!important;flex-direction:column!important;}#tabs-container{flex:1!important;min-height:0!important;display:flex!important;flex-direction:column!important;}#magnets,#reviews,#lists{overflow-y:auto!important;flex:1!important;min-height:0!important;width:100%!important;max-width:100%!important;}#magnets-content,.sky-magnet-grid{width:100%!important;max-width:100%!important;}.sky-side-col *{max-width:100%!important;}.sky-side-col .column{padding-right:0!important;}#magnets .video-panel,#magnets .message-body{width:100%!important;max-width:100%!important;box-sizing:border-box!important;}#magnets{background:#f5f5f5!important;}#magnets .video-panel{background:transparent!important;}#magnets,#reviews,#lists{margin-right:-12px!important;padding-right:0!important;box-sizing:border-box!important;}@media (max-width:1250px){html,body.sky-javdb-detail{overflow:auto!important;}}");
                                                    }
                    } else {
                        ["reviews","lists"].forEach(idn => { let rev = document.getElementById(idn); if (!rev) return; let loading = false, sized = false; let loadMore = async () => { if (loading || rev.scrollTop + rev.clientHeight < rev.scrollHeight - 300) return; let btn = rev.querySelector("a.pagination-next"); if (!btn) return; loading = true; try { let html = await (await fetch(btn.href, {headers: {"X-Requested-With": "XMLHttpRequest"}})).text(); let doc = new DOMParser().parseFromString(html, "text/html"); let src = doc.querySelector("#" + idn) || doc.body; let anchor = btn.closest("nav") || btn; let curArt = rev.querySelector("article"); let srcArt = src.querySelector("article"); if (curArt && srcArt) { [...srcArt.children].forEach(e => curArt.appendChild(document.importNode(e, true))); } let next = src.querySelector("a.pagination-next"); if (next) btn.href = next.href; else anchor.remove(); } catch (e) {} loading = false; }; rev.addEventListener("scroll", loadMore); GM_addStyle(".video-detail > .columns:not([data-controller]){height:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;}"); GM_addStyle(".sky-cover-column img.video-cover{max-height:calc(100vh - 400px)!important;}body.sky-javdb-detail section.section{padding-bottom:16px!important;}#magnets,#reviews,#lists{background:#f5f5f5!important;}#magnets .video-panel,#reviews .video-panel,#lists .video-panel{background:transparent!important;}"); let sizePanels = () => { let side3 = document.querySelector(".sky-side-col"); let tabs3 = document.querySelector(".tabs"); if (side3 && tabs3) { let hh3 = side3.getBoundingClientRect().bottom - 20 - tabs3.getBoundingClientRect().bottom; ["magnets","reviews","lists"].forEach(id3 => { let p3 = document.getElementById(id3); if (p3 && hh3 > 100) { p3.style.setProperty("height", hh3 + "px", "important"); p3.style.setProperty("overflow-y", "auto", "important"); } }); } }; sizePanels(); requestAnimationFrame(sizePanels); let sizeN = 0; let sizeTimer = setInterval(() => { sizePanels(); if (++sizeN > 30) clearInterval(sizeTimer); }, 100); setInterval(() => { if (!rev.offsetParent) return; if (!sized) { let art = rev.querySelector("article"); let kids = art ? [...art.children].filter(e => e.getBoundingClientRect().height > 0) : []; if (kids.length > 1) { let side = document.querySelector(".sky-side-col"); let h = side ? side.getBoundingClientRect().bottom - rev.getBoundingClientRect().top : kids[kids.length - 1].getBoundingClientRect().bottom - kids[0].getBoundingClientRect().top; if (h > 100) { rev.style.setProperty("height", h + "px", "important"); rev.style.setProperty("overflow-y", "auto", "important"); sized = true; } } } loadMore(); let side2 = document.querySelector(".sky-side-col"); let tabs = document.querySelector(".tabs"); if (side2 && tabs) { let hh = side2.getBoundingClientRect().bottom - 20 - tabs.getBoundingClientRect().bottom; ["magnets","reviews","lists"].forEach(id2 => { let p = document.getElementById(id2); if (p && hh > 100) { p.style.setProperty("height", hh + "px", "important"); p.style.setProperty("overflow-y", "auto", "important"); } }); } }, 1000); });
                        moveRelated();
                        [600, 1500, 3000].forEach(ms => setTimeout(moveRelated, ms));
                    }
                    // 主内容限宽靠左：对容器及页面上所有.container的直属区块内联限宽，
                    // 搜索/热搜区块保持整行。内联!important避免被站点样式覆盖。
                    let limitWidth = (el) => {
                        el.style.setProperty("width", "calc(67% - 11px)", "important");
                        el.style.setProperty("max-width", "calc(67% - 11px)", "important");
                        el.style.setProperty("margin-left", "0", "important");
                        el.style.setProperty("margin-right", "auto", "important");
                    };
                    if (window.innerWidth > 1100) {
                        // 搜索框区域保持完整显示（整宽、高度自适应），与列表页一致
                    let $searchInput = $("input[type='text'],input[name='q']").filter((i, el) => $(el).is(":visible")).first();
                    if ($searchInput.length) {
                        let $node = $searchInput;
                        for (let up = 0; up < 6 && $node.length; up++) {
                            $node[0].style.setProperty("height", "auto", "important");
                            $node[0].style.setProperty("max-height", "none", "important");
                            $node[0].style.setProperty("overflow", "visible", "important");
                            if ($node.parent().is($container)) {
                                // 搜索框左右边界与左右区域外边界对齐
                                $node[0].style.setProperty("width", "100%", "important");
                                $node[0].style.setProperty("max-width", "100%", "important");
                                $node[0].style.setProperty("margin-left", "0", "important");
                                $node[0].style.setProperty("margin-right", "0", "important");
                                $node[0].style.setProperty("padding-left", "0", "important");
                                $node[0].style.setProperty("padding-right", "0", "important");
                                // 内层搜索条同样撑满，避免被自身边距/限宽缩进（列表页对齐、详情页缩进即此因）
                                $node.children().each((i, el) => {
                                    el.style.setProperty("width", "100%", "important");
                                    el.style.setProperty("max-width", "100%", "important");
                                    el.style.setProperty("margin-left", "0", "important");
                                    el.style.setProperty("margin-right", "0", "important");
                                    el.style.setProperty("box-sizing", "border-box", "important");
                                });
                                // 筛选框与输入框自适应等高对齐
                                $node.find("select, input[type='text'], input:not([type])").each((i, el) => {
                                    el.style.setProperty("height", "auto", "important");
                                    el.style.setProperty("align-self", "stretch", "important");
                                    el.style.setProperty("box-sizing", "border-box", "important");
                                    el.style.setProperty("margin-top", "0", "important");
                                    el.style.setProperty("margin-bottom", "0", "important");
                                    let p = el.parentElement;
                                    if (p) {
                                        p.style.setProperty("display", "flex", "important");
                                        p.style.setProperty("align-items", "stretch", "important");
                                    }
                                });
                                // 搜索框主题色：设置里可选，默认原色；推荐 深灰色 #4a4a4a
                                let themeColor = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                                if (themeColor) {
                                    $node.find("*").addBack().each((i, el) => {
                                        let bg = getComputedStyle(el).backgroundColor;
                                        if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent"
                                            && bg !== "rgb(255, 255, 255)") {
                                            el.style.setProperty("background-color", themeColor, "important");
                                        }
                                    });
                                }
                                // 左右区域边界内收至与搜索框对齐：量搜索条实际缩进，容器加同等内边距
                                requestAnimationFrame(() => {
                                    let bar = $node.children().filter((i, el) => $(el).is(":visible")).first()[0] || $node[0];
                                    let inset = Math.max(0, Math.round(bar.getBoundingClientRect().left - $container[0].getBoundingClientRect().left));
                                    if (inset > 0 && inset < 80) {
                                        $container[0].style.setProperty("padding-left", inset + "px", "important");
                                        $container[0].style.setProperty("padding-right", inset + "px", "important");
                                        $sideCol[0].style.setProperty("right", (16 + inset) + "px", "important");
                                        $sideCol[0].style.setProperty("width", "calc(33% - " + (16 + inset) + "px)", "important");
                                    }
                                });
                                break;
                            }
                            $node = $node.parent();
                        }
                    }
                    let $pageTitle = $container.find("h1,h2").filter((i, el) => $(el).is(":visible")).first();
                        $(".container").each((i, cont) => {
                            $(cont).children().each((j, el) => {
                                let $el = $(el);
                                let isSearch = $el.find("input[type='text'],input[name='q']").length
                                    || /熱搜|热搜/.test($el.text().slice(0, 20));
                                if (isSearch && !$el.find("div.video-detail").length) return;
                                // 标题单独一行整宽，不跟随左侧限宽
                                if ($pageTitle.length && $.contains(el, $pageTitle[0])
                                    && !$el.find("div.video-detail").length) return;
                                limitWidth(el);
                            });
                        });
                        if ($pageTitle.length) {
                            // 标题移到详情区块正上方、容器直属层级，居中单独一行
                            let $detailChild = $detail;
                            while ($detailChild.parent().length && !$detailChild.parent().is($container)) {
                                $detailChild = $detailChild.parent();
                            }
                            $detailChild.before($pageTitle);
                            $pageTitle[0].style.setProperty("width", "100%", "important");
                            $pageTitle[0].style.setProperty("max-width", "100%", "important");
                            $pageTitle[0].style.setProperty("margin", "16px 0 24px", "important");
                            $pageTitle[0].style.setProperty("text-align", "left", "important");
                        }
                        // 移除封面下方灰白长条：隐藏内容为空的条状区块（剧照移走后留下的空壳等）
                        // 按位置移除封面下方灰白长条：详情区底部到磁链标签之间
                        // 宽而矮、不含图片/输入框/磁链的区块（标签栏本身除外）
                        let detailBottom = $detail.offset().top + $detail.height();
                        let hiddenBars = 0;
                        $("body div,body section").each((i, el) => {
                            let $el = $(el);
                            let top = $el.offset().top;
                            if (top < detailBottom - 5 || top > detailBottom + 250) return;
                            let h = $el.height();
                            if (h < 10 || h > 150) return;
                            if ($el.width() < $container.width() * 0.3) return;
                            if ($el.find("img,input,video,div.video-detail,#magnets-content").length) return;
                            if (/磁鏈|短評|相關清單/.test($el.text())) return;
                            if ($el.closest(".sky-side-col").length) return;
                            $el.hide();
                            hiddenBars++;
                        });
                        console.log("[Jav Plus] 隐藏灰白长条:", hiddenBars,
                            "详情区 top/高/bottom:", Math.round($detail.offset().top),
                            Math.round($detail.height()), Math.round(detailBottom));
                        // 沿详情区祖先链逐层看后续兄弟区块，隐藏磁链标签之前的空条
                        let $node = $detail;
                        for (let up = 0; up < 6 && $node.length; up++) {
                            $node.nextAll().each((i, el) => {
                                let $el = $(el);
                                if (/磁鏈|短評|相關清單/.test($el.text())) return false;
                                if ($el.height() > 5 && $el.height() < 200
                                    && !$el.find("img,input,#magnets-content").length) {
                                    $el.hide();
                                }
                            });
                            $node = $node.parent();
                        }
                        // 兜底：标题/详情/磁链面板本身也限宽
                        [$detail[0], document.querySelector("#magnets-content")].forEach(el => {
                            if (el) limitWidth(el.closest(".container > *") || el);
                        });
                    }
                    // 右侧区域顶端始终与左侧封面区顶端对齐，窗口宽高变化时实时重算
                    let alignSideTop = () => {
                        let $cover = $detail.find("img.video-cover").first();
                        if (skySimple) return;
                        let top = $cover.length ? $cover.offset().top - 12 : $detail.offset().top;
                        $sideCol.css("top", top + "px");
                    };
                    alignSideTop();
                    requestAnimationFrame(alignSideTop);
                    [300, 1000].forEach(ms => setTimeout(alignSideTop, ms));
                    let alignTimer = null;
                    let adaptLayout = () => {
                        if (window.innerWidth <= 1250) {
                            if (!$sideCol.prev().is($detail)) $detail.after($sideCol);
                        } else {
                            if ($sideCol.parent()[0] !== document.body) document.body.appendChild($sideCol[0]);
                            alignSideTop();
                        }
                    };
                    adaptLayout();
                    window.addEventListener("resize", () => {
                        adaptLayout();
                        clearTimeout(alignTimer);
                        alignTimer = setTimeout(adaptLayout, 150);
                    });
                    // 左栏内封面/信息两栏比例
                    let $coverCol = $detail.find("img.video-cover").first().closest(".column");
                    if ($coverCol.length) {
                        $coverCol.parent().addClass("sky-detail-columns");
                        $coverCol.addClass("sky-cover-column");
                        $coverCol.siblings(".column").addClass("sky-info-column");
                    }
                    console.log("[Jav Plus] 详情页布局: 剧照", $stills.length);
                }

                // 列表页：库中已有的影片，海报左上角加「✓ 已在库中」角标
                // 请求只发给115（webapi.115.com），不向javdb发任何额外请求；
                // 先查本地缓存，未缓存的等滚动到附近才逐个排队查询，避免一次并发几十个。
                if (!$("div.video-detail").length && $(".movie-list .item").length) {
                    GM_addStyle(`
                        .sky-list-badge{position:absolute;top:6px;left:6px;z-index:5;background:rgba(35,170,80,.92);color:#fff;font-size:12px;font-weight:700;line-height:1;padding:4px 7px;border-radius:4px;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.35);}
                    `);
                    let addListBadge = (item) => {
                        let $item = $(item);
                        if ($item.find(".sky-list-badge").length) return;
                        let $cover = $item.find(".cover").first();
                        if (!$cover.length) $cover = $item.find("img").first().parent();
                        if (!$cover.length) return;
                        if ($cover.css("position") === "static") $cover.css("position", "relative");
                        $cover.append(`<span class="sky-list-badge">✓ 已在库中</span>`);
                    };
                    let queue = [];
                    let queueRunning = false;
                    let runQueue = () => {
                        if (queueRunning) return;
                        let job = queue.shift();
                        if (!job) return;
                        queueRunning = true;
                        Common.search115Data(job.code, (have) => {
                            if (have) job.items.forEach(addListBadge);
                            // 逐个查询、间隔350ms，115那边看起来和手动逐个搜索差不多
                            setTimeout(() => { queueRunning = false; runQueue(); }, 350);
                        });
                    };
                    let pendingByCode = new Map();
                    let checkItem = (item) => {
                        if (item.dataset.sky115Checked) return;
                        item.dataset.sky115Checked = "1";
                        let code = $.trim($(item).find(".video-title strong").first().text());
                        if (!code) {
                            let m = $.trim($(item).find(".video-title").first().text()).match(/[A-Za-z]{2,}-?\d{2,}/);
                            code = m ? m[0] : "";
                        }
                        if (!code) return;
                        let cached = Common.peek115Cache(code);
                        if (cached) { // 缓存命中：零请求
                            if (cached.h) addListBadge(item);
                            return;
                        }
                        if (pendingByCode.has(code)) { pendingByCode.get(code).items.push(item); return; }
                        let job = { code: code, items: [item] };
                        pendingByCode.set(code, job);
                        queue.push(job);
                        runQueue();
                    };
                    let io = ("IntersectionObserver" in window) ? new IntersectionObserver((entries) => {
                        entries.forEach(en => {
                            if (en.isIntersecting) { io.unobserve(en.target); checkItem(en.target); }
                        });
                    }, { rootMargin: "600px" }) : null;
                    let scanListItems = () => {
                        $(".movie-list .item").each((i, item) => {
                            if (item.dataset.sky115Seen) return;
                            item.dataset.sky115Seen = "1";
                            // 点海报/标题在新标签页打开详情，列表页保持不动
                            $(item).find("a[href*='/v/']").attr({ target: "_blank", rel: "noopener" });
                            if (io) io.observe(item); else checkItem(item);
                        });
                    };
                    scanListItems();
                    // 瀑布流追加新条目时继续处理
                    let scanTimer = null;
                    new MutationObserver(() => {
                        clearTimeout(scanTimer);
                        scanTimer = setTimeout(scanListItems, 500);
                    }).observe(document.body, { childList: true, subtree: true });
                }


                // 非小封面列表
                if (!$("#waterfall").hasClass("v cols-4 vcols-8")) {
                    // 如果没有，加入tabs元素
                    if (!$(".tabs.is-boxed").length) {
                        $("#waterfall").before(`<div class="tabs is-boxed" style="justify-content: flex-end;"></div>`);
                    }
                    // 加入一个锚点
                    $(".tabs.is-boxed").before(`<a name="maodian" style="position: relative;top: -60px;"></a>`);
                    // 加入排序与过滤功能
                    $('.tabs.is-boxed').append(`
                        <div style="display: flex;margin-left:16px;">
                            <div class="is-active" style="border:none;">
                                <a id="javtopusernum" href="#maodian" style="background-color: white;color: #000;font-weight: normal;">
                                    <span>评分人数排序</span>
                                </a>
                            </div>
                            <div class="is-active" style="border:none;">
                                <a id="javtopscore" href="#maodian" style="background-color: white;color: #000;font-weight: normal;">
                                    <span>JAV评分排序</span>
                                </a>
                            </div>
                            <div style="border:none;background-color: white;height: 2.8em;display: flex;">
                                <a href="#maodian" style="color: #000; font-weight: normal;">
                                    <span>评分人数＞</span>
                                </a>
                                <input id="offusernum" name="offusernum" class="input" placeholder="0" min="0" max="9999" type="number"
                                        style="height: 1.5em;width: 5.5em;padding: 2px;margin: 0.6em 1em 0 0;">
                            </div>
                        </div>
                    `);

                    (() => { let rating = document.getElementById("javtopusernum"); let sortGroup = document.querySelector(".toolbar-sort"); if (rating && !sortGroup && !/按發布日期排序|按发布日期排序/.test(document.body.textContent)) rating.parentElement.parentElement.style.display = "none"; if (rating && sortGroup && !/按發布日期排序|按发布日期排序/.test(document.body.textContent)) { let box = rating.parentElement.parentElement; let btns = [...sortGroup.querySelectorAll("a.button")]; if (box && btns.length) { let holder = document.createElement("div"); holder.style.display = "inline-flex"; holder.style.alignItems = "stretch"; holder.style.marginRight = "2px"; holder.style.marginLeft = "auto"; let navA = document.querySelector(".tabs.main-tabs ul a"); btns.forEach(b => { b.classList.add('sky-sort-btn'); b.style.marginBottom = "0"; b.style.marginRight = "-1px"; b.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); b.style.boxSizing = "border-box"; b.style.display = "flex"; b.style.alignItems = "center"; b.style.padding = "0 12px"; if (navA) { b.style.height = navA.getBoundingClientRect().height + "px"; b.style.fontSize = getComputedStyle(navA).fontSize; } if (b.classList.contains("is-selected")) { b.style.setProperty("background-color", GM_getValue('search_theme_color','#3273dc'), "important"); b.style.setProperty("color", GM_getValue('theme_text_color','#fff'), "important"); b.style.fontWeight = "bold"; } else {  b.style.fontWeight = "normal"; } holder.appendChild(b); }); box.style.display = "inline-flex"; box.style.alignItems = "stretch"; if (navA) box.style.height = navA.getBoundingClientRect().height + "px"; [...box.children].forEach(c => { c.style.height = "100%"; c.style.border = "none"; c.style.marginLeft = "-1px"; c.style.display = "flex"; c.style.alignItems = "center"; }); box.querySelectorAll("a").forEach(a => { a.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); a.style.boxSizing = "border-box"; a.style.marginTop = "-1px"; a.style.display = "flex"; a.style.alignItems = "center"; a.style.padding = "0 12px"; a.style.height = "100%"; if (navA) a.style.fontSize = getComputedStyle(navA).fontSize; }); let third = box.querySelector("input").parentElement; if (third) { third.style.border = "1px solid " + GM_getValue('search_theme_color','#dbdbdb'); third.style.boxSizing = "border-box"; third.style.marginLeft = "-1px"; let ta = third.querySelector("a"); if (ta) { ta.style.setProperty("border", "none", "important"); ta.style.marginTop = "0"; } let inp = box.querySelector("input"); if (inp && !inp.nextElementSibling) { let unit = document.createElement("span"); unit.textContent = "人"; unit.style.marginRight = "12px"; inp.after(unit); inp.style.margin = "auto 4px auto 0"; inp.style.height = "24px"; inp.style.width = "2.5em"; inp.style.appearance = "textfield"; inp.style.backgroundColor = "#fff"; third.addEventListener("mouseenter", () => third.style.backgroundColor = GM_getValue('search_theme_color','#fff')); third.addEventListener("mouseleave", () => third.style.backgroundColor = "#fff"); } } box.parentElement.insertBefore(holder, box); sortGroup.remove(); } } })();
                    (() => { let sortBtn = [...document.querySelectorAll("a,button")].find(e => /按發布日期排序|按发布日期排序/.test(e.textContent)); let rating = document.getElementById("javtopusernum"); if (sortBtn && rating) { let box = rating.parentElement.parentElement; let wrap = sortBtn.parentElement; if (box && wrap) { box.style.marginLeft = "16px"; box.style.verticalAlign = "top"; box.style.marginTop = "0"; box.style.display = "inline-flex"; box.style.alignItems = "stretch"; box.style.height = sortBtn.getBoundingClientRect().height + "px"; [...box.children].forEach(c => { c.style.height = "100%"; c.style.border = "none"; c.style.marginLeft = "-1px"; c.style.display = "flex"; c.style.alignItems = "center"; }); let third = box.querySelector("input").parentElement; if (third) { third.style.border = "1px solid " + GM_getValue('search_theme_color','#dbdbdb'); third.style.boxSizing = "border-box"; third.style.marginLeft = "-1px"; let ta = third.querySelector("a"); if (ta) { ta.style.setProperty("border", "none", "important"); ta.style.marginTop = "0"; } } let inp = box.querySelector("input"); if (inp) { inp.style.margin = "auto 12px auto 0"; inp.style.height = "24px"; } box.querySelectorAll("a").forEach(a => { a.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); a.style.boxSizing = "border-box"; a.style.marginTop = "-1px"; a.style.display = "flex"; a.style.alignItems = "center"; a.style.padding = "0 12px"; a.style.height = "100%"; let navA2 = document.querySelector(".tabs.is-boxed ul a"); a.style.fontSize = navA2 ? getComputedStyle(navA2).fontSize : getComputedStyle(sortBtn).fontSize; if (navA2) box.style.height = navA2.getBoundingClientRect().height + "px"; }); let inp2 = box.querySelector("input"); if (inp2 && !inp2.nextElementSibling) { let unit = document.createElement("span"); unit.textContent = "人"; unit.style.marginRight = "12px"; inp2.after(unit); inp2.style.marginRight = "4px"; inp2.style.width = "2.5em"; inp2.style.appearance = "textfield"; inp2.style.backgroundColor = "#fff"; let thirdEl = inp2.parentElement; thirdEl.addEventListener("mouseenter", () => thirdEl.style.backgroundColor = GM_getValue('search_theme_color','#fff')); thirdEl.addEventListener("mouseleave", () => thirdEl.style.backgroundColor = "#fff"); } let ta2 = box.querySelector("input").parentElement.querySelector("a"); if (ta2) { ta2.style.setProperty("border", "none", "important"); ta2.style.marginTop = "0"; } wrap.style.display = "flex"; wrap.style.alignItems = "center"; wrap.appendChild(box); let tabsEl = document.querySelector(".tabs.is-boxed"); let toolbar = document.querySelector(".toolbar"); if (tabsEl && toolbar) { tabsEl.style.display = "flex"; tabsEl.style.alignItems = "flex-end"; tabsEl.style.width = "100%"; toolbar.style.marginLeft = "auto"; toolbar.style.marginBottom = "0"; toolbar.querySelectorAll(".button").forEach(b => { b.style.marginBottom = "0"; b.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); let navA = tabsEl.querySelector("ul a"); if (navA) { b.style.height = navA.getBoundingClientRect().height + "px"; b.style.fontSize = getComputedStyle(navA).fontSize; } }); let sc = document.getElementById("search-bar-container"); if (sc) sc.style.setProperty("overflow", "visible", "important"); let fitTabs = () => { if (sc) tabsEl.style.width = sc.getBoundingClientRect().width + "px"; }; fitTabs(); let fitLayout = () => { fitTabs(); let ul = tabsEl.querySelector("ul"); if (ul && ul.getBoundingClientRect().width + 700 + 16 > tabsEl.clientWidth) { tabsEl.style.flexWrap = "wrap"; toolbar.style.marginLeft = "0"; toolbar.style.marginTop = "12px"; toolbar.style.flexBasis = "100%"; box.style.marginLeft = "0"; box.style.marginTop = "0"; } else { tabsEl.style.flexWrap = "nowrap"; toolbar.style.marginLeft = "auto"; toolbar.style.marginTop = "0"; toolbar.style.flexBasis = "auto"; box.style.marginLeft = "16px"; box.style.marginTop = "0"; } }; fitLayout(); window.addEventListener("resize", fitLayout); tabsEl.appendChild(toolbar); } } } })();
                    $('#javtopscore').click(() => {
                        let div_array = $(JAVDB_ITEM_SELECTOR);
                        div_array.sort((a, b) => {
                            let a_score = parseFloat($(a).attr("score"));
                            let b_score = parseFloat($(b).attr("score"));
                            if (a_score > b_score) {
                                return -1;
                            } else if (a_score === b_score) {
                                return 0;
                            } else {
                                return 1;
                            }
                        });
                        // 删除Dom列表数据关系，重新添加排序数据
                        div_array.detach().appendTo("#waterfall");
                        $('#javtopscore').css({"background-color": GM_getValue('search_theme_color','#3273dc'), "color": GM_getValue('theme_text_color','#fff'), "font-weight": "bold"});
                        $('#javtopusernum').css({"background-color": "white", "color": "#000", "font-weight": "normal"});
                    });

                    $('#javtopusernum').click(() => {
                        let div_array = $(JAVDB_ITEM_SELECTOR);
                        div_array.sort((a, b) => {
                            let a_score = parseFloat($(a).attr("usernum"));
                            let b_score = parseFloat($(b).attr("usernum"));
                            if (a_score > b_score) {
                                return -1;
                            } else if (a_score === b_score) {
                                return 0;
                            } else {
                                return 1;
                            }
                        });
                        // 删除Dom列表数据关系，重新添加排序数据
                        div_array.detach().appendTo("#waterfall");
                        $('#javtopusernum').css({"background-color": GM_getValue('search_theme_color','#3273dc'), "color": GM_getValue('theme_text_color','#fff'), "font-weight": "bold"});
                        $('#javtopscore').css({"background-color": "white", "color": "#000", "font-weight": "normal"});
                    });

                    $('#offusernum').change(() => {
                        let offusernum = $('#offusernum').val();
                        if (offusernum) {
                            $(JAVDB_ITEM_SELECTOR).toArray().forEach(e => {
                                parseInt($(e).attr("usernum")) < parseInt(offusernum) ? $(e).hide() : $(e).show();
                            });
                        }
                    });


                    if ($("div.video-detail").length && $("a.button.is-white.copy-to-clipboard").length) {
                        var AVID = $("a.button.is-white.copy-to-clipboard")[0].dataset.clipboardText;
                        Common.addBrowseJavidCache(AVID);
                        //去除广告
                        $("div.top-meta").remove();

                        //查找115是否有此番号
                        Common.search115Data(AVID, (BOOLEAN_TYPE, playUrl, pc) => {
                            if (BOOLEAN_TYPE && !$("#sky-115-owned-badge").length) {
                                // 只在原封面左上角叠加角标：不移动、不删除、不复制封面图及其链接，
                                // 避免原写法把 img 挪出 <a> 后页面上多出一份海报。
                                let $coverImg = $("img.video-cover").first();
                                let $coverLink = $coverImg.closest("a");
                                let $coverTarget = $coverLink.length ? $coverLink : $coverImg;
                                if ($coverTarget.length) {
                                    if (!$coverTarget.parent().hasClass("sky-cover-wrap")) {
                                        $coverTarget.wrap('<div class="sky-cover-wrap" style="position:relative;display:block;line-height:0;"></div>');
                                    }
                                    $coverTarget.parent().append(`
                                        <div id="sky-115-owned-badge" style="position:absolute;top:10px;left:10px;z-index:5;display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:999px;background:rgba(22,163,74,.92);color:#fff;font-size:14px;font-weight:700;line-height:1.4;box-shadow:0 2px 8px rgba(0,0,0,.35);pointer-events:none;">
                                            <span>✓ 已在库中</span>
                                        </div>
                                    `);
                                }
                            }
                            console.log("番号输出:" + AVID);
                        });

                        // 磁链每行四个
                        // 注意：排版代码必须先于115离线按钮循环执行，按钮查找失败不能拖垮排版。
                        GM_addStyle(`
                            .sky-magnet-grid{display:flex!important;flex-wrap:wrap;gap:10px;align-items:start;}
                            .sky-magnet-grid>*:not(.sky-magnet-cell){flex:0 0 100%;}
                            .sky-magnet-grid>.sky-magnet-cell{flex:0 0 calc((100% - 30px)/4)!important;max-width:calc((100% - 30px)/4)!important;margin:0!important;box-sizing:border-box;display:flex!important;flex-direction:column;overflow-wrap:anywhere;}
                            .sky-magnet-grid>.sky-magnet-cell{background:#fff!important;border:1px solid #e8e8e8;border-radius:6px;}
                            .sky-magnet-cell .sky-magnet-item{flex:1;width:auto!important;max-width:none!important;margin:0!important;display:flex!important;flex-direction:column;background:#fff!important;border-radius:6px;}
                            .sky-magnet-item .column{width:auto!important;max-width:none!important;flex:none!important;}
                            .sky-magnet-item .buttons{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;}
                            .sky-magnet-item .button{padding-left:.6em;padding-right:.6em;}
                            .sky-side-col .sky-magnet-grid{width:100%!important;}.sky-side-col .sky-magnet-grid>.sky-magnet-cell{flex-basis:calc((100% - 20px)/3)!important;max-width:calc((100% - 20px)/3)!important;}@media (max-width:900px){.sky-magnet-grid>.sky-magnet-cell{flex-basis:calc((100% - 10px)/2)!important;max-width:calc((100% - 10px)/2)!important;}}
                            @media (max-width:560px){.sky-magnet-grid>.sky-magnet-cell{flex-basis:100%!important;max-width:100%!important;}}
                        `);
                        let $magnetItems = $("div.magnet-links .item, #magnets-content .item");
                        $magnetItems.addClass("sky-magnet-item");
                        let $magnetLinks = $("div.magnet-links").first();
                        if ($magnetItems.length) {
                            // 找到包含全部磁链条目的最近祖先作为网格容器，
                            // 条目是直接子元素还是被外层包裹都能排成四列。
                            let $grid = $magnetItems.first().parent();
                            while ($grid.length && !$grid.is("body") && $grid.find(".sky-magnet-item").length < $magnetItems.length) {
                                $grid = $grid.parent();
                            }
                            if ($grid.length && !$grid.is("body")) {
                                $magnetLinks = $grid;
                                $grid.addClass("sky-magnet-grid");
                                $grid.children().each((i, el) => {
                                    if ($(el).is(".sky-magnet-item") || $(el).find(".sky-magnet-item").length) {
                                        $(el).addClass("sky-magnet-cell");
                                    }
                                });
                            }
                        }


                        // 磁链条目加115离线按钮（容错：找不到按钮容器就加到条目本身，失败不影响排版）
                        let addOfflineButtons = ($items) => {
                            $items.each((i, magEle) => {
                                try {
                                    let $magEle = $(magEle);
                                    if ($magEle.find(".nong-offline-download").length) return;
                                    let magnetUrl = $magEle.find("a[href^='magnet:']").attr("href")
                                        || $magEle.find("[data-clipboard-text^='magnet:']").attr("data-clipboard-text")
                                        || ($magEle.find("a")[0] ? $magEle.find("a")[0].href : "");
                                    if (!magnetUrl) return;
                                    let $btnWrap = $magEle.find(".buttons").first();
                                    if (!$btnWrap.length) $btnWrap = $magEle;
                                    $btnWrap.append(`<a class="button is-info is-small nong-offline-download" href="${magnetUrl}">&nbsp;115离线&nbsp;</a>`);
                                    let btn = $magEle.find(".nong-offline-download")[0];
                                    if (btn) btn.addEventListener("click", (e) => {
                                        // 点了115离线说明可能马上入库，先失效该番号缓存，刷新后重新查询
                                        Common.clear115Cache(AVID);
                                        thirdparty.nong.magnet_table.handle_event(e);
                                    }, false);
                                } catch (e) {
                                    console.log("115离线按钮添加失败", e);
                                }
                            });
                        };
                        addOfflineButtons($magnetItems);
                        // 站点若在加载后重渲染磁链列表，延时再补一次网格类和按钮（幂等，不重复添加）
                        setTimeout(() => {
                            let $items = $("div.magnet-links .item, #magnets-content .item");
                            $items.addClass("sky-magnet-item");
                            if ($magnetLinks.length) {
                                $magnetLinks.children().each((i, el) => {
                                    if ($(el).is(".sky-magnet-item") || $(el).find(".sky-magnet-item").length) {
                                        $(el).addClass("sky-magnet-cell");
                                    }
                                });
                            }
                            addOfflineButtons($items);
                        }, 1200);
                    }

                }
            }
        }

    }

    // 第三方脚本调用
    var thirdparty = {
        // 登录115执行脚本，自动离线下载准备步骤
        login115Run: () => {
            if (domain.indexOf('115.com') >= 0) {
                jav_userID = GM_getValue('jav_user_id', 0); //115用户ID缓存
                //获取115ID
                if (jav_userID === 0) {
                    if (domain.indexOf('115.com') >= 0) {
                        if (typeof (window.wrappedJSObject.user_id) != 'undefined') {
                            jav_userID = window.wrappedJSObject.user_id;
                            GM_setValue('jav_user_id', jav_userID);
                            alert('115登陆成功！');
                            return;
                        }
                    } else {
                        //alert('请先登录115账户！');
                        Common.notifiy("115还没有登录",
                            '请先登录115账户后,再离线下载！',
                            icon,
                            'http://115.com/?mode=login'
                        );
                        GM_setValue('jav_user_id', 0);
                    }
                }

                if (domain.indexOf('115.com') >= 0) {
                    console.log('jav老司机:115.com,尝试获取userid.');
                    jav_userID = GM_getValue('jav_user_id', 0);
                    if (jav_userID !== 0) {
                        console.log("jav老司机: 115账号:" + jav_userID + ",无需初始化.");
                        return false;
                    }
                    jav_userID = $.cookie("OOFL");
                    console.log("jav老司机: 115账号:" + jav_userID);
                    if (!jav_userID) {
                        console.log("jav老司机: 尚未登录115账号");
                        return false;
                    } else {
                        console.log("jav老司机: 初始化成功");
                        Common.notifiy('老司机自动开车', '登陆初始化成功,赶紧上车把!', icon, "");
                        GM_setValue('jav_user_id', jav_userID);
                    }
                    return false;
                }
            }
        },
        // 瀑布流脚本
        waterfallScrollInit: () => {
            var w = new thirdparty.waterfall({});
            // javbus.com、avmo.pw、avso.pw
            var $pages = $('div#waterfall div.item');
            if ($pages.length) {
                $pages[0].parentElement.parentElement.id = "waterfall_h";
                // javbus.com
                if ($("footer:contains('JavBus')").length) {
                    w = new thirdparty.waterfall({
                        next: 'a#next',
                        item: 'div#waterfall div.item',
                        cont: '.masonry',
                        pagi: '.pagination-lg',
                    });
                }
                //avmo.pw、avso.pw
                if ((/(AVMOO|AVSOX)/g).test(document.title)) {
                    w = new thirdparty.waterfall({
                        next: 'a[name="nextpage"]', //nextpage
                        item: 'div#waterfall div.item',
                        cont: '#waterfall',
                        pagi: '.pagination',
                    });
                }
            }
            // javlibrary
            var $pages2 = $('div.videos div.video');
            if ($pages2.length) {
                GM_addStyle(`
                            .videothumblist .videos .video {height: 270px;padding: 0px;margin: 4px;}
                            .videothumblist .videos .video .title {height: 2.8em;}
                            .id {height: 1.3em;overflow: hidden;}
                        `);
                $pages2[0].parentElement.id = "waterfall";
                w = new thirdparty.waterfall({
                    next: 'a[class="page next"]',
                    item: 'div.videos div.video',
                    cont: '#waterfall',
                    pagi: '.page_selector',
                });
            }
            // onejav
            var $pages3 = $('div.container div.card.mb-3');
            if ($pages3.length) {
                $pages3[0].parentElement.id = "waterfall";
                w = new thirdparty.waterfall({
                    next: 'a.pagination-next.button.is-primary',
                    item: 'div.container div.card.mb-3',
                    cont: '#waterfall',
                    pagi: '.pagination.is-centered',
                });
            }

            // javdb
            var $pages4 = $(JAVDB_ITEM_SELECTOR);
            if ($pages4.length) {
                GM_addStyle(`
                            .container {max-width: inherit !important;}
                            .tags{display: block !important;}
                            .tag.hobby{display: block;float: right;color: #fff;line-height: 2em;}
                        `);
                $pages4[0].parentElement.id = "waterfall";
                w = new thirdparty.waterfall({
                    next: '.pagination .pagination-next',
                    item: JAVDB_ITEM_SELECTOR,
                    cont: '#waterfall',
                    pagi: '.pagination',
                });
            }

            w.setSecondCallback((cont, elems) => {
                if (location.pathname.includes('/star/') && elems) {
                    cont.append(elems.slice(1));
                } else {
                    cont.append(elems);
                }
            });

            // javlib脚本
            w.setJavlibCallback((elems) => {
                // hobby mod script
                let filerMonth = (indexCd_id, dateString) => {
                    //过滤最新X月份的影片
                    if ($(indexCd_id).context.URL.indexOf("bestrated.php?delete") > 0) {
                        if ($(indexCd_id).context.URL.indexOf("bestrated.php?deleteOneMonthAway") > 0 && !Common.isLastXMonth(dateString, 1)) {
                            $(indexCd_id).remove();
                        } else if ($(indexCd_id).context.URL.indexOf("bestrated.php?deleteTwoMonthAway") > 0 && !Common.isLastXMonth(dateString, 2)) {
                            $(indexCd_id).remove();
                        }
                    }
                }

                let filerScore = (indexCd_id, score) => {
                    //过滤X评分以下的影片  //if(vid == 'javlikq7qu')debugger;
                    if ($(indexCd_id).context.URL.indexOf("?delete") > 0) {
                        if ($(indexCd_id).context.URL.indexOf("delete7down") > 0 && score <= 7.01) {
                            $(indexCd_id).remove();
                        } else if ($(indexCd_id).context.URL.indexOf("delete8down") > 0 && score <= 8.01) {
                            $(indexCd_id).remove();
                        } else if ($(indexCd_id).context.URL.indexOf("delete9down") > 0 && score <= 9.01) {
                            $(indexCd_id).remove();
                        }
                    }
                }

                let setbgcolor = (indexCd_id, dateString) => {
                    // 如果是最近两个月份的影片标上背景色
                    if ($(indexCd_id).context.URL.indexOf("bestrated") > 0 && Common.isLastXMonth(dateString, 2)) {
                        //$(indexCd_id).css("background-color", "blanchedalmond");
                        $('div[class="hobby_add"]', $(indexCd_id)).css("background-color", "#ffffc9");
                    }
                }

                let extCode = (indexCd_id, actor, dateString, pingfengString) => {
                    $(indexCd_id).find(".id").append(` &nbsp;${actor}`);
                    let t = $(indexCd_id).find(".title").get(0); //todo v3.5.0
                    $(t).text().indexOf("【VR】") >= 0 ? $(t).css("background-color", "black").css("color", "white") : null;
                    $(indexCd_id).children("a").append(`<div class='hobby_add'style='color: red;font-size: 14px;'>
                                ${dateString}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${pingfengString}</div>`);
                    $(indexCd_id).children("a").attr("release_date", dateString);
                    let s = 0;
                    let r = Math.random() / 100;
                    if (pingfengString.replace(/[\\(\\)]/g, "") != '') {
                        s = r + parseFloat(pingfengString.replace(/[\\(\\)]/g, ""));
                    } else {
                        s = 0 + r;
                    }
                    if (s >= 10) {
                        s = 0.01;
                    }
                    $(indexCd_id).children("a").attr("score", s);
                    setbgcolor(indexCd_id, dateString);
                    filerMonth(indexCd_id, dateString);
                    filerScore(indexCd_id, s);
                }

                if (document.title.search(/JAVLibrary/) > 0 && elems) {//javlib列表
                    for (let i = 0; i < elems.length; i++) {
                        let _vid = $(elems[i]).attr("id").replace('vid_', ''); //vid_javlikd42y
                        // 给列表中的影片添加鼠标点击事件
                        $("a", $("#vid_" + _vid)).first().mousedown((event) => {
                            // 判断鼠标左键或中间才执行
                            if (event.button < 2) {
                                // 设置点击后填充新的背景色peachpuff
                                $("#vid_" + _vid).css("background-color", "#ffe7d3");
                            }
                        });
                        let indexCd_id, actor, dateString, pingfengString;
                        let code = $(elems[i]).find('.id').text();
                        // 查找影片是否存在我浏览过的MyMovie表中
                        let prom = javDb.select().from(myMovie).
                            where(lf.op.and(myMovie.is_browse.eq(true), myMovie.index_cd.eq(_vid))).exec();
                        prom.then(results => {
                            //let promise1 = Promise.resolve();
                            //return new Promise(resolve => {
                            if (results.length != 0) {  //存在MyMovie表中
                                indexCd_id = "#vid_" + results[0].index_cd;
                                if ($(indexCd_id).context.URL.indexOf("bestrated.php?filterMyBrowse") > 0) {
                                    $(indexCd_id).remove();
                                } else {
                                    $(indexCd_id).css("background-color", "#ffe7d3"); //hotpink,khaki,indianred,peachpuff
                                    if (results.length != 0 && results[0].is_sync) { //已经同步过
                                        extCode(indexCd_id, results[0].actor, results[0].release_date, results[0].score);
                                    } else { //未同步过
                                        getMovieInfo(true);
                                    }
                                    Common.addBrowseJavidCache(code);
                                }
                            }
                            else if (Common.browseJavidHasCache(code)) {    //存在GM缓存中
                                getMovieInfo(true);
                            }
                            else { //都不存在
                                getMovieInfo(false);
                            }

                            function getMovieInfo(isSave) {
                                //console.log(`push:${_vid}`);
                                //console.log(w.queue);
                                w.queue.push(() => {
                                    let defer = $.Deferred();
                                    let promise1 = Common.request(`https://${JAVLIB_DOMAIN}/ja/?v=${_vid}`);
                                    promise1.then((result) => {
                                        if(result.loadstuts && result.status < 300){
                                            indexCd_id = "#vid_" + result.finalUrl.split("=")[1]; //例如：http://www.j12lib.com/cn/?v=javlikd42a
                                            let doc = result.responseText;
                                            let movie_info = doc.substring(doc.search(/<table id="video_jacket_info">/),
                                                doc.search(/<div id="video_favorite_edit" class="">/));
                                            // 阻止构造Document对象时加载src内容
                                            movie_info = movie_info.replace("src", "hobbysrc");
                                            let $doc = $(Common.parsetext(movie_info));
                                            actor = $('#video_cast .text .star a', $doc).text();
                                            dateString = $('#video_date .text', $doc).text();
                                            pingfengString = $('#video_review .text .score', $doc).text();
                                            extCode(indexCd_id, actor, dateString, pingfengString);
                                            // todo 1118
                                            if (isSave) Jav.syncMovie(result);
                                        } else {
                                            if(result.status > 300) console.log(`${result.finalUrl} 加载出错：${result.responseXML.title}`);
                                        }
                                        return Promise.resolve();
                                    }).then(() => { // 等待0.8秒执行下一个任务，受Cloudflare限制访问
                                        setTimeout(() => {
                                            defer.resolve();
                                        },800);
                                    });
                                    return defer.promise();
                                });
                            }
                        });
                    }
                }
            });

            w.setFourthCallback((elems) => { // todo 20190404
                if (document.title.search(/OneJAV/) > 0 && elems) {
                    // 增加对应所有番号的Javlib的跳转链接,
                    for (let index = 0; index < elems.length; index++) {
                        let aEle = $(elems[index]).find("h5.title.is-4.is-spaced a")[0];
                        let avid = $(aEle).text().replace(/[ ]/g, "").replace(/[\r\n]/g, "") //去掉空格//去掉回车换行
                        let avcd = avid;
                        if (!(/(-)/g).test(avid)) {
                            avcd = Common.getAvCode(avid);
                        }
                        //debugger;
                        //修改样式
                        $(aEle.parentElement.parentElement).attr("style", "flex-direction: column;");
                        if (!(/^FC2(-)/g).test(avid)) {
                            // Javlib的跳转链接
                            $(aEle.parentElement).append(`<a style='color:red;' href='https://${GM_getValue('javlib_url')}/cn/vl_searchbyid.php?keyword=` +
                                avcd + "&" + avid + "' target='_blank' title='点击到Javlib看看'>&nbsp;&nbsp;Javlib</a>");
                        }
                        // 番号预览大图
                        Common.addAvImg(avcd, ($img) => {
                            let divEle = $(elems[index]).find("div.column.is-5")[0];
                            if (divEle) {
                                $(divEle).append($img);
                            }
                        }, false);
                    }
                }

                if (((/(JavBus|AVMOO|AVSOX)/g).test(document.title) || $("footer:contains('JavBus')").length) && elems) {
                    if (location.pathname.search('/searchstar|/actresses|/&mdl=favor&sort=4') < 0) { //排除actresses页面
                        // 处理列表文字内容排版
                        for (let i = 0; i < elems.length; i++) {
                            //$(elems[i]).css("height","385px");
                            if ($(elems[i]).find("div.avatar-box").length > 0) continue;
                            let spanEle = $(elems[i]).find("div.photo-info span")[0];
                            let t1 = $(spanEle).html().substr($(spanEle).html().indexOf("<br>") + 4);
                            let t2 = $(spanEle).html().substr(0, $(spanEle).html().indexOf("<br>"));
                            $(spanEle).html(t1 + "<br>" + t2);
                            // 已阅番号标色
                            if (Common.browseJavidHasCache($(elems[i]).find(".photo-info>span>date:eq(0)").text())) {
                                $(elems[i]).find(".movie-box").css("background-color", "#ffe7d3");
                            }
                            // 给列表中的影片添加鼠标点击事件
                            $("a", $(elems[i])).first().mousedown((event) => {
                                // 判断鼠标左键或中间才执行
                                if (event.button < 2) {
                                    // 设置点击后填充新的背景色peachpuff
                                    $(elems[i]).find(".movie-box").css("background-color", "#ffe7d3");
                                }
                            });
                        }
                    }
                }

                // javdb列表内容排版处理
                if ((/(JavDB)/g).test(document.title) && elems) {
                    elems.toArray().forEach(e => {
                        //移除新种标签
                        $(e).find(".tags.has-addons span:not(.tag.is-success,.tag.is-warning)").remove();
                        if ($(e).find(".tag.is-warning").length) {
                            $(e).find(".tag.is-warning").text("含中字");
                        }
                        let $div = $(e).find(".tags.has-addons").eq(0);
                        let avid = $(e).find(".video-title strong").text();

                        if (!$div.children().length) {
                            $div.append(`<span class="tag is-success" style="background-color:#fff;">.</span>`);
                        }
                        if (!$("#waterfall").hasClass("v cols-4 vcols-8")) {
                            $div.append(`
                                        <a title="可忽略" href="https://${GM_getValue('avsox_url')}/cn/search/${avid}" target="_blank">
                                            <span class="tag hobby" style="margin-right: 5px;background-color:#bf9be6;display:none;">avsox</span>
                                        </a>
                                        <a title="无码 JAV资源站" href="https://${GM_getValue('javbus_url')}/${avid}" target="_blank">
                                            <span class="tag hobby" style="margin-right: 5px;background-color:#febe00;">JavBus</span>
                                        </a>
                                        <a title="有码 JAV资源站" href="https://${GM_getValue('javlib_url')}/cn/vl_searchbyid.php?keyword=${avid}" target="_blank">
                                            <span class="tag hobby" style="margin-right: 0px;background-color:#f908bb;">JavLib</span>
                                        </a>
                                        <a title="FC2 JAV资源站" href="${Common.getOneJavSearchUrl(avid)}" target="_blank">
                                            <span class="tag hobby" style="margin-right: 3px;background-color:#00d1b2;">OneJav</span>
                                        </a>
                                    `);
                            let $a = $(`
                                        <a title="素人 JAV资源站" href="javascript:void(0);">
                                            <span class="tag hobby" style="margin-right: 0px;background-color:#418fa7;">Jav321</span>
                                        </a>
                                    `);
                            $div.append(Common.jav321LinkMousedown($a, avid));

                            let $b = $(`
                                        <a title="综合 JAV资源站" href="javascript:void(0);">
                                            <span class="tag hobby" style="margin-right: 0px;background-color:#ad1d18;">JavStore</span>
                                        </a>
                                    `);
                            $div.append(Common.javstoreLinkMousedown($b, avid));

                            // 提取评分数、评分人数
                            $(e).attr("score", $(e).find('.score>span').text().match(/-?(?:\d+(?:\.\d*)?|\.\d+)/g)[0]);
                            $(e).attr("usernum", $(e).find('.score>span').text().match(/-?(?:\d+(?:\.\d*)?|\.\d+)/g)[1]);
                            // 已阅番号标色
                            if (Common.browseJavidHasCache(avid)) $(e).find(".video-title,.score").css("background-color", "#ffe7d3");
                        }
                    });
                }

            });

            if ((/(JavBus|AVMOO|AVSOX)/g).test(document.title) || $("footer:contains('JavBus')").length) {
                // javbus.com、avmo.pw、avso.pw 样式
                GM_addStyle(`
                    #waterfall_h {height: initial !important;width: initial !important;flex-direction: row;flex-wrap: wrap;margin: 5px 15px !important;}
                    #waterfall_h .item {position: relative !important;top: initial !important;left: initial !important;float: left;}
                    #waterfall_h .movie-box img {position: absolute; top: -200px; bottom: -200px; left: -200px; right: -200px; margin: auto;}
                    #waterfall_h .movie-box .photo-frame {position: relative;} #waterfall_h .avatar-box .photo-info p {margin: 0 0 2px;}
                    #waterfall_h .avatar-box .photo-info {line-height: 15px; padding: 6px;height: 220px;}
                    #waterfall_h .avatar-box .photo-frame {margin: 10px;text-align: center;}
                    #waterfall_h .avatar-box.text-center {height: 195px;}//actresses页面
                `);

                if ($('#waterfall').length == 0 && location.pathname.search(/search/) > 0 &&
                    location.pathname.search(/uncensored/) < 1) {
                    window.location.href = $('li[role="presentation"]:eq(1) a').attr("href");
                }

                if (location.pathname.includes('/uncensored') || location.hostname.includes('javbus.org') || (/(AVSOX)/g).test(document.title)) {
                    GM_addStyle(`#waterfall_h .movie-box {width: 354px;} #waterfall_h .movie-box .photo-info {height: 105px;}`);
                } else {
                    GM_addStyle(`#waterfall_h .movie-box {width: 167px;} #waterfall_h .movie-box .photo-info {height: 145px;}`);
                }
            }
        },
        // 瀑布流脚本
        waterfall: (() => {
            function waterfall(selectorcfg = {}) {
                // 瀑布流脚本使用类
                class Lock {
                    constructor(d = false) {
                        this.locked = d;
                    }
                    lock() {
                        this.locked = true;
                    }
                    unlock() {
                        this.locked = false;
                    }
                }
                // 创建请求队列  //浏览器对同一域名进行请求的最大并发连接数:chrome为6
                this.queue = new Queue(1);
                this.page_queue = new Queue(1);
                this.lock = new Lock();
                this.baseURI = this.getBaseURI();
                this.selector = {
                    next: 'a.next',
                    item: '',
                    cont: '#waterfall', //container
                    pagi: '.pagination',
                };
                Object.assign(this.selector, selectorcfg);
                // javdb列表：当前页条目已在DOM里，直接从下一页开始抓，
                // 不再像原脚本那样把当前页URL重复请求一遍（每开一个列表页省1个javdb请求）。
                this._isJavdbList = this.selector.item === JAVDB_ITEM_SELECTOR && $(JAVDB_ITEM_SELECTOR).length > 0;
                if (this._isJavdbList) {
                    let nextHref = $(this.selector.next).attr('href');
                    this.pagegen = nextHref ? this.fetchSync(this.getNextURL(nextHref)) : (function* () {})();
                    this._count = 1;
                } else {
                    this.pagegen = this.fetchSync(location.href);
                    this._count = 0;
                }
                this.anchor = $(this.selector.pagi)[0];
                this._1func = (cont, elems) => {
                    cont.empty().append(elems);
                };
                this._2func = (cont, elems) => {
                    cont.append(elems);
                };
                this._3func = (elems) => { };
                if ($(this.selector.item).length) {
                    // 开启关闭瀑布流判断
                    if (waterfallScrollStatus > 0) {
                        document.addEventListener('scroll', this.scroll.bind(this));
                        document.addEventListener('wheel', this.wheel.bind(this));
                    }
                    if (this._isJavdbList) {
                        // 当前页条目直接走回调处理，不发请求；回调在构造后同步注册，延时一拍执行
                        let items = $(this.selector.item);
                        setTimeout(() => {
                            if (this._3func) this._3func(items);
                            if (this._4func) this._4func(items);
                        }, 0);
                    } else {
                        this.appendElems(this._1func);
                    }
                }
            }

            waterfall.prototype.getBaseURI = () => {
                let _ = location;
                return `${_.protocol}//${_.hostname}${(_.port && `:${_.port}`)}`;
            };
            waterfall.prototype.getNextURL = function (href) {
                let a = document.createElement('a');
                a.href = href;
                return `${this.baseURI}${a.pathname}${a.search}`;
            };
            // 瀑布流脚本
            waterfall.prototype.fetchURL = function (url) {
                console.log(`fetchUrl = ${url}`);
                let status = 404;
                const fetchwithcookie = fetch(url, { credentials: 'same-origin' });
                return fetchwithcookie.then(response => {
                        status = response.status;
                        return response.text();
                    }).then(html => new DOMParser().parseFromString(html, 'text/html'))
                    .then(doc => {
                        let $doc = $(doc);
                        let elems = [];
                        let nextURL;
                        if(status < 300){
                            let href = $doc.find(this.selector.next).attr('href');
                            nextURL = href ? this.getNextURL(href) : undefined;
                            elems = $doc.find(this.selector.item);
                            for (const elem of elems) {
                                const links = elem.getElementsByTagName('a');
                                for (const link of links) {
                                    link.target = "_blank";
                                }
                            }
                            // javdb列表 bug：一直有最后一页 console.log(`1 ${url}`);console.log(`2 ${nextURL}`);
                            if ($(JAVDB_ITEM_SELECTOR).length && (this._count !== 0) && url === nextURL) {
                                if ($(`#waterfall>div>a[href="${$(elems[0]).find('a.box')[0].attr('href')}"]`).length > 0) {
                                    nextURL = undefined;
                                    elems = [];
                                }
                            }
                        } else {
                            nextURL = $doc.url;
                        }
                        return {
                            nextURL,
                            elems
                        };
                    });
            };
            // 瀑布流脚本
            waterfall.prototype.fetchSync = function* (urli) {
                let url = urli;
                do {
                    yield new Promise((resolve, reject) => {
                        if (this.lock.locked) {
                            reject();
                        }
                        else {
                            this.lock.lock();
                            resolve();
                        }
                    }).then(() => {
                        return this.fetchURL(url).then(info => {
                            url = info.nextURL;
                            return info.elems;
                        });
                    }).then(elems => {
                        this.lock.unlock();
                        return elems;
                    }).catch((err) => {
                        // Locked!
                    });
                } while (url);
            };
            // 瀑布流脚本
            waterfall.prototype.appendElems = function () {
                let nextpage = this.pagegen.next();
                if (!nextpage.done) {
                    nextpage.value.then(elems => {
                        const cb = (this._count === 0) ? this._1func : this._2func;
                        cb($(this.selector.cont), elems);
                        this._count += 1;
                        // hobby mod script
                        this._3func(elems);
                        this._4func(elems);
                    });
                }
                return nextpage.done;
            };
            // 瀑布流脚本
            waterfall.prototype.end = function () {
                document.removeEventListener('scroll', this.scroll.bind(this));
                document.removeEventListener('wheel', this.wheel.bind(this));
                let $end = $(`<h1>The End</h1>`);
                $(this.anchor).replaceWith($end);
            };
            waterfall.prototype.reachBottom = function (elem, limit) {
                return (elem.getBoundingClientRect().top - $(window).height()) < limit;
            };
            //滚动条事件触发
            waterfall.prototype.scroll = function () {
                this.pageQueuePush();
            };
            //滚轮事件触发
            waterfall.prototype.wheel = function () {
                this.pageQueuePush();
            };
            waterfall.prototype.pageQueuePush = function () {
                this.page_queue.push(() => {
                    let defer = $.Deferred();
                    new Promise(resolve => {
                        if (this.reachBottom(this.anchor, 1200) && this.appendElems(this._2func)) {
                            this.end();
                        }
                        resolve();
                    }).then(() => {
                        // javdb下一页加载节流：两次抓取至少间隔2.5秒，避免快速滚动连发请求触发限流
                        let waitMs = 500;
                        if (this._isJavdbList) {
                            let now = Date.now();
                            waitMs = Math.max(500, 2500 - (now - (this._lastPageFetch || 0)));
                            this._lastPageFetch = now + waitMs;
                        }
                        setTimeout(() => {
                            // 判断域名是否当前页
                            if (new RegExp(JAVLIB_DOMAIN).test(domain)) {
                                // 定时循环函数,当队列执行完成时结束
                                var s4 = setInterval(() => {
                                    if (this.queue.taskList.length == 0) {
                                        defer.resolve();
                                    }
                                }, 200);
                            } else {
                                defer.resolve();
                            }
                        }, waitMs);
                    });
                    return defer.promise();
                });
            };
            waterfall.prototype.setFirstCallback = function (f) {
                this._1func = f;
            };
            waterfall.prototype.setSecondCallback = function (f) {
                this._2func = f;
            };
            waterfall.prototype.setJavlibCallback = function (f) {
                this._3func = f;
            };
            waterfall.prototype.setFourthCallback = function (f) {
                this._4func = f;
            };
            return waterfall;
        })(),
        // 挊
        nong: {
            main: {
                //av信息查询类
                //avsox|avmoo
                jav: {
                    type: 0,
                    re: /.*movie.*/,
                    vid: () => {
                        return $('.header_hobby')[0].nextElementSibling.getAttribute("avid");
                    },
                    proc: (main) => {
                        var divE = $("div[class='col-md-3 info']")[0];
                        $(divE).after(main.cur_tab);
                    }
                },
                javbus: {
                    type: 0,
                    re: /(jav|bus|dmm|see|cdn|fan){2}\./g,
                    vid: () => {
                        var a = $('.header_hobby')[0].nextElementSibling;
                        return a ? a.getAttribute("avid") : '';
                    },
                    proc: (main) => {
                        var divE = $("div[class='col-md-3 info']")[0];
                        $(divE).after(main.cur_tab);
                    }
                },
                javlibrary: {
                    type: 0,
                    re: /.*\?v=jav.*/,
                    vid: () => {
                        let avid = $('#video_id')[0].getElementsByClassName('text')[0].getAttribute("avid");
                        return Common.getAvCode(avid);
                    },
                    proc: (main) => {
                        //去十八岁警告
                        Common.setCookie("over18", 18);
                        $('.socialmedia').remove();
                        GM_addStyle(`
                            #video_info {text-align: left;font: 14px Arial;min-width: 230px;max-width: 260px;padding: 0px 0px 0px 0px;}
                            #video_jacket_info {overflow: hidden;} //table-layout: fixed;
                            #coverimg {vertical-align: top;overflow: hidden;max-width: 50%;}
                            #javtext {vertical-align: top;width: 260px;}
                            #video_info td.header {width: 75px;}
                            #video_info td.icon {width: 0px;}
                            #content {padding-top: 0px;}
                            #video_info table {margin-top: 6px;border-bottom: 1px solid #ffffff;}
                        `);

                        var tdE = $("td[style='vertical-align: top;']")[0];
                        tdE.id = "coverimg";
                        $("td[style='vertical-align: top;']")[1].id = 'javtext';
                        $('#leftmenu').remove();
                        $('#rightcolumn').attr("style", "margin: 0px 0px 0px 0px;width: 100%;padding: initial;");
                        $(tdE.parentElement).append('<td id="hobby" style="vertical-align: top;"></td>');
                        $('#hobby').append(main.cur_tab);
                    }
                },
                javstore: {
                    type: 0,
                    re: /.*javstore.*/,
                    vid: () => {
                        if (GM_getValue(document.URL, false)) {
                            let avid = GM_getValue(document.URL);
                            GM_deleteValue(document.URL);
                            $('.boxoleft .box_left_news.news_2n').attr("avid", avid);
                            return avid;
                        } else {
                            let $ele = $('.boxoleft .box_left_news.news_2n').attr("avid", $('.name').text().match(/[a-z|A-Z|0-9| _-]+/)[0].trim());
                            return $ele.attr('avid');
                        }
                    },
                    proc: (main) => {
                        $('.boxoleft .box_left_news.news_2n').append(main.cur_tab);
                    }
                },
            },
            resource_sites: {
                [GM_getValue('javdb_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search?f=download&q=" + kw, "https://" + GM_getValue('search_index') + "/");
                    promise.then((result) => {
                        let data = [];
                        return new Promise((resolve, reject) => {
                            thirdparty.nong.search_engines.full_url = result.finalUrl;
                            let doc = Common.parsetext(result.responseText);
                            let a = $(doc).find(`.box .video-title:contains('${kw.toUpperCase().replace("+", "-")}')`);
                            if (a) {
                                let url = a[0].parentElement.href.replace(location.origin, 'https://' + [GM_getValue('javdb_url')]);
                                if(url.indexOf("http") < 0) {
                                    url = 'https://' + [GM_getValue('javdb_url')] + url;
                                }
                                resolve(url);
                            }
                            else {
                                reject();
                            }
                        }).then(url => {
                            Common.request(url).then(result => {
                                thirdparty.nong.search_engines.full_url = result.finalUrl;
                                let doc = Common.parsetext(result.responseText);
                                let t = $(doc).find('#magnets-content .item');
                                if (t) {
                                    for (let elem of t) {
                                        data.push({
                                            "title": elem.querySelector(".magnet-name span:nth-child(1)").textContent,
                                            "maglink": elem.querySelector(".magnet-name a:nth-child(1)").href,
                                            "size": elem.querySelector(".magnet-name .meta") ? elem.querySelector(".magnet-name .meta").textContent : "",
                                            "src": result.finalUrl,
                                        });
                                    }
                                }
                                else {
                                    data.push({
                                        "title": "没有找到磁链接",
                                        "maglink": "",
                                        "size": "0",
                                        "src": result.finalUrl,
                                    });
                                }
                                callback(result.finalUrl, data);
                            })
                        }).catch(() => {
                            data.push({
                                "title": "没有找到磁链接",
                                "maglink": "",
                                "size": "0",
                                "src": result.finalUrl,
                            });
                            callback(result.finalUrl, data);
                        });
                    });
                },
                [GM_getValue('btsow_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search/" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        var doc = Common.parsetext(result.responseText);
                        if (!doc) {
                            thirdparty.nong.search_engines.parse_error(GM_getValue('search_index'));
                        }
                        var data = [];
                        var t = doc.getElementsByClassName('data-list')[0];
                        if (t) {
                            var a = t.getElementsByTagName('a');
                            for (var i = 0; i < a.length; i++) {
                                if (!a[i].className.match('btn')) {
                                    data.push({
                                        'title': a[i].title,
                                        'maglink': 'magnet:?xt=urn:btih:' + a[i].outerHTML.replace(/.*hash\//, '').replace(/" .*\n.*\n.*\n.*/, ''),
                                        'size': a[i].nextElementSibling.textContent,
                                        'src': a[i].href,
                                    });
                                }
                            }
                        }
                        callback(result.finalUrl, data);
                    });
                },
                [GM_getValue('btdig_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search?q=" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        let doc = Common.parsetext(result.responseText);
                        let data = [];
                        let t = doc.querySelectorAll("div.one_result");
                        if (t) {
                            for (let elem of t) {
                                data.push({
                                    "title": elem.querySelector(".torrent_name a").textContent,
                                    "maglink": elem.querySelector(".fa.fa-magnet a").href,
                                    "size": elem.querySelector(".torrent_size").textContent,
                                    "src": elem.querySelector(".torrent_name a").href,
                                });
                            }
                        }
                        else {
                            data.push({
                                "title": "没有找到磁链接",
                                "maglink": "",
                                "size": "0",
                                "src": result.finalUrl,
                            });
                        }
                        callback(result.finalUrl, data);
                    });
                },
                [GM_getValue('nyaa_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/?f=0&c=0_0&q=" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        let doc = Common.parsetext(result.responseText);
                        if (!doc) {
                            thirdparty.nong.search_engines.parse_error(GM_getValue('search_index'));
                        }
                        let data = [];
                        let t = doc.querySelectorAll("tr.default,tr.success");
                        if (t.length !== 0) {
                            for (let elem of t) {
                                data.push({
                                    "title": elem.querySelector("td:nth-child(2)>a:nth-child(1)").title,
                                    "maglink": elem.querySelector("td:nth-child(3)>a:nth-last-child(1)").href,
                                    //"torrent_url": "https://nyaa.si" + elem.querySelector("td:nth-child(3)>a:nth-child(1)").href,
                                    "size": elem.querySelector("td:nth-child(4)").textContent,
                                    "src": "https://" + [GM_getValue('nyaa_url')]
                                        + elem.querySelector("td:nth-child(2)>a:nth-child(1)").getAttribute('href'),
                                });
                            }
                        }
                        callback(result.finalUrl, data);
                    });
                },
                [GM_getValue('torrentkitty_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search/" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        let doc = Common.parsetext(result.responseText);
                        let data = [];
                        let t = $(doc).find("#archiveResult tr:gt(0)");
                        if (t) {
                            for (let elem of t) {
                                if ((/(No result)/g).test(elem.querySelector(".name").textContent))
                                    break;
                                data.push({
                                    "title": elem.querySelector(".name").textContent,
                                    "maglink": elem.querySelector(".action>a:nth-child(2)").href,
                                    "size": elem.querySelector(".size").textContent,
                                    "src": "https://" + [GM_getValue('torrentkitty_url')] + elem.querySelector(".action>a:nth-child(1)").getAttribute('href'),
                                });
                            }
                        }
                        else {
                            data.push({
                                "title": "没有找到磁链接",
                                "maglink": "",
                                "size": "0",
                                "src": result.finalUrl,
                            });
                        }
                        callback(result.finalUrl, data);
                    });
                },
            },
            offline_sites: {
                115: {
                    name: '115离线',
                    url: 'http://115.com/?tab=offline&mode=wangpan',
                    enable: true,
                },
            },
            // 挊
            search_engines: {
                switch_engine: (i) => {
                    // var index = GM_getValue("search_index",0);
                    GM_setValue('search_index', i);
                    return i;
                },
                cur_engine: (kw, callback) => {
                    let ops = Object.keys(thirdparty.nong.resource_sites);
                    let z = thirdparty.nong.resource_sites[GM_getValue('search_index', ops[0])];
                    if (!z) {
                        //alert("search engine not found");
                        GM_setValue('search_index', Object.keys(thirdparty.nong.resource_sites)[0]);
                        z = thirdparty.nong.resource_sites[GM_getValue('search_index')];
                    }
                    return z(kw, callback);
                },
                parse_error: (a) => {
                    alert("调用搜索引擎错误，可能需要更新，请向作者反馈。i=" + a);
                },
                full_url: '',

            },
            // 挊
            magnet_table: {
                template: {
                    create_head: () => {
                        var a = document.createElement('tr');
                        a.className = 'jav-nong-row';
                        a.id = 'jav-nong-head';
                        var list = ['标题', '大小', '操作', '离线下载'];
                        for (var i = 0; i < list.length; i++) {
                            var b = thirdparty.nong.magnet_table.template.head.cloneNode(true);
                            if (i === 0) {
                                var select = document.createElement("select");
                                var ops = Object.keys(thirdparty.nong.resource_sites); // todo 181225
                                var cur_index = GM_getValue("search_index", ops[0]);
                                for (var j = 0; j < ops.length; j++) {
                                    var op = document.createElement("option");
                                    op.value = ops[j];
                                    op.textContent = ops[j];
                                    if (cur_index == ops[j]) {
                                        op.setAttribute("selected", "selected");
                                    }
                                    select.appendChild(op);
                                }
                                b.removeChild(b.firstChild);
                                b.appendChild(select);
                                let a3 = document.createElement('a');
                                $(a3).append('&nbsp;修改&nbsp;')
                                $(a3).css({
                                    "color": "blue",
                                    "font": "bold 12px monospace"
                                });
                                $(a3).attr("href", "#");
                                $(a3).click(() => {
                                    Common.openSystemConfig();
                                });
                                b.append(a3);
                                a.appendChild(b);
                                continue;
                            }
                            b.firstChild.textContent = list[i];
                            a.appendChild(b);
                        }
                        // var select_box = this.create_select_box();
                        // a.firstChild.appendChild(select_box);

                        return a;
                    },
                    create_row: (data) => {
                        var a = document.createElement('tr');
                        a.className = 'jav-nong-row';
                        a.setAttribute('maglink', data.maglink);
                        // 暂时针对cnbtkitty.pw站点生效。
                        if (data.maglink.indexOf("#magnetlink") > -1) {
                            a.setAttribute('id', data.id);
                            let promise1 = Common.request(data.maglink + "?hobbyId=" + data.id);// 传递修改hobbyId，用于修改时定位。
                            promise1.then((result) => {
                                //定位磁链编码开始下标位置
                                let indexNum = result.responseText.indexOf('#website#infohash#');
                                if (indexNum >= 0) {
                                    let magnetlink = result.responseText.substring(indexNum + 18, indexNum + 58);
                                    let hobbyId = result.finalUrl.substring(result.finalUrl.indexOf('?hobbyId=') + 9, result.finalUrl.length);
                                    $("#" + hobbyId).attr("maglink", "magnet:?xt=urn:btih:" + magnetlink);
                                }
                            });
                        }

                        var b = document.createElement('td');
                        var list = [
                            thirdparty.nong.magnet_table.template.create_info(data.title, data.maglink),
                            thirdparty.nong.magnet_table.template.create_size(data.size, data.src),
                            thirdparty.nong.magnet_table.template.create_operation(data.maglink),
                            thirdparty.nong.magnet_table.template.create_offline()
                        ];
                        for (var i = 0; i < list.length; i++) {
                            var c = b.cloneNode(true);
                            c.appendChild(list[i]);
                            a.appendChild(c);
                        }
                        return a;
                    },
                    create_loading: () => {
                        var a = document.createElement('tr');
                        a.className = 'jav-nong-row';
                        var p = document.createElement('p');
                        p.textContent = 'Loading';
                        p.id = 'notice';
                        a.appendChild(p);
                        return a;
                    },
                    create_info: (title, maglink) => {
                        var a = thirdparty.nong.magnet_table.template.info.cloneNode(true);
                        a.firstChild.textContent = title.length < 20 ? title : title.substr(0, 20) + '...';
                        a.firstChild.href = maglink;
                        a.title = title;
                        return a;
                    },
                    create_size: (size, src) => {
                        var a = thirdparty.nong.magnet_table.template.size.cloneNode(true);
                        a.textContent = size;
                        a.href = src;
                        return a;
                    },
                    create_operation: (maglink) => {
                        var a = thirdparty.nong.magnet_table.template.operation.cloneNode(true);
                        a.firstChild.href = maglink;
                        return a;
                    },
                    create_offline: () => {    //有用 hobby
                        var a = thirdparty.nong.magnet_table.template.offline();
                        a.className = 'nong-offline';
                        return a;
                    },
                    create_select_box: () => {
                        var select_box = document.createElement('select');
                        select_box.id = 'nong-search-select';
                        select_box.setAttribute('title', '切换搜索结果');
                        var search_name = GM_getValue('search', default_search_name);
                        for (var k in thirdparty.nong.search_engines) {
                            var o = document.createElement('option');
                            if (k == search_name) {
                                o.setAttribute('selected', 'selected');
                            }
                            o.setAttribute('value', k);
                            o.textContent = k;
                            select_box.appendChild(o);
                        }
                        return select_box;
                    },
                    head: (() => {
                        var a = document.createElement('th');
                        var b = document.createElement('a');
                        a.appendChild(b);
                        return a;
                    })(),
                    info: (() => {
                        var a = document.createElement('div');
                        var b = document.createElement('a');
                        b.textContent = 'name';
                        b.href = 'src';
                        a.appendChild(b);
                        return a;
                    })(),
                    size: (() => {
                        var a = document.createElement('a');
                        a.textContent = 'size';
                        return a;
                    })(),
                    operation: (() => {
                        var a = document.createElement('div');
                        var copy = document.createElement('a');
                        copy.className = 'nong-copy';
                        copy.textContent = '复制';
                        a.appendChild(copy);
                        return a;
                    })(),
                    offline: () => {
                        var a = document.createElement('div');
                        var b = document.createElement('a');
                        b.className = 'nong-offline-download';
                        b.target = '_blank';
                        for (var k in thirdparty.nong.offline_sites) {
                            if (thirdparty.nong.offline_sites[k].enable) {
                                var c = b.cloneNode(true);
                                c.href = thirdparty.nong.offline_sites[k].url;
                                c.textContent = thirdparty.nong.offline_sites[k].name;
                                a.appendChild(c);
                            }
                        }
                        return a;
                    },
                },
                create_empty_table: () => {   //有用 hobby
                    var a = document.createElement('table');
                    a.id = 'nong-table-new';
                    return a;
                },
                updata_table: (src, data, type) => {
                    if (type == 'full') {
                        var tab = $('#nong-table-new')[0];
                        tab.removeChild(tab.querySelector("#notice").parentElement);
                        for (var i = 0; i < data.length; i++) {
                            tab.appendChild(thirdparty.nong.magnet_table.template.create_row(data[i]));
                        }
                    }
                    thirdparty.nong.magnet_table.reg_event();
                },
                full: (src, data) => {
                    var tab = thirdparty.nong.magnet_table.create_empty_table();
                    tab.appendChild(thirdparty.nong.magnet_table.template.create_head());
                    var loading = thirdparty.nong.magnet_table.template.create_loading();
                    tab.appendChild(loading);
                    return tab;
                },
                handle_event: (event) => {
                    var maglink = event.target.parentElement.parentElement.getAttribute('maglink')
                        || event.target.parentElement.parentElement.parentElement.getAttribute('maglink')|| event.target.getAttribute("href");
                    if ($(event.target).hasClass("nong-copy")) {
                        event.target.innerHTML = '成功';
                        maglink = maglink.substr(0, 60);
                        GM_setClipboard(maglink);
                        setTimeout(() => {
                            event.target.innerHTML = '复制';
                        }, 1000);
                        event.preventDefault(); //阻止跳转
                    }
                    else if ($(event.target).hasClass("nong-offline-download")) { let skyToast=(msg,ok)=>{let t=document.createElement('div');t.textContent=msg;t.style.cssText='position:fixed;top:16px;right:16px;z-index:99999;background:'+(ok?'#16a34a':'#dc2626')+';color:#fff;padding:10px 16px;border-radius:6px;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.3)';document.body.appendChild(t);setTimeout(()=>t.remove(),4000);};
                        maglink = maglink.substr(0, 60);
                        GM_setValue('magnet', maglink);
                        //获取115 token接口
                        let promise = Common.request('http://115.com/?ct=offline&ac=space&_=' + new Date().getTime());
                        promise.then((responseDetails) => {
                            if (responseDetails.responseText.indexOf('html') >= 0) {
                                //未登录处理
                                skyToast('离线失败：115还没有登录', false);
                                return false;
                            }
                            var sign115 = JSON.parse(responseDetails.response).sign;
                            var time115 = JSON.parse(responseDetails.response).time;
                            console.log("uid=" + jav_userID + " sign:" + sign115 + " time:" + time115);
                            console.log("rsp:" + responseDetails.response);
                            GM_xmlhttpRequest({
                                method: 'POST',
                                url: 'http://115.com/web/lixian/?ct=lixian&ac=add_task_url', //添加115离线任务接口
                                headers: {
                                    "Content-Type": "application/x-www-form-urlencoded"
                                },
                                data: "url=" + encodeURIComponent(maglink) + "&uid=" + jav_userID + "&sign=" + sign115
                                    + "&time=" + time115,
                                onload: (responseDetails) => {
                                    var lxRs = JSON.parse(responseDetails.responseText); //离线结果
                                    if (lxRs.state) {
                                        //离线任务添加成功
                                        skyToast('已加入云下载', true);
                                    }
                                    else {
                                        //离线任务添加失败
                                        if (lxRs.errcode == '911') {
                                            lxRs.error_msg = '你的帐号使用异常，需要在线手工重新验证即可正常使用。';
                                        }
                                        skyToast('离线失败：' + (lxRs.error_msg || '未知原因'), false);
                                    }
                                    console.log("sign:" + sign115 + " time:" + time115);
                                    console.log("磁链:" + maglink + " 下载结果:" + lxRs.state + " 原因:" + lxRs.error_msg);
                                    console.log("rsp:" + responseDetails.response);
                                }
                            });

                        });
                        event.preventDefault(); //阻止跳转
                    }
                },
                reg_event: () => { // target 处理 更精准
                    var list = [
                        '.nong-copy',
                        '.nong-offline-download'
                    ];
                    for (var i = 0; i < list.length; i++) {
                        var a = document.querySelectorAll(list[i]);
                        for (var u = 0; u < a.length; u++) {
                            a[u].addEventListener('click', thirdparty.nong.magnet_table.handle_event, false);
                        }
                    }
                },
            },
            // 挊
            searchMagnetRun: () => {
                let main = thirdparty.nong.main;
                let main_keys = Object.keys(main);
                main.cur_tab = null;
                main.cur_vid = '';
                for (var i = 0; i < main_keys.length; i++) {
                    var v = main[main_keys[i]];
                    if (new RegExp(v.re).test(location.href)) {
                        if (v.type === 0) {
                            try {
                                main.cur_vid = v.vid();
                                console.log('挊的番号：', main.cur_vid);
                            }
                            catch (e) {
                                main.cur_vid = '';
                            }
                            if (main.cur_vid) {
                                GM_addStyle(`
                                    #nong-table-new{margin:10px auto;color:#666 !important;font-size:13px;text-align:center;background-color: #F2F2F2;}
                                    #nong-table-new th,#nong-table-new td{text-align: center;height:30px;background-color: #FFF;padding:0 5px 0;border: 1px solid #EFEFEF;}
                                    .jav-nong-row{text-align: center;height:30px;background-color: #FFF;padding:0 5px 0;border: 1px solid #EFEFEF;}
                                    .nong-copy{color:#08c !important;}
                                    .nong-offline{text-align: center;}
                                    #jav-nong-head a {margin-right: 5px;color: black;}
                                    .nong-offline-download{color: rgb(0, 180, 30) !important; margin-right: 4px !important;}
                                    .nong-offline-download:hover{color:red !important;}
                                `);
                                main.cur_tab = thirdparty.nong.magnet_table.full();
                                v.proc(main);

                                let t = $('#jav-nong-head')[0].firstChild;
                                t.firstChild.addEventListener('change', (e) => {
                                    console.log("url: http://" + e.target.value);
                                    GM_setValue('search_index', e.target.value);
                                    let s = $('#nong-table-new')[0];
                                    s.parentElement.removeChild(s);
                                    thirdparty.nong.searchMagnetRun();
                                });

                                if (GM_getValue('search_index', null) === null) {
                                    GM_setValue('search_index', Object.keys(thirdparty.nong.resource_sites)[0]);
                                }
                                thirdparty.nong.search_engines.cur_engine(main.cur_vid, (src, data) => { //callback
                                    if (data.length === 0) {
                                        let url = thirdparty.nong.search_engines.full_url;
                                        $('#nong-table-new #notice').text('No search result! ');   //todo 181224
                                        $('#nong-table-new #notice').append(
                                            `<a href="${url}" target="_blank" style="color: red;">&nbsp;Go</a>`);   //todo 190630
                                    }
                                    else {
                                        thirdparty.nong.magnet_table.updata_table(src, data, 'full');
                                        /*display search url*/
                                        var y = $('#jav-nong-head th')[1].firstChild;
                                        y.href = thirdparty.nong.search_engines.full_url;
                                    }
                                });
                            }
                        }
                        break;
                    }
                }
            },
        },
    };

    function mainRun() {
        // javdb限流页「Please take a rest.」：不要手动狂刷新，倒计时后自动重试，间隔逐次拉长
        if (/javdb/i.test(location.hostname)) {
            let restKey = "sky_javdb_rest_" + location.pathname;
            if (/Please take a rest/i.test(document.body ? document.body.innerText : "")) {
                let tries = parseInt(sessionStorage.getItem(restKey) || "0", 10);
                let delays = [45, 90, 180];
                let box = document.createElement("div");
                box.style.cssText = "margin:16px 0;font-size:15px;color:#555;";
                document.body.appendChild(box);
                if (tries >= delays.length) {
                    box.textContent = "已自动重试3次仍被限流，先停几分钟再手动刷新，继续刷新只会延长限流。";
                    return;
                }
                sessionStorage.setItem(restKey, String(tries + 1));
                let remain = delays[tries];
                box.textContent = `JavDB限流中，${remain}秒后自动重试（第${tries + 1}次）…`;
                let timer = setInterval(() => {
                    remain--;
                    if (remain <= 0) { clearInterval(timer); location.reload(); }
                    else box.textContent = `JavDB限流中，${remain}秒后自动重试（第${tries + 1}次）…`;
                }, 1000);
                return;
            }
            sessionStorage.removeItem(restKey);
        }
        Common.init();
        GM_addStyle(`
			.tm-setting {display: flex!important;align-items: center;justify-content: flex-start;gap: 10px;padding-top: 4px;min-height: 24px;box-sizing: border-box;white-space: nowrap;text-align: left!important;font-size: 14px;}
            .sky-settings-grid{align-content:start;row-gap:2px;width:340px;max-width:100%;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;column-gap:24px;}.sky-settings-grid>*{grid-column:1/-1;}.sky-settings-grid>.sky-half{grid-column:auto;}.tm-setting>.sky-color-dot{margin-left:0;margin-right:0;}.swal2-popup{font-size:14px!important;}.swal2-title{font-size:24px!important;}.tm-setting{font-size:14px!important;}.tm-text{font-size:14px!important;}#theme_circles{flex-wrap:wrap!important;}#theme_circles>*:nth-child(5){margin-left:130px!important;}.sky-label{width:120px;flex:none;text-align:right;font-weight:normal!important;}.sky-color-dot{width:28px;height:28px;min-width:28px;flex:0 0 28px;border-radius:50%;border:3px solid #ddd;box-sizing:border-box;display:inline-block;}.tm-setting input[type=color] {width: 56px;height: 30px;padding: 2px;box-sizing: border-box;cursor: pointer;}
            .tm-checkbox {width: 16px;height: 16px;}
			.tm-text {flex: none;width: 170px;margin-left: 0;min-width: 0;height: 30px;padding: 0 8px;box-sizing: border-box;font-size: 15px;}
		`);

        // 判断是否指定页面
        if (/bus/i.test(location.hostname) || (/(JavBus)/g).test(document.title) || $("footer:contains('JavBus')").length) {
            Common.addAvImgCSS();
            GM_addStyle(`
                .hobby-a {color: red; font: bold 12px monospace;}   /*javlib*/
                .footer {padding: 20px 0;background: #1d1a18;float: left;} /*javbus*/
                #nong-table-new {margin: initial !important;important;color: #666 !important;font-size: 13px;text-align: center;background-color: #F2F2F2;float: left;}
                .header_hobby {font-weight: bold;text-align: right;width: 75px;} /*javbus*/
            `);
            Jav.javBusScript();
        }

        Jav.javDBScript();
        thirdparty.login115Run();
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => { mainRun(); document.documentElement.style.visibility = ""; });
    } else {
        mainRun();
        document.documentElement.style.visibility = "";
    }
})();
