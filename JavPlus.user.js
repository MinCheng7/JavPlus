// ==UserScript==
// @name         Jav Plus
// @namespace    https://github.com/MinCheng7
// @version      1.6.0(build55)
// @source       https://github.com/MinCheng7
// @description  JavDB/JavBus 优化脚本：已在库中角标、115片库缓存、两站详情页双栏布局、瀑布流卡片与磁链卡片、主题色与字体自定义。基于 Hobby 的 JAV老司机 修改，只保留 JavDB 与 JavBus 两站。
// @author       MinCheng7 (https://github.com/MinCheng7)
// @icon         https://raw.githubusercontent.com/MinCheng7/JavPlus/main/icon.png
// @updateURL    https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavPlus.user.js
// @downloadURL  https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavPlus.user.js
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
// 5. 首屏样式提前注入：页面一打开就按优化版布局渲染，JavDB 列表/搜索/演员页与 JavBus 列表切换筛选时不再先闪原生窄界面，封面比例与磁链高度预留、加载时布局不跳动；设置融合在一个界面单页显示（无导航标签），标题「脚本设置」背景跟随主题背景且无圆角；
//    颜色设置分组在上（主题色/主题文字/瀑布流文字/已点影片文字），标签右对齐不加粗、小标题加粗，
//    主题背景/主题文字独立设置并共用于两站，六个圆形色块每行三个，标题与保存随主题实时生效；两站设置字号一致、卡片紧凑。
// 【JavDB】
// 6. JavDB 默认简体中文（自动带 locale=zh-CN），列表页大封面五列排布；详情页左右两栏：左侧封面/影片信息/磁链/评论，右侧约 1/3 为剧照（每行四个，顶部与封面区对齐），
//    下方接「TA(們)還出演過」「你可能也喜歡」两栏推荐（各自一行四个）；标题单独一行，
//    横跨封面信息卡片左边界到磁链卡片右边界；窗口变窄时竖直排列，影片信息在海报下方，各区域等宽。
//    没有横版封面的影片详情封面等比适应框架、不强行拉宽。
// 7. 磁链每行四个白底卡片，复制/下载/115离线按钮对齐；列表页点海报/标题在新标签页打开详情。
// 8. 搜索筛选默认「全部」，结果页顶部显示演员搜索行（未搜到演员时隐藏该区域）；
//    筛选类型行「全部」在「影片」之前，筛选下拉菜单与按钮等宽、选中/悬停跟随主题色；
//    搜索栏居中、窄屏自适应，热搜默认折叠，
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
// 15. 导航栏加入「高清」「字幕」，移除 VR / FC2 / 类别 / 欧美入口、汉堡图标、广告与底部黑色横幅；导航背景/文字跟随主题，选中/悬停灰白半透明无圆角，下拉跟随主题；女优页保持原生每行十一个；语言默认中文；论坛导航项移除、链接新标签打开，论坛导航加入搜索框；主页与论坛导航的 JavPlus 设置均可打开设置面板，论坛帖子标题悬停为深红色且字重不变，公告行日期完整显示，个人资料界面（home.php）链接在当前标签页打开、不再每次新开标签页；
//     全局字体、瀑布流字号、瀑布流与已点影片文字颜色可自定义（默认黑字、已点 #C81919）。
// 16. 详情页仿 JavDB 双栏：标题单独一行，左侧封面/影片信息（约 66%），磁链在封面信息下方；
//     右侧样品图像独立卡片（每行四个），下方论坛热帖独立卡片（每行两个、封面撑满）；
//     同类影片显示横版封面（每行三个，番号加粗在标题上方，标题单行省略），宽度与磁链卡片一致。
// 17. 磁链每行最多四个卡片（最小宽度时上下单列排列），复制/115离线背景与文字跟随主题，刷新时一出现就是横排卡片；JavBus简洁模式（设置开启）移除同类影片/论坛热帖/磁力投稿，同类影片普通模式标题与列表同入白色卡片；
//     磁链区与封面信息区左右对齐，投稿输入框保留原生（点加号出现）；
//     移除封面下方区域与「投放廣告」行，评分显示为「JavDB评分」。
// 保留的原有功能：列表瀑布流无限滚动、已阅番号标色、评分展示、磁链聚合搜索、115 离线下载、各站互跳链接。
// 自动更新指向 GitHub 仓库 MinCheng7/JavPlus。

// @require      https://cdn.jsdelivr.net/npm/jquery@2.2.4/dist/jquery.min.js
// @require      https://cdn.jsdelivr.net/npm/lovefield@2.1.12/dist/lovefield.min.js
// @require      https://cdn.jsdelivr.net/npm/sweetalert2@9.17.2/dist/sweetalert2.min.js
// @resource     swalCSS https://cdn.jsdelivr.net/npm/sweetalert2@9.17.2/dist/sweetalert2.min.css
// @grant        GM_getResourceText
// @resource     icon https://cdn.jsdelivr.net/gh/hobbyfang/javOldDriver@master/115helper_icon_001.jpg

// JavBus（含镜像域名）
// @include      *://*javbus.com/*
// @include      *://www.*bus*/*
// @include      *://www.*javsee*/*
// @include      *://www.*seejav*/*

// JavDB
// @match        *://*.javdb.com/*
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
    if (window !== window.top && window.name === 'jp-correction-frame') return;
    if (window !== window.top && window.name === 'jp-advanced-frame' && /^\/(?:search_advanced|advanced_search)\/?$/.test(location.pathname)) return;
    console.info('[JavPlus] 1.6.0(build55) 已进入脚本', location.pathname, document.readyState, typeof $, typeof Swal, typeof lf);
    const jpStart = Math.round(performance.now());
    const jpDB = /javdb/i.test(location.hostname);
    // 页面内自定义滚动条：顶部不超过黑色导航栏，隐藏原生滚动条。
    if (jpDB) {
        GM_addStyle(`html{scrollbar-width:none!important}html::-webkit-scrollbar{display:none!important}
        #jp-scrollbar{position:fixed;right:0;width:12px;z-index:1;background:transparent;border-radius:4px}
        #jp-scrollbar-thumb{position:absolute;left:0;width:100%;border-radius:4px;background:#9aa3ad;opacity:.75;cursor:pointer}
        #jp-scrollbar-thumb:hover{opacity:1}`);
        const setupBar=()=>{
            if(document.getElementById('jp-scrollbar'))return;
            const nav=document.querySelector('.navbar');
            const bar=document.createElement('div');bar.id='jp-scrollbar';
            const thumb=document.createElement('div');thumb.id='jp-scrollbar-thumb';bar.append(thumb);
            document.body.append(bar);
            const update=()=>{
                const top=nav?nav.getBoundingClientRect().bottom:0;
                bar.style.top=Math.max(top,0)+'px';bar.style.bottom='0';
                const track=bar.clientHeight,doc=document.documentElement;
                const ratio=innerHeight/doc.scrollHeight;
                bar.style.display=ratio>=1?'none':'block';
                const h=Math.max(30,track*ratio);
                thumb.style.height=h+'px';
                thumb.style.top=((track-h)*(scrollY/Math.max(1,doc.scrollHeight-innerHeight)))+'px';
            };
            addEventListener('scroll',update,{passive:true});
            addEventListener('resize',update);
            new ResizeObserver(update).observe(document.documentElement);
            let drag=null;
            thumb.addEventListener('pointerdown',e=>{drag={y:e.clientY,scroll:scrollY};thumb.setPointerCapture(e.pointerId);e.preventDefault();});
            thumb.addEventListener('pointermove',e=>{
                if(!drag)return;
                const doc=document.documentElement,track=bar.clientHeight-thumb.offsetHeight;
                scrollTo(0,drag.scroll+(e.clientY-drag.y)/track*(doc.scrollHeight-innerHeight));
            });
            thumb.addEventListener('pointerup',()=>drag=null);
            bar.addEventListener('pointerdown',e=>{
                if(e.target!==bar)return;
                const doc=document.documentElement,r=bar.getBoundingClientRect();
                scrollTo({top:(e.clientY-r.top)/r.height*(doc.scrollHeight-innerHeight),behavior:'smooth'});
            });
            update();
        };
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setupBar,{once:true});else setupBar();
    }
    if(jpDB){
        GM_addStyle(`
            body :is(.jp-identify,.jp-editor) .modal-card{border-radius:14px!important;box-shadow:0 12px 44px #18283b35!important}
            body :is(.jp-identify,.jp-editor) .modal-card-head .delete{border-radius:50%!important}
            html body .modal.jp-identify,html body .jp-identify .modal-background{background:transparent!important;backdrop-filter:none!important}
            html body .modal.jp-identify{position:fixed!important;inset:0!important;z-index:2147483646!important;align-items:center;justify-content:center}
            html body .jp-identify :is(.modal-card,.modal-content){
                background:#fff;border-radius:14px!important;width:min(400px,92vw)!important;box-shadow:0 10px 42px #17253640,0 0 0 1px #17253614;overflow:hidden
            }
            html body .jp-identify .modal-card-head{padding:14px 18px;background:#fafbfc}
            html body .jp-identify .modal-card-title{font-size:16px;font-weight:500}
            html body .jp-identify .modal-card-body{padding:20px;text-align:center}
            html body .jp-identify .button{font-size:15px!important;border-radius:8px!important;padding:0 16px!important;height:38px!important}
            html body .jp-identify .delete{border-radius:50%!important}
        `);
        document.addEventListener('keydown',e=>{
            if(e.key!=='Escape'||e.defaultPrevented||e.isComposing||document.querySelector('dialog[open]'))return;
            const active=document.querySelector('.modal.is-active:is(.jp-editor,.jp-identify)');
            active?.querySelector('.modal-card-head .delete,.modal-close,.modal-background')?.click();
        });
        const markImageDialog=modal=>{
            if(modal?.matches('.modal:not(.jp-identify)') && /[图圖]片[识識][别別]|[识識][别別]演[员員]/.test(modal.textContent))
                modal.classList.add('jp-identify');
        };
        document.addEventListener('click',e=>{
            const id=e.target.closest?.('[data-target]')?.dataset.target;
            if(id)markImageDialog(document.getElementById(id.replace(/^#/,'')));
            queueMicrotask(()=>document.querySelectorAll('.modal.is-active').forEach(markImageDialog));
        },true);
    }
    if (jpDB) GM_addStyle(`
        #search-bar-container .search-panel .search-type,
        #search-bar-container .search-panel .control:has(select#search-type),
        #search-bar-container .sky-filter-btn {display:none!important}
        html body #search-bar-container .search-bar-wrap .search-panel input:is([name=q],#video-search,[type=text],[type=search],:not([type])){
            border-radius:7px!important;border-left:0!important;padding-inline:12px!important
        }
    `);
    // 列表与详情共用搜索框布局，不加载列表专属样式。
    if (jpDB) GM_addStyle(`
            #search-bar-container {margin:0!important;width:100%!important;max-width:100%!important}
            #search-bar-container .search-bar-wrap {
                width:100%!important;max-width:960px!important;margin:0 auto!important;
                padding:6px clamp(5px,1vw,10px)!important;box-sizing:border-box!important;
                border-radius:9px;min-height:0!important;height:auto!important
            }
            #search-bar-container>.column {padding-block:4px!important}
            #search-bar-container :is(.search-panel,form:has(input[name="q"]),.field.has-addons:has(input[name="q"])) {
                margin-block:0!important;min-height:0!important
            }
            #search-bar-container .search-panel:not(.search-bar-wrap) {padding-block:0!important}
            #search-bar-container :is(.hot-search,.hot-searches,.hot-keywords,.hot-search-tags,.search-hot,.search-tags:has(a[href*="q="]),[data-jp-hot]):not(:has(input,select,button)) {display:none!important}
            html.jp-await-search #search-bar-container:not([data-jp-positioned]){
                position:absolute!important;visibility:hidden!important
            }
            /* 搜索区域从解析开始就使用相同的行高，热搜浮层不参与排版。 */
            #search-bar-container:has(.search-bar-wrap) {
                box-sizing:border-box!important;block-size:60px!important;min-block-size:60px!important;
                padding-block:0!important;margin-block:0!important;overflow:visible!important
            }
            #search-bar-container .search-bar-wrap {
                block-size:52px!important;min-block-size:52px!important;max-block-size:52px!important
            }
            #search-bar-container + :is(.main-tabs-wrap,.tabs.is-boxed,#tabs-container) {
                margin-block-start:0!important;padding-block-start:0!important
            }
            #search-bar-container .search-bar-wrap:not([data-jp-hot-ready]) {overflow:clip!important}
            #search-bar-container .search-bar-wrap:not([data-jp-hot-ready])::after {
                content:"热搜 ▾";position:absolute;right:8px;top:6px;width:60px;height:40px;
                display:grid;place-items:center;pointer-events:none;font-size:13px;
                background:#ffffff38;border-radius:7px;color:${GM_getValue('theme_text_color','#333')}
            }
            @media(max-width:540px){
                #search-bar-container .search-bar-wrap:not([data-jp-hot-ready])::after {
                    content:"热搜";right:4px;width:34px;font-size:12px
                }
            }
            #search-bar-container .search-bar-wrap:not([data-jp-hot-ready]) :is(div,p,ul,section,aside,nav,span):has(a[href*="q="]):not(:has(input,select,button)) {
                visibility:hidden!important
            }
            #search-bar-container .search-bar-wrap :is(.control,.field,span,div):has(> :is(.button,button:not(.sky-filter-btn))),
            #search-bar-container .search-bar-wrap :is(.button,button:not(.sky-filter-btn)) :is(.icon,i,svg,span) {
                border-width:0!important;box-shadow:none!important
            }
            #search-bar-container .search-bar-wrap :is(.button,button:not(.sky-filter-btn)) {
                border:0!important;margin-right:0!important;outline-offset:1px
            }
            #search-bar-container .search-bar-wrap :is(input[name=q],input#video-search,.sky-filter-btn,.button,button:not(.jp-hot-toggle)) {
                height:40px!important;min-height:40px!important;box-sizing:border-box!important
            }
            #search-bar-container:has(.jp-hot-panel:not([hidden])) {position:relative;z-index:100;overflow:visible!important}
            #search-bar-container:has(.jp-hot-panel:not([hidden])) > .column {overflow:visible!important}
            #search-bar-container .search-bar-wrap {position:relative;overflow:visible!important}
            #search-bar-container .search-bar-wrap:not([data-jp-no-hot]) {padding-right:76px!important}
            #search-bar-container .search-bar-wrap :is(input[name=q],input#video-search,select,.sky-filter-btn) {
                background:#fff!important;color:#252932!important;border:0!important;
                box-shadow:none!important;border-radius:7px 0 0 7px!important;min-height:38px
            }
            #search-bar-container .search-bar-wrap input:is([name=q],#video-search) {
                border-radius:0 7px 7px 0!important;border-left:1px solid #e5e7eb!important;padding-inline:12px!important
            }
            #search-bar-container .search-bar-wrap input[name=q]::placeholder {color:#828895!important}
            #search-bar-container .search-bar-wrap :is(.button,button):not(.sky-filter-btn):not([disabled]) {
                border:0!important;border-radius:7px!important;box-shadow:inset 0 0 0 40px #ffffff38!important;
                min-height:38px;box-sizing:border-box!important
            }
            #search-bar-container .search-bar-wrap :is(.button,button):not(.sky-filter-btn):hover {box-shadow:inset 0 0 0 40px #ffffff66!important}
            #search-bar-container .search-bar-wrap :is(input,select,button,.button):focus-visible {outline:2px solid #356cbe!important;outline-offset:-2px}
            #search-bar-container .search-bar-wrap > button.jp-hot-toggle[type=button] {
                position:absolute;right:8px;top:6px;height:calc(100% - 12px)!important;width:60px;
                font-size:13px;cursor:pointer;padding:0;white-space:nowrap
            }
            @media(min-width:576px){
                #search-bar-container button.jp-hot-toggle::after{content:" ▾"}
                #search-bar-container button.jp-hot-toggle[aria-expanded=true]::after{content:" ▴"}
            }
            #search-bar-container .search-bar-wrap > .jp-hot-panel:not([hidden]) {
                position:absolute;top:calc(100% + 6px);left:0;right:0;z-index:1000;
                display:flex;flex-wrap:wrap;gap:8px;padding:12px;border-radius:10px;
                background:linear-gradient(white,white);box-shadow:0 5px 22px #0002;
                max-height:40vh;overflow:auto
            }
            #search-bar-container .search-bar-wrap > .jp-hot-panel[hidden] {display:none!important}
            #search-bar-container .search-bar-wrap .jp-hot-panel a.jp-hot-word[href] {
                color:#303744!important;background:#f2f4f7;border-radius:16px;padding:5px 12px;
                font-size:13px;line-height:20px;text-decoration:none;overflow-wrap:anywhere
            }
            #search-bar-container .search-bar-wrap .jp-hot-panel a.jp-hot-word[href]:hover {background:#e4e9ef;text-decoration:underline}
            @media(max-width:540px){
                #search-bar-container .search-bar-wrap:not([data-jp-no-hot]){padding-right:42px!important}
                #search-bar-container .search-bar-wrap > button.jp-hot-toggle[type=button]{width:38px;right:4px;font-size:12px}

                #search-bar-container .search-bar-wrap input[name=q]{padding-inline:5px!important;min-width:0!important}
            }
        #search-bar-container>.column {padding-inline:0!important}
        #search-bar-container .control.is-expanded {min-width:0!important;flex:1 1 auto!important}
        #search-bar-container #video-search {width:100%!important;min-width:0!important}
    `);
    // 设置面板的 Common 定义在 boot() 内部，导航按钮在 boot() 外部，须经此桥接调用；
    // boot() 尚未运行时先记下点击意图，面板就绪后自动打开。
    let jpOpenSettings = null;
    let jpSettingsQueued = false;
    function jpRequestSettings() {
        if (jpOpenSettings) jpOpenSettings();
        else jpSettingsQueued = true;
    }
    // 在列表卡片进入 DOM 时同步处理原生状态，首屏与后续追加使用同一函数。
    const jpStatusSelector='.tags > span,.tags .tag,.cover span,.cover div,.video-cover span,.video-cover div,.tag,.play-button,.play-btn,.cover a,.cover label,.video-cover a,.video-cover label';
    const JAVDB_ITEM_SELECTOR = '.movie-list.v.cols-4.vcols-8 .item:not(.jp-weekly *), .movie-list.v.cols-4.vcols-5 .item:not(.jp-weekly *), .movie-list.h.cols-4.vcols-8 .item:not(.jp-weekly *), .movie-list.h.cols-4.vcols-5 .item:not(.jp-weekly *)';
    function jpOneUrl(avid){
        return "https://onejav.com/search/" + avid.replace(/-|FC2|PPV/g, "");
    }
    function jpMountSites(e){
        if(e.querySelector('.jp-site-row') || !e.matches(JAVDB_ITEM_SELECTOR)) return;
        const avid=e.querySelector('.video-title strong')?.textContent.trim();
        if(!avid) return;
        const row=document.createElement('div');
        row.className='jp-site-row';
        row.addEventListener('click',event=>event.stopPropagation());
        const code=encodeURIComponent(avid);
        const add=(name,url)=>{
            const link=document.createElement('a');
            link.href=url;
            link.target='_blank';
            link.rel='noopener';
            link.dataset.jpColor=name;
            link.textContent=name;
            row.append(link);
        };
        add('JavStore','https://javstore.net/search/'+code.replace(/-/g,'+')+'.html');
        const form=document.createElement('form');
        form.method='post';
        form.action='https://www.jav321.com/search';
        form.target='_blank';
        form.rel='noopener';
        form.innerHTML='<input type="hidden" name="sn"><button type="submit" data-jp-color="Jav321">Jav321</button>';
        form.elements.sn.value=avid;
        row.append(form);
        add('OneJav',jpOneUrl(avid));
        add('JavLib','https://'+GM_getValue('javlib_url','www.javlibrary.com')+'/cn/vl_searchbyid.php?keyword='+code);
        add('JavBus','https://'+GM_getValue('javbus_url','www.javbus.com')+'/'+code);
        // Keep the independent links outside the main anchor to avoid nested anchors/forms.
        e.classList.add('jp-site-card');
        e.append(row);
    }
    function jpUpdateCardStates(e){
        if(!e || e.closest('.jp-weekly')) return;
        jpMountSites(e);
        const cover=e.querySelector('.cover:not(img),.video-cover:not(img)') || e.querySelector('img')?.parentElement;
        if(!cover) return;
        const flags=new Set();
        let stamp="";
        for(const node of e.querySelectorAll(jpStatusSelector)){
            if(node.closest('.jp-cover-states,.jp-site-row,.jp-update-stamp') || node===cover || node.contains(cover) || node.querySelector('img,video,picture,.jp-cover-states')) continue;
            const t=node.textContent.replace(/\s/g,'');
            const date=t.match(/^(今日|昨日)(新|首)[种種]$/);
            if(date){
                const next=date[1]+(date[2]==='首'?'首发':'更新');
                if(!stamp || next.startsWith('今日')) stamp=next;
            }else{
                // 右下角原生「可播放」标签直接隐藏，不参与状态合并。
                if(t==='可播放'){node.setAttribute('data-jp-native-state','');continue;}
                if(!t || !/^(?:含)?(?:磁[鏈链力]|(?:中字|中文字幕|字幕)(?:磁[鏈链力])?|LTX(?:破解)?(?:中字|字幕)?(?:磁[鏈链力])?|(?:LTX(?:破解)?)?(?:中字)?可播放)$/i.test(t)) continue;
                if(/磁/.test(t)) flags.add('磁链');
                if(/中字|字幕/.test(t)) flags.add('中字');
                if(/LTX/i.test(t)) flags.add('LTX');
            }
            if(!node.hasAttribute('data-jp-native-state')) node.setAttribute('data-jp-native-state','');
        }
        // LTX 与中字是两个独立状态，并排显示两个标签，不合并成「LTX中字」。
        const names=[];
        if(flags.has('LTX')) names.push('LTX');
        if(flags.has('中字')) names.push('中字');
        if(!names.length && flags.has('磁链')) names.push('磁链');
        let mark=cover.querySelector(':scope > .jp-update-stamp');
        if(!stamp) mark?.remove();
        else if(!mark || mark.textContent!==stamp){
            if(!cover.matches('.cover,.video-cover') && getComputedStyle(cover).position==='static') cover.style.position='relative';
            if(!mark){
                mark=document.createElement('span');
                mark.className='jp-update-stamp';
                cover.append(mark);
            }
            mark.dataset.day=stamp.slice(0,2);
            mark.textContent=stamp;
        }
        for(const labels of e.querySelectorAll('.tags.has-addons')){
            labels.classList.toggle('jp-empty-state-row',Boolean(labels.children.length &&
                [...labels.children].every(n=>n.hasAttribute('data-jp-native-state')||!n.textContent.trim())));
        }
        let group=cover.querySelector(':scope > .jp-cover-states');
        if(!names.length){group?.remove();return;}
        if(group && group.dataset.jpStates===names.join(',')) return;
        if(!cover.matches('.cover,.video-cover') && getComputedStyle(cover).position==='static') cover.style.position='relative';
        if(!group){
            group=document.createElement('div');
            group.className='jp-cover-states';
            cover.append(group);
        }
        group.dataset.jpStates=names.join(',');
        group.replaceChildren(...names.map(name=>{
            const badge=document.createElement('span');
            badge.dataset.jpColor=name;
            badge.textContent=name;
            return badge;
        }));

    }
    if(jpDB && !/^\/v\//.test(location.pathname)){
        // 同标签页刷新时，在列表解析前预加载上一屏可见封面。
        const key='jp:visibleCovers:1';
        try {
            const saved=JSON.parse(sessionStorage.getItem(key));
            sessionStorage.removeItem(key);
            if(performance.getEntriesByType('navigation')[0]?.type==='reload' &&
               saved?.page===location.href && Date.now()-saved.time<30000){
                for(const url of saved.urls.slice(0,15)){
                    if(!/^https:\/\//i.test(url)) continue;
                    const link=document.createElement('link');
                    link.rel='preload';
                    link.as='image';
                    link.href=url;
                    (document.head || document.documentElement).append(link);
                }
            }
        } catch {}
        window.addEventListener('pagehide',()=>{
            const urls=new Set();
            for(const img of document.querySelectorAll('.movie-list .item img')){
                const r=img.getBoundingClientRect();
                if(r.bottom<=0 || r.top>=innerHeight || r.width<90 || r.height<60) continue;
                if(img.currentSrc && img.naturalWidth && !img.crossOrigin && /^https:\/\//i.test(img.currentSrc))
                    urls.add(img.currentSrc);
                if(urls.size>=15) break;
            }
            try {
                sessionStorage.setItem(key,JSON.stringify({page:location.href,time:Date.now(),urls:[...urls]}));
            } catch {}
        });
        const prioritized=new WeakSet();
        let remaining=15;
        function prepareCard(card){
            if(remaining>0){
                const img=card.querySelector('.cover img,.video-cover img,img.cover,img.video-cover');
                if(img && !prioritized.has(img)){
                    prioritized.add(img);
                    remaining--;
                    img.loading='eager';
                    const src=img.dataset.src || img.dataset.original;
                    if(src && !img.srcset && img.getAttribute('src')!==src) img.src=src;
                }
            }
            jpUpdateCardStates(card);
        }
        // 只隐藏封面切换控件，保留站点当前的封面模式。
        const jpCoverControls='.toolbar,.buttons,.has-addons,.toolbar-view';
        function hideCoverControls(root){
            for(const el of root.querySelectorAll('a,button,.button,label')){
                if(el.closest(jpCoverControls) && /^可播放$/.test(el.textContent.replace(/\s/g,''))){
                    el.classList.add('jp-filter-start');
                    const bar=el.closest('.toolbar') || el.closest(jpCoverControls);
                    bar.classList.add('jp-filter-bar');
                    for(let p=el.parentElement;p && p!==bar;p=p.parentElement)
                        p.classList.add('jp-filter-left');
                }
                if(!/^[大小]封面$/.test(el.textContent.replace(/\s/g,''))) continue;
                const group=el.closest(jpCoverControls);
                if(!group) continue;
                el.classList.add('jp-cover-hidden');
                el.style.setProperty('display','none','important');
                const box=el.parentElement;
                if(box && box!==el.closest('.toolbar') && /^(大封面小封面|小封面大封面)$/.test(box.textContent.replace(/\s/g,'')))
                    box.style.setProperty('display','none','important');
            }
        }
        hideCoverControls(document);
        const refreshStates=records=>{
            const toolbars=new Set();
            const cards=new Set();
            for(const record of records){
                const target=record.target.nodeType===1?record.target:record.target.parentElement;
                if(target?.closest('.jp-cover-states,.jp-site-row,.jp-update-stamp')) continue;
                const card=target?.closest('.movie-list .item');
                if(!card){
                    const group=target?.closest(jpCoverControls);
                    if(group) toolbars.add(group);
                }
                if(card) cards.add(card);
                for(const node of record.addedNodes){
                    if(node.nodeType!==1 || node.matches('.jp-cover-states,.jp-site-row,.jp-update-stamp')) continue;
                    if(!card && !node.matches('.movie-list,.item')){
                        if(node.matches(jpCoverControls)) toolbars.add(node);
                        else node.querySelectorAll(jpCoverControls).forEach(g=>toolbars.add(g));
                    }
                    if(node.matches('.movie-list .item')) cards.add(node);
                    node.querySelectorAll('.movie-list .item').forEach(c=>cards.add(c));
                }
            }
            toolbars.forEach(hideCoverControls);
            cards.forEach(prepareCard);
        };
        new MutationObserver(refreshStates).observe(document,{childList:true,subtree:true,characterData:true});
        document.querySelectorAll('.movie-list .item').forEach(prepareCard);
    }
    function jpApplyMin(card,input=document.getElementById('offusernum')){
        const enabled=input?.parentElement.querySelector('#jp-min-enabled')?.checked;
        const raw=card.getAttribute('usernum') || card.querySelector('.score')?.textContent.match(/([\d,]+)\s*人/)?.[1] || '0';
        const count=Number(raw.replace(/,/g,''));
        card.classList.toggle('jp-below-min',!!enabled && input.value!=='' && count<=Number(input.value));
    }
    if(jpDB){
        GM_addStyle(`
            html body .movie-list .item.jp-below-min{display:none!important}
            html body .tabs div:has(>#offusernum){display:flex!important;align-items:center;justify-content:center;gap:4px;border-radius:7px!important;padding-inline:8px!important;box-sizing:border-box;color:#30343b}
            html body .tabs div:has(>#offusernum):is(:hover,:focus-within,:has(>#jp-min-enabled:checked)){background:var(--jp-line,#ff9800)!important;color:${GM_getValue('theme_text_color','#111')}!important}
            html body .tabs #jp-min-enabled{order:-1;accent-color:#374151;cursor:pointer;margin:0;width:14px;height:14px}
            html body .tabs .jp-min-label{cursor:pointer;color:inherit!important;font:inherit;white-space:nowrap}
            html body .tabs div:has(>#jp-min-enabled) #offusernum{width:4.6ch!important;min-width:0!important;height:1.65em!important;box-sizing:content-box!important;appearance:textfield;padding:0 3px!important;margin:0!important;text-align:center;border-radius:4px;box-shadow:none;font-size:inherit}
            #offusernum::-webkit-inner-spin-button,#offusernum::-webkit-outer-spin-button{appearance:none;margin:0}
        `);
        document.addEventListener('input',e=>{
            if(!['offusernum','jp-min-enabled'].includes(e.target.id))return;
            const input=document.getElementById('offusernum');
            if(!input)return;
            input.disabled=!document.getElementById('jp-min-enabled').checked;
            if(input.value!=='')input.value=String(Math.min(9999,Math.max(0,Math.trunc(Number(input.value)))));
            document.querySelectorAll(JAVDB_ITEM_SELECTOR).forEach(card=>jpApplyMin(card,input));
        });
    }
    // 首页初始化与分类局部刷新共用两个原生排序按钮的尺寸。

    function jpJoinSort(tabs,sort,rating){
        if(!tabs || !sort || tabs.querySelector('.jp-sort-strip')) return false;
        const buttons=[...sort.querySelectorAll('a[href]')].filter(b=>/磁.*更新|日期/.test(b.textContent));
        if(buttons.length!==2 || !buttons.some(b=>/日期/.test(b.textContent)) ||
           !buttons.some(b=>/磁/.test(b.textContent))) return false;
        const strip=document.createElement('div');
        strip.className='jp-sort-strip';
        strip.setAttribute('role','group');
        strip.setAttribute('aria-label','排序与评分筛选');
        if(!rating){
            strip.innerHTML=`                        <div style="display: flex;margin-left:16px;">
                            <div class="is-active" style="border:none;">
                                <a id="javtopusernum" role="button" tabindex="0" data-jp-rating style="background-color: white;color: #000;font-weight: normal;">
                                    <span>评分人数排序</span>
                                </a>
                            </div>
                            <div class="is-active" style="border:none;">
                                <a id="javtopscore" role="button" tabindex="0" data-jp-rating style="background-color: white;color: #000;font-weight: normal;">
                                    <span>JAV评分排序</span>
                                </a>
                            </div>
                            <div style="border:none;background-color: white;height: 2.8em;display: flex;">
                                <label class="jp-min-label" for="jp-min-enabled">评分人数＞</label>
                                <input id="offusernum" aria-label="评分人数下限" inputmode="numeric" placeholder="0" min="0" max="9999" type="number" disabled>
                                <input id="jp-min-enabled" type="checkbox" aria-label="开启评分人数筛选"><span>人</span>
                            </div>
                        </div>
`;
            rating=strip.firstElementChild;
        }
        rating.className='jp-rating-set';
        const input=rating.querySelector('#offusernum');
        if(!input.nextElementSibling){
            const unit=document.createElement('span');
            unit.textContent='人';
            input.after(unit);
        }
        const nav=[...tabs.querySelectorAll('ul a')].find(a=>a.offsetHeight);
        if(nav){
            strip.style.setProperty('--jp-height',nav.offsetHeight+'px');
            strip.style.fontSize=getComputedStyle(nav).fontSize;
        }
        for(const b of buttons){
            b.classList.add('sky-sort-btn');
            b.style.setProperty('border-left-width','1px','important');
            b.setAttribute('data-jp-flat-sort','');
        }
        strip.append(...buttons,rating);
        tabs.classList.add('jp-sort-host');
        tabs.append(strip);
        if(sort.matches('.toolbar-sort,.buttons') && !sort.querySelector('a,button,input')) sort.remove();
        return true;
    }
    function jpFirstSort(){
        const list=document.querySelector('.movie-list.h.cols-4:not(.jp-weekly *)');
        const root=list?.closest('.container');
        if(!root) return false;
        if(root.querySelector('.jp-sort-strip')) return true;
        const tabs=root.querySelector('.tabs.is-boxed:not(.jp-primary)');
        return jpJoinSort(tabs,root.querySelector('.toolbar-sort') || root.querySelector('.toolbar'));
    }
    function alignJavDBSortButton(button, reference) {
        if (!jpDB || !button) return;
        const label=button.textContent.replace(/\s/g,'');
        if (!/^(?:按)?(?:磁(?:[鏈链連连]接?|力(?:[鏈链連连]接?)?)更新|[發发]布日期|[發发]行日期)(?:排序)?$/.test(label)) return;
        const nav=reference && reference.getBoundingClientRect().height>0 ? reference :
            [...document.querySelectorAll('.tabs.is-boxed ul a,.main-tabs-wrap ul a,.jp-primary ul a')]
                .find(a=>a.getClientRects().length && a.getBoundingClientRect().height>0);
        const navStyle=nav ? getComputedStyle(nav) : null;
        const borderColor=GM_getValue('theme_enabled',1) ? GM_getValue('search_theme_color','#dbdbdb') || '#dbdbdb' : '#dbdbdb';
        const size={
            'display':'inline-flex','align-items':'center','justify-content':'center',
            'flex':'0 0 auto','box-sizing':'border-box','width':'auto','min-width':'0',
            'max-width':'none','padding':'0 12px','margin':'0 -1px 0 0',
            'white-space':'nowrap','font-weight':'400','letter-spacing':'normal',
            'line-height':'1.25','border':'1px solid '+borderColor,
            'border-radius':'0','height':nav ? nav.getBoundingClientRect().height+'px' : '2.8em'
        };
        if (navStyle) {
            size['font-size']=navStyle.fontSize;
            size['font-family']=navStyle.fontFamily;
        }
        for (const [key,value] of Object.entries(size)) button.style.setProperty(key,value,'important');
    }

    // JavBus 论坛沿用站点现有搜索框及账号菜单。
    if (/(^|\.)javbus\./i.test(location.hostname) && /^\/forum(?:\/|$)/i.test(location.pathname)) {
        const font=GM_getValue('flow_font','默认');
        const themed=GM_getValue('theme_enabled',1);
        const bg=GM_getValue('search_theme_color','#3273dc');
        const fg=GM_getValue('theme_text_color','#fff');
        GM_addStyle(`
            ${font && font!=='默认' ? `
            body,body :not(:is(.fa,.glyphicon,[class*="icon"],[class*="fa-"],code,pre,kbd,svg *,pre *,code *)){
                font-family:${JSON.stringify(font)},sans-serif!important;
            }` : ''}
            ${themed ? `
            body #toptb,body #toptb>.wp,body .jp-forum-bar{
                background:${bg}!important;color:${fg}!important;border-color:transparent!important;box-shadow:none!important;
            }
            .jp-forum-bar :is(.y,.navbar-right,.pull-right,#um) a:not(.dropdown-menu a,.p_pop a),
            .jp-forum-bar #jp-forum-settings{color:${fg}!important;text-shadow:none!important}
            ` : ''}
            #jp-forum-settings{
                display:inline-flex!important;align-items:center;justify-content:center;gap:5px;
                padding:0 clamp(8px,.75vw,15px);margin:0;border:none;background:transparent;
                color:inherit;font:inherit;font-size:14px;white-space:nowrap;cursor:pointer;
                height:var(--jp-bar-height,50px);vertical-align:middle;box-sizing:border-box;
            }
            #jp-forum-settings svg{width:1.12em;height:1.12em;transition:transform .2s}
            #jp-forum-settings:is(:hover,:focus-visible){background:rgba(255,255,255,.24)}
            #jp-forum-settings:hover svg{transform:rotate(30deg)}
            #jp-forum-settings:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
            @media(max-width:1200px){#jp-forum-settings span{display:none}}
        `);
        GM_addStyle(`
            #jp-forum-search{
                display:inline-flex!important;align-items:stretch!important;vertical-align:middle!important;
                width:clamp(155px,calc(25vw - 100px),254px)!important;height:34px!important;
                box-sizing:border-box!important;gap:0!important;padding:0!important;border:0!important;
                margin:0!important;background:none!important;position:relative;top:0!important;align-self:center;
            }
            #jp-forum-search :is(input,button){
                position:static!important;display:block!important;float:none!important;
                box-sizing:border-box!important;height:34px!important;min-height:34px!important;
                margin:0!important;padding:6px 12px!important;font-size:14px!important;
                font-weight:400!important;line-height:20px!important;border:1px solid #ccc!important;
            }
            #jp-forum-search input{
                min-width:0!important;width:0!important;flex:1 1 auto!important;color:#555!important;
                border-radius:4px 0 0 4px!important;background:#fff!important;
                box-shadow:inset 0 1px 1px rgba(0,0,0,.075)!important;
            }
            #jp-forum-search input::placeholder{color:#999!important;opacity:1}
            #jp-forum-search input:focus{outline:2px solid #66afe9;outline-offset:-2px}
            #jp-forum-search button{
                flex:0 0 56px!important;width:56px!important;border-left:none!important;
                background:linear-gradient(#fff,#e6e6e6)!important;color:#333!important;
                border-radius:0 4px 4px 0!important;cursor:pointer;white-space:nowrap;
            }
            #jp-forum-search button:hover{background:#e6e6e6!important}
        `);
        GM_addStyle(`
            body .jp-topic-list a.jp-topic-link:not(:hover):not(:focus-visible),
            body .jp-topic-list a.jp-topic-link:not(:hover):not(:focus-visible) :is(span,font,strong){
                color:#292929!important;font-weight:500!important;opacity:1!important;
                text-shadow:none!important;
            }
            body .jp-topic-list a.jp-topic-link:is(:hover,:focus-visible),
            body .jp-topic-list a.jp-topic-link:is(:hover,:focus-visible) :is(span,font,strong){
                color:#C81919!important;font-weight:500!important;opacity:1!important;
                text-shadow:none!important;
            }
            /* 公告行：标题 span 原生 450px、日期 em 原生 75px，15px 字号下日期装不下被截断。
               保持原布局与字号，只把日期区加宽到 115px，标题区相应收窄，两者合计仍为整行宽。 */
            body #ancl li span{width:calc(100% - 115px)!important;max-width:none!important}
            body #ancl li em{width:115px!important;white-space:nowrap!important;overflow:visible!important}
        `);
        function markForumTopics(){
            const tab=[...document.querySelectorAll('li,a,span,div,h2,h3,td,button,strong')]
                .find(n=>n.childElementCount<3 && /^最新主[題题]$/.test(n.textContent.trim()));
            if(!tab) return;
            for(let panel=tab.parentElement;panel && panel!==document.body && panel.id!=='wp';panel=panel.parentElement){
                const links=[...panel.querySelectorAll('a[href]')].filter(a=>
                    /thread-|viewthread|[?&]tid=|forum-redirect|redirect\.php/i.test(a.getAttribute('href')) &&
                    !a.closest('.slidebox,.slideshow,.slidebar,.slide,.carousel') && !a.querySelector('img') && a.textContent.trim().length>2);
                if(links.length<3) continue;
                panel.classList.add('jp-topic-list');
                links.forEach(a=>a.classList.add('jp-topic-link'));
                return;
            }
        }
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',markForumTopics,{once:true});
        else markForumTopics();

        // 论坛链接新标签页打开：版块主题列表等内容是后加载的，启动时的一次性设置覆盖不到；
        // 且帖子链接带 onclick="atarget(this)"，点击时按「新窗」复选框把 target 改回当前页，
        // 所以要在冒泡阶段（内联 onclick 之后、默认跳转之前）再把 target 设为 _blank。
        // 个人资料页（home.php）保持当前标签页。
        document.addEventListener('click',e=>{
            if (/home\.php$/i.test(location.pathname)) return;
            const a=e.target.closest?.('a[href]');
            if (!a) return;
            const href=a.getAttribute('href')||'';
            if (!href || href.startsWith('#') || /^javascript:/i.test(href)) return;
            a.target='_blank';
            a.relList.add('noopener');
        });
        window.addEventListener('load',markForumTopics,{once:true});
        function forumURL(q){
            const url=new URL('/forum/search.php',location.origin);
            url.search=new URLSearchParams({mod:'forum',srchtxt:q,srchtype:'title',searchsubmit:'yes'});
            return url.href;
        }
        function mountSearch(){
            const bar=document.querySelector('#toptb,header.navbar,nav.navbar,.navbar-fixed-top');
            if(!bar || bar.querySelector('#jp-forum-search')) return;
            const old=bar.querySelector('input[type="search"],input[placeholder*="搜"],input[value*="搜"][type="text"],input[type="text"],input.form-control');
            if(!old) return;
            const form=old.closest('form');
            const group=old.closest('.input-group,.search-box,.search-form');
            const control=form || group || old.parentElement;
            if(!control || control===bar || control.querySelector('#jp-forum-settings,.navbar-brand,.navbar-nav')) return;
            const submit=[...control.querySelectorAll('button,input[type="submit"],input[type="button"],a,span')].find(el=>
                !el.contains(old) && (/^(搜索|搜尋|搜寻|Search)$/i.test((el.value||el.textContent).trim()) || el.type==="submit"));
            const box=document.createElement('div');
            box.id='jp-forum-search';
            box.setAttribute('role','search');
            box.innerHTML='<input type="text" placeholder="搜索论坛帖子" aria-label="搜索论坛帖子"><button type="button">搜索</button>';
            const input=box.firstElementChild;
            const run=()=>{
                const q=input.value.trim();
                if(!q){input.focus();return;}
                for(const native of document.querySelectorAll('form[action*="search.php"]')){
                    const field=native.querySelector('input[name="srchtxt"]');
                    const action=new URL(native.action,location.href);
                    if(!field || action.origin!==location.origin || action.pathname!=='/forum/search.php'
                        || (action.searchParams.get('mod')||native.elements.namedItem('mod')?.value||'forum')!=='forum') continue;
                    field.value=q;
                    const go=native.querySelector('[name="searchsubmit"][type="submit"],button[name="searchsubmit"]');
                    if(go && !go.disabled && go.type==='submit'){native.requestSubmit(go);return;}
                }
                location.assign(forumURL(q));
            };
            box.lastElementChild.addEventListener('click',run);
            input.addEventListener('keydown',e=>{
                if(e.key==='Enter' && !e.isComposing && e.keyCode!==229){
                    e.preventDefault();e.stopPropagation();run();
                }
            });
            if(group && control.contains(group) && group.contains(old) && (!submit || group.contains(submit))){
                group.replaceWith(box);
            }else{
                old.replaceWith(box);
                if(submit && !submit.contains(box)) submit.remove();
            }
        }
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mountSearch,{once:true});
        else mountSearch();
        const mountForum=()=>{
            const bar=document.querySelector('#toptb') || document.querySelector('header.navbar,nav.navbar,.navbar-fixed-top');
            if(!bar || document.getElementById('jp-forum-settings')) return;
            const account=bar.querySelector('.navbar-right,.y,#um,.pull-right,.nav-right,.user-info');
            if(!account && document.readyState==='loading') return;
            bar.classList.add('jp-forum-bar');
            const btn=document.createElement('button');
            btn.id='jp-forum-settings';
            btn.type='button';
            btn.title='JavPlus 设置';
            btn.setAttribute('aria-label',btn.title);
            btn.setAttribute('aria-haspopup','dialog');
            btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M10 2h4l.7 3 1.7.8 2.8-1.1 2 3.5-2.3 2.1v3.4l2.3 2.1-2 3.5-2.8-1.1-1.7.8-.7 3h-4l-.7-3-1.7-.8-2.8 1.1-2-3.5 2.3-2.1v-3.4L2.8 8.2l2-3.5 2.8 1.1L9.3 5Z"/><circle cx="12" cy="12" r="3.4"/></svg><span>JavPlus 设置</span>';
            btn.addEventListener('click',e=>{e.stopPropagation();jpRequestSettings();});
            const h=bar.clientHeight;
            if(h>=30 && h<=80) btn.style.setProperty('--jp-bar-height',h+'px');
            if(account && getComputedStyle(account).float==='right'){
                btn.style.cssFloat='right';
                account.after(btn);
            }else if(account){
                const reverse=getComputedStyle(account.parentElement).flexDirection==='row-reverse';
                if(reverse) account.after(btn);
                else account.before(btn);
            }else{
                btn.style.cssFloat='right';
                (bar.querySelector('.wp') || bar).append(btn);
            }
        };
        const watch=new MutationObserver(()=>{
            mountForum();
            if(document.getElementById('jp-forum-settings')) watch.disconnect();
        });
        watch.observe(document,{childList:true,subtree:true});
        document.addEventListener('DOMContentLoaded',()=>{watch.disconnect();mountForum();},{once:true});
        mountForum();
    }

    if (/(^|\.)javbus\./i.test(location.hostname) && !location.pathname.startsWith('/forum')) {

        // 首屏就限定搜索栏的占位，避免输入框按字体或原生 size 重新计算宽度。
        const busNavFont = GM_getValue('flow_font','默认');
        GM_addStyle(`
            @media (min-width:768px){
                body .navbar {
                    --jp-bus-search-width:clamp(155px,calc(25vw - 100px),254px);
                    --jp-bus-submit-width:56px;
                }
                ${busNavFont && busNavFont!=='默认' ?
                    'body .navbar,body .navbar *:not(.glyphicon){font-family:'+JSON.stringify(busNavFont)+',sans-serif!important}' : ''}
                body .navbar :is(form,.navbar-form):has(input:is([type=text],[type=search],.form-control:not([type]))){
                    box-sizing:content-box!important;
                    width:var(--jp-bus-search-width)!important;
                    min-width:0!important;max-width:none!important;
                    flex:0 0 var(--jp-bus-search-width)!important;
                    white-space:nowrap!important;transition:none!important;
                }
                body .navbar .input-group:has(input:is([type=text],[type=search],.form-control:not([type]))){
                    display:flex!important;flex-wrap:nowrap!important;
                    width:var(--jp-bus-search-width)!important;
                    flex:0 0 var(--jp-bus-search-width)!important;
                    box-sizing:border-box!important;transition:none!important;
                }
                body .navbar :is(form,.navbar-form,.input-group) input:is([type=text],[type=search],.form-control:not([type])){
                    box-sizing:border-box!important;min-width:0!important;
                    width:calc(var(--jp-bus-search-width) - var(--jp-bus-submit-width))!important;
                    flex:1 1 0%!important;transition-property:border-color,box-shadow!important;
                }
                body .navbar .input-group:has(input.form-control) > .input-group-btn,
                body .navbar :is(form,.navbar-form,.input-group):has(input.form-control) :is(button.btn,input[type=submit]){
                    box-sizing:border-box!important;width:var(--jp-bus-submit-width)!important;
                    flex:0 0 var(--jp-bus-submit-width)!important;white-space:nowrap!important;
                }
            }
        `);

        // 在导航节点解析完成时整理菜单，避免整页初始化后才改变导航宽度。
        if (GM_getValue('theme_enabled',1)) GM_addStyle(".navbar,.navbar-default{border:none!important;background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;background-image:none!important;}.navbar a,.navbar-nav li a{color:" + GM_getValue('theme_text_color','#fff') + "!important;}.navbar-nav li.active a{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;font-weight:bold!important;}.navbar-nav li a:hover{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;}.navbar-nav li.open a{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;}.navbar .dropdown-menu{padding:0!important;background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;}.navbar .dropdown-menu li a:hover{background-color:rgba(255,255,255,.35)!important;background-image:none!important;}.navbar .dropdown-menu li a{background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;color:" + GM_getValue('theme_text_color','#fff') + "!important;}");
        GM_addStyle(`
            .navbar .navbar-nav > li:has(.glyphicon-menu-hamburger){display:none!important}
            .navbar .navbar-nav > li > a:focus:not(:focus-visible){outline:none!important}
            .navbar .navbar-nav > li > a:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
            @media(min-width:768px){
                html:root{overflow-y:scroll!important;scrollbar-gutter:stable!important}
                body .navbar .container-fluid{
                    padding-inline:16px!important;margin-inline:0!important;min-width:0!important;
                }
                body .navbar .navbar-nav > li > a img:is(.navbar-right img,.pull-right img,.img-circle,[src*="avatar"],#jp-bus-settings ~ li img){
                    width:30px!important;height:30px!important;flex:0 0 30px!important;
                    max-width:none!important;object-fit:cover;box-sizing:border-box;
                }
            }
        `);
        const forumLink=a=>{
            if(!a || !a.closest('.navbar') || !a.hasAttribute('href')) return;
            if(!/^(論壇|论坛|Forum)$/i.test(a.textContent.trim()) && !/^\/forum(?:\/|$)/i.test(a.pathname)) return;
            a.target='_blank';
            a.relList.add('noopener');
        };
        document.addEventListener('click',e=>forumLink(e.target.closest?.('a')),true);
                GM_addStyle(`
                    .navbar #jp-bus-settings > a{cursor:pointer;white-space:nowrap}
                    #jp-bus-settings svg{width:1.12em;height:1.12em;vertical-align:-.16em;margin-right:6px;transition:transform .2s}
                    #jp-bus-settings a:is(:hover,:focus-visible) svg{transform:rotate(30deg)}
                    #jp-bus-settings a:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
                    @media(min-width:768px) and (max-width:1200px){
                        #jp-bus-settings span{display:none}
                        #jp-bus-settings svg{margin-right:0}
                    }
                `);
                const mountBusSettings=()=>{
                    const nav=document.querySelector('.navbar #navbar, #navbar.navbar-collapse, .navbar .navbar-collapse, #navbar, .navbar');
                    if (!nav) return;
                    const menus=[...nav.querySelectorAll('ul.navbar-nav')];
                    const right=nav.querySelector('ul.navbar-right,.navbar-right ul.navbar-nav,ul.navbar-nav.pull-right') ||
                        menus.find(ul=>/已有磁力|登入|登录|登錄/.test(ul.textContent)) || menus[1];
                    const menu=right || menus[0];
                    if (!menu || (!right && document.readyState==="loading")) return;
                    const filter=menus.flatMap(ul=>[...ul.children]).find(li=>{
                        const a=li.querySelector(':scope > a');
                        if(document.querySelector('.bigImage')) return a && (a.querySelector('.glyphicon-globe,.fa-globe') || /中文|English|日本語|한국어/.test(a.textContent));
                        return a && (a.querySelector('.glyphicon-film,.glyphicon-magnet,.fa-film,.fa-magnet') ||
                            /全部影片|已有磁[力链鏈]|有磁[力链鏈]/.test(a.textContent));
                    });
                    const place=item=>{
                        if(!filter){
                            if(item.parentElement!==menu) right ? menu.prepend(item) : menu.append(item);
                            return;
                        }
                        const reversed=getComputedStyle(filter).float==='right' ||
                            getComputedStyle(filter.parentElement).flexDirection==='row-reverse';
                        if(reversed){
                            if(filter.nextElementSibling!==item) filter.after(item);
                        }else if(filter.previousElementSibling!==item) filter.before(item);
                    };
                    const existing=document.getElementById('jp-bus-settings');
                    if(existing) return place(existing);
                    const item=document.createElement('li');
                    item.id='jp-bus-settings';
                    const btn=document.createElement('a');
                    btn.tabIndex=0;
                    btn.setAttribute('role','button');
                    btn.setAttribute('aria-label','JavPlus 设置');
                    btn.setAttribute('aria-haspopup','dialog');
                    btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M10 2h4l.7 3 1.7.8 2.8-1.1 2 3.5-2.3 2.1v3.4l2.3 2.1-2 3.5-2.8-1.1-1.7.8-.7 3h-4l-.7-3-1.7-.8-2.8 1.1-2-3.5 2.3-2.1v-3.4L2.8 8.2l2-3.5 2.8 1.1L9.3 5Z"/><circle cx="12" cy="12" r="3.4"/></svg><span>JavPlus 设置</span>';
                    btn.addEventListener('click',e=>{
                        e.preventDefault();
                        e.stopPropagation();
                        jpRequestSettings();
                    });
                    btn.addEventListener('keydown',e=>{
                        if(e.key==='Enter'||e.key===' '){
                            e.preventDefault();
                            if(!e.repeat) btn.click();
                        }
                    });
                    item.append(btn);
                    place(item);
                };

        let bar;
        const syncNav=()=>{
            const nav=document.querySelector('.navbar');
            if(!nav) return;
            if(bar!==nav){
                bar=nav;
                observer.disconnect();
                observer.observe(bar,{childList:true,subtree:true,characterData:true});
            }
            const links=[...nav.querySelectorAll('.navbar-nav a')];
            const menu=nav.querySelector('#navbar ul.nav.navbar-nav');
            for(const a of links){
                forumLink(a);
                if(a.textContent.trim()==='English' && a.getAttribute('href')==='#'){
                    const walker=document.createTreeWalker(a,NodeFilter.SHOW_TEXT);
                    while(walker.nextNode()) if(walker.currentNode.data.includes('English'))
                        walker.currentNode.data=walker.currentNode.data.replace('English','中文');
                }
            }
            for(const name of ['高清','字幕']){
                if(!menu || [...menu.querySelectorAll(':scope > li > a')].some(a=>a.textContent.trim()===name)) continue;
                const source=links.find(a=>a.textContent.trim()===name);
                if(source){
                    const li=document.createElement('li');
                    li.append(source.cloneNode(true));
                    menu.append(li);
                }
            }
            for(const a of links) if(/類別|类别|歐美|欧美/.test(a.textContent)) a.closest('li')?.remove();
            mountBusSettings();
        };
        const observer=new MutationObserver(syncNav);
        observer.observe(document,{childList:true,subtree:true});
        syncNav();
        document.addEventListener('DOMContentLoaded',syncNav,{once:true});
        const icons = {
            film:'M2 3h20v18H2z M6 3v18M18 3v18M6 12h12M2 8h4m12 0h4M2 16h4m12 0h4',
            globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22C18 17 18 7 12 2Z',
            magnet:'M3 3h5v10a4 4 0 0 0 8 0V3h5v10a9 9 0 0 1-18 0ZM3 8h5m8 0h5'
        };
        const css = Object.entries(icons).map(([name,path])=>{
            const svg = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linejoin="round"><path d="'+path+'"/></svg>');
            return `body :is(.navbar,.alert,.alert-common) :is(.glyphicon-${name},.fa-${name}){
                display:inline-block!important;width:1.08em!important;height:1.08em!important;
                vertical-align:-.15em!important;top:0!important;background:currentColor!important;
                mask:url("data:image/svg+xml,${svg}") center/contain no-repeat!important;
            }
            body :is(.navbar,.alert,.alert-common) :is(.glyphicon-${name},.fa-${name})::before{content:none!important}`;
        }).join('');
        const layoutKey='jp:bus:layout:'+location.pathname;
        let layout={};
        try {layout=JSON.parse(sessionStorage.getItem(layoutKey)) || {};} catch {}
        const reserve=()=>{
            const root=document.documentElement;
            if(!root) return;
            if(layout.ratio>0 && Number.isFinite(layout.ratio)) root.style.setProperty('--jp-cover',String(layout.ratio));
            if(layout.width===innerWidth && Number.isFinite(layout.height))
                root.style.setProperty('--jp-mag-height',layout.height+'px');
        };
        reserve();
        const trackLayout=()=>{
            const cover=document.querySelector('.row.movie .bigImage img');
            if(!cover) return;
            const save=()=>{try{sessionStorage.setItem(layoutKey,JSON.stringify(layout));}catch{}};
            const measure=()=>{
                if(cover.naturalHeight){layout.ratio=cover.naturalWidth/cover.naturalHeight;save();}
            };
            if(cover.complete) measure();
            cover.addEventListener('load',measure);
            const table=document.getElementById('magnet-table');
            if(!table) return;
            new ResizeObserver(()=>{
                if(table.hasAttribute('data-jp-status') || !table.offsetHeight) return;
                layout.height=table.offsetHeight;
                layout.width=innerWidth;
                save();
            }).observe(table);
        };
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',trackLayout,{once:true});
        else trackLayout();
        GM_addStyle(css + `
            ${GM_getValue('theme_enabled',1) ? `
                .navbar,.navbar-default{background:${GM_getValue('search_theme_color','#3273dc')}!important;border:none!important}
                .navbar a,.navbar-nav li a{color:${GM_getValue('theme_text_color','#fff')}!important}
            ` : ''}
            body .container:has(.row.movie .bigImage){width:calc(100% - 32px)!important;max-width:none!important}
            body .row.movie:has(.bigImage){width:66%}
            .row.movie .info p{line-height:18px!important}
            /* 固定图标的行内占位，避免字体切换改变基线。 */
            .row.movie .info :is(.glyphicon,.fa,[class^="icon-"],[class*=" icon-"]){
                display:inline-block!important;box-sizing:content-box;
                width:1.15em!important;height:1em!important;line-height:1!important;
                vertical-align:-.125em!important;top:0!important;text-align:center;
            }
            .row.movie .info :is(.glyphicon,.fa)::before{
                line-height:1!important;vertical-align:top;
            }
            .row.movie .info p :is(.header,strong,a,span):not(.glyphicon,.fa,[class*="icon-"]){
                line-height:inherit!important;
            }
            .row.movie .info #zuobiao strong{color:blue}

            .row.movie .bigImage img{display:block;width:100%;max-width:1000px;height:auto;aspect-ratio:auto var(--jp-cover,1.5);object-fit:contain}
            .sky-sample-card #sample-waterfall img{aspect-ratio:1.5;object-fit:contain}
            body .container:has(.row.movie .bigImage):not(:has(.sky-bus-side)){
                animation:jpBusPrepare .45s step-end;
            }
            @keyframes jpBusPrepare{from{visibility:hidden}to{visibility:visible}}
            .movie #magnet-table{width:100%!important}
            #magnet-table{min-height:var(--jp-mag-height,42px)!important}
            @media(min-width:768px){
                body .navbar .navbar-nav > li > a {
                    display:flex!important;align-items:center;justify-content:center;gap:5px;
                    box-sizing:border-box;height:50px;padding:0 clamp(8px, .75vw, 15px)!important;
                    white-space:nowrap;transition:background-color .14s;
                }
                body .navbar .navbar-nav > li > a .caret{margin-left:0}
                body .navbar .navbar-nav > li > a img{margin-block:0!important}
                body .navbar .navbar-nav > li:not(.active) > a:is(:hover,:focus-visible),
                body .navbar .navbar-nav > li.open > a{background:rgba(255,255,255,.24)!important}
                body .navbar .navbar-nav > li.active > a{box-shadow:inset 0 -2px currentColor}
                body .navbar #jp-bus-settings svg{margin-right:0}
            }`);
    }

    try {
    if (/javdb/i.test(location.hostname) && !/^\/v\//.test(location.pathname)) {
        const color = GM_getValue('search_theme_color','');
        // 每周推荐关闭时，首帧前就隐藏，避免刷新闪现。
        if (!GM_getValue('weekly_enabled',1)) {
            const hideWeekly = document.createElement('style');
            hideWeekly.textContent = '.jp-weekly,[data-jp-weekly-title],[data-jp-weekly-title] + .movie-list.cols-5:not(.cols-4):not(#waterfall){display:none!important}';
            (document.head || document.documentElement)?.appendChild(hideWeekly);
        }
        const injectEarly = css => {
            const insert = () => {
                const style = document.createElement('style');
                style.textContent = css;
                (document.head || document.documentElement).appendChild(style);
            };
            if (document.documentElement) return insert();
            const observer = new MutationObserver(() => {
                if (!document.documentElement) return;
                observer.disconnect();
                insert();
            });
            observer.observe(document,{childList:true});
        };
        // 桌面列表在原生工具栏搬移前后都使用相同的内容宽度。
        // 刷新错位修复：容器宽度与封面比例在解析前就无条件定死，不等 :has(.movie-list)
        // 匹配或图片加载后再收缩/撑高，避免首帧全宽高卡、随后跳回最终布局。
        if (/^\/(?:search\/?)?$/.test(location.pathname)) injectEarly(`
            @media (min-width:1200px){
                body > section.section{
                    box-sizing:border-box!important;width:100%!important;max-width:100%!important;
                    padding-inline:1rem!important;margin-inline:0!important;
                }
                section.section > .container{
                    box-sizing:border-box!important;min-width:0!important;
                    width:calc(100% - 32px)!important;max-width:calc(100% - 32px)!important;
                    margin-inline:auto!important;
                }
                .movie-list .item :is(.cover,.video-cover){
                    aspect-ratio:1.48!important;overflow:hidden!important;
                }
                .movie-list .item :is(.cover,.video-cover) > img,
                .movie-list .item :is(.cover,.video-cover) > picture > img{
                    width:100%!important;height:100%!important;object-fit:contain!important;
                }
            }
        `);
        injectEarly(`
            @media (min-width:1200px){
                html:has(section.section > .container .movie-list.cols-4){
                    overflow-x:clip!important;
                }
                body > section.section:has(> .container .movie-list.cols-4){
                    box-sizing:border-box!important;
                    width:100%!important;max-width:100%!important;min-width:0!important;
                    padding-inline:1rem!important;margin-inline:0!important;
                }
                section.section > .container:has(.movie-list.cols-4){
                    box-sizing:border-box!important;min-width:0!important;
                    width:calc(100% - 32px)!important;max-width:calc(100% - 32px)!important;
                    margin-inline:auto!important;
                }
                section.section > .container:has(.movie-list.cols-4) :is(.movie-list,.main-tabs-wrap,.toolbar,.tabs.is-boxed){
                    min-width:0!important;box-sizing:border-box!important;
                }

                .container:has(.movie-list.h.cols-4) .main-tabs-wrap{
                    border-bottom:none!important;
                }
            }
        `);
        const accent=GM_getValue('theme_enabled',1) && color || '#3273dc';
        injectEarly(`
            body .tabs.is-boxed.jp-sort-host{display:flex!important;flex-wrap:wrap!important;align-items:center;row-gap:6px}
            body .jp-sort-host>ul{flex:0 1 auto!important;max-width:100%;overflow-y:hidden!important;overflow-x:auto}
            body .jp-sort-host>.jp-sort-strip{
                display:flex!important;flex:0 1 auto;max-width:100%;min-width:0;overflow-y:hidden!important;overflow-x:auto;
                margin:0 0 0 auto!important;align-items:center;gap:0;white-space:nowrap;
                --jp-height:2.8em;--jp-line:${accent};
            }
            body .jp-sort-strip>.jp-rating-set{display:contents!important}
            body .tabs.jp-sort-host .jp-sort-strip>a.sky-sort-btn,
            body .tabs.jp-sort-host .jp-sort-strip .jp-rating-set>div{
                display:inline-flex!important;align-items:center!important;justify-content:center;
                box-sizing:border-box!important;flex:none!important;height:var(--jp-height)!important;
                margin:0!important;padding:0 12px!important;border:1px solid var(--jp-line)!important;
                border-radius:0!important;box-shadow:none!important;font:inherit!important;
                white-space:nowrap!important;background:#fff;color:#111;
            }
            body .tabs.jp-sort-host .jp-sort-strip .jp-rating-set>div:has(a[id]){padding:0!important}
            body .tabs.jp-sort-host .jp-sort-strip a[data-jp-rating]{
                display:inline-flex!important;align-items:center;height:100%!important;margin:0!important;
                padding:0 12px!important;border:0!important;border-radius:0!important;font-size:inherit!important;
                box-shadow:none!important;white-space:nowrap;
            }
            body .tabs.jp-sort-host .jp-sort-strip a[data-jp-rating]:not([id]){padding:0!important}
            body .jp-sort-strip #offusernum{width:4em!important;height:1.6em!important;margin:0 6px!important;font-size:inherit}
            body .tabs.jp-sort-host .jp-sort-strip>a:is(.is-selected,.is-info,.is-primary),
            body .tabs.jp-sort-host .jp-sort-strip a:hover{
                background:var(--jp-line)!important;color:${GM_getValue('theme_text_color','#fff')}!important;
            }
        `);
        if(document.readyState==='loading' && !jpFirstSort()){
            const watch=new MutationObserver(()=>{if(jpFirstSort()) watch.disconnect()});
            watch.observe(document,{subtree:true,childList:true});
            document.addEventListener('DOMContentLoaded',()=>{watch.disconnect();jpFirstSort()},{once:true});
        }

        // JavDB 简洁模式：只隐藏首页分类栏前三项。
        // 保持节点与文字在 DOM 中，供导航识别、缓存和局部切换使用。
        if (GM_getValue('db_simple',0)) {
            injectEarly(`
                html body .container ul > li[data-jp-simple-hidden] {
                    display:none!important;
                }
            `);
            const hiddenCategory = /^(?:[资資][讯訊]|[热熱]播|手[气氣]不[错錯])$/;
            function markSimpleCategories() {
                for (const ul of document.querySelectorAll('.container ul')) {
                    if (ul.closest('.navbar,.movie-list')) continue;
                    const entries = [...ul.children].filter(li=>li.matches('li')).map(li=>{
                        const a=li.querySelector(':scope > a,:scope > button');
                        return {li,name:a?.textContent.replace(/\s/g,'') || ''};
                    });
                    const names = entries.map(entry=>entry.name);
                    // 排行榜的二级导航、搜索结果、顶部导航不受影响。
                    if (!names.includes('全部') ||
                        !names.some(name=>/^(?:[资資][讯訊]|手[气氣]不[错錯])$/.test(name)) ||
                        !names.some(name=>/^[热熱]播$/.test(name))) continue;
                    for (const {li,name} of entries) {
                        li.toggleAttribute('data-jp-simple-hidden',hiddenCategory.test(name));
                    }
                }
            }
            const simpleNavObserver = new MutationObserver(records=>{
                const changed=records.some(record=>{
                    const target=record.target.nodeType===1 ? record.target : record.target.parentElement;
                    if (target?.closest('ul')) return true;
                    return [...record.addedNodes].some(node=>node.nodeType===1 &&
                        (node.matches('ul') || node.querySelector('ul')));
                });
                if (changed) markSimpleCategories();
            });
            simpleNavObserver.observe(document,{childList:true,subtree:true,characterData:true});
            markSimpleCategories();
        }
        const radius=Number(GM_getValue('jp_radius',10)),gap=Number(GM_getValue('jp_gap',8)),zoom=Number(GM_getValue('jp_zoom',104));
        const photoSize=new ResizeObserver(entries=>{
            for(const {target,contentRect} of entries){
                if(target.parentElement)target.parentElement.style.setProperty('--jp-photo-height',contentRect.height+'px');
            }
        });
        const fitCover=img=>{
            if(!img.matches('.movie-list .item :is(img.cover,img.video-cover,.cover img,.video-cover img)') || !img.naturalHeight)return;
            if(img.matches('a > img.cover,a > img.video-cover') && !img.parentElement.matches('.cover,.video-cover')){
                photoSize.observe(img);
            }
            img.classList.toggle('jp-fill-wide',img.naturalWidth/img.naturalHeight>1.48);
        };
        document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)fitCover(e.target);},true);
        document.querySelectorAll('.movie-list .item img').forEach(fitCover);
        injectEarly(`
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover):not(img){
                background-color:#c8d3df!important;min-width:0;max-width:100%!important
            }
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover) picture{
                display:block;width:100%!important;height:100%!important;transform:none!important;background:transparent!important
            }
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover) > img,
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover) > picture > img,
            html body :is(.movie-list,#waterfall) .item > a > img:is(.cover,.video-cover){
                background:transparent!important;width:100%!important;max-width:100%!important;height:100%!important;
                min-width:0!important;max-height:100%!important;object-position:center!important;transform-origin:center!important;
                left:0!important;right:0!important;margin:0!important;box-sizing:border-box!important
            }
            html body :is(.movie-list,#waterfall) .item > a:has(>img:is(.cover,.video-cover)){
                background-image:linear-gradient(#c8d3df,#c8d3df)!important;background-size:100% var(--jp-photo-height,0);background-repeat:no-repeat
            }
            html body :is(.movie-list,#waterfall) .item > a > img:is(.cover,.video-cover){height:auto!important;aspect-ratio:1.48!important}
            html body .movie-list .item :is(.cover,.video-cover) img.jp-fill-wide,html body .movie-list .item img.jp-fill-wide{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:cover!important;object-position:center!important}
            html body .movie-list .item > a:has(>img.jp-fill-wide),html body .movie-list .item :is(.cover,.video-cover):has(>img.jp-fill-wide){overflow:hidden!important}
            html body :is(.movie-list,#waterfall) .item div:is(.cover,.video-cover){overflow:hidden!important}
        `);
        injectEarly(`
            html body :is(.movie-list,#waterfall) .item,
            html body :is(.movie-list,#waterfall) .item > a.box{
                border-radius:${radius}px!important;overflow:visible!important
            }
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover,picture,.cover img,.video-cover img,.cover video,.video-cover video){
                border-radius:${radius}px ${radius}px 0 0!important
            }
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover):not(img),
            html body :is(.movie-list,#waterfall) .item > a:has(>img:is(.cover,.video-cover)){
                overflow:hidden!important
            }
            html body :is(.movie-list,#waterfall) .item .jp-site-row{border-radius:0 0 ${radius}px ${radius}px}
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover) :is(.tag,.jp-update-stamp){font-size:12px!important;border-radius:5px!important;opacity:.95}
            @media(hover:hover) and (pointer:fine){
                html body :is(.movie-list,#waterfall) .item:hover{z-index:5!important}
                html body :is(.movie-list,#waterfall) .item,html body :is(.movie-list,#waterfall) .item>a.box{
                    transform:none!important;scale:none!important
                }
                html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover):not(img){
                    transform:none!important;scale:none!important;position:relative
                }
                html body :is(.movie-list,#waterfall) .item > a > img:is(.cover,.video-cover),
                html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover) img{
                    pointer-events:none!important;transform:none!important;scale:none!important;transition:transform .16s ease!important
                }
                html body :is(.movie-list,#waterfall) .item > a:hover > img:is(.cover,.video-cover),
                html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover):hover img{
                    transform:scale(${zoom/100})!important
                }
            }
            html body .tabs.jp-sort-host:has(+.jp-filter-bar),html body .main-tabs-wrap:has(+.jp-filter-bar){
                margin-bottom:0!important;border-radius:12px 12px 0 0!important;background:white
            }
            html body :is(.tabs.jp-sort-host,.main-tabs-wrap)+.jp-filter-bar{
                margin-top:0!important;margin-bottom:12px!important;background:white;border-radius:0 0 12px 12px;padding:6px 10px 10px!important
            }
            html body :is(.jp-filter-bar,.toolbar:has(.buttons)){padding-bottom:12px!important}
        `);
        if(location.pathname.startsWith('/users/'))injectEarly(`
            html body .section :is(.menu,aside:has(.menu-list)),html body .section .tabs{background:white!important;padding:10px!important;border-radius:12px!important;box-sizing:border-box}
            html body .section :is(.menu,aside):has(.menu-list){
                height:auto!important;min-height:0!important;display:flow-root!important;box-shadow:none!important
            }
            html body .section :is(.menu,aside):has(.menu-list) :is(div,nav,section,ul,li,.menu-label,.menu-list,[style*="position"]){
                position:static!important;inset:auto!important;transform:none!important;width:auto!important;
                height:auto!important;max-height:none!important;float:none!important
            }
            html body .section .movie-list .item > :is(a,.box) > :last-child:not(.cover,.video-cover){border-radius:0 0 ${radius}px ${radius}px!important}
            html body .section .movie-list .item > :is(a,.box) > .cover{border-radius:${radius}px ${radius}px 0 0!important}
            @media(min-width:769px){
                html body .section .column:has(.menu-list):not(.menu){
                    align-self:stretch!important;overflow:visible!important;position:relative!important;top:auto!important;height:auto!important
                }
                html body .section :is(.menu,aside:has(.menu-list)){
                    position:sticky!important;top:var(--jp-user-top,64px)!important;left:auto!important;
                    width:100%!important;max-height:calc(100dvh - var(--jp-user-top,64px) - 12px);
                    overflow:auto;scrollbar-width:thin;transform:none!important;margin:0!important
                }
            }
            html body .section .movie-list .item,html body .section .movie-list .item>:is(a,.box){
                border-radius:${radius}px!important;background-color:white!important
            }
            html body .section .movie-list .item :is(.box,.meta,.tags,.video-title,.score):last-child{
                border-bottom-left-radius:${radius}px!important;border-bottom-right-radius:${radius}px!important
            }
            @media(min-width:1200px){
                /* 个人中心沿用首页五列，侧栏宽度含列内边距。 */
                html body .section .columns > .column:has(.menu-list):not(:has(.movie-list)){
                    flex:0 0 clamp(180px,11vw,220px)!important;width:auto!important;min-width:0!important;box-sizing:border-box
                }
                html body .section .columns > .column:has(.menu-list) ~ .column:has(.movie-list){
                    flex:1 1 0!important;width:auto!important;max-width:none!important;min-width:0!important
                }
                html body .section .movie-list:is(.cols-4,:has(> .item .video-title)){
                    display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;
                    gap:${gap+6}px ${gap}px!important;margin-inline:0!important;min-width:0
                }
                html body .section .movie-list:is(.cols-4,:has(> .item .video-title))::before,
                html body .section .movie-list:is(.cols-4,:has(> .item .video-title))::after{content:none!important}
                html body .section .movie-list:is(.cols-4,:has(> .item .video-title))>.item{
                    width:100%!important;max-width:100%!important;margin:0!important;padding:0!important;min-width:0;box-sizing:border-box
                }
            }
            html body .menu-list a,html body .section :is(.button,.tabs a,select){border-radius:7px!important}
            html body .menu-list a:hover{background:#eef1f5;color:#253349}
            html body .section .tabs ul{border:0!important;gap:5px;flex-wrap:wrap}
            html body .section .tabs li a{margin:0!important;border:0!important}
            html body .section .buttons{gap:5px;flex-wrap:wrap}
            html body .section .buttons .button{margin:0!important}
            html body .menu-list a.is-active,html body .section .tabs li.is-active a{background:${accent}!important;color:${GM_getValue('theme_text_color','#111')}!important}
            html body .movie-list .item>a{display:block;background:white;border-radius:10px}
            html body .movie-list .item :is(.video-title,.score,.meta){padding-inline:9px;box-sizing:border-box}
            html body .movie-list .item .video-title{margin-top:7px}
        `);
        const setupListUI=()=>{
            if(location.pathname.startsWith('/users/')){
                const nav=document.querySelector('nav.navbar,.navbar');
                if(nav)new ResizeObserver(()=>document.documentElement.style.setProperty('--jp-user-top',(nav.offsetHeight+14)+'px')).observe(nav);
            }
            if(!document.querySelector('.movie-list') || document.getElementById('jp-return-top'))return;
            const top=document.createElement('button');
            top.id='jp-return-top';top.type='button';top.title='返回顶部';top.setAttribute('aria-label',top.title);
            top.textContent='↑';
            top.style.cssText='position:fixed;right:18px;bottom:24px;z-index:25;border:1px solid #ddd;background:white;color:#354253;border-radius:12px;width:40px;height:40px;box-shadow:0 3px 14px #20304020;cursor:pointer;font-size:21px';
            top.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
            const sync=()=>{top.hidden=scrollY<innerHeight;};
            sync();window.addEventListener('scroll',sync,{passive:true});document.body.append(top);
        };
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setupListUI,{once:true});else setupListUI();
        // 首页两种模式共用，动态插入的卡片也由 CSS 接管。
        if(/^\/(?:search\/?|users\/.*)?$/.test(location.pathname))injectEarly(`
            html body :is(.jp-weekly,.movie-list.cols-5:not(.cols-4):not(#waterfall)) .item{
                background:#fff!important;border-radius:10px!important
            }
            html body :is(.jp-weekly,.movie-list.cols-5:not(.cols-4):not(#waterfall)) .item :is(.video-title,.score){
                padding-inline:10px!important;box-sizing:border-box!important;max-width:100%
            }
            html body :is(.jp-weekly,.movie-list.cols-5:not(.cols-4):not(#waterfall)) .item .video-title{margin-top:8px!important}
            html body :is(.jp-weekly,.movie-list.cols-5:not(.cols-4):not(#waterfall)) .item .score{padding-bottom:9px!important;height:auto!important}
            html body :is(.tabs.jp-sort-host,.tabs.jp-primary){background:white;border-radius:11px;padding:6px 8px!important;box-sizing:border-box;align-items:center!important}
            html body .tabs.jp-sort-host>.jp-sort-strip{--jp-height:34px!important}
            html body .tabs.jp-sort-host>.jp-sort-strip>a.sky-sort-btn:not(.is-selected,.is-info,.is-primary):not(:hover),
            html body .tabs.jp-sort-host>.jp-sort-strip>.jp-rating-set>div,
            html body .toolbar .buttons .button:not(.is-selected,.is-primary,.is-info,:hover){
                border-color:#d8dfe7!important
            }
            html body .tabs.jp-sort-host>.jp-sort-strip :is(a.sky-sort-btn,a[data-jp-rating],div:has(>#jp-min-enabled)),
            html body .toolbar .buttons .button{transition:background-color .14s ease,color .14s ease}
            html body .toolbar .buttons{align-items:center;row-gap:6px!important}
            html body .toolbar .buttons .button{min-height:29px!important;padding-inline:10px!important;margin-block:0!important}
            html body .tabs.jp-sort-host #jp-filter-toggle{border-color:#d8dfe7!important;margin-inline:4px!important}
            @media(min-width:1000px){
                html body .tabs.jp-sort-host>ul>li>a{height:34px!important;padding-inline:12px!important}
            }
            html body :is(.movie-list,#waterfall) .item,
            html body :is(.movie-list,#waterfall) .item>a.box{border-radius:${radius}px!important}
            html body :is(.movie-list,#waterfall) .item :is(.cover,.video-cover,.cover img,.cover video,.video-cover img,.video-cover video){
                border-radius:${radius}px ${radius}px 0 0!important
            }
            html body :is(.movie-list,#waterfall) .item :is(.tag,.tags .button){border-radius:5px!important}
            html body :is(.tabs.is-boxed,.jp-primary,.main-tabs-wrap .tabs,.jp-sort-host) ul{
                border-bottom:0!important;box-shadow:none!important;column-gap:4px
            }
            html body :is(.tabs.is-boxed,.jp-primary,.main-tabs-wrap .tabs,.jp-sort-host) li>a{
                border-radius:8px!important;margin-bottom:0!important;border-color:transparent!important
            }
            html body :is(.tabs.is-boxed,.jp-primary,.main-tabs-wrap .tabs,.jp-sort-host) li:not(.is-active)>a:hover{
                background:rgba(125,135,150,.13)
            }
            html body .tabs.jp-sort-host>.jp-sort-strip{gap:5px!important}
            html body .tabs.jp-sort-host>.jp-sort-strip>a.sky-sort-btn,
            html body .tabs.jp-sort-host>.jp-sort-strip .jp-rating-set>div{
                border-radius:7px!important
            }
            html body .tabs.jp-sort-host .jp-sort-strip a[data-jp-rating],
            html body :is(.toolbar,.toolbar-sort) .buttons .button,
            html body :is(#jp-filter-toggle,.pagination-link,.pagination-next,.pagination-previous){border-radius:7px!important}
            html body :is(.toolbar,.toolbar-sort) .buttons{gap:4px!important}
            html body :is(.toolbar,.toolbar-sort) .buttons .button{margin-inline:0!important}
            html body .navbar :is(.navbar-link,a.navbar-item,.button,input[type=search],#video-search){border-radius:7px!important}
            html body .navbar :is(.navbar-dropdown,.dropdown-content){border-radius:10px!important}
            html body .navbar.navbar :is(.navbar-brand,.navbar-start,.navbar-end,.navbar-menu) > :is(.navbar-item,.navbar-link):is(:hover,:focus-visible){border-radius:7px!important}
            @media(hover:hover) and (prefers-reduced-motion:no-preference){
                html body .movie-list .item{transition:box-shadow .16s ease}
                html body .movie-list .item:hover{box-shadow:0 3px 12px #162a431c}
            }
        `);
        // 使用原有五个评分图标的颜色，不等待图标字体加载。
        injectEarly(`
            body .movie-list .item :is(.cover,.video-cover) {position:relative;text-align:center!important;background-position:center!important}
            body .movie-list .item :is(.cover,.video-cover) > img, body .movie-list .item :is(.cover,.video-cover) > picture > img, body .movie-list .item img:is(.cover,.video-cover) {
                display:block!important;margin-inline:auto!important;float:none!important;
                left:0!important;right:0!important;object-fit:contain!important;object-position:50% 50%!important;
            }
            .movie-list .item .score :is(i[class*="star"],.stars>i,.rating>i,.star>i){
                display:inline-block!important;width:.9em!important;min-width:.9em!important;
                height:1em!important;vertical-align:-.1em!important;position:relative!important;
            }
            .movie-list .item .score :is(i[class*="star"],.stars>i,.rating>i,.star>i)::before{
                content:""!important;position:absolute;inset:5% 0;display:block!important;
                background:currentColor;clip-path:polygon(50% 0,65% 32%,100% 38%,75% 63%,81% 100%,50% 83%,19% 100%,25% 63%,0 38%,35% 32%);
            }
            #search-bar-container .select:has(>select:not([data-jp-ready]))::before{
                content:"全部";position:absolute;inset:1px 29px 1px 1px;
                padding-left:11px;display:flex;align-items:center;pointer-events:none;
                z-index:2;color:#333;background:white;white-space:nowrap;
            }
            #search-bar-container select:not([data-jp-ready]),#search-bar-container .sky-filter-btn{
                box-sizing:border-box!important;width:calc(2em + 46px)!important;
            }
        `);
        injectEarly(`
            body .jp-filter-bar,body .jp-filter-bar .jp-filter-left{
                justify-content:flex-start!important;margin-inline-start:0!important;
                padding-inline-start:0!important;min-width:0!important;
            }
            body .jp-filter-bar .jp-filter-start{margin-inline-start:0!important}
            body .jp-filter-bar :is(.buttons,.field,.control,.toolbar-view,div,span,li):has(.jp-cover-hidden):not(:has(.jp-filter-start,a:not(.jp-cover-hidden),button:not(.jp-cover-hidden),input,select)){
                display:none!important;
            }
        `);
        // JavDB 大封面列表：保留原有卡片类名，兼容排序及瀑布流续载。
        injectEarly(`
            @media (min-width:1200px) {
                body .movie-list.cols-5:not(.cols-4):not(#waterfall){
                    display:grid;grid-template-columns:repeat(5,minmax(0,1fr))!important;
                    gap:${gap+6}px ${gap}px!important;margin-inline:0!important
                }
                body .movie-list.cols-5:not(.cols-4):not(#waterfall) > .item{
                    width:auto!important;max-width:none!important;min-width:0;margin:0!important;padding:0!important
                }
                body .movie-list.cols-5:not(.cols-4):not(#waterfall)::before,
                body .movie-list.cols-5:not(.cols-4):not(#waterfall)::after{content:none!important}
                body .movie-list.h.cols-4:is(.vcols-8,.vcols-5) {
                    display:grid!important;
                    grid-template-columns:repeat(5,minmax(0,1fr))!important;
                    grid-auto-flow:row!important;
                    gap:${gap+6}px ${gap}px!important;
                }
                body .movie-list.h.cols-4:is(.vcols-8,.vcols-5)::before,
                body .movie-list.h.cols-4:is(.vcols-8,.vcols-5)::after{content:none!important}
                body .movie-list.h.cols-4:is(.vcols-8,.vcols-5) > .item {
                    min-width:0!important;width:100%!important;max-width:100%!important;
                    box-sizing:border-box!important;margin:0!important;padding:0!important;
                }
                body .movie-list.h.cols-4:is(.vcols-8,.vcols-5) > .item .tags.has-addons {
                    display:flow-root!important;white-space:normal!important;height:auto!important;
                }
                body .movie-list.h.cols-4:is(.vcols-8,.vcols-5) > .item .tags .tag {
                    padding-inline:4px!important;font-size:min(12px,.91vw)!important;
                    box-sizing:border-box!important;white-space:nowrap!important;
                }
            }
        `);
        // 影片卡片的状态与站点标签
        injectEarly(`
            body .movie-list .item :is([data-jp-native-state],.jp-empty-state-row){display:none!important}
            body .movie-list .item.jp-site-card{
                display:flex;flex-direction:column;min-width:0;
                background:var(--jp-card-bg,#fff)!important;
                border-radius:var(--jp-card-radius,0px);overflow:hidden;
            }
            body .movie-list .item.jp-site-card > a.box{
                margin-bottom:0!important;flex:1 1 auto;min-width:0;
                box-shadow:none!important;border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;
            }
            body .movie-list .item .jp-site-row{
                order:99;position:relative;z-index:3;display:flex!important;flex-wrap:wrap!important;
                justify-content:flex-start;gap:4px;align-items:center;
                width:100%;min-width:0;box-sizing:border-box;margin-top:auto;
                padding:4px 6px 6px;background:var(--jp-card-bg,#fff)!important;
            }
            .jp-site-row>form{display:contents!important}
            body .movie-list .item .jp-site-row [data-jp-color]{
                display:inline-flex!important;align-items:center;justify-content:center;flex:0 0 auto!important;
                padding:0 5px!important;min-width:max-content!important;margin:0!important;border:0!important;
                border-radius:4px;height:23px;white-space:nowrap;box-sizing:border-box;
                font:inherit;font-size:12px!important;font-weight:500;line-height:1!important;
                background:var(--jp-pale)!important;color:var(--jp-ink)!important;cursor:pointer;
                pointer-events:auto!important;text-decoration:none!important;
            }
            body .movie-list .item .jp-site-row [data-jp-color]:is(:hover,:focus-visible){
                background:var(--jp-brand)!important;color:#fff!important;
            }
            body .movie-list .item .jp-update-stamp{
                position:absolute!important;bottom:6px;right:6px;z-index:4;pointer-events:none;
                border-radius:5px;padding:0 7px;line-height:22px!important;font-size:12px!important;
                font-weight:600;white-space:nowrap;background:#eee9ff!important;color:#553d91!important;
                box-shadow:0 1px 4px #0003;
            }
            body .movie-list .item .jp-update-stamp[data-day="今日"]{
                background:#e0f2ff!important;color:#125987!important;
            }
            .jp-cover-states{position:absolute;top:6px;right:6px;z-index:4;display:flex;gap:4px;pointer-events:none}
            .jp-cover-states [data-jp-color]{display:inline-flex;align-items:center;background:var(--jp-pale)!important;
                color:var(--jp-ink)!important;font-size:12px!important;font-weight:600;line-height:22px;
                padding:0 6px;border-radius:4px;box-shadow:0 1px 4px #0003}
            [data-jp-color="LTX"],
            [data-jp-color="LTX中字"]{--jp-pale:#ffe5d6;--jp-ink:#a53710}
            [data-jp-color="磁链"]{--jp-pale:#E6F7EF;--jp-ink:#16865C;--jp-brand:#48c78e}
            [data-jp-color="中字"]{--jp-pale:#FFF4D6;--jp-ink:#A66B00;--jp-brand:#e4a21a}
            [data-jp-color="JavStore"]{--jp-pale:#FCE8E8;--jp-ink:#B42323;--jp-brand:#ad1d18}
            [data-jp-color="Jav321"]{--jp-pale:#E5F2F7;--jp-ink:#28758F;--jp-brand:#418fa7}
            [data-jp-color="OneJav"]{--jp-pale:#DFF7F3;--jp-ink:#008C7A;--jp-brand:#00d1b2}
            [data-jp-color="JavLib"]{--jp-pale:#FCE5F4;--jp-ink:#C21883;--jp-brand:#f908bb}
            [data-jp-color="JavBus"]{--jp-pale:#FFF2D6;--jp-ink:#B87500;--jp-brand:#febe00}
        `);
        // 首页和搜索页在网站绘制前应用最终字体和搜索栏样式。
        // 分类页在首帧使用最终字号，避免后续加载全局字体时改变行高。
        injectEarly(`
            .movie-list .item,.movie-list .item *{font-size:${GM_getValue('flow_size',14)}px!important}
            .movie-list .item .tags:empty{display:none!important}
        `);
        const earlyList = !/^\/v\//.test(location.pathname); // 分类页（/censored 等）同样首帧应用字体与搜索栏样式，避免闪原生字体
        if (earlyList) {
            const font = GM_getValue('flow_font','默认');
            const size = GM_getValue('flow_size',14);
            const tx = GM_getValue('theme_text_color','#FFFFFF');
            injectEarly(`
                ${font==='默认'?'':`body,body *{font-family:"${font}",sans-serif!important}`}
                .movie-list .item,.movie-list .item *{font-size:${size}px!important}
                .movie-list .item .video-title,.movie-list .item .video-title a{color:${GM_getValue('flow_color','#3273dc')}!important}
                .movie-list .tags{display:block!important}
                #search-bar-container :is(select,input[name="q"],input[type="text"],.sky-filter-btn){height:auto!important;align-self:stretch!important;box-sizing:border-box!important}
                #search-bar-container :has(>input[name="q"]),#search-bar-container :has(>select){display:flex!important;align-items:stretch!important}
                #search-bar-container .search-bar-wrap .sky-filter-btn{height:100%!important}
                ${color && GM_getValue('theme_enabled',1) ? `
                #search-bar-container .search-bar-wrap *:not(input):not(select):not(button):not(.sky-filter-btn){color:${tx}!important;border-color:${tx}!important}
                #search-bar-container .search-bar-wrap .button,#search-bar-container .search-bar-wrap button:not(.sky-filter-btn){height:100%!important;align-self:stretch!important;margin-left:8px!important;box-sizing:border-box!important;border:0!important;color:${tx}!important;background:transparent!important}
                #search-bar-container .button:is(.is-info,.is-primary,.is-link,.is-selected){font-weight:bold!important}
                ` : ''}
            `);
        }
        // 演员页首屏沿用列表最终字体、排序边框和搜索栏颜色。
        if (/^\/(?:actors?|actresses|stars?)\//i.test(location.pathname)) {
            const font = GM_getValue('flow_font','默认');
            const size = GM_getValue('flow_size',14);
            const tx = GM_getValue('theme_text_color','#FFFFFF');
            injectEarly(`
                ${font==='默认'?'':`body,body *{font-family:"${font}",sans-serif!important}`}
                .movie-list .item,.movie-list .item *{font-size:${size}px!important}
                .movie-list .item .video-title,.movie-list .item .video-title a{color:${GM_getValue('flow_color','#3273dc')}!important}
                .movie-list .tags{display:block!important}
                #search-bar-container .sky-filter-btn{box-sizing:border-box!important}
                #search-bar-container input[name="q"]{height:auto!important;align-self:stretch!important;box-sizing:border-box!important}
                ${color && GM_getValue('theme_enabled',1) ? `
                .toolbar{padding-bottom:0!important}
                .toolbar .buttons{margin-bottom:0!important}
                .toolbar .button,.toolbar-sort .button{border:1px solid ${color}!important;margin-right:-1px!important}
                .toolbar .button:not(.is-selected):not(.is-info):not(:hover){color:#000!important}
                .toolbar .button.is-selected,.toolbar-sort .button.is-selected,.button.is-info,.button.is-primary,.button.is-link,.button.is-selected,.buttons .is-active,a.button.is-active,.tabs li.is-active a{
                    background-color:${color}!important;border-color:${color}!important;color:${tx}!important;font-weight:bold!important
                }
                #search-bar-container .search-bar-wrap *:not(input):not(select):not(button):not(.sky-filter-btn){color:${tx}!important;border-color:${tx}!important}
                #search-bar-container .search-bar-wrap .button,#search-bar-container .search-bar-wrap button:not(.sky-filter-btn){height:100%!important;align-self:stretch!important;margin-left:8px!important;box-sizing:border-box!important}
                .tabs.main-tabs ul,.main-tabs-wrap{border-bottom:none!important}
                ` : ''}
            `);
        }
        if (color && GM_getValue('theme_enabled',1)) injectEarly(`
            .toolbar{padding-bottom:0!important}
            .toolbar .buttons{margin-bottom:0!important}
            .toolbar .button,.toolbar-sort .button{border:1px solid ${color}!important;margin-right:-1px!important}
            .toolbar .button:not(.is-selected):not(.is-info):not(:hover){color:#000!important}
            .toolbar .button.is-selected,.toolbar-sort .button.is-selected{
                background-color:${color}!important;border-color:${color}!important;color:${GM_getValue('theme_text_color','#FFFFFF')}!important;font-weight:bold!important
            }
        `);
        injectEarly(`
            .container > :is(.jp-weekly,.jp-primary){display:block!important;width:100%!important;max-width:100%!important;box-sizing:border-box;clear:both}
            .jp-primary.tabs{overflow-y:hidden!important;overflow-x:auto!important;margin:0 0 8px!important}
            .jp-primary.tabs ul{display:flex!important;flex:none!important;width:max-content!important;min-width:0!important;justify-content:flex-start!important}
            .jp-primary.tabs{border-bottom:0!important;box-shadow:none!important}
            .jp-primary.tabs ul{border-bottom:1px solid ${color || '#dbdbdb'}!important}
            .jp-primary.tabs li.is-active a{font-weight:bold!important}
            .jp-primary.tabs a{border:none!important}
            .container {max-width:inherit!important}
            section.section>.container {max-width:calc(100% - 32px)!important;width:auto!important}
            .app-desktop-banner,nav.sub-header {display:none!important}
            .search-panel .control.is-expanded {flex:1 1 auto!important;min-width:0!important}
            #video-search {width:100%!important;min-width:0!important}
            #search-bar-container>.column {padding-left:0!important;padding-right:0!important}
            ${color && GM_getValue('theme_enabled',1) ? `
                #search-bar-container .search-bar-wrap,#search-bar-container .search-panel,.toolbar .button.is-selected,.button.is-info,.button.is-primary,.button.is-link,.tabs li.is-active a {
                    background-color:${color}!important;border-color:${color}!important;color:${GM_getValue('theme_text_color','#fff')}!important
                }
                #tabs-container,.tabs,.tabs ul,.tabs a {border-color:${color}!important}
                .tabs.is-boxed{display:flex!important;overflow:hidden!important;max-width:100%!important;box-sizing:border-box!important;border-bottom:none!important}
                .tabs.is-boxed ul{flex:none!important;border-bottom:1px solid ${color}!important}
                .tabs.is-boxed a{border:none!important;font-weight:normal!important}
                .tabs.is-boxed li.is-active a{background-color:${color}!important;color:${GM_getValue('theme_text_color','#fff')}!important;font-weight:bold!important}
                .tabs.is-boxed a:hover{background-color:${color}!important;color:${GM_getValue('theme_text_color','#fff')}!important}

                #search-bar-container .search-bar-wrap .button {background:transparent!important;border-color:${GM_getValue('theme_text_color','#fff')}!important;color:${GM_getValue('theme_text_color','#fff')}!important}
                ` : ''}
        `);
    }
    } catch (err) { console.error('[JavPlus] 首屏样式异常', err); }
    // 每周推荐的展开/收起按钮移到标题旁，不贴右边缘。
    if (/javdb/i.test(location.hostname)) {
        const moveWeeklyToggle = () => {
            if (!GM_getValue('weekly_enabled',1)) {
                document.querySelectorAll('.jp-weekly').forEach(n=>n.style.setProperty('display','none','important'));
                for (const a of document.querySelectorAll('a.links')) {
                    const row=a.parentElement;
                    if (!row || !/每[周週]推[荐薦]/.test(row.textContent)) continue;
                    // 不跨过导航或筛选栏查找图片，防止误隐藏正片列表。
                    if(row.matches('.container,.movie-list,.toolbar') || row.querySelector('.movie-list,.pagination,.tabs')) continue;
                    row.setAttribute('data-jp-weekly-title','');
                }
                return;
            }
            for (const el of document.querySelectorAll('a.links,div.text.expand,div.text.collapse')) {
                const a = el.closest('a') || el;
                if (!/展开|收起到下次更新/.test(a.textContent)) continue;
                const row = a.parentElement;
                if (!row || !/每[周週]推[荐薦]/.test(row.textContent)) continue;
                // 顺序：标题、更新日期、展开/收起按钮。
                const dateEl=[...row.children].find(n=>n!==a && /更新于|更新於/.test(n.textContent));
                if (dateEl && dateEl.nextElementSibling!==a) dateEl.after(a);
                row.style.setProperty('display','flex','important');
                row.style.setProperty('justify-content','flex-start','important');
                row.style.setProperty('align-items','baseline','important');
                a.style.setProperty('margin-left','12px','important');
                a.style.setProperty('float','none','important');
                a.style.setProperty('position','static','important');
            }
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',moveWeeklyToggle,{once:true});
        else moveWeeklyToggle();
        new MutationObserver(records=>{
            if (records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1 && /每[周週]推[荐薦]|收起到下次更新/.test(n.textContent||'')))) moveWeeklyToggle();
        }).observe(document.documentElement,{childList:true,subtree:true});
    }
    // 仅脚本构建的请求继承当前显式语言。网站链接和语言菜单由站点自行处理。
    function inheritJavDBLocale(url) {
        const locale = new URL(location.href).searchParams.get('locale');
        if (locale && !url.searchParams.has('locale')) url.searchParams.set('locale', locale);
        return url;
    }
    if (jpDB) {
        const jpStyled = Math.round(performance.now());
        const entry = new URL(location.href);
        const isEntry = u => u.origin === location.origin && ['/', '/search', '/search/'].includes(u.pathname);
        if (isEntry(entry)) {
            const report = () => {
                const paint = performance.getEntriesByName('first-contentful-paint')[0];
                console.info('[JavPlus] 首屏(ms)',JSON.stringify({
                    path:entry.pathname,start:jpStart,css:jpStyled,
                    firstContent:paint ? Math.round(paint.startTime) : null,
                    dom:Math.round(performance.getEntriesByType('navigation')[0]?.domContentLoadedEventStart || 0)
                }));
            };
            if (document.readyState === 'complete') report();
            else window.addEventListener('load',report,{once:true});
        }
    }
    if (jpDB) (() => {
        const key = 'jp:row-position:2';
        const text = a => a.textContent.replace(/\s/g,'');
        const category = /^(?:资訊|资讯|資訊|[热熱]播|手[气氣]不[错錯]|全部|[有无無][码碼]|[欧歐]美|FC2|[动動]漫)$/i;
        const cover = /^[大小]封面$/;
        const selector = 'a,button,[role="tab"],[role="button"]';
        function row(a) {
            if (!a || a.closest('.movie-list,.navbar')) return null;
            if (a.closest('.jp-primary')) return 'tabs';
            if (a.closest('.container .tabs') && /^\/rankings\//.test(location.pathname)) return 'tabs';
            if (cover.test(text(a))) return 'cover';
            if (!category.test(text(a))) return null;
            const group = a.closest('ul,.tabs,[role="tablist"],.buttons') || a.parentElement;
            return group && /[热熱]播|手[气氣]不[错錯]|[有无無][码碼]/.test(text(group)) ? 'tabs' : null;
        }
        function findRow(doc, kind) {
            return [...doc.querySelectorAll(selector)].find(a => row(a) === kind && (doc !== document || a.getClientRects().length));
        }
        function weekly(doc) {
            const node = [...doc.querySelectorAll('h1,h2,h3,h4,h5,h6,strong,b,span,p,div,section,header,a')]
                .find(n => n.childElementCount < 5 && /^每[周週]推[荐薦]/.test(text(n)) && text(n).length < 100);
            if (!node) return null;
            const tabs = findRow(doc,'tabs');
            for (let n=node; n && n!==doc.body && !(tabs && n.contains(tabs)); n=n.parentElement) {
                if (n.querySelector('#waterfall,.pagination,.toolbar,.main-tabs')) break;
                if (n.querySelector('img')) return [n];
                const next = n.nextElementSibling;
                if (next && !next.contains(tabs) && next.querySelector('img') && !next.matches('#waterfall,.toolbar,.main-tabs') && !next.querySelector('#waterfall,.pagination,.toolbar,.main-tabs'))
                    return [n,next];
            }
            return [node];
        }
        let stop = () => {};
        function restore(state) {
            stop();
            let done = false;
            const align = () => {
                if (done) return;
                const el = findRow(document,state.kind);
                const y = el ? scrollY + el.getBoundingClientRect().top - state.top : state.y;
                if (Math.abs(scrollY-y) > .6) window.scrollTo({top:y,behavior:'instant'});
            };
            const observer = new ResizeObserver(align);
            observer.observe(document.documentElement);
            if (document.body) observer.observe(document.body);
            const events = ['wheel','touchstart','pointerdown','keydown','pagehide'];
            const end = () => {
                done = true;
                observer.disconnect();
                events.forEach(k => window.removeEventListener(k,end,true));
            };
            stop = end;
            events.forEach(k => window.addEventListener(k,end,true));
            align();
            requestAnimationFrame(align);
            [90,300,750,1500].forEach(ms => setTimeout(align,ms));
            setTimeout(end,3500);
            return align;
        }
        let state;
        try {
            state = JSON.parse(sessionStorage.getItem(key));
            sessionStorage.removeItem(key);
        } catch {}
        const ranking = /^\/rankings(?:\/|$)/.test(location.pathname);
        const navKey = 'jp:categories:4:' + (document.documentElement?.lang || new URL(location.href).searchParams.get('locale') || '');
        function getLinks(doc) {
            const menu = [...doc.querySelectorAll('.container ul,.main-tabs-wrap,.tabs')].find(n =>
                !n.closest('.navbar') && /手[气氣]不[错錯]|[资資][讯訊]/.test(text(n)) && /[热熱]播/.test(text(n)));
            if (!menu) return [];
            const map = new Map();
            for (const a of menu.querySelectorAll('a[href]')) {
                const name = text(a);
                if (!category.test(name)) continue;
                const u = new URL(a.getAttribute('href'),doc===document ? location.href : location.origin+'/');
                if (u.origin===location.origin) map.set(name,u.href);
            }
            return [...map];
        }
        let weeklyStarted=false, homeRequest;
        function setup(earlyTarget=null) {
            const recent = state && Date.now()-state.time < 30000;
            const links = ranking ? [] : getLinks(document);
            if (links.length >= 5) {
                try { sessionStorage.setItem(navKey,JSON.stringify(links)); } catch {}
            }
            const target = earlyTarget || (ranking ? [...document.querySelectorAll('.container .tabs a,.container ul a')]
                .find(a=>!a.closest('.navbar') && /^(TOP250|[热熱]播)$/i.test(text(a))) : findRow(document,'tabs') || findRow(document,'cover'));
            const root = target?.closest('section.section > .container') || target?.closest('.container');
            if (!root) return;
            // 所有新增行都是内容容器的直接子元素，避免进入导航栏的 flex 布局。
            let anchor = target;
            while (anchor.parentElement !== root) anchor = anchor.parentElement;
            if (anchor.querySelector('#search-bar-container')) return;
            if (ranking) {
                for (const h of root.querySelectorAll('h1,h2,h3,.title')) {
                    if (text(h)==='排行榜' && !h.closest('.navbar,.movie-list')) h.style.setProperty('display','none','important');
                }
            }
            const cacheKey='jp:weekly:5:'+(document.documentElement.lang || new URL(location.href).searchParams.get('locale') || 'default');
            const isCategory=!!earlyTarget || ranking || links.length>=5 || !!target.closest('.main-tabs-wrap') && /手[气氣]不[错錯]/.test(text(anchor));
            function snapshot(doc) {
                const grid=[...doc.querySelectorAll('.movie-list.cols-5')].find(g=>
                    g.querySelector('img') && /^每[周週]推[荐薦]/.test(text(g.previousElementSibling || g)));
                if (!grid) {
                    const parts=weekly(doc);
                    if (!parts?.some(n=>n.matches('.movie-list.cols-5') || n.querySelector('.movie-list.cols-5'))) return '';
                    const html=parts.map(n=>n.outerHTML).join('');
                    try { sessionStorage.setItem(cacheKey,JSON.stringify({html,time:Date.now()})); } catch {}
                    return html;
                }
                const title=grid.previousElementSibling;
                const copy=grid.cloneNode(true);
                copy.querySelectorAll('img').forEach(img=>{
                    const src=img.dataset.src || img.dataset.original;
                    if(src) img.src=src;
                    img.loading='eager';
                });
                const html=title.outerHTML+copy.outerHTML;
                try { sessionStorage.setItem(cacheKey,JSON.stringify({html,time:Date.now()})); } catch {}
                return html;
            }
            function homeDoc() {
                return homeRequest ||= fetch(inheritJavDBLocale(new URL('/',location.origin)),{mode:'same-origin'})
                    .then(r=>r.ok ? r.text() : '').then(html=>new DOMParser().parseFromString(html,'text/html'));
            }
            function insertWeekly(html) {
                if (!GM_getValue('weekly_enabled',1) || !html || root.querySelector('.jp-weekly') || weekly(document)) return;
                const box = document.createElement('div');
                box.className = 'jp-weekly';
                const template = document.createElement('template');
                template.innerHTML = html;
                template.content.querySelectorAll('script,iframe,object,embed,form,style,link,base,meta,svg,math').forEach(n=>n.remove());
                for (const n of template.content.querySelectorAll('*')) {
                    for (const attr of [...n.attributes]) {
                        if (/^on/i.test(attr.name) || /^javascript:/i.test(attr.value.trim())) n.removeAttribute(attr.name);
                    }
                }
                for (const img of template.content.querySelectorAll('img')) {
                    const src=img.dataset.src || img.dataset.original;
                    if (src) img.src=src;
                    img.loading='eager';
                }
                box.append(template.content);
                const row=root.querySelector(':scope > .jp-primary') || anchor;
                if (box.querySelector('.movie-list.cols-5') && row.parentElement===root) root.insertBefore(box,row);
            }
            if (location.pathname==='/') {
                if (!snapshot(document)) window.addEventListener('load',()=>snapshot(document),{once:true});
            } else if (GM_getValue('weekly_enabled',1) && isCategory && !weeklyStarted && !weekly(document)) {
                weeklyStarted=true;
                let cached;
                try { cached=JSON.parse(sessionStorage.getItem(cacheKey)); } catch {}
                const html=recent && state.weeklyHTML || (cached && Date.now()-cached.time<6*3600000 && cached.html);
                if (html) insertWeekly(html);
                else {
                    const space=document.createElement('div');
                    space.setAttribute('aria-hidden','true');
                    space.style.cssText='width:100%;aspect-ratio:3.75;box-sizing:content-box;padding-bottom:clamp(130px,9vw,190px);pointer-events:none';
                    root.insertBefore(space,anchor);
                    const release=setTimeout(()=>space.remove(),3500);
                    homeDoc().then(doc=>{
                        if(!root.isConnected) return;
                        insertWeekly(snapshot(doc));
                    }).catch(err=>console.warn('[JavPlus] 每周推荐加载失败',err))
                      .finally(()=>{clearTimeout(release);space.remove();});
                }
            }
            if (earlyTarget) return;
            function addMain(rows) {
                if (!Array.isArray(rows) || rows.length<5 || root.querySelector('.jp-primary')) return;
                const bar = document.createElement('div');
                bar.className = 'jp-primary tabs';
                bar.setAttribute('aria-label','影片分类');
                const ul = document.createElement('ul');
                for (const [name,href] of rows) {
                    if (!category.test(name) || new URL(href,location.href).origin!==location.origin) continue;
                    const li = document.createElement('li'), a = document.createElement('a');
                    a.href = href; a.textContent = name;
                    if (/^[热熱]播$/.test(name)) {
                        li.className = 'is-active';
                        a.setAttribute('aria-current','page');
                    }
                    li.append(a); ul.append(li);
                }
                bar.append(ul);
                root.insertBefore(bar,anchor);
            }
            if (ranking) {
                let saved = recent && state.categories;
                if (!saved?.length) try { saved=JSON.parse(sessionStorage.getItem(navKey)); } catch {}
                addMain(saved);
                if (!root.querySelector('.jp-primary')) {
                    homeDoc().then(doc=>{
                            const rows=getLinks(doc);
                            addMain(rows);
                            if (rows.length>=5) sessionStorage.setItem(navKey,JSON.stringify(rows));
                        }).catch(()=>{});
                }
            }
            if (recent) restore(state);
        }
        if (document.readyState==='loading') {
            let watcher;
            if (location.pathname!=='/' && !/^\/(?:v|actors?|search)(?:\/|$)/.test(location.pathname)) {
                const mount=()=>{
                    const group=[...document.querySelectorAll('section.section > .container ul,.container .main-tabs-wrap,.container .tabs')]
                        .find(n=>!n.closest('.navbar,.movie-list') &&
                            (ranking ? /TOP250/i.test(text(n)) :
                            /[热熱]播/.test(text(n)) && /[资資][讯訊]|手[气氣]不[错錯]/.test(text(n))));
                    const tab=group?.querySelector('a[href]');
                    if (!tab) return;
                    watcher.disconnect();
                    setup(tab);
                };
                watcher=new MutationObserver(mount);
                watcher.observe(document,{subtree:true,childList:true});
                mount();
            }
            document.addEventListener('DOMContentLoaded',()=>{watcher?.disconnect();setup();},{once:true});
        } else setup();
        window.addEventListener('click',e=>{
            if (e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
            const a=e.target.closest(selector), kind=row(a);
            if (!kind || a.target==='_blank') return;
            const url = a.href && /^https?:/.test(a.href) ? new URL(a.href) : null;
            if (url && url.origin!==location.origin) return;
            const parts = weekly(document);
            let weeklyHTML = '';
            if (parts?.some(n=>n.querySelector('img'))) {
                const box = document.createElement('div');
                parts.forEach(n=>box.append(n.cloneNode(true)));
                box.querySelectorAll('script,iframe,object,embed,form').forEach(n=>n.remove());
                weeklyHTML = box.innerHTML;
            }
            const info={kind,top:(kind==="tabs" ? findRow(document,"tabs") || a : a).getBoundingClientRect().top,y:scrollY,categories:getLinks(document),weeklyHTML,time:Date.now(),path:url?.pathname};
            const save=()=>{if(e.defaultPrevented && !e.jpFallback) return; try {sessionStorage.setItem(key,JSON.stringify(info));} catch {}};
            window.addEventListener('pagehide',save,{once:true});
            const cancel=()=>window.removeEventListener('pagehide',save);
            window.addEventListener('pointerdown',cancel,{once:true,capture:true});
            setTimeout(cancel,12000);
            queueMicrotask(()=>{if(!e.defaultPrevented) restore(info);});
        },true);
    })();
    // head 尚未创建时等到它出现，再运行依赖 DOM 的代码。
    if (!document.head) {
        const ready = new MutationObserver(() => {
            if (!document.head) return;
            ready.disconnect();
            boot();
        });
        ready.observe(document,{childList:true,subtree:true});
    } else boot();
    // 按发起检索的页面决定目标。条件表单在 iframe 内，需跳转外层页面。
    function jpSearchTarget(inFrame=false) {
        if (!/^\/(?:search|search_advanced|advanced_search)\/?$/i.test(location.pathname)) return '_blank';
        return inFrame ? '_top' : '_self';
    }
    function searchByType(keyword,kind='sky-all') {
        const url=inheritJavDBLocale(new URL('/search',location.origin));
        url.searchParams.set('q',keyword.trim());
        url.searchParams.set('f',kind==='sky-all'?'all':kind);
        if (kind==='all') url.searchParams.set('jp_view','movies');
        if (jpSearchTarget()==='_self') location.assign(url.href);
        else window.open(url.href,'_blank','noopener');
    }
    function initSearchFilter() {
        const bar=document.getElementById('search-bar-container');
        if (!bar || bar.dataset.jpAllSearch) return;
        bar.dataset.jpAllSearch='1';
        const input=bar.querySelector('input#video-search,input[name=q],input[type=text],input[type=search],input:not([type])');
        if (!input) {delete bar.dataset.jpAllSearch;return;}
        const search=e=>{
            e.preventDefault();
            e.stopImmediatePropagation();
            if (input.value.trim()) searchByType(input.value,bar.dataset.jpKind||'sky-all');
            else input.focus();
        };
        bar.addEventListener('keydown',e=>{
            if (e.target===input && e.key==='Enter' && !e.isComposing && e.keyCode!==229) search(e);
        },true);
        bar.addEventListener('submit',e=>{
            if (e.target.contains(input)) search(e);
        },true);
        bar.addEventListener('click',e=>{
            const btn=e.target.closest('button,.button,input[type=submit],#search-submit');
            if (!btn || btn.closest('.jp-hot-panel,.jp-hot-toggle,[aria-controls="jp-advanced"]')) return;
            if (/^(检索|檢索|搜索|搜尋|search)$/i.test((btn.textContent||btn.value||'').trim()) ||
                btn.matches('#search-submit,input[type=submit]')) search(e);
        },true);
    }
    // 普通模式和简洁模式共用一个灯箱，仅在首次打开时创建。
    function jpOpenStills(items,start){
        if(!items[start])return;
        if(!jpOpenStills.viewer)jpOpenStills.viewer=jpCreateViewer();
        jpOpenStills.viewer(items,start);
    }
    function jpCreateViewer(){
        const view=document.createElement('dialog');
        view.id='jp-still-view';
        view.setAttribute('aria-label','剧照预览');
        view.innerHTML='<button aria-label="关闭" autofocus>×</button><button aria-label="上一张">‹</button><button aria-label="下一张">›</button><output aria-live="polite"></output>';
        const [exit,prev,next,count]=view.children;
        document.body.append(view);
        GM_addStyle(`
            html:root:has(#jp-still-view[open]){overflow:hidden!important;scrollbar-gutter:stable!important}
            #jp-still-view::backdrop{background:transparent}
            #jp-still-view[open]{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;border:none;padding:0;margin:0;display:grid;place-items:center;overflow:hidden;overscroll-behavior:none;touch-action:none;user-select:none}
            #jp-still-view::before{content:"";position:absolute;inset:0;background:rgba(18,20,25,.72);backdrop-filter:blur(16px);opacity:0;transition:opacity .3s;pointer-events:none}
            #jp-still-view.ready::before{opacity:1}
            #jp-still-view img{position:absolute;inset:0;margin:auto;max-width:92%;max-height:92%;width:auto;height:auto;object-fit:contain;border-radius:10px;box-shadow:0 16px 52px #0006;cursor:zoom-in;touch-action:none}
            #jp-still-view :is(button,output){position:absolute;z-index:3;color:white;border:1px solid #ffffff26;border-radius:30px;background:#171a2099;backdrop-filter:blur(14px);transition:opacity .18s,background .18s}
            #jp-still-view button{height:42px;width:42px;padding:0;cursor:pointer;font:30px/1 sans-serif;display:grid;place-items:center}
            #jp-still-view button:disabled{visibility:hidden}
            #jp-still-view button:hover{background:#505660bb}
            #jp-still-view button:first-child{right:16px;top:16px}
            #jp-still-view button:nth-child(2){left:12px}
            #jp-still-view button:nth-child(3){right:12px}
            #jp-still-view output{bottom:16px;padding:5px 14px;font:14px/1.5 system-ui;pointer-events:none}
            #jp-still-view.quiet :is(button,output){opacity:0;pointer-events:none}
            @media(prefers-reduced-motion:reduce){#jp-still-view::before,#jp-still-view :is(button,output){transition:none}}
        `);
        const reduced=matchMedia('(prefers-reduced-motion: reduce)'),cache=new Map();
        let list=[],index=-1,target=-1,current,serial=0,closing=false,timer,drag,zoom=1,x=0,y=0;
        let last=0,acc=0,until=0;
        function wake(){
            if(closing||!view.open)return;
            view.classList.remove('quiet');
            clearTimeout(timer);
            timer=setTimeout(()=>{if(!drag&&!view.querySelector('button:hover'))view.classList.add('quiet')},2000);
        }
        function animate(el,frames,ms){
            if(reduced.matches)return Promise.resolve();
            return el.animate(frames,{duration:ms,easing:'cubic-bezier(.22,1,.36,1)'}).finished.catch(()=>{});
        }
        function origin(item,img){
            const r=item.pic.getBoundingClientRect(),w=img.offsetWidth,h=img.offsetHeight;
            if(!r.width||!r.height||!w||!h||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return 'scale(.95)';
            return 'translate('+(r.left+r.width/2-view.clientWidth/2)+'px,'+(r.top+r.height/2-view.clientHeight/2)+'px) scale('+Math.min(r.width/w,r.height/h)+')';
        }
        function load(src){
            if(!cache.has(src)){
                const img=new Image();
                img.src=src;
                cache.set(src,img.decode().then(()=>img,()=>null));
            }
            return cache.get(src);
        }
        function warm(){
            const keep=new Set(list.slice(Math.max(0,index-2),index+3).map(p=>p.full));
            for(const src of cache.keys())if(!keep.has(src))cache.delete(src);
            for(const src of keep)load(src);
        }
        new ResizeObserver(()=>{
            if(!current||closing)return;
            const scale=Math.min(view.clientWidth*.92/current.naturalWidth,view.clientHeight*.92/current.naturalHeight);
            current.style.width=current.naturalWidth*scale+'px';current.style.height=current.naturalHeight*scale+'px';pan();
        }).observe(view);
        function pan(){
            if(!current)return;
            const limit=(v,n)=>Math.max(-n,Math.min(n,v));
            x=limit(x,current.offsetWidth*(zoom-1)/2);
            y=limit(y,current.offsetHeight*(zoom-1)/2);
            current.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')';
            current.style.cursor=zoom===1?'zoom-in':drag?'grabbing':'grab';
        }
        async function show(i){
            if(closing||!list[i]||target===i)return;
            wake();
            const token=++serial,item=list[i],old=current;
            target=i;
            if(index===i)return;
            const full=load(item.full);
            const ready=item.pic.complete&&item.pic.naturalWidth;
            const source=ready?item.pic:await Promise.any([full,load(item.thumb)].map(p=>p.then(img=>img||Promise.reject()))).catch(()=>null);
            const img=source?new Image():null;
            if(token!==serial)return;
            if(!img){target=index;count.textContent='图片加载失败';return;}
            img.src=source.currentSrc||source.src;
            try{await img.decode()}catch{if(token===serial){target=index;count.textContent='图片加载失败'}return}
            if(token!==serial)return;
            img.draggable=false;img.alt='剧照 '+(i+1);
            const dir=i>index?1:-1;
            index=i;current=img;drag=null;zoom=1;x=y=0;
            const size=()=>{
                const scale=Math.min(view.clientWidth*.92/img.naturalWidth,view.clientHeight*.92/img.naturalHeight);
                img.style.width=img.naturalWidth*scale+'px';img.style.height=img.naturalHeight*scale+'px';
            };
            view.append(img);size();pan();
            prev.disabled=i===0;next.disabled=i===list.length-1;
            count.textContent=(i+1)+' / '+list.length;
            const resting={opacity:1,transform:'none'};
            if(old){
                old.style.pointerEvents='none';
                animate(old,[{opacity:1,transform:getComputedStyle(old).transform},{opacity:0,transform:'translateX('+(-dir*8)+'%) scale(.97)'}],300).then(()=>old.remove());
            }
            const from=old?'translateX('+(dir*8)+'%) scale(.97)':origin(item,img);
            const motion=animate(img,[{opacity:old?0:.6,transform:from},resting],old?300:350);
            warm();
            await motion;
            const decoded=await full;
            if(!decoded||current!==img||closing||zoom!==1||decoded.src===img.src||decoded.naturalWidth<=img.naturalWidth)return;
            const hd=decoded.cloneNode(false);
            try{await hd.decode()}catch{return}
            if(current!==img||closing||zoom!==1)return;
            hd.alt=img.alt;hd.draggable=false;
            hd.style.width=img.style.width;hd.style.height=img.style.height;
            view.append(hd);current=hd;pan();
            img.style.pointerEvents='none';
            animate(hd,[{opacity:0},{opacity:1}],160).then(()=>img.remove());
        }
        async function close(){
            if(closing||!view.open)return;
            closing=true;serial++;clearTimeout(timer);
            view.classList.remove('ready');view.classList.add('quiet');
            const img=current;
            if(img){
                for(const other of view.querySelectorAll('img'))if(other!==img)other.remove();
                const start=getComputedStyle(img).transform;
                for(const a of img.getAnimations())a.cancel();
                await animate(img,[{opacity:1,transform:start},{opacity:0,transform:origin(list[index],img)}],280);
            }
            view.close();view.querySelectorAll('img').forEach(n=>n.remove());
            current=drag=null;cache.clear();list=[];index=target=-1;closing=false;
        }
        exit.onclick=close;prev.onclick=()=>show(target-1);next.onclick=()=>show(target+1);
        view.oncancel=e=>{e.preventDefault();close()};
        view.onclick=e=>{if(e.target===view)close()};
        view.onkeydown=e=>{
            wake();
            if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
                e.preventDefault();show(target+(e.key==='ArrowLeft'?-1:1));
            }
        };
        view.ondblclick=e=>{
            if(e.target!==current||closing)return;
            const before=current.style.transform;
            zoom=zoom===1?1.5:1;x=y=0;pan();
            animate(current,[{transform:before},{transform:current.style.transform}],200);
        };
        view.onpointerdown=e=>{
            wake();
            if(e.target!==current||zoom===1||closing)return;
            current.setPointerCapture(e.pointerId);drag={dx:e.clientX-x,dy:e.clientY-y};pan();
        };
        view.onpointermove=e=>{
            wake();
            if(drag){x=e.clientX-drag.dx;y=e.clientY-drag.dy;pan()}
        };
        view.onpointerup=view.onpointercancel=()=>{drag=null;pan()};
        view.addEventListener('wheel',e=>{
            if(e.ctrlKey||e.metaKey)return;
            e.preventDefault();e.stopPropagation();
            const now=performance.now(),d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
            if(now-last>150||acc*d<0)acc=0;
            last=now;
            if(now<until||!d)return;
            acc+=d;
            if(Math.abs(acc)<48)return;
            show(target+Math.sign(acc));acc=0;until=now+220;
        },{passive:false});
        return (items,i)=>{
            if(view.open)return;
            list=items;last=until=acc=0;
            view.showModal();void view.offsetWidth;view.classList.add('ready');show(i);
        };
    }

    // 两种详情页共用。保留原站操作节点、事件和评分。
    // 只隐藏操作按钮，保留链接节点供原站复制和 115 离线读取。
    // 仅调整 JavDB 影片资料面板。保留原控件、链接及其事件。
    function jpSimpleGallery(original){
        const strip=document.createElement('section');
        strip.id='jp-simple-stills';
        strip.hidden=true;
        strip.setAttribute('aria-label','剧照');
        strip.innerHTML='<button type="button" aria-label="向左滚动剧照">‹</button><div tabindex="0"></div><button type="button" aria-label="向右滚动剧照">›</button>';
        const [prev,track,next]=strip.children;
        document.body.append(strip);
        GM_addStyle(`
            #jp-simple-stills[hidden],#jp-simple-stills button[hidden],#jp-still-view:not([open]){display:none!important}
            #jp-simple-stills{margin:0!important;position:fixed;z-index:4;background:white;box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:8px 12px;overflow:hidden}
            #jp-simple-stills>div{display:flex;gap:8px;flex:1;min-width:0;height:100%;overflow:auto hidden;scrollbar-width:none;scroll-snap-type:none;scroll-behavior:auto!important}
            #jp-simple-stills button{border:none;border-radius:6px;cursor:pointer;padding:0;background:#eee;color:#333;font:26px/1 sans-serif;flex:none;width:30px;height:42px}
            #jp-simple-stills>div>button{width:auto;aspect-ratio:16/9;height:100%;scroll-snap-align:start;overflow:hidden}
            #jp-simple-stills img{display:block;width:100%;height:100%;object-fit:cover}
            #jp-simple-stills button:hover{filter:brightness(.9)}
            #jp-simple-stills button:focus-visible{outline:3px solid #3284dc;outline-offset:-3px}
        `);
        const photos=new Map();
        let space=false;
        // 滚轮和箭头共享目标位置，按帧间隔缓动，反向时丢弃尚未走完的距离。
        const reduced=matchMedia('(prefers-reduced-motion: reduce)');
        let frame=0,target=0,last=0,x=0;
        function stopScroll(){
            cancelAnimationFrame(frame);
            frame=0;
        }
        function glide(now){
            const dt=Math.min(50,Math.max(1,now-last));
            last=now;
            x+=(target-x)*(1-Math.exp(-dt/68));
            if(Math.abs(target-x)<.5 || reduced.matches){
                track.scrollLeft=target;
                frame=0;
                return;
            }
            track.scrollLeft=x;
            frame=requestAnimationFrame(glide);
        }
        function scrollByPixels(delta){
            const max=track.scrollWidth-track.clientWidth;
            if(max<=1 || !delta)return false;
            if(!frame)x=target=track.scrollLeft;
            if((target-x)*delta<0)target=x;
            target=Math.max(0,Math.min(max,target+delta));
            if(reduced.matches){stopScroll();track.scrollLeft=target;}
            else if(!frame){last=performance.now();frame=requestAnimationFrame(glide);}
            return true;
        }
        prev.onclick=()=>scrollByPixels(-track.clientWidth*.85);
        next.onclick=()=>scrollByPixels(track.clientWidth*.85);
        track.addEventListener('pointerdown',stopScroll,{passive:true});
        track.addEventListener('keydown',stopScroll);
        strip.addEventListener('wheel',e=>{
            if(e.ctrlKey||e.metaKey)return;
            if(e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>=Math.abs(e.deltaY)){
                stopScroll();
                return;
            }
            const unit=e.deltaMode===1?32:e.deltaMode===2?track.clientWidth:1;
            if(scrollByPixels(e.deltaY*unit))e.preventDefault();
        },{passive:false});
        function url(value){
            if(!value||value.startsWith('#'))return '';
            try{const u=new URL(value,location.href);return /^https?:$/.test(u.protocol)?u.href:'';}catch{return '';}
        }
        function populate(){
            if(!space)return;
            const source=original||document.querySelector('.tile-images,.preview-images,.sample-images');
            if(!source)return;
            for(const img of source.querySelectorAll('img')){
                const a=img.closest('a[href]');
                if(a?.matches('[href*="trailer"],[href*="preview_video"],[href*=".mp4"],[data-type="video"]')||img.closest('[class*="trailer"],[class*="preview-video"]'))continue;
                const thumb=url(img.dataset.src)||url(img.dataset.original)||url(img.dataset.jpStillSrc)||url(img.getAttribute('src'));
                if(!thumb||photos.has(thumb))continue;
                const full=url(a?.getAttribute('href'))||thumb;
                const btn=document.createElement('button'),pic=new Image();
                btn.type='button';
                pic.alt='剧照 '+(photos.size+1);
                pic.loading='lazy';pic.decoding='async';
                btn.onclick=()=>jpOpenStills([...photos.values()],[...photos.keys()].indexOf(thumb));
                pic.onerror=()=>{
                    if(full!==thumb && pic.src!==thumb){pic.src=thumb;return;}
                    photos.delete(thumb);btn.remove();strip.hidden=!photos.size;arrows();
                };
                photos.set(thumb,{thumb,full,pic});
                btn.append(pic);track.append(btn);pic.src=full;
            }
            strip.hidden=!photos.size;
            arrows();
        }
        function arrows(){
            prev.hidden=next.hidden=true;
            const overflow=track.scrollWidth>track.clientWidth+1;
            prev.hidden=next.hidden=!overflow;
        }
        if(original)new MutationObserver(populate).observe(original,{subtree:true,childList:true,attributes:true,attributeFilter:['src','data-src','data-original','data-jp-still-src']});
        return (rect,right)=>{
            const available=rect?Math.floor(document.documentElement.clientHeight-rect.bottom-window.scrollY-28):0;
            space=available>=96;
            if(!space){stopScroll();strip.hidden=true;return;}
            strip.style.left=rect.left+'px';
            strip.style.width=(right-rect.left)+'px';
            strip.style.top=(rect.bottom+window.scrollY+12)+'px';
            strip.style.height=Math.min(available,196)+'px';
            populate();
        };
    }
    function jpInfoLayout(col){
        const panel=col.querySelector('.video-meta-panel') || col.querySelector('.panel') || col;
        if(panel.classList.contains('jp-meta')) return;
        panel.classList.add('jp-meta');
        GM_addStyle(`
            body.sky-javdb-detail :is(.sky-detail-columns,.jp-simple-main,.sky-side-col,.sky-side-col>[data-controller],.video-detail,.video-panel,#tabs-container,#magnets,#reviews,#lists,.sky-cover-wrap),body #jp-simple-stills{border-radius:12px!important}
            body.sky-javdb-detail :is(img.video-cover,.sky-cover-wrap>a,.sky-cover-column a:has(img.video-cover)){border-radius:9px!important}
            body.sky-javdb-detail .sky-detail-columns{background:white!important;border-radius:12px!important;clip-path:inset(0 round 12px)}
            body.sky-javdb-detail :is(.jp-simple-main,.video-detail,.video-detail .column,.video-detail .video-panel,.video-detail .box):has(.sky-detail-columns):not(:has(.sky-side-col)){background:transparent!important}
            body .jp-rating-picker{display:flex;gap:5px;margin:6px 0 16px;direction:ltr}
            body .jp-rating-picker button{background:none!important;padding:0!important;border:0!important;width:36px;height:38px;cursor:pointer}
            .jp-rating-picker button::before,#reviews .jp-preview-stars i{content:"";display:block;width:100%;height:100%;background:#bfc3c8;clip-path:polygon(50% 2%,65% 33%,99% 38%,74% 62%,80% 97%,50% 80%,20% 97%,26% 62%,1% 38%,35% 33%)}
            .jp-rating-picker button.jp-lit::before,#reviews .jp-preview-stars i.jp-lit{background:#ffb800}
            #reviews .jp-preview-stars{display:flex;height:14px;margin:4px 0 8px;gap:1px}
            #reviews .jp-preview-stars i{width:14px;background:#999}
            body #jp-simple-stills>div>button{border-radius:8px!important}
            html body.sky-javdb-detail :is(#tabs-container,#magnets,#reviews,#lists){border-radius:12px!important;border-top:0!important}
            html body.sky-javdb-detail #magnets :is(.button,button,select,.select,.dropdown-trigger>a):not(.sky-magnet-grid *){border-radius:8px!important}
            html body.sky-javdb-detail #magnets :is(.message-body,.video-panel):has(#magnets-content){padding-top:0!important;margin-top:0!important}
            html body.sky-javdb-detail #magnets{padding-top:12px!important;box-sizing:border-box!important}
            html body.sky-javdb-detail #magnets :is(.buttons,.field,.level):not(.sky-magnet-grid *){margin-top:0!important;margin-bottom:8px!important}
            body.sky-javdb-detail .jp-detail-tabs{border:0!important;box-shadow:none!important}
            body.sky-javdb-detail :is(.sky-stills-wrap,.jp-related-box){border-radius:12px!important;overflow:hidden;background:white}
            html:root:has(body.sky-javdb-detail){scrollbar-gutter:stable!important;margin-right:0!important;padding-right:0!important}
            html:root body.sky-javdb-detail{padding-right:0!important;margin-right:0!important}
            html:root body.sky-javdb-detail .sky-stills-wrap{overflow-anchor:none}
            html:root body.sky-javdb-detail :is(.fancybox-margin,.compensate-for-scrollbar){margin-right:0!important}
            body.sky-javdb-detail :is(.fancybox-container,.fancybox-bg){right:0!important;width:100vw!important;max-width:100vw!important}
            html:root:has(body.sky-javdb-detail .fancybox-container){background:#1e1e1e!important}
            body.sky-javdb-detail .jp-still-grid>*{aspect-ratio:3/2;min-width:0;min-height:0;overflow:hidden;border-radius:7px;position:relative}
            body.sky-javdb-detail .jp-still-grid>*>a{display:block;height:100%!important}
            @media(min-width:1200px){body.sky-javdb-detail .sky-related-grid{--jp-related-gap:${Number(GM_getValue('jp_gap',8))}px}}
            body.sky-javdb-detail .sky-related-grid img{border-radius:7px}
            body.sky-javdb-detail .sky-related-grid .video-title{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
            @media(min-width:1251px){
                body.sky-javdb-detail .video-detail:not(.jp-simple-detail) .sky-detail-columns{padding:12px!important;gap:14px!important;box-sizing:border-box;margin-inline:0!important}
                body.sky-javdb-detail .video-detail:not(.jp-simple-detail) .sky-info-column{flex:0 0 280px!important;max-width:280px!important;padding:0!important}
                body.sky-javdb-detail .video-detail:not(.jp-simple-detail) .sky-cover-column{flex:1 1 0!important;padding:0!important;max-width:none!important}
                body.sky-javdb-detail .video-detail:not(.jp-simple-detail) .jp-code .value{white-space:nowrap!important}
            }
            #reviews.jp-seeking .jp-own-preview{visibility:hidden;min-height:90px}
            body.sky-javdb-detail :is(.sky-side-col,[data-controller~="movie-tab"],.jp-detail-tabs) :is(#tabs-container,#reviews,#lists,#magnets,.tabs,.tabs ul,.tabs li,.tabs li a){border:0!important;box-shadow:none!important}
            body.sky-javdb-detail :is(.sky-side-col,[data-controller~="movie-tab"],.jp-detail-tabs) :is(#reviews,#lists,#magnets,#tabs-container,#reviews .video-panel,#lists .video-panel){border-radius:12px!important}
            body.sky-javdb-detail :is(.sky-side-col,[data-controller~="movie-tab"],.jp-detail-tabs) .tabs{margin-bottom:8px!important}
            body.sky-javdb-detail :is(.sky-side-col,[data-controller~="movie-tab"],.jp-detail-tabs) .tabs ul{gap:6px;padding:0!important}
            body.sky-javdb-detail :is(.sky-side-col,[data-controller~="movie-tab"],.jp-detail-tabs) .tabs li a{border-radius:8px!important;margin:0!important;padding:6px clamp(8px,1vw,15px)!important;white-space:nowrap}
            body.sky-javdb-detail :is(.sky-side-col,[data-controller~="movie-tab"],.jp-detail-tabs) .tabs li:not(.is-active) a:not(.is-active):hover{background:#edf0f4!important;color:#333!important}
            #reviews .jp-own-preview{padding:12px;background:white;border:1px solid #e6e8eb;border-radius:10px;margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere}
            .sky-info-column .jp-meta,.sky-info-column.jp-meta{position:relative}
            .jp-meta .panel-block{min-width:0;padding:8px 10px!important;line-height:1.5}
            .jp-meta .jp-code{position:relative!important;padding-right:36px!important;font-weight:600}
            body .jp-meta .jp-code:has(.jp-code-tools){padding-right:6px!important}
            body .jp-meta .jp-code .jp-code-tools{
                display:inline-flex!important;vertical-align:middle;align-items:center;gap:3px;
                flex:0 0 auto;margin-inline-start:6px;white-space:nowrap
            }
            body .jp-meta .jp-code .jp-code-tools>:is(.jp-edit,.jp-code-copy){
                display:inline-flex!important;align-items:center!important;justify-content:center!important;
                position:relative!important;inset:auto!important;transform:none!important;box-sizing:border-box!important;
                width:26px!important;height:26px!important;min-width:0!important;padding:0!important;margin:0!important;
                border:none!important;border-radius:5px!important;color:#697380!important;cursor:pointer
            }
            body .jp-meta .jp-code .jp-code-tools>:is(.jp-edit,.jp-code-copy):hover{background:#edf0f3!important}
            .jp-meta .jp-code .value,.jp-meta .jp-code a{font-weight:600!important}
            body .jp-meta .jp-code>.jp-edit{inset:50% 6px auto auto!important;transform:translateY(-50%)!important}
            body .jp-meta :is(.jp-code,.jp-when,.jp-score,.jp-detail){display:flex!important;align-items:center;gap:5px!important;justify-content:flex-start!important}
            body .jp-meta :is(.jp-code,.jp-when,.jp-score,.jp-detail)>strong{flex:none;margin:0!important;padding:0!important}
            body .jp-meta :is(.jp-code,.jp-when)>.value{flex:0 1 auto!important;width:auto!important;margin:0!important;padding:0!important}
            .jp-meta .jp-when{flex-wrap:wrap}
            .jp-meta .jp-length{border-left:1px solid #ddd;padding-left:6px;white-space:nowrap}
            .jp-meta .jp-score :is(.score-stars,.stars,i,svg,[class*="icon-star"]){display:none!important}
            .jp-meta .jp-detail .value{min-width:0}
            .jp-meta .jp-tags{display:flex!important;align-items:flex-start!important;gap:5px;flex-wrap:wrap}
            .jp-meta .jp-tags>strong{flex:none;padding-top:2px}
            .jp-meta .jp-tags .value{display:flex;flex:1 1 120px;align-items:center;flex-wrap:wrap;gap:5px;min-width:0}
            .jp-meta .jp-detail a,.jp-meta .jp-score .value,.jp-meta .jp-tags a{display:inline-block!important;max-width:100%;padding:2px 6px!important;
                font-size:13px!important;line-height:1.55;border-radius:5px;background:#f1f3f6!important;
                white-space:normal;word-break:keep-all;overflow-wrap:anywhere;text-decoration:none!important}
            .jp-meta .jp-tags a:hover{background:#e3e8ef!important}
            .jp-meta{--jp-action-color:${GM_getValue('theme_enabled',1)&&GM_getValue('search_theme_color','')||'#3273dc'}}
            .jp-meta .jp-actions{display:flex!important;flex-wrap:wrap!important;gap:6px!important;width:100%!important;box-sizing:border-box}
            .jp-meta .jp-actions>.jp-act{flex:1 1 calc(50% - 3px)!important;min-width:0;margin:0!important;box-sizing:border-box}
            .jp-meta .jp-actions>.jp-act.jp-store{flex-basis:100%!important}
            .jp-meta .jp-wide-action{width:100%!important;box-sizing:border-box!important}
            body .sky-info-column .jp-choice:not(.jp-request):is(a,button,.button,[role=button]):not([hidden]):not(.is-hidden){
                display:flex!important;align-items:center;justify-content:center;gap:4px;
                box-sizing:border-box!important;height:32px!important;width:100%!important;min-width:0!important;
                padding:0 3px!important;border:0!important;border-radius:6px!important;margin:0!important;
                background:#f1f3f5!important;color:#374151!important;box-shadow:none!important;
                font:500 13px/1.2 system-ui,sans-serif!important;white-space:nowrap;
                transition:filter .15s
            }
            body .sky-info-column .jp-choice.jp-choice:not(.jp-request):is(.jp-picked,.is-active,.is-selected,.is-primary,.is-success,.active,[aria-pressed=true]):not([hidden]):not(.is-hidden){
                background:color-mix(in srgb,var(--jp-action-color) 15%,white)!important;
                color:color-mix(in srgb,var(--jp-action-color) 56%,#111)!important
            }
            .jp-meta .jp-choice:hover{filter:brightness(.95)}
            .jp-meta .jp-choice:focus-visible{outline:2px solid var(--jp-action-color);outline-offset:1px}
            body .jp-meta .jp-choice :is(.icon,i,svg){margin:0!important}
            body .jp-meta .jp-choice:is(.jp-want,.jp-seen) :is(.icon,i,svg){display:none!important}
            body .jp-meta .jp-choice:is(.jp-want,.jp-seen)::before{font:600 16px/1 system-ui;flex:none}
            .jp-meta .jp-choice.jp-want::before{content:"♡"}
            .jp-meta .jp-choice.jp-want:is(.jp-picked,.active,.is-active,.is-selected,[aria-pressed=true])::before{content:"♥"}
            .jp-meta .jp-choice.jp-seen::before{content:"✓"}
            body .jp-meta .jp-edit{position:absolute!important;right:6px;top:6px;display:grid!important;place-items:center;
                width:26px!important;height:26px!important;padding:0!important;margin:0!important;background:transparent!important;
                color:#697380!important;border:none!important;font-size:0!important;box-shadow:none!important;z-index:2}
            .jp-meta .jp-edit>*{display:none!important}
            body .jp-meta .jp-edit:before{content:"✎";font:20px/1 sans-serif}
            body .jp-meta .jp-edit:hover{background:#edf0f3!important}
            .jp-meta .jp-stats,.jp-meta .jp-stats *{font-size:12px!important;color:#727982!important}
            .jp-meta .jp-stats{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
            .jp-meta .jp-meta-empty{display:none!important}
            body .jp-meta .jp-action-row{border:0!important;padding:3px 10px!important}
            body .jp-meta .jp-action-row :is(.columns,.column,.buttons){margin:0!important;padding:0!important;width:100%!important}
            body .jp-meta .jp-action-row:has(.jp-request){padding-top:7px!important}
            body .jp-meta .jp-action-row .review-buttons{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px!important}
            body .jp-meta .jp-action-row .review-buttons>.jp-save{grid-column:1/-1}
            body .jp-meta .jp-opinion-group{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}
            body .jp-meta .jp-opinion-group>.jp-save{grid-column:1!important;grid-row:1}
            body .jp-meta .jp-opinion-group>.jp-opinion{grid-column:2;grid-row:1}
            html body .sky-info-column .jp-opinion-group>.jp-source.jp-choice:not([hidden]):not(.is-hidden),body .jp-meta .jp-opinion-group>.jp-source,body .jp-meta .jp-action-row:has(.jp-opinion) .review-title{display:none!important}
            body>.jp-editor{position:fixed!important;inset:0!important;z-index:2147483646!important}
            body .jp-editor,body .jp-editor .modal-background{background:transparent!important;backdrop-filter:none!important}
            body .jp-editor :is(.modal-card,.modal-content){width:min(490px,94vw)!important;max-height:88vh;border-radius:14px;background:white;box-shadow:0 8px 40px #18263d36;border:1px solid #ddd}
            body .jp-editor .modal-card-head{padding:14px 18px;background:#fafbfc}
            body .jp-editor textarea{height:116px!important;min-height:86px!important;border-radius:8px!important;margin:8px 0}
            .jp-editor .jp-editor-controls{display:flex;gap:8px;margin-bottom:12px}
            .jp-editor-controls button{cursor:pointer;border:none;border-radius:6px;background:#eef1f5;padding:7px 14px;color:#374151}
            .jp-editor-controls button[aria-pressed=true]{background:#fff0db;color:#9a5200}
            .jp-editor-controls .jp-erase{margin-left:auto;color:#b42338;background:#fff0f0}
            html body .sky-info-column .jp-meta .jp-opinion-group .jp-source.jp-source.jp-source{display:none!important}
            html body .jp-meta .jp-opinion-group button.jp-opinion.jp-choice:not([hidden]):not(.is-hidden){font-weight:400!important}
            .jp-opinion::before{content:"";width:15px;height:15px;background:currentColor;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='black' stroke-width='2' stroke-linejoin='round' d='M5 3h14q2 0 2 2v11q0 2-2 2h-9l-6 4v-4q-1 0-1-2V5q0-2 2-2ZM7 8h10M7 12h7'/%3E%3C/svg%3E") center/contain no-repeat}
            html body .jp-meta .jp-score .value{display:inline-flex!important;align-items:center;gap:0!important;text-indent:0!important;padding-inline:6px!important}
            html body .jp-meta .jp-score .value :is(.jp-score-number,span:has(.jp-score-number)){margin:0!important;padding:0!important;text-indent:0!important}
            html body .sky-info-column .jp-meta .panel-block.jp-action-row:has(.jp-opinion-group){padding-top:12px!important}
            body #modal-save-list,body #modal-save-list .modal-background{background:transparent!important;backdrop-filter:none!important}
            #modal-save-list :is(.modal-card,.modal-content){width:min(400px,94vw)!important;max-height:85vh;border:1px solid #dfe4ea;border-radius:14px!important;overflow:hidden;box-shadow:0 12px 44px #18294333;background:white}
            #modal-save-list :is(.modal-card-head,.modal-card-foot){padding:14px 18px;background:#f8fafc;gap:10px;flex-wrap:wrap}
            #modal-save-list .modal-card-body{padding:12px 16px;overflow:auto}
            #modal-save-list label:has(input[type=checkbox]){display:block;padding:9px;border-radius:7px;cursor:pointer;overflow-wrap:anywhere}
            #modal-save-list label:has(input:checked){background:#fff3dd;color:#925300}
            #modal-save-list label:hover{background:#edf2f7}
            #modal-save-list input[type=checkbox]{accent-color:#d97706;margin-right:6px}
            #modal-save-list .button{border-radius:7px}
            .jp-meta .jp-score-number{color:var(--jp-pink,#f08)!important}
            body .jp-editor .modal-card-body{padding:14px 18px}
            body .jp-editor .modal-card-title{font-size:17px;font-weight:600}
            body .jp-editor .modal-card-head .delete{border-radius:50%}
            body .jp-editor textarea{padding:12px;line-height:1.6;resize:vertical}
            body .jp-editor form [type=submit]{float:right;border-radius:7px;padding-inline:22px}
            body .jp-editor form .jp-rule{background:none!important;border:0!important;color:#59677b!important;font-size:12px!important;padding:0 8px 0 0!important}
            .jp-editor-controls{align-items:center;flex-wrap:wrap}
            .jp-editor-controls button{font:400 14px system-ui}
            body .jp-editor form .jp-editor-controls{position:relative;z-index:3;margin:0 0 10px!important}
            body .jp-editor form .jp-warning{position:absolute;right:0;top:calc(100% + 6px);width:min(260px,100%);box-sizing:border-box;padding:12px;background:#fff;border:1px solid #f2d6da;border-radius:10px;box-shadow:0 5px 18px #15213621;font-size:13px;line-height:1.55;color:#a02538}
            body .jp-editor .jp-warning footer{display:flex;justify-content:flex-end;gap:6px;margin-top:9px}
            body .jp-editor .jp-warning footer button.jp-erase{margin-left:0!important;background:#bd2940;color:white}
            body .jp-editor form .jp-rating-picker{margin:4px 0 10px!important;gap:5px}
            body .jp-editor form .jp-rating-picker button{width:30px;height:32px}
            body .jp-editor form :is(.field,.control,p,fieldset):has(.jp-rating-picker,.jp-rule,input[type=radio]){margin-block:0!important;padding-block:0!important;min-height:0!important}
            body .jp-editor form>br,body .jp-editor form :is(.field,.control,p):has(.jp-rating-picker,input[type=radio])>br{display:none!important}
            body .jp-editor form .jp-rule{height:auto!important;line-height:1.6!important;margin:0!important}
            body .jp-editor form textarea{margin:6px 0!important}
            @media(max-width:380px){body .jp-editor form .jp-editor-controls button{padding-inline:8px!important}}
            body .jp-editor .jp-editor-controls{display:flex!important;flex-flow:row wrap!important;gap:6px!important}
            body .jp-editor .jp-editor-controls button{width:auto!important;flex:0 0 auto!important;margin:0!important;height:32px!important;padding:0 13px!important}
            body .jp-editor .jp-editor-controls button.jp-erase{margin-left:auto!important}
            body .jp-editor form :is(input,button)[type=submit]{display:block!important;margin-left:auto!important;float:none!important}
            #reviews .jp-mine::before{content:"我的评论";display:block;color:#3273dc;font-size:12px;font-weight:600;margin-bottom:6px}
            body .sky-info-column .jp-meta .jp-action-row .jp-request,
            body .sky-info-column .jp-action-row .jp-wide-action:has(.jp-request){
                grid-column:1/-1!important;flex:1 0 100%!important;width:100%!important;max-width:none!important;min-width:0!important}
            body .jp-meta .jp-action-row .jp-request.jp-choice{
                display:flex!important;align-items:center;justify-content:center;grid-column:1/-1!important;
                height:32px!important;box-sizing:border-box;margin:0!important;padding:0 4px!important;
                border-radius:6px!important;gap:6px!important;white-space:nowrap}
            dialog.jp-correction{width:min(920px,94vw);max-height:90vh;padding:0;border:0;border-radius:14px;background:white;color:#253044;box-shadow:0 16px 60px #0004}
            .jp-correction::backdrop{background:#12182688}
            .jp-correction header{display:flex;align-items:center;justify-content:space-between;padding:10px 18px;border-bottom:1px solid #eee}
            .jp-correction button{border:none;border-radius:6px;background:#eef1f5;font-size:20px;width:32px;cursor:pointer}
            .jp-correction iframe{display:block;width:100%;height:74vh;border:0}
        `);
        const text=n=>n?.textContent.replace(/\s/g,'')||'';
        let revision=0;
        function updateOwn(saved,id,score){
            const list=document.getElementById('reviews');
            if(!list)return;
            const prior=list.jpOwnId || list.jpSeenId;
            if(prior && prior!==id && id!==undefined)(list.jpRetired??=new Set()).add(prior);
            list.jpOwnText=saved;
            list.jpOwnId=id;
            list.jpStars=score;
            list.dispatchEvent(new Event('jp-refresh-own'));
            list.scrollTop=0;
        }
        function readStars(root){
            return Number(root?.querySelector('input:is([type=hidden],:checked):is([name*=score],[name*=rating],[name*=star])')?.value)||0;
        }
        async function reloadOpinions(seq=revision,expected,modal){
            try{
                const res=await fetch(location.href,{cache:'no-store'});
                if(!res.ok)return;
                const doc=new DOMParser().parseFromString(await res.text(),'text/html');
                if(seq!==revision || !doc.querySelector('.video-meta-panel'))return;
                const edit=doc.querySelector('#modal-review-edit textarea');
                const saved=edit?.value.trim() || '';
                const status=doc.querySelector('.video-meta-panel .review-title');
                if(expected && (expected.deleted?status:(!edit || saved!==expected.body)))return;
                if(!edit && !expected?.deleted)return;
                const id=doc.querySelector('.review-buttons [data-method="delete"]')?.href.match(/\/reviews\/(\d+)/)?.[1];
                updateOwn(saved,expected?.deleted?'':id,readStars(edit?.form)||expected?.stars);
                syncReviewTotal(doc);
                if(expected && !expected.deleted){
                    // 保存成功后关闭发表窗口，并用站点返回的完整卡片替换预览。
                    modal?.classList.remove('is-active');
                    document.documentElement.classList.remove('is-clipped');
                    const list=document.getElementById('reviews');
                    const own=[...(doc.querySelector('#reviews')?.querySelectorAll('.review-item,.media,.review,.comment-item,[data-review-id]')||[])]
                        .find(c=>c.textContent.replace(/\s/g,'').includes(saved.replace(/\s/g,'')));
                    if(list && own && saved){
                        list.querySelector('.jp-own-preview')?.remove();
                        const card=document.importNode(own,true);
                        const first=list.querySelector('.jp-review');
                        if(first)first.before(card);else list.querySelector('article')?.prepend(card);
                        list.dispatchEvent(new Event('jp-refresh-own'));
                    }
                }
                const btn=panel.querySelector('.jp-opinion');
                if(btn && status){
                    const label=/想看/.test(text(status))?'已想看':'已看过';
                    const current=panel.querySelector('.review-title');if(current)current.dataset.jpSaved=label;
                    if(btn.textContent!==label)btn.textContent=label;
                }
            }catch(err){console.warn('[JavPlus] 短评刷新失败',err);}
        }
        function watchSave(node,modal){
            node.jpWatch?.abort();
            const controller=node.jpWatch=new AbortController();
            const seq=++revision;
            const deleted=node.matches('[data-method="delete"]');
            const expected={deleted,body:node.querySelector('textarea')?.value.trim()||'',stars:readStars(node)};
            const success=()=>{
                if(seq!==revision || controller.signal.aborted)return;
                controller.abort();
                const id=document.querySelector('.review-buttons [data-method="delete"]')?.href.match(/\/reviews\/(\d+)/)?.[1];
                updateOwn(expected.body,deleted?'':id,expected.stars);
                reloadOpinions(seq,expected,modal);
            };
            node.addEventListener('ajax:success',success,{signal:controller.signal});
            const jq=typeof unsafeWindow!=='undefined' ? unsafeWindow.jQuery : window.jQuery;
            if(jq)jq(node).one('ajax:success',success);
            const observer=new MutationObserver(()=>{
                if(!modal.classList.contains('is-active'))reloadOpinions(seq,expected,modal);
            });
            observer.observe(modal,{attributes:true,attributeFilter:['class']});
            controller.signal.addEventListener('abort',()=>{observer.disconnect();if(jq)jq(node).off('ajax:success',success);});
            for(const delay of [550,1800,4200])setTimeout(()=>{
                if(!controller.signal.aborted && seq===revision)reloadOpinions(seq,expected,modal);
            },delay);
            setTimeout(()=>controller.abort(),12000);
        }
        function openOpinion(source,remove,alternate){
            const modal=document.getElementById(source.dataset.target?.replace(/^#/,'') || '');
            if(!modal){source.click();return;}
            modal.classList.add('jp-editor');
            if(modal.parentElement!==document.body)document.body.append(modal);
            source.click();
            const form=modal.querySelector('textarea')?.form || modal.querySelector('form');
            if(!form)return;
            form.querySelector('.jp-editor-controls')?.remove();
            const title=modal.querySelector('.modal-card-title');
            if(title)title.textContent=remove?'编辑看法':'发表看法';
            form.jpBeforeSave?.abort();
            const controller=new AbortController();form.jpBeforeSave=controller;
            const bar=document.createElement('div');bar.className='jp-editor-controls';
            const add=(label,fn,parent=bar)=>{
                const b=document.createElement('button');
                b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b;
            };
            const setupRating=()=>{
                const prior=form.querySelector('.jp-rating-picker');
                if(prior){prior.repaint();return;}
                const fields=[...form.querySelectorAll('input:is([type=hidden],[type=radio]):is([name*=score],[name*=rating],[name*=star])')];
                const choices=fields.filter(f=>f.type==='radio' && /^[1-5]$/.test(f.value));
                const hidden=fields.find(f=>f.type==='hidden');
                const walker=document.createTreeWalker(form,NodeFilter.SHOW_TEXT);
                let hint;
                while(walker.nextNode()){
                    const n=walker.currentNode;
                    if(!n.parentElement.closest('textarea,button,script') && /[点點][选選]星星/.test(n.data)){hint=n;break;}
                }
                if(!hint)return;
                let title;
                let line=hint.parentElement;
                while(line.parentElement!==form && line.parentElement && /未选|未選|极好|極好/.test(line.parentElement.textContent) &&
                    !line.parentElement.querySelector('input,textarea,button,svg,i,img,label,.star') && line.parentElement.textContent.trim().length<45)line=line.parentElement;
                if(line!==form && !line.querySelector('input,textarea,button,svg,i,img,label,.star') && line.textContent.trim().length<45){
                    line.style.setProperty('display','none','important');
                    title=document.createElement('div');title.textContent='请选择评分：';line.before(title);
                }else hint.data='请选择评分：';
                const icons=[...form.querySelectorAll('[class*="icon-star"],[class*="star-"],[data-value="5"],[data-value="1"],.rating svg,.fa-star,.star,img[src*="star"],[data-score],.rating label,.stars label,label[for*="score"]')];
                const targets=choices.length===5?choices.map(f=>f.labels?.[0] || f):icons;
                if(!targets.length && hidden){
                    const wrap=hidden.closest('.rating,.stars,.rate,.star-rating,[data-rating]') || form.querySelector('.rating,.stars,.rate,.star-rating,[data-rating]');
                    if(wrap)targets.push(...wrap.children);
                }
                let group=targets[0]?.parentElement;
                while(group && group!==form && !targets.every(t=>group.contains(t)))group=group.parentElement;
                if(hidden && (!group || group===form || group.querySelector('textarea,.jp-editor-controls'))){
                    const compact=[...form.querySelectorAll('div,span,fieldset,ul,p')].filter(el=>
                        !el.querySelector('button,textarea') && (el.querySelectorAll('i,svg,img,label').length===5 ||
                        [...el.children].filter(n=>/star|rating/i.test(n.className)).length===5));
                    group=compact.at(-1) || group;
                }
                if(!group || group===form || group.querySelector('textarea,.jp-editor-controls') || (!hidden && choices.length!==5))return;
                const picker=document.createElement('div');picker.className='jp-rating-picker';
                picker.setAttribute('role','group');picker.setAttribute('aria-label','请选择评分');
                const selected=()=>Number(choices.find(f=>f.checked)?.value || hidden?.value || 0);
                const paint=(v=selected())=>[...picker.children].forEach((b,i)=>{
                    b.classList.toggle('jp-lit',i<v);
                    b.setAttribute('aria-pressed',String(i+1===selected()));
                });
                picker.repaint=()=>paint();
                for(let n=1;n<=5;n++){
                    const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+' 星');
                    b.onmouseenter=()=>paint(n);
                    b.onclick=()=>{
                        const radio=choices.find(f=>Number(f.value)===n);
                        if(radio){radio.click();if(hidden)hidden.value=String(n);}
                        else if(hidden){hidden.value=String(n);hidden.dispatchEvent(new Event('change',{bubbles:true}));}
                        paint();
                    };
                    picker.append(b);
                }
                picker.onmouseleave=()=>paint();
                if(title && group.contains(title))group.before(title);
                else if(!title && group.contains(hint)){
                    title=document.createElement('div');title.textContent='请选择评分：';group.before(title);
                }
                group.before(picker);
                group.style.setProperty('display','none','important');
                paint();
            };
            requestAnimationFrame(setupRating);
            const radios=[...form.querySelectorAll('input[type=radio]')];
            const modes=['想看','看过'].map((label,i)=>radios.find(r=>
                (i?/^看[过過]$/:/^想看$/).test(text(r.labels?.[0]))));
            const modeButtons=[];
            let wantMode=!!modes[0]?.checked;
            const select=want=>{
                wantMode=want;
                modeButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(want===(i===0))));
            };
            for(const [i,label] of ['想看','看过'].entries()){
                const radio=modes[i];
                if(radio){
                    radio.hidden=true;
                    radio.style.setProperty('display','none','important');
                    radio.labels[0].style.setProperty('display','none','important');
                }
                modeButtons.push(add(label,()=>{radio?.click();select(!i);}));
            }
            select(wantMode);
            for(const n of form.querySelectorAll('a,.button'))if(/短[评評][规規][则則]|查看[账帳戶户]+[状狀][态態]/.test(text(n)))n.classList.add('jp-rule');
            if(remove){
                const del=add('删除看法',()=>{
                    if(bar.querySelector('.jp-warning')){dismiss();return;}
                    const msg=document.createElement('div');msg.className='jp-warning';
                    msg.setAttribute('role','alertdialog');msg.setAttribute('aria-label','确认删除看法');
                    msg.textContent='删除后，标记、评分和短评将一并移除。';
                    const actions=document.createElement('footer');
                    msg.append(actions);bar.append(msg);del.setAttribute('aria-expanded','true');
                    add('取消',()=>{dismiss();del.focus();},actions).focus();
                    add('确认删除',()=>{
                        remove.removeAttribute('data-confirm');remove.removeAttribute('data-turbo-confirm');
                        watchSave(remove,modal);remove.click();
                        modal.querySelector('.modal-card-head .delete,.modal-close,.modal-background')?.click();
                    },actions).className='jp-erase';
                });del.className='jp-erase';
                const dismiss=()=>{
                    bar.querySelector('.jp-warning')?.remove();
                    del.setAttribute('aria-expanded','false');
                };
                dismiss();
                const opts={capture:true,signal:controller.signal};
                modal.addEventListener('pointerdown',e=>{
                    if(!del.contains(e.target) && !e.target.closest('.jp-warning'))dismiss();
                },opts);
                modal.addEventListener('keydown',e=>{
                    if(e.key==='Escape' && bar.querySelector('.jp-warning')){
                        e.stopPropagation();e.preventDefault();dismiss();del.focus();
                    }
                },opts);
            }
            form.prepend(bar);
            form.addEventListener('click',e=>{
                const save=e.target.closest('button,input,.button');
                if(save && /^(保存|儲存|Save)$/i.test(save.value || text(save)))watchSave(form,modal);
            },{capture:true,signal:controller.signal});
            form.addEventListener('submit',ev=>{
                if(wantMode && !modes[0] && alternate){
                    if(!alternate.isConnected){ev.preventDefault();ev.stopImmediatePropagation();return;}
                    const hidden=form.querySelector('input[type=hidden][name$="[watched]"]');
                    if(hidden){const prior=hidden.value;hidden.value='false';setTimeout(()=>hidden.value=prior,0);}
                    else{
                        ev.preventDefault();ev.stopImmediatePropagation();
                        const draft=form.querySelector('textarea')?.value || '';
                        const score=form.querySelector('input:is([type=hidden],:checked):is([name*=score],[name*=rating],[name*=star])')?.value;
                        const wait=new MutationObserver(()=>{
                            const edit=panel.querySelector('[data-target="modal-review-edit"]');
                            if(!edit)return;
                            wait.disconnect();
                            const target=document.querySelector('#modal-review-edit textarea');
                            if(!draft && !score){reloadOpinions();return;}
                            if(!target){edit.click();return;}
                            const dest=target.form;
                            if(!dest || !dest.action.includes('/reviews/') || (target.value.trim() && target.value!==draft)){
                                edit.click();return;
                            }
                            target.value=draft;
                            const rating=dest.querySelector('input[type=hidden]:is([name*=score],[name*=rating],[name*=star])') ||
                                [...dest.querySelectorAll('input[type=radio]')].find(n=>/score|rating|star/.test(n.name)&&n.value===score);
                            if(score && rating){if(rating.type==='radio')rating.checked=true;else rating.value=score;}
                            if(score && !rating){edit.click();return;}
                            watchSave(dest,modal);dest.requestSubmit();
                        });
                        wait.observe(panel,{childList:true,subtree:true});
                        setTimeout(()=>wait.disconnect(),12000);
                        alternate.click();
                        modal.querySelector('.modal-card-head .delete,.modal-close,.modal-background')?.click();
                        return;
                    }
                }
                watchSave(form,modal);
            },{capture:true,signal:controller.signal});
        }
        function correction(url){
            const dialog=document.createElement('dialog');
            dialog.className='jp-correction';
            dialog.setAttribute('aria-label','订正影片信息');
            dialog.innerHTML='<header><strong>订正影片信息</strong><button type="button" aria-label="关闭">×</button></header>';
            const frame=document.createElement('iframe');
            frame.name='jp-correction-frame';
            frame.title='影片订正表单';
            frame.onload=()=>{
                const doc=frame.contentDocument;
                if(!doc)return;
                doc.addEventListener('keydown',e=>{if(e.key==='Escape')dialog.close();});
                const form=[...doc.forms].find(f=>f.querySelector('textarea') && f.querySelectorAll('input').length>=3);
                if(!form)return;
                const style=doc.createElement('style');
                style.textContent='html,body{padding-top:0!important;background:white!important}.main-nav,footer,#search-bar-container{display:none!important} form{padding:12px} input,textarea,select,.select2-selection{border-radius:6px!important} textarea{min-height:90px!important}';
                doc.head.append(style);
                for(let n=form;n && n!==doc.body;n=n.parentElement){
                    for(const sib of n.parentElement.children){
                        if(sib===n || sib.matches("script,style,.notification,.message,.alert,.modal,[role=alert]") || sib.querySelector(".notification,.message,.alert,[role=alert]"))continue;
                        if(sib.querySelector("img,.video-meta-panel") || sib.matches("h1,h2,.title"))sib.style.display='none';
                    }
                }
                frame.contentWindow.scrollTo(0,0);
            };
            frame.src=url;
            dialog.append(frame);
            dialog.querySelector('button').onclick=()=>dialog.close();
            dialog.onclose=()=>dialog.remove();
            document.body.append(dialog);
            dialog.showModal();
        }
        panel.addEventListener('click',e=>{
            const edit=e.target.closest('.jp-edit');
            if(edit){
                const link=edit.closest('a[href]') || edit.querySelector('a[href]');
                if(link && link.origin===location.origin && link.pathname!==location.pathname){
                    e.preventDefault();e.stopImmediatePropagation();correction(link.href);
                }
                return;
            }
        },true);
        const mark=()=>{
            const rows=[...panel.querySelectorAll('.panel-block')];
            const row=re=>rows.find(el=>re.test(text(el.querySelector('strong')) || text(el)));
            const code=row(/^(番[号號]|識別碼|识别码|品番|ID[:：])/i)
                || panel.querySelector('.panel-block .copy-to-clipboard')?.closest('.panel-block');
            code?.classList.add('jp-code');
            const date=row(/^(日期|發行日期|发行日期)/),duration=row(/^(時長|时长|片長|片长)/);
            if(date && duration && date!==duration && !date.querySelector('.jp-length')){
                const m=text(duration).match(/(\d+)(?:分鐘|分钟|分)/);
                if(m && !duration.querySelector('a,button,input')){
                    const length=document.createElement('span');
                    length.className='jp-length';
                    length.textContent=m[1]+'分钟';
                    date.classList.add('jp-when');
                    date.append(length);
                    duration.classList.add('jp-meta-empty');
                }
            }
            const score=row(/^(评分|評分)/);
            if(score){
                const summary=text(score).match(/([0-9]+(?:\.[0-9]+)?)分[,，]由([\d,]+)人[評评][价價]/);
                score.classList.add('jp-score');
                const heading=score.querySelector('strong');
                if(heading && !score.querySelector('.value') && heading.parentElement===score){
                    const value=document.createElement('span');value.className='value';
                    while(heading.nextSibling)value.append(heading.nextSibling);
                    score.append(value);
                }
                const walker=document.createTreeWalker(score,NodeFilter.SHOW_TEXT);
                while(walker.nextNode()){
                    const node=walker.currentNode;
                    const next=node.data.replace(/分\s*[,，]\s*由\s*([\d,]+)\s*人[評评][价價]/g,'分（$1人）');
                    if(next!==node.data) node.data=next;
                }
                if(summary && /分[,，]由/.test(text(score))){
                    walker.currentNode=score;
                    while(walker.nextNode()){
                        const n=walker.currentNode;
                        const value=n.data.replace(/[,，]\s*由\s*/, '（').replace(/人[評评][价價]/,'人）');
                        if(value!==n.data)n.data=value;
                    }
                }
            }
            for(const r of rows){
                if(/^(類別|类别|演員|演员)/.test(text(r.querySelector('strong')) || text(r))){
                    r.classList.add('jp-tags');
                    for(const n of (r.querySelector('.value')||r).childNodes)
                        if(n.nodeType===3 && /^[\s、，,]+$/.test(n.data) && n.data.trim()) n.data='';
                }
                if(/[\d,]+人想看/.test(text(r)) && /人看[过過]/.test(text(r))) r.classList.add('jp-stats');
            }
            const value=score?.querySelector('.value');
            if(value && !value.querySelector('.jp-score-number')){
                const walker=document.createTreeWalker(value,NodeFilter.SHOW_TEXT);
                while(walker.nextNode()){
                    const n=walker.currentNode,m=n.data.match(/\d+(?:\.\d+)?\s*分?/);
                    if(!m || n.parentElement.closest('.score-stars,.stars'))continue;
                    const part=n.splitText(m.index);part.splitText(m[0].length);
                    const pink=document.createElement('span');pink.className='jp-score-number';
                    part.before(pink);pink.append(part);break;
                }
            }
            const actress=panel.querySelector('.jp-tags a.female,.jp-tags a:has(.female),.jp-tags a[style*="ff0080"]');
            if(actress && value)value.style.setProperty('--jp-pink',getComputedStyle(actress).color);
            const controls=[...panel.querySelectorAll('a,button,.button,[role=button]')].filter(n=>!n.closest('.modal,.jp-editor-controls'));
            const find=re=>controls.find(el=>!el.classList.contains('jp-opinion') && re.test(text(el)));
            for(const r of rows){
                if(/^(导演|導演|片商|系列)/.test(text(r.querySelector('strong'))))r.classList.add('jp-detail');
            }
            const title=panel.querySelector('.review-title');
            const actions=title?.closest('.panel-block')?.querySelector('.review-buttons');
            const remove=actions?.querySelector('[data-method="delete"]');
            const editReview=actions?.querySelector('[data-target="modal-review-edit"]') ||
                actions?.querySelector('.modal-button:not(#save-list-button)');
            const want=find(/^(?:已|取消)?想看$/),seen=find(/^(?:已|取消)?看[过過]$/);
            const save=find(/^(?:已)?(?:存入|加入)清[單单]$/);
            const request=find(/^(?:已|取消)?想看破解(?:版)?(?:[（(]?[\d,，]+[）)]?)?$/);
            for(const [el,kind] of [[want,'want'],[seen,'seen'],[save,'save'],[request,'request']]){
                if(!el)continue;
                el.classList.add('jp-choice','jp-'+kind);
                el.classList.toggle('jp-picked',/^(已|取消)/.test(text(el)));
                if(el===save||el===request){
                    const block=el.closest('.panel-block');
                    if(block)block.classList.add('jp-action-row');
                    for(let p=el.parentElement;p&&p!==panel&&p!==block;p=p.parentElement){
                        if(p.contains(want)||p.contains(seen))break;
                        p.classList.add('jp-wide-action');
                    }
                }
            }
            const source=editReview || seen;
            if(save && source && (editReview || want)){
                const group=save.parentElement;
                if(group.contains(source)){
                    group.classList.add('jp-opinion-group');
                    for(const item of [want,seen,editReview,remove])if(item && group.contains(item)){
                        item.classList.add('jp-source');
                        item.style.setProperty('display','none','important');
                    }
                    let btn=group.querySelector('.jp-opinion');
                    if(!btn){
                        btn=document.createElement('button');btn.type='button';
                        btn.className='jp-choice jp-opinion';group.prepend(btn);
                    }
                    const label=editReview?(title.dataset.jpSaved || (/想看/.test(text(title))?'已想看':'已看过')):'发表看法';
                    if(btn.textContent!==label)btn.textContent=label;
                    btn.classList.toggle('jp-picked',!!editReview);
                    btn.onclick=()=>openOpinion(source,remove,editReview?null:want);
                }
            }
            // 原站也把影片订正放进 review-buttons。按名称区分短评修改，优先复用番号旁的入口。
            const corrections=controls.filter(el=>el.classList.contains('jp-edit') ||
                /^(訂正|订正)$/.test(text(el) || el.getAttribute('aria-label') || el.title));
            const edit=code?.querySelector('.jp-edit') || corrections[0];
            if(code && edit){
                for(const other of corrections){
                    if(other===edit || other.contains(edit) || edit.contains(other))continue;
                    const block=other.closest('.panel-block');
                    other.remove();
                    if(block && block!==code && !text(block) && !block.querySelector('a,button,input,select'))
                        block.classList.add('jp-meta-empty');
                }
            }
            if(edit){
                if(!edit.classList.contains('jp-edit')){
                    edit.title='订正';edit.setAttribute('aria-label','订正');edit.classList.add('jp-edit');
                }
                // 原操作行可能还包含其他按钮。只移动订正，保留同排其他操作。
                if(code && !edit.contains(code)){
                    const old=edit.closest('.panel-block');
                    const copy=code.querySelector('.copy-to-clipboard,[data-clipboard-text],[title="复制番号"],[title="複製番號"]');
                    if(copy && !copy.contains(edit)){
                        let tools=copy.closest('.jp-code-tools');
                        if(!tools){
                            tools=document.createElement('span');
                            tools.className='jp-code-tools';
                            copy.classList.add('jp-code-copy');
                            copy.before(tools);
                            tools.append(copy);
                        }
                        if(edit.parentElement!==tools)tools.append(edit);
                    }else if(edit.parentElement!==code)code.append(edit);
                    if(old && old!==code && old!==edit && /^(下[载載])?$/.test(text(old))
                       && !old.querySelector('a:not(.jp-info-download),button:not(.jp-info-download),input,select')){
                        old.classList.add('jp-meta-empty');
                    }
                }
            }
        };
        mark();
        new MutationObserver(mark).observe(panel,{childList:true,subtree:true,characterData:true});
    }
    function jpDownloadControl(el){
        const name=(el.textContent.trim() || el.getAttribute('aria-label') || el.title || '').replace(/\s/g,'');
        return /^(?:下载|下載|download)$/i.test(name) && !el.matches('.nong-offline-download,[data-clipboard-text],.copy-to-clipboard');
    }
    function jpHideDownloads(root){
        for(const el of root.querySelectorAll('a,button,.button,[role=button]')){
            if(jpDownloadControl(el) && el.style.display!=='none') el.style.setProperty('display','none','important');
        }
    }
    if(jpDB && /^\/v\//.test(location.pathname)){
        // 同一个按钮重复复制时，从最后一次成功写入起重新计时。
        const feedback=new WeakMap();
        function copied(btn){
            let state=feedback.get(btn);
            if(!state){
                state={nodes:[...btn.childNodes]};
                feedback.set(btn,state);
                btn.replaceChildren('已复制');
            }
            clearTimeout(state.timer);
            state.timer=setTimeout(()=>{
                btn.replaceChildren(...state.nodes);
                feedback.delete(btn);
            },2000);
        }
        function compactReviewCopy(btn){
            if(!btn.closest('#reviews') || btn.dataset.jpCompactCopy==='56')return;
            for(const prop of ['width','min-width','max-width']){
                btn.style.setProperty(prop,'56px','important');
            }
            btn.style.setProperty('flex','none','important');
            btn.dataset.jpCompactCopy='56';
        }
        function prepareControls(root){
            jpHideDownloads(root);
            for(const btn of root.querySelectorAll('a,button,.button,[role=button]')){
                if(!/^(复制|複製|copy)$/i.test(btn.textContent.trim())) continue;
                btn.classList.add('jp-copy-inline');
                compactReviewCopy(btn);
                btn.removeAttribute('data-tooltip');
                btn.removeAttribute('title');
            }
        }
        document.addEventListener('click',event=>{
            const btn=event.target.closest?.('.jp-copy-inline,.jp-mag-copy');
            if(!btn || !btn.closest('#magnets,#reviews,#magnets-content')) return;
            const item=btn.closest('.sky-magnet-item,.jp-review,.review-item,.item');
            const link=item?.querySelector('a.nong-offline-download,a[href^="magnet:" i],a[href^="ed2k:" i]');
            let value=btn.dataset.clipboardText || btn.dataset.jpCopy;
            if(!value && btn.closest('#magnets,#magnets-content')) value=link?.getAttribute('href');
            if(!value && item?.querySelectorAll('.jp-full-link').length===1){
                const full=item.querySelector('.jp-full-link');
                value=full.title || full.getAttribute('href');
            }
            if(!value){
                // 无明文数据的原生控件只在复制事件成功处理后反馈。
                const onCopy=e=>queueMicrotask(()=>{if(e.defaultPrevented) copied(btn)});
                document.addEventListener('copy',onCopy,true);
                setTimeout(()=>document.removeEventListener('copy',onCopy,true),0);
                return;
            }
            try{
                GM_setClipboard(value);
                event.preventDefault();
                event.stopImmediatePropagation();
                copied(btn);
            }catch{} // 写入不可用时保留原生行为
        },true);
        GM_addStyle(`
            body :is(#reviews,#magnets,#magnets-content) :is(.jp-copy-inline,.jp-mag-copy)::before{
                content:none!important;display:none!important
            }
            body #reviews{--jp-mag:${GM_getValue('theme_enabled',1) && GM_getValue('search_theme_color','') || '#3273dc'}}
            html body #reviews :is(a,button,.button,[role=button]).jp-copy-inline{
                display:inline-flex!important;align-items:center;justify-content:center;vertical-align:middle;
                width:56px!important;min-width:56px!important;max-width:56px!important;flex:none!important;margin:0 0 0 6px!important;padding:0!important;
                white-space:nowrap!important;line-height:1!important;letter-spacing:0;
                font-family:inherit!important;font-size:12px!important
            }
            html body #reviews :is(a,button,.button,[role=button]).jp-copy-inline,
            body #magnets .jp-mag-actions>.jp-mag-copy.jp-copy-inline{
                box-sizing:border-box!important;height:29px!important;min-height:0!important;
                border:0!important;border-radius:5px!important;box-shadow:none!important;
                font-weight:600!important;text-decoration:none!important;cursor:pointer;
                background:color-mix(in srgb,var(--jp-mag) 15%,white)!important;
                color:color-mix(in srgb,var(--jp-mag) 58%,#111)!important
            }
            body #reviews .jp-copy-inline>*,body #magnets .jp-mag-actions>.jp-mag-copy>*{color:inherit!important}
            body #reviews .jp-copy-inline:hover,body #magnets .jp-mag-actions>.jp-mag-copy:hover{filter:brightness(.95)}
            body :is(.sky-info-column,.video-meta-panel) :is(a,button).jp-info-download{display:none!important}
        `);
        const attach=()=>{
            for(const info of document.querySelectorAll('.video-meta-panel,.video-detail,.sky-info-column')){
                const hideInfo=()=>{
                    for(const el of info.querySelectorAll('a,button,.button,[role=button]')){
                        if(!el.closest('#reviews,#magnets,#lists') && jpDownloadControl(el)){
                            el.classList.add('jp-info-download');
                            el.style.setProperty('display','none','important');
                        }
                    }
                };
                hideInfo();
                new MutationObserver(hideInfo).observe(info,{childList:true,subtree:true});
            }
            for(const panel of document.querySelectorAll('#magnets,#reviews')){
                prepareControls(panel);
                new MutationObserver(()=>prepareControls(panel)).observe(panel,{childList:true,subtree:true,characterData:true});
            }
        };
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',attach,{once:true});
        else attach();
    }
    // 仅包装 BTIH 文本，不改链接地址或复制内容。
    function jpHighlightHashes(body){
        const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
        const nodes=[];
        while(walker.nextNode()) nodes.push(walker.currentNode);
        for(const node of nodes){
            if(node.parentElement.closest('button,.jp-btih,textarea,script,style')) continue;
            const frag=document.createDocumentFragment();
            let pos=0;
            for(const match of node.data.matchAll(/urn:btih:([0-9a-f]{40}|[a-z2-7]{32})(?![a-z0-9])/gi)){
                const start=match.index+9;
                const mark=document.createElement('span');
                mark.className='jp-btih';
                mark.textContent=match[1];
                frag.append(node.data.slice(pos,start),mark);
                pos=start+match[1].length;
            }
            if(pos){frag.append(node.data.slice(pos));node.replaceWith(frag)}
        }
    }
    function syncReviewTotal(doc){
        const find=root=>[...root.querySelectorAll('.tabs a,[data-tab="reviews"],.tabs li')]
            .find(el=>/^短[評评]\s*[（(]\s*[\d,]+/.test(el.textContent.trim()));
        const count=find(doc)?.textContent.match(/[\d,]+/)?.[0],tab=find(document);
        if(!count || !tab)return;
        const walker=document.createTreeWalker(tab,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
            const node=walker.currentNode;
            if(!/\d/.test(node.data))continue;
            node.data=node.data.replace(/[\d,]+/,count);
            break;
        }
    }
    // 本人短评可能在后续分页。自动定位与手动滚动共用请求和分页游标。
    function jpReviewPager(rev){
        if(rev.jpPager)return rev.jpPager;
        let loading=false,scheduled=false;
        const attempted=new Set();
        const schedule=()=>{
            if(scheduled)return;
            scheduled=true;
            requestAnimationFrame(()=>{scheduled=false;load(true);});
        };
        async function load(auto=false){
            if(loading || !rev.isConnected || !rev.clientHeight)return;
            const btn=rev.querySelector('a.pagination-next[href]');
            const preview=rev.querySelector('.jp-own-preview');
            const url=btn?.href;
            if(!url || new URL(url).origin!==location.origin)return;
            const seek=preview && !attempted.has(url) && attempted.size<8;
            if(!seek && (auto===true || rev.scrollTop+rev.clientHeight<rev.scrollHeight-300))return;
            if(seek)attempted.add(url);
            loading=true;
            const delayed=seek && rev.jpOwnText===undefined;
            if(delayed)rev.classList.add('jp-seeking');
            const timer=setTimeout(()=>rev.classList.remove('jp-seeking'),1500);
            try{
                const res=await fetch(url,{headers:{'X-Requested-With':'XMLHttpRequest'},signal:AbortSignal.timeout(10000)});
                if(!res.ok)return;
                const doc=new DOMParser().parseFromString(await res.text(),'text/html');
                if(!rev.contains(btn) || btn.href!==url)return;
                const src=doc.querySelector('#reviews') || doc.body;
                const dest=rev.querySelector('article'),art=src.querySelector('article');
                const anchor=btn.closest('nav') || btn;
                const nodes=[...(art && dest?art:src).children].filter(e=>!e.matches('script,nav,.pagination,a.pagination-next') && !e.querySelector('a.pagination-next'));
                if(!nodes.length || (!art && !src.querySelector('.review-item,.media,.review,.comment-item,[data-review-id]')))return;
                const fragment=document.createDocumentFragment();
                nodes.forEach(e=>fragment.append(document.importNode(e,true)));
                if(art && dest)dest.append(fragment);else anchor.before(fragment);
                const next=src.querySelector('a.pagination-next[href]');
                const href=next && new URL(next.getAttribute('href'),res.url || url).href;
                if(href && href!==url)btn.href=href;else anchor.remove();
                rev.dispatchEvent(new Event('jp-refresh-own'));
            }catch(err){console.warn('[JavPlus] 短评分页加载失败',err);}
            finally{
                clearTimeout(timer);
                rev.classList.remove('jp-seeking');
                loading=false;
            }
        }
        new MutationObserver(schedule).observe(rev,{subtree:true,childList:true});
        new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))schedule();}).observe(rev);
        schedule();
        return rev.jpPager=load;
    }
    function jpSetupReviews(panel) {
        if(panel.dataset.jpReviews) return;
        panel.dataset.jpReviews='1';
        panel.style.setProperty('--jp-accent',GM_getValue('theme_enabled',1) && GM_getValue('search_theme_color','') || '#3273dc');
        GM_addStyle(`
            #reviews {scrollbar-width:thin;scrollbar-color:#b9bec6 transparent}
            #reviews::-webkit-scrollbar{width:5px}
            #reviews::-webkit-scrollbar-thumb{background:#b9bec6;border-radius:5px}
            #reviews .jp-review{box-sizing:border-box;display:flow-root!important;background:white!important;border:1px solid #e6e8eb!important;
                padding:12px!important;margin:0 0 8px!important;border-radius:8px!important;box-shadow:none!important;
                color:#434952;font-size:13px;overflow-wrap:anywhere}
            #reviews .jp-review :is(.user,.username,.author,.name){font-size:13px!important;font-weight:600}
            #reviews .jp-review :is(time,.date,.time,.created-at,.has-text-grey-light){font-size:12px!important;color:#737b86!important}
            #reviews .jp-review :is(.stars,.score,.rating,.icon-star){font-size:12px!important}
            #reviews .jp-review .jp-body{clear:both;white-space:normal;overflow-wrap:anywhere;font-size:14px!important;line-height:1.6!important;
                margin:6px 0 0!important;color:#303640!important}
            #reviews .jp-body.jp-fold{max-height:8em!important;overflow:hidden!important}
            #reviews .jp-review .jp-more{display:block;margin-top:5px;border:0;padding:0;background:none;color:#34689c;cursor:pointer;font:inherit}
            #reviews .jp-more[hidden]{display:none!important}
            body #reviews .jp-review :is(a,button,.button).jp-action{
                display:inline-flex!important;align-items:center;justify-content:center;gap:4px;vertical-align:middle;
                min-width:26px!important;height:26px!important;padding:0 5px!important;border:0!important;
                background:transparent!important;box-shadow:none!important;color:#68717e!important;font-size:0!important;
                line-height:1!important;cursor:pointer}
            #reviews .jp-action>*{display:none!important}
            #reviews .jp-action::before{content:"";width:16px;height:16px;background:currentColor;mask:var(--jp-icon) center/contain no-repeat;pointer-events:none}
            #reviews .jp-action::after{content:attr(data-jp-count);font:600 12px/1 system-ui;color:inherit;pointer-events:none}
            /* 原站加载动画与赞数共用 ::after，保持图标和数字原位。 */
            body #reviews .jp-action.jp-like,
            body #reviews .jp-action.jp-like::before,
            body #reviews .jp-action.jp-like::after{
                animation:none!important;transform:none!important;rotate:none!important;
            }
            body #reviews .jp-action.jp-like::after{
                content:attr(data-jp-count)!important;position:static!important;display:block!important;
                border:0!important;border-radius:0!important;margin:0!important;padding:0!important;
                width:auto!important;height:auto!important;background:none!important;box-shadow:none!important;
                font:600 12px/1 system-ui!important;font-variant-numeric:tabular-nums!important;color:inherit!important;
            }
            body #reviews .jp-review .jp-action.jp-like{
                opacity:1!important;filter:none!important;transition:color .15s!important;
            }
            body #reviews .jp-review .jp-action.jp-like:hover{color:var(--jp-accent)!important}
            body #reviews .jp-review .jp-action.jp-like:is(.active,.is-active,.liked,.is-liked,.voted,.is-voted,.is-selected,[aria-pressed=true],.jp-confirmed,:is([disabled],.disabled,.is-disabled,[aria-disabled=true]):not(.is-loading,[aria-busy=true],[aria-pressed=false])){
                color:var(--jp-accent)!important;--jp-icon:var(--jp-liked-icon)!important;
            }
            body #reviews .jp-review .jp-action.jp-like::after{color:color-mix(in srgb,currentColor 80%,#252525)!important}

            body #reviews .jp-review .jp-action.jp-report:hover{color:#cb3747!important}
            #reviews .jp-review .jp-url{display:inline-flex!important;align-items:center;max-width:100%;gap:8px;vertical-align:middle;
                margin:3px 4px 3px 0;padding:4px 8px;border-radius:5px;background:#f1f4f7!important;color:#365978!important;font-size:13px!important}
            #reviews .jp-body .jp-full-link,#reviews .jp-body .jp-full-link a{
                display:inline!important;white-space:normal!important;overflow-wrap:anywhere!important;
                word-break:break-all!important;user-select:text;max-width:100%;font:13px/1.6 ui-monospace,monospace;
                color:#365978!important;text-decoration:none!important;
            }
            #reviews .jp-body .jp-btih{color:color-mix(in srgb,var(--jp-accent) 60%,#151515)!important;
                background:color-mix(in srgb,var(--jp-accent) 14%,white);font-weight:600;
                font-family:ui-monospace,Consolas,monospace;overflow-wrap:anywhere;user-select:text}
            #reviews .jp-url button{background:none;border:0;padding:0;cursor:pointer;font:inherit;color:inherit}
        `);
        const icon=(path,fill="none")=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="black" stroke-width="2" stroke-linejoin="round" fill="'+fill+'"><path d="'+path+'"/></svg>')+'")';
        const thumb='M3 10h4v11H3z M7 11l6-9q4 0 1 7h6q2 0 1 4l-2 7H7z';
        const like=icon(thumb);
        panel.style.setProperty('--jp-liked-icon',icon(thumb,'black'));
        // 用站点返回的赞数确认操作，点击本身不改计数。
        // 按影片及短评记录已确认的点赞，按钮被替换后仍能匹配。
        const pendingLikes=new Map(),likeKeys=new WeakMap();
        const member=document.querySelector('.navbar-end a[href*="/users/"],.navbar-end .has-dropdown:last-child .navbar-link');
        const fingerprint=value=>{
            let h=2166136261;
            for(const ch of value) h=Math.imul(h^ch.codePointAt(0),16777619);
            return (h>>>0).toString(36);
        };
        const scope='jp.review.likes.'+fingerprint(member?.getAttribute('href')?.match(/\/users\/[^?#]+/)?.[0] || member?.textContent.trim() || 'local');
        let saved;
        try{saved=new Set(JSON.parse(localStorage.getItem(scope)||'[]'))}catch{saved=new Set()}
        function keyFor(el){
            if(likeKeys.has(el)) return likeKeys.get(el);
            const card=el.closest('.jp-review,.review-item,.review,.comment-item,.media,[id^=review_],[data-review-id]');
            const url=el.getAttribute('href')||el.dataset.url||'';
            let id=el.dataset.reviewId || card?.dataset.reviewId || url.match(/\/reviews?\/([\w-]+)/)?.[1] ||
                card?.id?.match(/^review[_-](.+)$/)?.[1] || el.dataset.id;
            if(!id && card){
                const body=card.querySelector('.jp-body,.review-content,.comment-content,.content,.text,p');
                if(body?.textContent.trim()){
                    const author=card.querySelector('.username,.author,.user,.name')?.textContent || card.textContent.match(/\S{1,4}\*{2,}\S{1,3}/)?.[0] || '';
                    const date=card.textContent.match(/\d{4}-\d\d-\d\d/)?.[0] || '';
                    id='text-'+fingerprint(author+date+body.textContent.trim());
                }
            }
            if(!id) return null;
            const key=location.pathname+'|'+id;
            likeKeys.set(el,key);
            return key;
        }
        function syncLike(el){
            const key=keyFor(el);
            if(!key || el.matches('.is-loading,[aria-busy=true]')) return;
            const prev=pendingLikes.get(key);
            const count=Number((el.dataset.jpCount||'0').replace(/,/g,''));
            const delta=prev && Date.now()-prev.time<15000 ? count-prev.count : 0;
            const native=el.matches('.active,.is-active,.liked,.is-liked,.voted,.is-voted,.is-selected,[aria-pressed=true],[data-liked=true],[data-voted=true]') ||
                /^已(点赞|點讚|赞|讚)/.test(el.textContent.trim());
            let liked=saved.has(key);
            if(native || delta>0 || (prev && Date.now()-prev.time<15000 && !prev.disabled && el.matches('[disabled],.is-disabled,.disabled,[aria-disabled=true]'))) liked=true;
            else if(delta<0 && el.dataset.jpCount) liked=false;
            if(delta || native) pendingLikes.delete(key);
            if(liked!==saved.has(key)){
                if(liked) saved.add(key); else saved.delete(key);
                if(saved.size>2000) saved.delete(saved.values().next().value);
                try{localStorage.setItem(scope,JSON.stringify([...saved]))}catch{}
            }
            el.classList.toggle('jp-confirmed',liked);
        }
        panel.addEventListener('click',event=>{
            const el=event.target.closest('.jp-like');
            const key=el && keyFor(el);
            if(key) pendingLikes.set(key,{count:Number((el.dataset.jpCount||'0').replace(/,/g,'')),time:Date.now(),
                disabled:el.matches('[disabled],.is-disabled,.disabled,[aria-disabled=true]')});
        },true);
        const flag=icon('M5 22V3h9l1 2h6l-3 5 3 5h-8l-1-2H5');
        function action(el,kind){
            const count=kind==='like' ? el.textContent.match(/[0-9][0-9,.]*/)?.[0] ||
                (el.matches('.is-loading,[aria-busy=true]') ? el.dataset.jpCount || '' : '') : '';
            if(el.classList.contains('jp-'+kind) && el.dataset.jpCount===count) return;
            el.classList.add('jp-action','jp-'+kind);
            el.dataset.jpCount=count;
            el.title=kind==='like'?'点赞':'检举';
            el.setAttribute('aria-label',el.title+' '+count);
            el.style.setProperty('--jp-icon',kind==='like'?like:flag);
        }
        const urls=/(?:magnet:\?xt=urn:btih:|ed2k:\/\/\|file\||https?:\/\/)[^\s<>"，。！？]+/gi;
        function compact(body){
            const label=s=>/^magnet:/i.test(s)?'磁力链接':/^ed2k:/i.test(s)?'ED2K 链接':new URL(s).hostname;
            const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
            const nodes=[];
            while(walker.nextNode()) nodes.push(walker.currentNode);
            for(const node of nodes){
                if(node.parentElement.closest('.jp-url,button,code,pre,textarea,script,style,[contenteditable]')) continue;
                const anchor=node.parentElement.closest('a');
                if(anchor){
                    if(jpDownloadControl(anchor) || anchor.matches('[data-clipboard-text],.copy-to-clipboard')) continue;
                    if(/^(magnet:|ed2k:)/i.test(anchor.href)){
                        if(/^(magnet:|ed2k:)/i.test(node.data.trim()) || /^(磁力链[接結]|磁力連結|磁链|ED2K 链接)$/i.test(node.data.trim())){
                            node.data=anchor.getAttribute('href');
                            anchor.classList.add('jp-full-link');
                        }
                        continue;
                    }
                    if(/^(https?:)/i.test(anchor.href) && /^(https?:|ed2k:|magnet:)/i.test(node.data.trim())){
                        anchor.title=anchor.href;
                        node.data=label(anchor.href);
                        anchor.classList.add('jp-url');
                    }
                    continue;
                }
                const frag=document.createDocumentFragment();
                let index=0;
                for(const m of node.data.matchAll(urls)){
                    const url=m[0];
                    try{new URL(url)}catch{continue}
                    const box=document.createElement('span'),link=document.createElement('a');
                    box.className=/^(magnet:|ed2k:)/i.test(url)?'jp-full-link':'jp-url';
                    box.title=url;
                    link.href=url;
                    link.textContent=box.className==='jp-full-link'?url:label(url);
                    if(/^http/i.test(url)){link.target='_blank';link.rel='noopener'}
                    box.append(link);
                    if(!/复制|複製/.test(body.textContent)){
                        const copy=document.createElement('button');
                        copy.type='button';copy.textContent='复制';
                        copy.dataset.jpCopy=url;copy.classList.add('jp-copy-inline');
                        box.append(copy);
                    }
                    frag.append(node.data.slice(index,m.index),box);
                    index=m.index+url.length;
                }
                if(index){frag.append(node.data.slice(index));node.replaceWith(frag)}
            }
        }
        function measure(body){
            if(!body.clientWidth) return;
            const more=body.nextElementSibling;
            if(!more?.matches('.jp-more')) return;
            const long=!/magnet:\?|ed2k:\/\//i.test(body.textContent) && body.scrollHeight>parseFloat(getComputedStyle(body).lineHeight)*5+1;
            more.hidden=!long;
            body.classList.toggle('jp-fold',long && more.getAttribute('aria-expanded')==='false');
        }
        const resize=new ResizeObserver(entries=>entries.forEach(e=>measure(e.target)));
        function decorate(){
            const actions='a,button,.button,[role=button]';
            for(const el of panel.querySelectorAll(actions)){
                if(el.closest('.jp-body,.jp-more,.jp-url')) continue;
                const text=el.textContent.replace(/\s/g,'');
                if(/^(?:检举|檢舉|举报|舉報|Report)$/i.test(text)) action(el,'report');
                else if(/^(?:已点赞|已點讚|已赞|已讚|点赞|點讚|赞|讚|Like)[(（]?[\d,.]*[)）]?$/i.test(text)) action(el,'like');
                else continue;
                let card=el.closest('.review-item,.review,li.review-item,.comment-item,.media,[id^="review_"]');
                if(!card || !panel.contains(card)){
                    card=el.parentElement;
                    while(card && card!==panel && !card.querySelector('.review-content,.comment-content,.content,.text,p')) card=card.parentElement;
                }
                if(!card || card===panel || card.querySelectorAll('.jp-report').length>1) continue;
                const body=[...card.querySelectorAll('.review-content,.comment-content,.content,.text,p')].find(n=>!n.contains(el) && !n.closest('.jp-action,.buttons') && !n.querySelector('.jp-action') && n.textContent.trim());
                if(!body || body.classList.contains('jp-body') || body.closest('.jp-body') || body.querySelector('.jp-body')) continue;
                card.classList.add('jp-review');
                body.classList.add('jp-body');
                compact(body);
                jpHighlightHashes(body);
                const more=document.createElement('button');
                more.className='jp-more';more.type='button';more.hidden=true;
                more.setAttribute('aria-expanded','false');more.textContent='展开全文';
                more.onclick=()=>{
                    const open=more.getAttribute('aria-expanded')!=='true';
                    more.setAttribute('aria-expanded',String(open));
                    more.textContent=open?'收起':'展开全文';
                    body.classList.toggle('jp-fold',!open);
                };
                body.after(more);
                resize.observe(body);
            }
        }
        function refreshReviews(){
            decorate();
            const id=panel.jpOwnId ?? document.querySelector('.jp-meta .review-buttons [data-method="delete"]')?.href?.match(/\/reviews\/(\d+)/)?.[1];
            const cards=[...panel.querySelectorAll('.jp-review,.review-item,.review,.comment-item,.media,[id^="review_"],[data-review-id]')].filter(c=>c.matches('.jp-review') || (!c.querySelector('.jp-review') && !c.parentElement.closest('.jp-review')));
            const saved=(panel.jpOwnText ?? document.querySelector('#modal-review-edit textarea')?.defaultValue ?? '').trim();
            const ownText=saved.replace(/\s/g,'');
            const matching=ownText?cards.filter(c=>c.classList.contains('jp-review') &&
                c.querySelector('.jp-body')?.textContent.replace(/\s/g,'')===ownText):[];
            const mine=cards.find(c=>c.matches('.my-review,.is-mine') || (id &&
                (c.dataset.reviewId===id || c.id==='review_'+id || c.id==='review-'+id ||
                 c.querySelector('[href$="/reviews/'+id+'"],[href*="/reviews/'+id+'/"],[data-review-id="'+id+'"],[data-url*="/reviews/'+id+'/"],.jp-like[data-id="'+id+'"]'))) ||
                [...c.querySelectorAll('.user,.username,.author,.name,strong')].some(n=>/^我的(评论|評論|短评|短評)$/.test(n.textContent.trim()))) || (matching.length===1?matching[0]:null);
            const authoritative=panel.jpOwnText!==undefined;
            if(id)panel.jpSeenId=id;
            const old=panel.jpPrevious;
            const current=mine?.querySelector('.jp-body')?.textContent.replace(/\s/g,'');
            let active=mine;
            if(authoritative && mine && (!saved || (current && current!==ownText && (current===old || mine.dataset.reviewId===id && !!id)))){
                mine.remove();active=null;
            }
            for(const c of cards){
                if(!panel.contains(c))continue;
                const cid=c.dataset.reviewId || c.id.match(/^review[_-](\d+)$/)?.[1] || c.querySelector('.jp-like[data-id]')?.dataset.id;
                if(cid && panel.jpRetired?.has(cid) && cid!==id){c.remove();continue;}
                const body=c.querySelector('.jp-body');
                const key=body?.textContent.replace(/\s/g,'');
                if(authoritative && c.classList.contains('jp-mine') && key!==ownText){
                    c.remove();continue;
                }
                if(c===active && body && key){
                    c.classList.add('jp-mine');
                    const first=panel.querySelector('.jp-review');
                    if(first && first!==c && !c.contains(first))first.before(c);
                }else c.classList.remove('jp-mine');
            }
            panel.jpPrevious=ownText;
            const firstReview=panel.querySelector('.jp-review');
            const slot=firstReview?.parentElement || panel.querySelector('article');
            let preview=panel.querySelector('.jp-own-preview');
            if(!saved || panel.querySelector('.jp-review.jp-mine'))preview?.remove();
            else if(!firstReview && !authoritative && !panel.jpAllowEmpty){
                // 延迟加载时避免先把预览画在尚未填充的标签页根节点。
                if(panel.getClientRects().length && !panel.jpEmptyTimer){
                    panel.jpEmptyTimer=setTimeout(()=>{
                        panel.jpAllowEmpty=true;
                        refreshReviews();
                    },1200);
                }
                return;
            }
            else{
                if(!preview){
                    preview=document.createElement('div');
                    preview.className='jp-own-preview jp-mine';
                }
                if(firstReview){if(firstReview.previousElementSibling!==preview)firstReview.before(preview);}
                else if(preview.parentNode!==(slot||panel))(slot||panel).prepend(preview);
                const stars=panel.jpStars ?? Number(document.querySelector('#modal-review-edit input:is([type=hidden],:checked):is([name*=score],[name*=rating])')?.value);
                const score=Number.isInteger(stars)&&stars>=1&&stars<=5?stars:0;
                if(preview.jpScore!==score || preview.jpText!==saved){
                    preview.jpScore=score;preview.jpText=saved;
                    preview.replaceChildren();
                    if(score){
                        const row=document.createElement('span');row.className='jp-preview-stars';
                        row.setAttribute('role','img');row.setAttribute('aria-label',score+' 星');
                        for(let i=1;i<=5;i++){
                            const icon=document.createElement('i');
                            if(i<=score)icon.className='jp-lit';
                            row.append(icon);
                        }
                        preview.append(row);
                    }
                    preview.append(document.createTextNode(saved));
                }
            }
            // 分页加载和本人的预览卡片不改变站点短评总数。
            panel.querySelectorAll('.jp-like').forEach(syncLike);
        }
        new IntersectionObserver(entries=>{
            if(entries.some(e=>e.isIntersecting) && !panel.querySelector('.jp-review'))refreshReviews();
        }).observe(panel);
        panel.addEventListener('jp-refresh-own',refreshReviews);
        refreshReviews();
        new MutationObserver(records=>{
            if(records.some(r=>r.type!=='attributes')) refreshReviews();
            else for(const r of records){
                if(r.target.matches('.jp-like')) syncLike(r.target);
            }
        }).observe(panel,{childList:true,subtree:true,characterData:true,attributes:true,
            attributeFilter:['class','disabled','aria-disabled','aria-pressed','aria-busy','data-liked','data-voted']});
    }
    function jpListInfo(text) {
        const raw=text.trim().replace(/\s+/g,' ');
        const match=raw.match(/[（(]\s*([\d,]+)\s*(?:部影片|部)?\s*[)）]$/);
        return {title:match ? raw.slice(0,match.index).trim() || raw : raw,
                count:match ? match[1]+' 部影片' : ''};
    }
    const jpListPanels=new WeakMap();
    function jpSetupLists(panel) {
        if(jpListPanels.has(panel)) return jpListPanels.get(panel);
        const accent=GM_getValue('theme_enabled',1) && GM_getValue('search_theme_color','') || '#3273dc';
        panel.style.setProperty('--jp-list-accent',accent);
        panel.style.setProperty('--jp-list-read',GM_getValue('flow_visited','#8a8a8a'));
        GM_addStyle(`
            #lists .plain-grid-list{
                display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;
                gap:8px!important;margin:0!important;padding:0!important;
            }
            #lists .plain-grid-list:empty{display:none!important}
            #lists a.item.box.jp-list-card{
                display:flex!important;flex-direction:column;justify-content:space-between;
                box-sizing:border-box;width:100%!important;min-width:0;height:86px!important;
                padding:10px!important;margin:0!important;border:1px solid #dfe2e6!important;
                border-radius:8px!important;background:#fff!important;box-shadow:none!important;
                text-decoration:none!important;color:#242830!important;text-align:left;
                transition:border-color .15s,background-color .15s;
            }
            #lists a.item.box.jp-list-card:is(:hover,:focus-visible){
                border-color:var(--jp-list-accent)!important;
                background:color-mix(in srgb,var(--jp-list-accent) 7%,white)!important;
            }
            #lists .jp-list-card .jp-list-name{
                display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;
                overflow:hidden;overflow-wrap:anywhere;white-space:normal!important;
                font-size:14px!important;font-weight:600!important;line-height:20px!important;
                text-decoration:none!important;color:inherit!important;
            }
            #lists a.item.box.jp-list-card:visited,#lists a.item.box.jp-list-card.jp-list-read{
                color:var(--jp-list-read)!important;
            }
            #lists .jp-list-card .jp-list-count{
                font-size:12px!important;font-weight:400!important;color:#68717e!important;
                line-height:17px!important;font-variant-numeric:tabular-nums;
            }
            #lists{container-type:inline-size}
            @container (max-width:540px){#lists .plain-grid-list{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
            @container (max-width:390px){#lists .plain-grid-list{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
        `);
        const selector='a.item.box[href]';
        function decorate(){
            for(const a of panel.querySelectorAll(selector+':not(.jp-list-card)')){
                const {title,count}=jpListInfo(a.textContent);
                if(!title) continue;
                const name=document.createElement('span');
                name.className='jp-list-name';
                name.textContent=title;
                a.title=title;
                a.target='_blank';
                a.relList.add('noopener');
                a.classList.add('jp-list-card');
                a.replaceChildren(name);
                if(count){
                    const meta=document.createElement('span');
                    meta.className='jp-list-count';
                    meta.textContent=count;
                    a.append(meta);
                }
            }
        }
        decorate();
        new MutationObserver(records=>{
            if(records.some(r=>r.addedNodes.length && !r.target.closest?.('.jp-list-card'))) decorate();
        }).observe(panel,{childList:true,subtree:true});
        const mark=e=>{
            if(e.button===0 || e.button===1) e.target.closest('.jp-list-card')?.classList.add('jp-list-read');
        };
        panel.addEventListener('click',mark);
        panel.addEventListener('auxclick',mark);
        const seen=new Set();
        let busy=false,retryAt=0;
        async function more(){
            if(busy || !panel.clientHeight || Date.now()<retryAt ||
               panel.scrollTop+panel.clientHeight<panel.scrollHeight-300) return;
            const btn=panel.querySelector('a.pagination-next[href]:not(.is-disabled):not([disabled])');
            const grid=panel.querySelector('.plain-grid-list') || panel.querySelector(selector)?.parentElement;
            if(!btn || !grid || seen.has(btn.href) || btn.origin!==location.origin) return;
            const url=btn.href;
            busy=true;
            try{
                const res=await fetch(url,{headers:{'X-Requested-With':'XMLHttpRequest'}});
                if(!res.ok) throw Error('HTTP '+res.status);
                const doc=new DOMParser().parseFromString(await res.text(),'text/html');
                const src=doc.querySelector('#lists') || doc.body;
                const cards=src.querySelectorAll(selector);
                if(!cards.length) throw Error('未识别到清单卡片');
                if(!grid.isConnected || !btn.isConnected || btn.href!==url) return;
                const known=new Set([...grid.querySelectorAll(selector)].map(a=>a.href));
                const fragment=document.createDocumentFragment();
                for(const card of cards){
                    const href=new URL(card.getAttribute('href'),res.url||url);
                    if(href.origin!==location.origin || known.has(href.href)) continue;
                    known.add(href.href);
                    const a=document.createElement('a');
                    a.className='item box';
                    a.href=href.href;
                    a.textContent=card.textContent;
                    fragment.append(a);
                }
                const next=src.querySelector('a.pagination-next[href]:not(.is-disabled):not([disabled])');
                const nextUrl=next && new URL(next.getAttribute('href'),res.url||url).href;
                grid.append(fragment);
                seen.add(url);
                if(nextUrl && !seen.has(nextUrl)) btn.href=nextUrl;
                else (btn.closest('nav.pagination') || btn).remove();
            }catch(err){
                retryAt=Date.now()+30000;
                console.warn('[JavPlus] 相关清单加载失败',err);
            }finally{busy=false}
        }
        jpListPanels.set(panel,more);
        return more;
    }

    function boot() {
        // 仅页面导航使用新标签，保持主题、语言、退出和弹窗操作不变。
        if (jpDB) {
            const prepareLink = event => {
                const a = event.target.closest?.('.navbar-dropdown a[href],.navbar .dropdown-menu a[href],#search-bar-container a[href]');
                if (!a || a.hasAttribute('download') || a.matches('[data-method],[data-turbo-method],[data-action],[data-toggle],[onclick],[role="button"]')) return;
                const href = a.getAttribute('href').trim();
                if (!href || href.startsWith('#') || !/^https?:$/.test(a.protocol)) return;
                if (a.closest('#search-bar-container') && !a.matches('.jp-hot-word') && !/^\/search\/?$/.test(a.pathname)) return;
                const group = a.closest('.has-dropdown,.dropdown');
                const label = group?.querySelector('.navbar-link,.dropdown-trigger')?.textContent.trim() || '';
                if (/跟随系统|跟隨系統|浅色|淺色|深色|简体中文|簡體中文|繁體中文|繁体中文|^(System|Light|Dark|English|日本語)$/i.test(label) ||
                    /^(?:登出|退出登录|退出登錄|注销|註銷|log\s*out|sign\s*out)$/i.test(a.textContent.trim()) ||
                    /(?:logout|sign[_-]?out|[?&](?:locale|theme|lang)=)/i.test(href)) return;
                a.target = a.closest('#search-bar-container') ? jpSearchTarget() : '_blank';
                a.relList.add('noopener');
                a.setAttribute('data-turbo','false');
            };
            for (const type of ['click','auxclick','contextmenu']) document.addEventListener(type,prepareLink,true);
            document.addEventListener('submit',event=>{
                const form = event.target;
                if (!form.closest('#search-bar-container') || !form.querySelector('input[name="q"],input[type="text"]')) return;
                form.target = jpSearchTarget();
                form.relList.add('noopener');
                form.setAttribute('data-turbo','false');
            },true);
        }
        // 演员页仅替换缺失翻译的文本节点，保留图标和站点事件。
        if (jpDB && /^\/(?:actors?|actresses|stars?)\//i.test(location.pathname)) {
            const missing = /\[missing\s+["'“”]?en\.more["'“”]?\s+translation\]/i;
            function fixText(node) {
                if (!missing.test(node.data) || node.parentElement?.closest('script,style,noscript,textarea,template')) return;
                node.data = node.data.replace(missing, '更多');
            }
            function scan(node) {
                if (node.nodeType === 3) return fixText(node);
                if (node.nodeType !== 1) return;
                const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
                while (walker.nextNode()) fixText(walker.currentNode);
            }
            scan(document.documentElement);
            new MutationObserver(records => {
                for (const record of records) {
                    if (record.type === 'characterData') fixText(record.target);
                    else record.addedNodes.forEach(scan);
                }
            }).observe(document.documentElement, {subtree:true,childList:true,characterData:true});
        }
        try {
            const css = GM_getResourceText('swalCSS');
            if (css) GM_addStyle(css);
        } catch(err) { console.warn('[JavPlus] 弹窗样式',err); }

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
        GM_addStyle('#toptb .nav-title,#search-loading,#movie-loading{display:none!important;}');
        if (!/actress|forum/i.test(location.pathname)) {
            GM_addStyle(`
                body #waterfall:has(.movie-box){
                    display:grid!important;grid-template-columns:repeat(6,310px)!important;
                    gap:8px!important;justify-content:center!important;height:auto!important;
                }
                #waterfall .item:has(.movie-box){position:static!important;float:none!important;margin:0!important}
                /* 下滑加载的下一页会被包进一层无类名 div 塞进容器最前面，不拆开的话整页卡片叠在第一行 */
                #waterfall_h>:not(.item),#waterfall>:not(.item){display:contents!important}
                #waterfall .movie-box .photo-frame{aspect-ratio:800/610;overflow:hidden}
                html:not(.jp-bus-list-ready) #waterfall:has(.movie-box){
                    animation:jpBusListInit 900ms step-end;
                }
                @keyframes jpBusListInit{from{opacity:0}to{opacity:1}}
            `);
        }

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
            GM_addStyle('body #waterfall_h,body #waterfall{display:grid!important;grid-template-columns:repeat(6,310px)!important;justify-content:center!important;gap:8px!important;grid-auto-flow:row!important;min-width:1840px!important;}#waterfall_h .item,#waterfall .item{position:static!important;margin:0!important;float:none!important;}#waterfall_h>:not(.item),#waterfall>:not(.item){display:contents!important;}#waterfall_h .movie-box{margin:0!important;width:310px!important;box-sizing:border-box!important;}body #waterfall .photo-frame,body #waterfall_h .photo-frame{width:calc(100% - 16px)!important;margin:0 auto!important;aspect-ratio:800/610!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:hidden!important;}#waterfall .photo-frame img,#waterfall_h .photo-frame img{width:96%!important;height:96%!important;object-fit:contain!important;}#waterfall_h img[src*="/pics/thumb/"]{visibility:hidden!important;}');
        }
    }

    // JavDB 简洁模式：剧照/推荐图片在请求前就去掉地址，省加载
    if (/javdb/i.test(location.hostname) && /\/v\//.test(location.pathname) && GM_getValue('db_simple', 0)) {
        GM_addStyle('.tile-images,.preview-images,.sample-images{display:none!important;}');
        const strip = img => {
            if(img.closest('.tile-images,.preview-images,.sample-images')){
                const src=img.getAttribute('src');
                if(src && !src.startsWith('data:'))img.dataset.jpStillSrc=src;
                img.removeAttribute('src');
            }else if(img.closest('.movie-list'))img.removeAttribute('src');
        };
        new MutationObserver((muts) => {
            for (let m of muts) m.addedNodes && m.addedNodes.forEach((node) => {
                if (node.tagName === 'IMG') strip(node);
                else if (node.querySelectorAll) node.querySelectorAll('img').forEach(strip);
            });
        }).observe(document.documentElement, {childList: true, subtree: true});
    }

    'use strict';
    const EMPTY_IMAGE_DATA = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALQAAAB4CAMAAABsOSjPAAAAn1BMVEUAAAD/lgD/x3f/zoj/nRH/3Kr/+e7/sD//68z/1Zj/qzP/skT/uVX/9eX/pCL/oh3/wGb/8d3/4LL/5Lv/2aL/tUv/kAD/0o//9uj/v2L/mQn//vv//Pf/rjf/+vL/1pn/2pT/mAX/kwD/+/X/9OH/4rb/qzD/qSX/mAH/6sn/6cL/26f/y4D/nxr/vV7/uU//wnH/7tb/1YX/wEL/nypWdfcGAAAAAXRSTlMAQObYZgAABOdJREFUeNrs2F1TgkAYhmGeRMRWLbDlS5BAUPysqf7/b6sYt600dQ8a3nW4T3Teo2uWHRYw2tquMOiU5mhDl64ADR36jdZhsVv0X7XoFn2iFt2iT9Si/wG93AxY73Q8fLAooW2GizI7MRm0j4tLCiJoBTPyN4sE2s6h0o4EmkMprySAXmaK6CcC6A0UG1nNowdQLFo2j2aQmTxMKpyrbB7dk5rd54VfLXAmlxI6NOqKrUZocygOG43QXEycSB90KCZTUx90Mvk6bvRBV+P95F6jPY1RUQ9SrW55uPOdqR3id3kUEUYDkZkdmu8da731KrLoI3mPxkfDV486Ovthrps800aPUrs7l2ZR6uV00XPrc2GZMMtWC7Lo26Aez7gwyyxGFJ0MxWHOhVlmlW7pugE1dL03hPpl/y/wA2KfxX6gk++62cSoixkShxba9fuywjgsfgKwHZNCHyuYfVtvjjqfOHqdSWHMsG8XU0Z3I6Av98ZXi5vOR5uNQxDtVoBQzzhk+f63Sw+9juQenjKiz9Pj/oNsnQ4qYeNpZ0H1JYBBsWzVPPoZim2L5tElFOsRuOXFc6iVEkAbXSiVTCigjRAKmTaNE/G9nfNtbRsGwnjudBKW5Gk2ZtCtsJcb7N2+/5ebHv1JXROEkkFxih6IkSr57ufrnaQ2Ia93UP/4c5pt3Ar16dvfE509XpT/Hb62FX593852YHp9+dLWz3MfTfc686cQbmpAD+iGBvSAbmhAD+iGBvSAbmhAD+iGBvSAbuhjoDdKErYPmDSBttISWRvzhJI899m1tDShFRW5B6AnomBqSzXn3fWWANPchDbMMxF74segq3khf/h3X3g3b+Ek02V3aUFX+2QuD2l9e6vFH35VimjaQaPTr7mVHtW+XB6TAXRO5uVgRP8fNPdCM81WyCsp0dOeiBaDGY4o28GgqB00C7l8s5RhHx8iUFK4BW0dkdMpoyY493E4TJ5ydFUgCoFUL/RMQkViriXKGKgIS26pN2ht4a1Az7WkpZg5FuIGs8XBlrocp2uC59LNsv3QlO/2uH9DgwEINws7kmSdWWqZAE7jQRSMlGGPJULzgnv0EVqn1W9B6WP2CqcuuaJkZioOSN8BHVZHHoZtZIELXEL8cQ7JQrIiVXgPfXGYBCOeJKWGOmYEoANHpUBbuPKANrUFCy6aVWkJNdIPzYBzIArx4hBPQJucDj72HYVdduThtMXQpsjF4SVX0RFaJ9LqJLl0FTqatQgDPNdlowNaXyPtk5EKyPl2kzyuggdBytj96pGjKiTLFdqRugFt3kFzju+a/Sm0MnTOvP5IAzVlAeotxF6YLlYigaDAHfh8gpw8rhU6Q0U5pIdGKekMvd2ABqCCWcYMC9S5ACAxVS38diEaR1kqBwoGcImvrAAbUC7J2ny/eVtAgw1yZUjfgjZCZXE3lOUL9BxdrVIdNKEnKuIYX1egLZy4sphMBq0ggAB13bprOCu1zwsWCqORHmiXM8hSn9HCZ/aspdC000Nx1npZGVXFKl0AwmwvVuU5a4lcXgOqlLqy8ARUZnUcgnjXMdcjiI4ty7q4W9kWHjXx2oDul+rdiU/yR4C28SV9B5SzQJtr0nfoLNDlIOFNz9zTQKfi031TzwN9hwb0gG5oQA/oDxR9iq80ehI9PfQT6amhh4Y+k/4BYXA+w/0JM4sAAAAASUVORK5CYII=';
    const BTSOW_DOMAIN = 'btsow.motorcycles';
    const JAVDB_DOMAIN = 'javdb.com';
    const TORRENTKITTY_DOMAIN = 'www.torrentkitty.one';
    const MMTV_DOMAIN = '7mmtv.sx';
    const JAVLIB_DOMAIN = 's87n.com';

    // 115用户ID
    let jav_userID = GM_getValue('jav_user_id', 0);
    // icon图标
    let icon; try { icon = GM_getResourceURL('icon'); } catch(e) { console.warn('[JavPlus] icon',e); }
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

        static openSystemConfig() {
            const jpExistingHost = document.getElementById('jp-options-host');
            if (jpExistingHost) {
                if (jpExistingHost.shadowRoot?.querySelector('dialog[open]')) return;
                jpExistingHost.remove();
            }
            const host = document.createElement('div');
            host.id = 'jp-options-host';
            const root = host.attachShadow({mode:'open'});
            const get = (key, fallback) => GM_getValue(key, fallback);
            const presets = [['关闭主题','off'],['原生蓝','#2F80ED'],['JavDB','#EE008C'],['bilibili','#FF6699'],['PornHub','#FF9000']];
            const fonts = ['默认','微软雅黑','苹方-简','MiSans','思源黑体','宋体'];
            const dot = ([title,value]) => `<button type="button" class="dot" title="${title}" aria-label="${title}" data-value="${value}" style="background:${value==='off'?'linear-gradient(45deg,white 45%,#da2746 46% 54%,white 55%)':value}"></button>`;
            const picker = (key,name) => `<span class="dot picker"><input type="color" id="${key}" aria-label="${name}" title="${name}"></span>`;
            root.innerHTML = `
            <style>
            :host{all:initial}
            *{box-sizing:border-box}
            dialog{--bg:#ff9000;--fg:#111;width:min(378px,calc(100vw - 24px));padding:0;margin:auto;border:none;border-radius:13px;background:white;color:#34363b;font:400 14px/1.45 system-ui,"Microsoft YaHei",sans-serif;box-shadow:0 12px 54px #0003;max-height:92vh;overflow:auto;overscroll-behavior:contain;color-scheme:light;letter-spacing:normal;text-align:left}
            dialog::backdrop{background:#11182759}
            form{margin:0;padding:0 20px 19px}
            header,.save{background:var(--bg);color:var(--fg);text-align:center;font-weight:600}
            header{margin:0 -20px;padding:12px;font-size:20px}
            button,input,select{font:inherit;color:inherit;margin:0;border:0;background:white;min-width:0}
            button,select,label,input[type=color],input[type=checkbox]{cursor:pointer}
            button{padding:0}
            :focus-visible,.picker:focus-within{outline:2px solid #3267bb;outline-offset:3px}
            h3{display:flex;align-items:center;gap:14px;font-size:16px;font-weight:600;margin:16px 0 11px}
            h3:after{content:'';flex:1;height:1px;background:#dedfe2}
            .row,.pair label,.toggleRow label,.url{display:flex;align-items:center;gap:12px;min-height:36px}
            .row,.pair,.fonts,.toggleRow{margin:4px 6px}
            .row b{font-weight:400;width:82px}
            .dot{display:block;position:relative;width:26px;height:26px;border-radius:50%;box-sizing:border-box;border:1px solid #0003;transition:box-shadow .15s,transform .15s}
            .dot[data-value="off"],.dot[data-value="#FFFFFF"],.dot.light{border:2px solid #89919c}
            .dot:hover{transform:scale(1.06)}
            .dot.chosen,.pair .dot.picker{box-shadow:0 0 0 2px white,0 0 0 4px #30343b}
            .picker{overflow:hidden;background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)}
            .picker input{position:absolute;inset:0;opacity:0;width:100%;height:100%;padding:0}
            .pair,.fonts,.toggleRow{display:grid;grid-template-columns:1fr 1fr;gap:20px}
            .pair label{justify-content:flex-start;gap:10px}
            .toggleRow label{justify-content:space-between;padding-right:12px}
            .fonts{grid-template-columns:1.35fr 1fr;margin-top:10px}
            .fonts label{display:block;margin-bottom:5px}
            select,.step,.url input{height:34px;border:1px solid #c9cbd1;border-radius:5px;width:100%;padding:0 8px}
            .step{display:grid;grid-template-columns:34px 1fr 34px;overflow:hidden;padding:0}
            .step button{font-size:19px;background:#f6f7f9}
            .step button:hover,.advanced:hover{background:#eceef1}
            .step input{width:100%;text-align:center;appearance:textfield;border-inline:1px solid #ddd}
            .step input::-webkit-inner-spin-button,.step input::-webkit-outer-spin-button{appearance:none}
            .step :focus-visible{outline-offset:-2px}
            .toggleRow input{appearance:none;width:42px;height:24px;border-radius:16px;background:#cccfd4;padding:3px;transition:background-color .2s;box-shadow:inset 0 0 0 1px #0001}
            .toggleRow input:before{content:'';display:block;width:18px;height:18px;border-radius:50%;background:white;box-shadow:0 1px 4px #0003;transition:transform .22s ease}
            .toggleRow input:checked{background:var(--bg)}
            .toggleRow input:checked:before{transform:translateX(18px)}
            .advanced,.save{width:100%;border-radius:7px;padding:10px 13px;font-weight:500;font-size:15px;margin-top:14px}
            .advanced{display:flex;align-items:center;justify-content:space-between;background:#f2f3f5}
            .advanced:after{content:'';width:8px;height:8px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg);transition:transform .24s}
            .advanced[aria-expanded=true]:after{transform:translateY(2px) rotate(225deg)}
            #more{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .26s ease,opacity .22s}
            #more.open{grid-template-rows:1fr;opacity:1}
            #more>div{min-height:0;overflow:hidden}
            #more .url,#more .toggleRow label{
                display:grid;grid-template-columns:minmax(0,1fr) minmax(0,46%);align-items:center;
                gap:12px;margin:8px 0;padding:0;line-height:1.4
            }
            #more .url input{width:100%;min-width:0;border-radius:7px}
            #more .measure{position:relative;width:92px;max-width:100%;justify-self:end}
            #more .measure input{padding-right:29px;text-align:center;font-variant-numeric:tabular-nums}
            #more .measure small{position:absolute;right:9px;top:50%;transform:translateY(-50%);color:#657084;pointer-events:none}
            #more .toggleRow{display:block;width:100%;margin:0 0 12px;padding-bottom:4px;border-bottom:1px solid #e6e9ef}
            #more .toggleRow input{justify-self:end}
            @media(max-width:340px){#more .domain{grid-template-columns:1fr;gap:4px}}

            .save:hover{filter:brightness(.96)}
            @media(max-width:420px){form{padding-inline:12px}header{margin-inline:-12px}.row{gap:7px}.row b{width:68px}.dot{width:22px;height:22px}.pair,.fonts,.toggleRow{gap:8px}.pair label,.toggleRow label{padding:0;gap:4px}dialog{font-size:13px}}
            /* 第三行色块与主题色首尾共用尺寸和间距 */
            dialog{--label-w:82px;--chip:26px;--space:12px}
            .row{gap:var(--space)}
            .row b{flex:0 0 var(--label-w)}
            .dot{flex:0 0 var(--chip);width:var(--chip);height:var(--chip)}
            /* 右列起点由六个汉字、色块宽度和色块间距共同确定 */
            dialog{--swatch-row:calc(var(--label-w) + 6 * (var(--chip) + var(--space)));--right-col:calc(90px + var(--space) + var(--chip))}
            .row,.pair,.fonts,.toggleRow{width:min(100%,var(--swatch-row));margin-inline:auto}
            .pair,.fonts,.toggleRow{grid-template-columns:minmax(0,1fr) var(--right-col);gap:0}
            .toggleRow label{padding:0;gap:6px}
            .toggleRow label:first-child{padding-right:20px}
            .toggleRow input{flex-shrink:0}
            .step input{padding:0}
            .pair label{white-space:nowrap;gap:0}
            .pair label:first-child{justify-content:space-between;width:calc(var(--label-w) + var(--space) + var(--chip))}
            .pair label:last-child{justify-content:space-between;gap:0;min-width:0}
            .fonts>div{min-width:0}
            .fonts>div:first-child{padding-right:20px}
            .fonts select:focus-visible,.fonts .step:focus-within{outline:2px solid var(--bg);outline-offset:1px}
            @media(max-width:420px){.toggleRow label:first-child,.fonts>div:first-child{padding-right:10px}.step{grid-template-columns:27px minmax(0,1fr) 27px}}
            @media(max-width:305px){.toggleRow,.fonts{grid-template-columns:1fr;gap:8px}.fonts>div:first-child{padding-right:0}}
            @media(max-width:420px){dialog{--label-w:68px;--chip:22px;--space:7px;--right-col:107px}}
            @media(max-width:305px){.pair{grid-template-columns:1fr;gap:4px}.pair label:last-child{justify-content:flex-start}.row{flex-wrap:wrap}}
            .pair,.fonts,.toggleRow{grid-template-columns:repeat(2,min(var(--right-col),calc(50% - 5px)));justify-content:space-between;gap:0}
            .fonts>div:first-child,.toggleRow label:first-child{padding-right:0}
            @media(max-width:305px){.pair,.fonts,.toggleRow{grid-template-columns:1fr;gap:8px}}
            @media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important}}
            </style>
            <dialog aria-labelledby="heading"><form>
            <header id="heading">脚本设置</header>
            <h3>外观</h3>
            <div class="row" id="palette"><b>主题颜色</b>${presets.map(dot).join('')}${picker('custom','自定义主题色')}</div>
            <div class="row" id="ink"><b>主题文字</b>${[['白色','#FFFFFF'],['黑色','#000000']].map(dot).join('')}</div>
            <div class="pair"><label>列表文字${picker('flow_color','列表文字')}</label><label>已阅文字${picker('flow_visited','已阅文字')}</label></div>
            <div class="fonts"><div><label for="flow_size">列表字号</label><div class="step"><button type="button" aria-label="减小字号">−</button><input id="flow_size" type="number" min="10" max="24" required><button type="button" aria-label="增大字号">+</button></div></div>
            <div><label for="flow_font">全局字体</label><select id="flow_font">${fonts.map(f=>`<option>${f}</option>`).join('')}</select></div></div>
            <h3>简洁模式</h3>
            <div class="toggleRow"><label>JavDB<input role="switch" type="checkbox" id="db_simple"></label><label>JavBus<input role="switch" type="checkbox" id="bus_simple"></label></div>
            <button class="advanced" type="button" aria-expanded="false" aria-controls="more">高级设置</button>
            <div id="more" inert><div>
            <label class="url"><span>JavDB 卡片圆角</span><span class="measure"><input type="number" min="0" max="24" required id="jp_radius"><small>px</small></span></label>
            <label class="url"><span>大屏卡片间距</span><span class="measure"><input type="number" min="0" max="24" required id="jp_gap"><small>px</small></span></label>
            <label class="url"><span>封面放大</span><span class="measure"><input type="number" min="100" max="130" required id="jp_zoom"><small>%</small></span></label>
            <div class="toggleRow"><label>JavDB 每周推荐<input role="switch" type="checkbox" id="weekly_enabled"></label></div>
            <label class="url domain"><span>JavDB 域名</span><input id="javdb_url"></label>
            <label class="url domain"><span>JavBus 域名</span><input id="javbus_url"></label></div></div>
            <button class="save" type="submit">保存</button>
            </form></dialog>`;
            const q = selector => root.querySelector(selector);
            const dialog = q('dialog'), custom = q('#custom'), size = q('#flow_size');
            const stored = get('search_theme_color','');
            let theme = (stored || '#2F80ED').toUpperCase();
            let enabled = !!get('theme_enabled',stored ? 1 : 0);
            let ink = get('theme_text_color','#FFFFFF').toUpperCase();
            const fields = {jp_radius:10,jp_gap:8,jp_zoom:104,flow_font:'默认',flow_size:14,flow_color:'#3273dc',flow_visited:'#8a8a8a',javdb_url:'javdb.com',javbus_url:'www.javbus.com'};
            for(const [key,fallback] of Object.entries(fields)) q('#'+key).value = get(key,fallback);
            for(const key of ['db_simple','bus_simple']) q('#'+key).checked = !!get(key,0);
            q('#weekly_enabled').checked = !!get('weekly_enabled',1);
            const fontSelect = q('#flow_font');
            function previewFont() {
                const family = fontSelect.value;
                const fallback = 'system-ui, "Microsoft YaHei", sans-serif';
                const stack = family && family !== '默认' ? '"' + family + '", ' + fallback : fallback;
                root.querySelectorAll('dialog').forEach(el => el.style.fontFamily = stack);
            }
            fontSelect.addEventListener('change', previewFont);
            const lightSwatch = hex => {
                const rgb = parseInt(hex.slice(1),16);
                return 0.2126*(rgb>>16) + 0.7152*((rgb>>8)&255) + 0.0722*(rgb&255) >= 205;
            };
            const preview = () => {
                dialog.style.setProperty('--bg',enabled ? theme : '#2F80ED');
                dialog.style.setProperty('--fg',ink);
                for(const b of root.querySelectorAll('[data-value]')){
                    const selected = b.dataset.value === (b.closest('#ink') ? ink : enabled ? theme : 'off');
                    b.classList.toggle('chosen',selected);
                    b.setAttribute('aria-pressed',String(selected));
                }
                const other = enabled && !presets.some(p=>p[1]===theme);
                custom.parentElement.classList.toggle('chosen',other);
                custom.parentElement.style.background = other ? theme : '';
                custom.parentElement.classList.toggle('light',other && lightSwatch(theme));
                for(const input of root.querySelectorAll('.pair input')) {
                    input.parentElement.style.background = input.value;
                    input.parentElement.classList.toggle('light',lightSwatch(input.value));
                }
            };
            custom.value = theme;
            for(const b of root.querySelectorAll('[data-value]')) b.onclick = () => {
                const v = b.dataset.value;
                if (b.closest('#ink')) ink = v;
                else if (v === 'off') enabled = false;
                else { enabled = true; theme = v; custom.value = theme; }
                preview();
            };
            custom.oninput = () => { enabled = true; theme = custom.value.toUpperCase(); preview(); };
            root.querySelectorAll('.pair input').forEach(i=>i.oninput=preview);
            // HEX 取色面板，放在设置表单外，避免回车提交整个设置。
            const panel = document.createElement('dialog');
            panel.id = 'jpHex';
            panel.setAttribute('aria-label','选择颜色');
            panel.innerHTML = `
            <style>
            #jpHex{width:min(302px,94vw);padding:16px}
            #jpHex::backdrop{background:#0002}
            #jpHex .sv{height:155px;position:relative;cursor:crosshair;touch-action:none;border-radius:6px;background:linear-gradient(transparent,#000),linear-gradient(to right,white,transparent),var(--hue)}
            #jpHex i{position:absolute;width:13px;height:13px;border-radius:50%;border:2px solid white;box-shadow:0 0 0 1px #444;transform:translate(-50%,-50%);pointer-events:none}
            #jpHex .hue{appearance:none;width:100%;height:13px;margin:18px 0;display:block;border-radius:10px;background:linear-gradient(to right,red,#ff0,lime,cyan,blue,magenta,red)}
            #jpHex .hue::-webkit-slider-thumb{appearance:none;background:transparent;border:3px solid white;width:19px;height:19px;border-radius:50%;box-shadow:0 0 3px #222}
            #jpHex label,#jpHex footer{display:flex;align-items:center;gap:10px}
            #jpHex b{width:30px;height:30px;border-radius:50%;border:1px solid #999}
            #jpHex .code{flex:1;border:1px solid #adb1b8;border-radius:5px;font:17px monospace;padding:7px;text-align:center}
            #jpHex footer{margin-top:14px;justify-content:flex-end}
            #jpHex button{padding:7px 12px;border-radius:6px;background:#eee}
            #jpHex button:first-child{margin-right:auto}
            #jpHex button:last-child{background:#252933;color:white}
            #jpHex button:disabled{opacity:.45;cursor:default}
            </style>
            <div class="sv" tabindex="0" aria-label="方向键调整饱和度和明度"><i></i></div>
            <input class="hue" type="range" min="0" max="360" aria-label="色相">
            <label><b></b>HEX<input class="code" spellcheck="false" autocomplete="off"></label>
            <footer><button>吸管</button><button>取消</button><button>确定</button></footer>`;
            root.append(panel);
            const sv=panel.querySelector('.sv'), marker=sv.firstElementChild;
            const hue=panel.querySelector('.hue'), code=panel.querySelector('.code');
            const [drop,cancel,apply]=panel.querySelectorAll('button');
            let target, h=0, sat=0, val=0, current;
            const clamp=n=>Math.min(1,Math.max(0,n));
            function toHex(h,s,v) {
                const channel=n=>{
                    const k=(n+h/60)%6;
                    return Math.round(255*v*(1-s*Math.max(0,Math.min(k,4-k,1)))).toString(16).padStart(2,'0');
                };
                return ('#'+channel(5)+channel(3)+channel(1)).toUpperCase();
            }
            function update(write=true) {
                current=toHex(h,sat,val);
                if(write) code.value=current;
                apply.disabled=false;
                code.removeAttribute('aria-invalid');
                panel.querySelector('b').style.background=current;
                sv.style.setProperty('--hue','hsl('+h+' 100% 50%)');
                marker.style.left=sat*100+'%';
                marker.style.top=(1-val)*100+'%';
                hue.value=h;
            }
            function readHex(input,write=true) {
                let t=input.trim().replace(/^#/,'');
                if (/^[a-f0-9]{3}$/i.test(t)) t=t.split('').map(c=>c+c).join('');
                if (!/^[a-f0-9]{6}$/i.test(t)) {
                    apply.disabled=true;
                    code.setAttribute('aria-invalid','true');
                    return;
                }
                const [r,g,b]=t.match(/../g).map(c=>parseInt(c,16)/255);
                val=Math.max(r,g,b);
                const d=val-Math.min(r,g,b);
                sat=val?d/val:0;
                if(d) h=(360+60*(val===r?(g-b)/d:val===g?2+(b-r)/d:4+(r-g)/d))%360;
                update(write);
            }
            function move(e) {
                const rect=sv.getBoundingClientRect();
                sat=clamp((e.clientX-rect.left)/rect.width);
                val=clamp(1-(e.clientY-rect.top)/rect.height);
                update();
            }
            sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);move(e);};
            sv.onpointermove=e=>{if(sv.hasPointerCapture(e.pointerId)) move(e);};
            sv.onkeydown=e=>{
                if(!e.key.startsWith('Arrow'))return;
                e.preventDefault();
                sat=clamp(sat+(e.key==='ArrowRight'?.01:e.key==='ArrowLeft'?-.01:0));
                val=clamp(val+(e.key==='ArrowUp'?.01:e.key==='ArrowDown'?-.01:0));
                update();
            };
            hue.oninput=()=>{h=Number(hue.value);update();};
            code.oninput=()=>readHex(code.value,false);
            code.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();apply.click();}};
            drop.hidden=!window.EyeDropper;
            drop.onclick=async()=>{
                try{readHex((await new window.EyeDropper().open()).sRGBHex);}
                catch(err){if(err.name!=='AbortError') drop.hidden=true;}
            };
            cancel.onclick=()=>panel.close();
            apply.onclick=()=>{
                target.value=current;
                target.dispatchEvent(new Event('input',{bubbles:true}));
                panel.close();
            };
            for(const input of root.querySelectorAll('.picker input')) {
                input.addEventListener('click',e=>{
                    e.preventDefault();
                    target=input;
                    readHex(input.value);
                    panel.showModal();
                    code.focus();
                    code.select();
                });
            }
            q('.step button:first-child').onclick = () => size.stepDown();
            q('.step button:last-child').onclick = () => size.stepUp();
            const advanced = q('.advanced'), more = q('#more');
            advanced.onclick = () => {
                const open = more.classList.toggle('open');
                more.inert = !open;
                advanced.setAttribute('aria-expanded',String(open));
            };
            q('form').onsubmit = event => {
                event.preventDefault();
                const values = {theme_enabled:Number(enabled),search_theme_color:theme,theme_text_color:ink};
                for (const key of Object.keys(fields)) values[key] = q('#'+key).value.trim() || fields[key];
                for (const key of ['db_simple','bus_simple','weekly_enabled']) values[key] = Number(q('#'+key).checked);
                for (const [key,value] of Object.entries(values)) GM_setValue(key,value);
                dialog.close();
                history.go(0);
            };
            dialog.onclose = () => host.remove();
            dialog.onclick = e => {
                if (e.target !== dialog) return;
                const r = dialog.getBoundingClientRect();
                if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
            };
            preview();
            document.body.append(host);
            previewFont();
            dialog.showModal();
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
            return jpOneUrl(avid);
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

    // 把设置面板入口桥接到 boot() 外部的导航按钮，并处理 boot() 就绪前的点击。
    jpOpenSettings = () => Common.openSystemConfig();
    if (jpSettingsQueued) {
        jpSettingsQueued = false;
        if (document.body) jpOpenSettings();
        else document.addEventListener('DOMContentLoaded', () => jpOpenSettings(), {once:true});
    }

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
            GM_addStyle('footer,.footer{display:none!important;}#toptb .nav-title{display:none!important;}'); if(location.pathname.includes('/forum') && !/home\.php$/i.test(location.pathname)) document.querySelectorAll('a[href]').forEach(a=>{a.target='_blank';a.rel='noopener';}); if (GM_getValue('bus_simple',0)) GM_addStyle('body #related-waterfall.mb20,body .sky-forum-card,body .sky-related-card{display:none!important;}h4:has(+#related-waterfall),#mag-submit-show,#mag-submit{display:none!important;}'); if (GM_getValue('theme_enabled',1)) GM_addStyle(".navbar,.navbar-default{border:none!important;background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;background-image:none!important;}.navbar a,.navbar-nav li a{color:" + GM_getValue('theme_text_color','#fff') + "!important;}.navbar-nav li.active a{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;font-weight:bold!important;}.navbar-nav li a:hover{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;border-radius:0!important;}.navbar-nav li.open a{background-color:rgba(255,255,255,.35)!important;background-image:none!important;box-shadow:none!important;}.navbar .dropdown-menu{padding:0!important;background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;}.navbar .dropdown-menu li a:hover{background-color:rgba(255,255,255,.35)!important;background-image:none!important;}.navbar .dropdown-menu li a{background-color:" + GM_getValue('search_theme_color','#3273dc') + "!important;color:" + GM_getValue('theme_text_color','#fff') + "!important;}"); document.querySelectorAll(".navbar-nav li a").forEach(a => { if (a.textContent.includes("類別") || a.textContent.includes("类别") || a.textContent.includes("歐美") || a.textContent.includes("欧美")) a.parentElement.remove(); }); document.querySelectorAll("a").forEach(a => { if (a.textContent.trim() === "English" && a.getAttribute("href") === "#") a.innerHTML = a.innerHTML.replace("English", "中文"); }); if (/^\/en(\/|$)/.test(location.pathname)) { location.replace(location.pathname.replace(/^\/en/, "") + location.search + location.hash); return; }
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
                let prepareBusList;
                (() => {
                    let $menu = $('#navbar ul.nav.navbar-nav').first();
                    let $hd = $('a[href*="hd"],a:contains("高清")').filter((i, el) => $.trim($(el).text()) === '高清').first();
                    let $sub = $('a[href*="subtitle"],a:contains("字幕")').filter((i, el) => $.trim($(el).text()) === '字幕').first();
                    [['高清', $hd], ['字幕', $sub]].forEach(([name, $a]) => {
                        if ($a.length && !$menu.find('> li > a').toArray().some(a=>a.textContent.trim()===name)) $menu.append($('<li></li>').append($a.clone()));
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
                    GM_addStyle('#waterfall_h{display:grid!important;grid-template-columns:repeat(10,1fr);gap:12px;align-items:start;grid-auto-flow:row!important;}body.sky-uncensored{overflow-x:auto!important;}body.sky-uncensored .container-fluid:not(.navbar *),body.sky-uncensored .row:not(.navbar *){padding-left:16px!important;padding-right:16px!important;margin:0!important;min-width:1872px!important;}body.sky-uncensored #waterfall_h{display:grid!important;grid-template-columns:repeat(6,310px)!important;justify-content:center!important;gap:8px!important;grid-auto-flow:row!important;padding:0!important;min-width:1840px!important;width:auto!important;height:auto!important;margin:0 auto!important;}body.sky-uncensored .photo-info{height:auto!important;overflow:visible!important;}body.sky-uncensored .photo-info span>div{height:26px!important;min-height:26px!important;overflow:visible!important;}body.sky-uncensored #waterfall_h{grid-auto-flow:row!important;}body.sky-uncensored .sky-bus-title{-webkit-line-clamp:2!important;height:calc(1.4em * 2)!important;line-height:1.4!important;}body.sky-uncensored #waterfall_h .photo-frame{margin:0 auto!important;width:calc(100% - 16px)!important;} .movie-box{padding-top:8px!important;box-sizing:border-box!important;} body.sky-uncensored #waterfall_h .item{margin:0!important;display:block!important;width:100%!important;min-width:0!important;height:auto!important;box-sizing:border-box!important;}body.sky-uncensored #waterfall_h img{max-width:100%!important;width:100%!important;height:auto!important;}body.sky-uncensored #waterfall_h{padding-top:16px!important;}body.sky-uncensored #waterfall_h .item,body.sky-uncensored .movie-box{padding-top:0!important;margin-top:0!important;}body.sky-uncensored .movie-box{display:block!important;width:100%!important;box-sizing:border-box!important;}body.sky-uncensored .photo-frame{width:100%!important;aspect-ratio:800/610!important;overflow:hidden!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;}body.sky-uncensored #waterfall_h .photo-frame img{width:96%!important;height:96%!important;object-fit:contain!important;object-position:center!important;background:#fff!important;}#waterfall_h .item,#waterfall .item{position:static!important;top:auto!important;left:auto!important;width:auto!important;height:auto!important;margin:0!important;float:none!important;} .sky-bus-title{display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden!important;}.sky-bus-code{font-weight:bold!important;display:inline-block!important;}.item-tag{float:right!important;margin-top:18px!important;} .sky-bus-code{margin-top:6px!important;} .sky-bus-date{display:block!important;margin-top:-4px!important;padding-bottom:2px!important;line-height:1.2!important;}#waterfall_h .photo-frame{aspect-ratio:800/610!important;overflow:hidden!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;}#waterfall_h .photo-frame img{width:96%!important;height:96%!important;object-fit:contain!important;object-position:center!important;}#waterfall_h .item-tag{float:right!important;margin-top:18px!important;}#waterfall_h .sky-bus-tags{float:right!important;margin-top:18px!important;}#waterfall_h .sky-bus-code{margin-top:6px!important;display:inline-block!important;}#waterfall_h .sky-bus-date{padding-bottom:2px!important;}.search-header{width:1900px!important;padding:0!important;margin-left:auto!important;margin-right:auto!important;}.search-header .nav-tabs{width:1900px!important;margin:0!important;box-sizing:border-box!important;}#waterfall_h .movie-box{margin:0!important;}.alert-common{width:1900px!important;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box!important;}');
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
                    let enforce = () => { let wc = document.querySelector('#waterfall_h'); if (wc) [...wc.children].filter(el=>!el.classList.contains('item')).forEach(w=>{ [...w.querySelectorAll(':scope>.item')].forEach(it=>wc.appendChild(it)); if (!w.querySelector('.item')) w.remove(); }); if (wc && !/actress/i.test(location.pathname)) { document.body.classList.add('sky-uncensored'); let few = wc.querySelectorAll('.item').length < 6; wc.style.setProperty('justify-content', few ? 'start' : 'center', 'important'); if (few) { let it = wc.querySelector('.item'), tb = document.querySelector('.nav-tabs'); if (it && tb) { let diff = tb.getBoundingClientRect().left - it.getBoundingClientRect().left; if (Math.abs(diff) > 0.5) wc.style.setProperty('margin-left', ((parseFloat(getComputedStyle(wc).marginLeft) || 0) + diff) + 'px', 'important'); } } else { let it2 = wc.querySelector('.item'), tb2 = document.querySelector('.nav-tabs'); if (it2 && tb2) { let d2 = tb2.getBoundingClientRect().left - it2.getBoundingClientRect().left; if (Math.abs(d2) > 0.5) wc.style.setProperty('margin-left', ((parseFloat(getComputedStyle(wc).marginLeft) || 0) + d2) + 'px', 'important'); } else wc.style.setProperty('margin-left', 'auto', 'important'); } } fixCovers(); restructure(); sortItems();
                        $("#waterfall_h .item").each((i, el) => {
                            el.style.setProperty("position", "static", "important");
                            el.style.setProperty("top", "auto", "important");
                            el.style.setProperty("left", "auto", "important");
                        });
                        restructure();
                    };
                    prepareBusList=enforce;
                    if(!/bus|javsee|seejav/i.test(location.hostname)) setInterval(enforce,200);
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
                if (prepareBusList) {
                    prepareBusList();
                    const list=document.getElementById('waterfall_h');
                    if(list && /bus|javsee|seejav/i.test(location.hostname)){
                        document.documentElement.classList.add('jp-bus-list-ready');
                        let pending=false;
                        const schedule=()=>{
                            if(pending) return;
                            pending=true;
                            requestAnimationFrame(()=>{pending=false;prepareBusList();});
                        };
                        new MutationObserver(records=>{
                            if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1 &&
                                (n.matches('.item,.movie-box,.photo-info') || n.querySelector('.item'))))) schedule();
                        }).observe(list,{childList:true,subtree:true});
                        window.addEventListener('resize',schedule,{passive:true});
                    }
                }

                //获取番号影片详情页的番号  例如：https://www.javbus.com/AVVR-323
                if ($('.header').length && $('meta[name="keywords"]').length) {
                    let AVID = this.getAvidAndChgPage();
                    Common.addBrowseJavidCache(AVID);

                    //加入坐标div，辅助插入元素
                    $('.row.movie .info p.header').first().before('<p id="zuobiao"><strong>JavDB评分:</strong> 加载中…</p>');
                    let $p_zuobiao = $('#zuobiao');
                    if(!$p_zuobiao.length) $p_zuobiao=$('<p id="zuobiao">JavDB评分: 加载中…</p>').appendTo($('.info').first());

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
                        const dmmRow=$('<p><strong>DMM 评:</strong> 加载中…</p>').insertBefore($p_zuobiao);
                        setTimeout(()=>{if(dmmRow[0].isConnected) dmmRow.text('DMM 评: 暂无数据');},12000);
                        let p1 = Common.getDmmData(`https://www.dmm.co.jp/digital/videoa/-/detail/=/cid=${Common.getDmmId(a_imgs[0].href)}/`);
                        p1.then((dmmData) => {
                            dmmRow.replaceWith(`
                                <p>
                                    <span class="header">
                                        <a target="_blank" href="${dmmData.url}" style="color: blue;">
                                        DMM&nbsp;评:</a>
                                    </span>
                                    ${dmmData.score.replace("点", "分")}, ${dmmData.user_num}人评, ${dmmData.collect_num}收藏
                                </p>
                            `);
                        }).catch(()=>dmmRow.text('DMM 评: 暂无数据'));
                    }

                    //加入javdb评分数据
                    setTimeout(()=>{if($p_zuobiao[0]?.isConnected) $p_zuobiao.text('JavDB评分: 暂无数据');},12000);
                    Common.getJavDbData(AVID).then((javdbData) => {
                        let score = javdbData.score.trim().replace("由", "").replace("人評價", "人评");
                        $p_zuobiao.replaceWith(`
                            <p>
                                <span class="header"><a target="_blank" href="${javdbData.url}" style="color: blue;">JavDB评分:</a></span>
                                ${score}
                            </p>
                        `);
                    }).catch(()=>$p_zuobiao.text('JavDB评分: 暂无数据'));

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
                        GM_addStyle(`
                            html body table#magnet-table[data-jp-status] {
                                display:grid!important;grid-template-columns:1fr!important;
                                grid-template-rows:42px!important;gap:0!important;padding:0!important;
                                height:42px!important;box-sizing:border-box!important;
                            }
                            html body table#magnet-table[data-jp-status] > * {
                                display:none!important;
                            }
                            html body table#magnet-table[data-jp-status]::after {
                                content:attr(data-jp-status)!important;
                                visibility:visible!important;display:block!important;
                                grid-column:1/-1;text-align:center;color:#777;
                                font-size:14px;line-height:42px;padding:0;
                            }
                        `);
                        let timeout;
                        const processMagnetTable = () => {
                            clearTimeout(timeout);
                            if (targetNode.querySelector('a[href^="magnet:" i],tr[maglink^="magnet:" i]')) {
                                targetNode.style.setProperty('--jp-mag-height','42px');
                                targetNode.removeAttribute('data-jp-status');
                                this.javbusUs();
                                targetNode.style.setProperty('visibility','visible','important');
                                return;
                            }
                            const message = targetNode.textContent;
                            const failed = /失敗|失败|錯誤|错误|error|failed/i.test(message);
                            const empty = /(?:暫無|暂无|沒有|没有|無此|无此|找不到|查無|查无|no (?:magnet|result|data|torrent))/i.test(message);
                            targetNode.dataset.jpStatus = failed ? '磁链加载失败，请刷新重试' :
                                empty ? '暂无磁链' : '正在加载磁链…';
                            if(failed || empty) targetNode.style.setProperty('--jp-mag-height','42px');
                            if (!failed && !empty) timeout = setTimeout(() => {
                                targetNode.style.setProperty('--jp-mag-height','42px');
                                targetNode.dataset.jpStatus = /loading|載入中|加载中|讀取中/i.test(targetNode.textContent)
                                    ? '磁链加载较慢，请稍候或刷新重试' : '暂无磁链';
                            }, 5000);
                        };

                        // 先处理已经加载的磁链
                        processMagnetTable();

                        // 再监听后续异步加载的磁链
                        const observer = new MutationObserver(() => {
                            processMagnetTable();
                        });

                        observer.observe(targetNode, {
                            attributes:true, attributeFilter:["href"], characterData:true,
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

                // JavDB 顶栏快捷设置，与油猴菜单共用同一面板。
                setupNavSettings();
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
                        #search-bar-container .search-bar-wrap .button,#search-bar-container .search-bar-wrap button:not(.sky-filter-btn){border:0!important;background:transparent!important;color:${tx}!important;height:100%!important;align-self:stretch!important;margin-left:8px!important;box-sizing:border-box!important;}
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

                `);
                initSearchFilter();
                // 全站容器撑宽与瀑布流列表页一致
                GM_addStyle(`
                    section.section>.container{max-width:calc(100% - 32px)!important;width:auto!important;}
                `);
                // 兼容没有固定类名的热搜行，避开输入区和搜索建议。
                setupHotWords();
                // 默认搜索及热搜使用“全部”，明确选择影片时保留原站查询参数。
                (() => {
                    if (!/^\/search\/?$/.test(location.pathname)) return;
                    const movie = [...document.querySelectorAll('.tabs.is-boxed li a[href]')]
                        .find(a => a.textContent.trim() === '影片');
                    if (!movie) return;
                    const li = movie.closest('li'), group = li.parentElement;
                    const query = new URLSearchParams(location.search);
                    const filter = query.getAll('f').at(-1);
                    const movieURL = new URL(movie.href);
                    const allURL = new URL(movie.href);
                    allURL.searchParams.set('f','all');
                    allURL.searchParams.delete('jp_view');
                    movieURL.searchParams.set('jp_view','movies');
                    movie.href = movieURL.href;
                    let all = [...group.querySelectorAll('li a')].find(a=>a.textContent.trim()==='全部');
                    if (!all) {
                        all = document.createElement('a');
                        all.textContent = '全部';
                        const entry = document.createElement('li');
                        entry.append(all);
                        li.before(entry);
                    }
                    all.classList.add('sky-all-tab');
                    all.href = allURL.href;
                    const allLi = all.closest('li');
                    const active = group.querySelector(':scope > li.is-active');
                    const explicitMovie = query.get('jp_view')==='movies';
                    const defaultSearch = !filter && (!active || active===li || active===allLi);
                    if (filter==='all' || defaultSearch || (explicitMovie && active===li)) {
                        const selected = explicitMovie && filter!=='all' ? li : allLi;
                        for (const item of group.children) {
                            if (!item.matches('li')) continue;
                            item.classList.toggle('is-active',item===selected);
                            const link=item.querySelector('a');
                            if (!link) continue;
                            if (item===selected) link.setAttribute('aria-current','page');
                            else link.removeAttribute('aria-current');
                        }
                    }
                })();
                // 搜索页优先使用网站给出的演员入口，兼容简繁中文及数量后缀。
                (async () => {
                    if (!/^\/search\/?$/.test(location.pathname)) return;
                    const here = new URL(location.href);
                    const keyword = here.searchParams.get('q');
                    if (!keyword || here.searchParams.get('jp_view')==='movies' || document.querySelector('.sky-actor-row')) return;
                    const log = (...args) => console.info('[JavPlus] 演员搜索', ...args);
                    const isActor = a => /^(?:演[员員]|女[优優]|actors?|actresses?)(?:[（(\[]?\d+[）)\]]?)?$/i.test(a.textContent.replace(/\s/g,''));
                    const findTab = () => [...document.querySelectorAll('a[href]')].find(a => {
                        const u = new URL(a.href, here);
                        return u.origin === here.origin && !a.getAttribute('href').startsWith('#') &&
                            (u.pathname.startsWith('/search') || u.searchParams.has('q')) &&
                            (isActor(a) || (/^(actors?|actress|stars?)$/i.test(u.searchParams.get('f')) && a.closest('.tabs,.main-tabs-wrap')));
                    });
                    if (/^(actors?|actress|stars?)$/i.test(here.searchParams.get('f'))) return;
                    let tab = findTab();
                    if (!tab) {
                        await new Promise(resolve => {
                            const observer = new MutationObserver(() => {
                                if (findTab()) finish();
                            });
                            const finish = () => { observer.disconnect(); clearTimeout(timer); resolve(); };
                            const timer = setTimeout(finish,2200);
                            observer.observe(document.body,{childList:true,subtree:true});
                        });
                        tab = findTab();
                    }
                    if (!tab) return log('未匹配到演员标签');
                    const url = new URL(tab.href, here);
                    if (tab.closest('li.is-active') || url.href === here.href) return;
                    url.searchParams.set('q',keyword);
                    inheritJavDBLocale(url);
                    // ICU Hans-Hant 单字映射，额外兼容常见日文异体字。
                    const table = pairs => new Map(pairs.match(/../gu).map(pair => [...pair]));
                    const traditional = table('万萬与與丑醜专專业業丛叢东東丝絲丢丟两兩严嚴丧喪个個丰豐临臨为為丽麗举舉么麼义義乌烏乐樂乔喬习習乡鄉书書买買乱亂争爭于於亏虧云雲亘亙亚亞产產亩畝亲親亵褻亸嚲亿億仅僅仆僕从從仑侖仓倉仪儀们們价價众眾优優会會伛傴伞傘伟偉传傳伣俔伤傷伥倀伦倫伧傖伪偽伫佇体體佣傭佥僉侠俠侣侶侥僥侦偵侧側侨僑侩儈侪儕侬儂俣俁俦儔俨儼俩倆俪儷俫倈俭儉债債倾傾偬傯偻僂偾僨偿償傥儻傧儐储儲傩儺儿兒兑兌兖兗党黨兰蘭关關兴興兹茲养養兽獸冁囅内內冈岡册冊写寫军軍农農冯馮冲衝决決况況冻凍净淨凄淒凉涼减減凑湊凛凜几幾凤鳳凫鳧凭憑凯凱击擊凿鑿刍芻刘劉则則刚剛创創删刪别別刬剗刭剄刹剎刽劊刿劌剀剴剂劑剐剮剑劍剥剝剧劇劝勸办辦务務劢勱动動励勵劲勁劳勞势勢勋勳勚勩匀勻匦匭匮匱区區医醫华華协協单單卖賣占佔卢盧卤鹵卧臥卫衛却卻厂廠厅廳历歷厉厲压壓厌厭厍厙厐龎厕廁厘釐厢廂厣厴厦廈厨廚厩廄厮廝县縣叁叄参參叆靉叇靆双雙发發变變叙敘叠疊叶葉号號叹嘆叽嘰后後吓嚇吕呂吗嗎吣唚吨噸听聽启啓吴吳呐吶呒嘸呓囈呕嘔呖嚦呗唄员員呙咼呛嗆呜嗚咏詠咙嚨咛嚀咝噝咤吒响響哑啞哒噠哓嘵哔嗶哕噦哗嘩哙噲哜嚌哝噥哟喲唛嘜唝嗊唠嘮唡啢唢嗩唤喚啧嘖啬嗇啭囀啮嚙啰囉啴嘽啸嘯喂餵喷噴喽嘍喾嚳嗫囁嗳噯嘘噓嘤嚶嘱囑噜嚕嚣囂团團园園囱囪围圍囵圇国國图圖圆圓圣聖圹壙场場坂阪坏壞块塊坚堅坛壇坜壢坝壩坞塢坟墳坠墜垄壟垅壠垆壚垒壘垦墾垩堊垫墊垭埡垯墶垱壋垲塏垴堖埘塒埙塤埚堝埯垵堑塹堕墮塆壪墙牆壮壯声聲壳殼壶壺壸壼处處备備复復够夠头頭夸誇夹夾夺奪奁奩奂奐奋奮奖獎奥奧妆妝妇婦妈媽妩嫵妪嫗妫媯姗姍姹奼娄婁娅婭娆嬈娇嬌娈孌娱娛娲媧娴嫻婳嫿婴嬰婵嬋婶嬸媪媼媭嬃嫒嬡嫔嬪嫱嬙嬷嬤孙孫学學孪孿宁寧宝寶实實宠寵审審宪憲宫宮宽寬宾賓寝寢对對寻尋导導寿壽将將尔爾尘塵尝嘗尧堯尴尷尸屍尽盡层層屃屓屉屜届屆属屬屡屢屦屨屿嶼岁歲岂豈岖嶇岗崗岘峴岙嶴岚嵐岛島岭嶺岽崬岿巋峃嶨峄嶧峡峽峣嶢峤嶠峥崢峦巒崂嶗崃崍崄嶮崭嶄嵘嶸嵚嶔嵝嶁巅巔巩鞏巯巰币幣帅帥师師帏幃帐帳帘簾帜幟带帶帧幀帮幫帱幬帻幘帼幗幂冪干乾并並广廣庄莊庆慶庐廬庑廡库庫应應庙廟庞龐废廢庼廎廪廩开開异異弃棄弑弒张張弥彌弪弳弯彎弹彈强強归歸当當录錄彟彠彦彥彷徬彻徹征徵径徑徕徠忆憶忏懺忧憂忾愾怀懷态態怂慫怃憮怄慪怅悵怆愴怜憐总總怼懟怿懌恋戀恒恆恳懇恶惡恸慟恹懨恺愷恻惻恼惱恽惲悦悅悫愨悬懸悭慳悮悞悯憫惊驚惧懼惨慘惩懲惫憊惬愜惭慚惮憚惯慣愠慍愤憤愦憒愿願慑懾慭憖懑懣懒懶懔懍戆戇戋戔戏戲戗戧战戰戬戩戯戱户戶扑撲执執扩擴扪捫扫掃扬揚扰擾抚撫抛拋抟摶抠摳抡掄抢搶护護报報担擔拟擬拢攏拣揀拥擁拦攔拧擰拨撥择擇挂掛挚摯挛攣挜掗挝撾挞撻挟挾挠撓挡擋挢撟挣掙挤擠挥揮挦撏挽輓捝挩捞撈损損捡撿换換捣搗据據掳擄掴摑掷擲掸撣掺摻掼摜揽攬揾搵揿撳搀攙搁擱搂摟搅攪携攜摄攝摅攄摆擺摇搖摈擯摊攤撄攖撑撐撵攆撷擷撸擼撺攛擞擻攒攢敌敵敛斂敩斆数數斋齋斓斕斗鬥斩斬断斷无無旧舊时時旷曠旸暘昙曇昵暱昼晝昽曨显顯晋晉晒曬晓曉晔曄晕暈晖暉暂暫暧曖术術朴樸机機杀殺杂雜权權杆桿杠槓条條来來杨楊杩榪杰傑极極构構枞樅枢樞枣棗枥櫪枧梘枨棖枪槍枫楓枭梟柜櫃柠檸柽檉栀梔栅柵标標栈棧栉櫛栊櫳栋棟栌櫨栎櫟栏欄树樹栖棲样樣栾欒桠椏桡橈桢楨档檔桤榿桥橋桦樺桧檜桨槳桩樁梦夢梼檮梾棶梿槤检檢棁梲棂櫺棱稜椁槨椟櫝椠槧椤欏椭橢楼樓榄欖榅榲榇櫬榈櫚榉櫸槚檟槛檻槟檳槠櫧横橫樯檣樱櫻橥櫫橱櫥橹櫓橼櫞檩檁欢歡欤歟欧歐歼殲殁歿殇殤残殘殒殞殓殮殚殫殡殯殴毆毁毀毂轂毕畢毙斃毡氈毵毿氇氌气氣氢氫氩氬氲氳汇匯汉漢汤湯汹洶沉沈沟溝没沒沣灃沤漚沥瀝沦淪沧滄沨渢沩溈沪滬泄洩泞濘泪淚泶澩泷瀧泸瀘泺濼泻瀉泼潑泽澤泾涇洁潔洒灑洼窪浃浹浅淺浆漿浇澆浈湞浉溮浊濁测測浍澮济濟浏瀏浐滻浑渾浒滸浓濃浔潯浕濜涂塗涌湧涛濤涝澇涞淶涟漣涠潿涡渦涢溳涣渙涤滌润潤涧澗涨漲涩澀淀澱渊淵渌淥渍漬渎瀆渐漸渑澠渔漁渖瀋渗滲温溫湾灣湿濕溁濚溃潰溅濺溆漵溇漊滗潷滚滾滞滯滟灧滠灄满滿滢瀅滤濾滥濫滦灤滨濱滩灘滪澦漓灕漤灠潆瀠潇瀟潋瀲潍濰潜潛潴瀦澛瀂澜瀾濑瀨濒瀕灏灝灭滅灯燈灵靈灾災灿燦炀煬炉爐炖燉炜煒炝熗点點炼煉炽熾烁爍烂爛烃烴烛燭烟煙烦煩烧燒烨燁烩燴烫燙烬燼热熱焕煥焖燜焘燾煴熅爱愛爷爺牍牘牦氂牵牽牺犧犊犢状狀犷獷犸獁犹猶狈狽狝獮狞獰独獨狭狹狮獅狯獪狰猙狱獄狲猻猃獫猎獵猕獼猡玀猪豬猫貓猬蝟献獻獭獺玑璣玙璵玚瑒玛瑪玮瑋环環现現玱瑲玺璽珐琺珑瓏珰璫珲琿琎璡琏璉琐瑣琼瓊瑶瑤瑷璦璎瓔瓒瓚瓮甕瓯甌电電画畫畅暢畴疇疖癤疗療疟瘧疠癘疡瘍疬癧疭瘲疮瘡疯瘋疱皰疴痾痈癰痉痙痒癢痖瘂痨癆痪瘓痫癇瘅癉瘆瘮瘗瘞瘘瘻瘪癟瘫癱瘾癮瘿癭癞癩癣癬癫癲皑皚皱皺皲皸盏盞盐鹽监監盖蓋盗盜盘盤眍瞘眦眥眬矓着著睁睜睐睞睑瞼睾睪瞆瞶瞒瞞瞩矚矫矯矶磯矾礬矿礦砀碭码碼砖磚砗硨砚硯砜碸砺礪砻礱砾礫础礎硁硜硕碩硖硤硗磽硙磑硚礄确確硷礆碍礙碛磧碜磣碱鹼礴礡礼禮祃禡祎禕祢禰祯禎祷禱祸禍禀稟禄祿禅禪离離秃禿秆稈种種积積称稱秽穢秾穠稆穭税稅稣穌稳穩穑穡穷窮窃竊窍竅窎窵窑窯窜竄窝窩窥窺窦竇窭窶竖竪竞競笃篤笋筍笔筆笕筧笺箋笼籠笾籩筑築筚篳筛篩筜簹筝箏筹籌筼篔签簽简簡箓籙箦簀箧篋箨籜箩籮箪簞箫簫篑簣篓簍篮籃篯籛篱籬簖籪籁籟籴糴类類籼秈粜糶粝糲粤粵粪糞粮糧糁糝糇餱紧緊絷縶纟糹纠糾纡紆红紅纣紂纤纖纥紇约約级級纨紈纩纊纪紀纫紉纬緯纭紜纮紘纯純纰紕纱紗纲綱纳納纴紝纵縱纶綸纷紛纸紙纹紋纺紡纻紵纼紖纽紐纾紓线線绀紺绁紲绂紱练練组組绅紳细細织織终終绉縐绊絆绋紼绌絀绍紹绎繹经經绐紿绑綁绒絨结結绔絝绕繞绖絰绗絎绘繪给給绚絢绛絳络絡绝絕绞絞统統绠綆绡綃绢絹绣繡绤綌绥綏绦縧继繼绨綈绩績绪緒绫綾绬緓续續绮綺绯緋绰綽绱緔绲緄绳繩维維绵綿绶綬绷繃绸綢绹綯绺綹绻綣综綜绽綻绾綰绿綠缀綴缁緇缂緙缃緗缄緘缅緬缆纜缇緹缈緲缉緝缊縕缋繢缌緦缍綞缎緞缏緶缐線缑緱缒縋缓緩缔締缕縷编編缗緡缘緣缙縉缚縛缛縟缜縝缝縫缞縗缟縞缠纏缡縭缢縊缣縑缤繽缥縹缦縵缧縲缨纓缩縮缪繆缫繅缬纈缭繚缮繕缯繒缰繮缱繾缲繰缳繯缴繳缵纘罂罌网網罗羅罚罰罢罷罴羆羁羈羟羥羡羨翘翹翙翽翚翬耢耮耧耬耸聳耻恥聂聶聋聾职職聍聹联聯聩聵聪聰肃肅肠腸肤膚肮骯肾腎肿腫胀脹胁脅胆膽胜勝胧朧胨腖胪臚胫脛胶膠脉脈脍膾脏髒脐臍脑腦脓膿脔臠脚腳脱脫脶腡脸臉腊臘腌醃腘膕腭齶腻膩腽膃腾騰膑臏膻羶臜臢舆輿舍捨舣艤舰艦舱艙舻艫艰艱艳艷艺藝节節芈羋芗薌芜蕪芦蘆苁蓯苇葦苈藶苋莧苌萇苍蒼苎苧苏蘇苧薴苹蘋范範茎莖茏蘢茑蔦茔塋茕煢茧繭荆荊荐薦荙薘荚莢荛蕘荜蓽荞蕎荟薈荠薺荡蕩荣榮荤葷荥滎荦犖荧熒荨蕁荩藎荪蓀荫蔭荬蕒荭葒荮葤药藥莅蒞莱萊莲蓮莳蒔莴萵莶薟获獲莸蕕莹瑩莺鶯莼蒓萚蘀萝蘿萤螢营營萦縈萧蕭萨薩葱蔥蒇蕆蒉蕢蒋蔣蒌蔞蓝藍蓟薊蓠蘺蓣蕷蓥鎣蓦驀蔂虆蔷薔蔹蘞蔺藺蔼藹蕰薀蕲蘄蕴蘊薮藪藓蘚蘖櫱虏虜虑慮虚虛虫蟲虬虯虮蟣虱蝨虽雖虾蝦虿蠆蚀蝕蚁蟻蚂螞蚕蠶蚝蠔蚬蜆蛊蠱蛎蠣蛏蟶蛮蠻蛰蟄蛱蛺蛲蟯蛳螄蛴蠐蜕蛻蜗蝸蜡蠟蝇蠅蝈蟈蝉蟬蝎蠍蝼螻蝾蠑螀螿螨蟎蟏蠨衅釁衔銜补補衬襯衮袞袄襖袅裊袆褘袜襪袭襲袯襏装裝裆襠裈褌裢褳裣襝裤褲裥襇褛褸褴襤襕襴见見观觀觃覎规規觅覓视視觇覘览覽觉覺觊覬觋覡觌覿觍覥觎覦觏覯觐覲觑覷觞觴触觸觯觶訚誾詟讋誉譽誊謄讠訁计計订訂讣訃认認讥譏讦訐讧訌讨討让讓讪訕讫訖讬託训訓议議讯訊记記讱訒讲講讳諱讴謳讵詎讶訝讷訥许許讹訛论論讻訩讼訟讽諷设設访訪诀訣证證诂詁诃訶评評诅詛识識诇詗诈詐诉訴诊診诋詆诌謅词詞诎詘诏詔诐詖译譯诒詒诓誆诔誄试試诖詿诗詩诘詰诙詼诚誠诛誅诜詵话話诞誕诟詬诠詮诡詭询詢诣詣诤諍该該详詳诧詫诨諢诩詡诪譸诫誡诬誣语語诮誚误誤诰誥诱誘诲誨诳誑说說诵誦诶誒请請诸諸诹諏诺諾读讀诼諑诽誹课課诿諉谀諛谁誰谂諗调調谄諂谅諒谆諄谇誶谈談谊誼谋謀谌諶谍諜谎謊谏諫谐諧谑謔谒謁谓謂谔諤谕諭谖諼谗讒谘諮谙諳谚諺谛諦谜謎谝諞谞諝谟謨谠讜谡謖谢謝谣謠谤謗谥謚谦謙谧謐谨謹谩謾谪謫谫謭谬謬谭譚谮譖谯譙谰讕谱譜谲譎谳讞谴譴谵譫谶讖豮豶贝貝贞貞负負贠貟贡貢财財责責贤賢败敗账賬货貨质質贩販贪貪贫貧贬貶购購贮貯贯貫贰貳贱賤贲賁贳貰贴貼贵貴贶貺贷貸贸貿费費贺賀贻貽贼賊贽贄贾賈贿賄赀貲赁賃赂賂赃贓资資赅賅赆贐赇賕赈賑赉賚赊賒赋賦赌賭赍賫赎贖赏賞赐賜赑贔赒賙赓賡赔賠赕賧赖賴赗賵赘贅赙賻赚賺赛賽赜賾赝贋赞贊赟贇赠贈赡贍赢贏赣贛赪赬赵趙赶趕趋趨趱趲趸躉跃躍跄蹌跞躒践踐跶躂跷蹺跸蹕跹躚跻躋踊踴踌躊踪蹤踬躓踯躑蹑躡蹒蹣蹰躕蹿躥躏躪躜躦躯軀车車轧軋轨軌轩軒轪軑轫軔转轉轭軛轮輪软軟轰轟轱軲轲軻轳轤轴軸轵軹轶軼轷軤轸軫轹轢轺軺轻輕轼軾载載轾輊轿轎辀輈辁輇辂輅较較辄輒辅輔辆輛辇輦辈輩辉輝辊輥辋輞辌輬辍輟辎輜辏輳辐輻辑輯辒轀输輸辔轡辕轅辖轄辗輾辘轆辙轍辚轔辞辭辩辯辫辮边邊辽遼达達迁遷过過迈邁运運还還这這进進远遠违違连連迟遲迩邇迳逕迹跡适適选選逊遜递遞逦邐逻邏遗遺遥遙邓鄧邝鄺邬鄔邮郵邹鄒邺鄴邻鄰郏郟郐鄶郑鄭郓鄆郦酈郧鄖郸鄲酂酇酝醖酦醱酱醬酽釅酾釃酿釀采採释釋鉴鑒銮鑾錾鏨钅釒钆釓钇釔针針钉釘钊釗钋釙钌釕钍釷钎釺钏釧钐釤钑鈒钒釩钓釣钔鍆钕釹钖鍚钗釵钘鈃钙鈣钚鈈钛鈦钜鉅钝鈍钞鈔钟鐘钠鈉钡鋇钢鋼钣鈑钤鈐钥鑰钦欽钧鈞钨鎢钩鈎钪鈧钫鈁钬鈥钭鈄钮鈕钯鈀钰鈺钱錢钲鉦钳鉗钴鈷钵鉢钶鈳钷鉕钸鈽钹鈸钺鉞钻鑽钼鉬钽鉭钾鉀钿鈿铀鈾铁鐵铂鉑铃鈴铄鑠铅鉛铆鉚铇鉋铈鈰铉鉉铊鉈铋鉍铌鈮铍鈹铎鐸铏鉶铐銬铑銠铒鉺铓鋩铔錏铕銪铖鋮铗鋏铘鋣铙鐃铚銍铛鐺铜銅铝鋁铞銱铟銦铠鎧铡鍘铢銖铣銑铤鋌铥銩铦銛铧鏵铨銓铩鎩铪鉿铫銚铬鉻铭銘铮錚铯銫铰鉸铱銥铲鏟铳銃铴鐋铵銨银銀铷銣铸鑄铹鐒铺鋪铻鋙铼錸铽鋱链鏈铿鏗销銷锁鎖锂鋰锃鋥锄鋤锅鍋锆鋯锇鋨锈鏽锉銼锊鋝锋鋒锌鋅锍鋶锎鐦锏鐧锐銳锑銻锒鋃锓鋟锔鋦锕錒锖錆锗鍺锘鍩错錯锚錨锛錛锜錡锝鍀锞錁锟錕锠錩锡錫锢錮锣鑼锤錘锥錐锦錦锧鑕锨鍁锩錈锪鍃锫錇锬錟锭錠键鍵锯鋸锰錳锱錙锲鍥锳鍈锴鍇锵鏘锶鍶锷鍔锸鍤锹鍬锺鍾锻鍛锼鎪锽鍠锾鍰锿鎄镀鍍镁鎂镂鏤镃鎡镄鐨镅鎇镆鏌镇鎮镈鎛镉鎘镊鑷镋鎲镌鐫镍鎳镎鎿镏鎦镐鎬镑鎊镒鎰镓鎵镔鑌镕鎔镖鏢镗鏜镘鏝镙鏍镚鏰镛鏞镜鏡镝鏑镞鏃镟鏇镠鏐镡鐔镢鐝镣鐐镤鏷镥鑥镦鐓镧鑭镨鐠镩鑹镪鏹镫鐙镬鑊镭鐳镮鐶镯鐲镰鐮镱鐿镲鑔镳鑣镴鑞镵鑱镶鑲长長门門闩閂闪閃闫閆闬閈闭閉问問闯闖闰閏闱闈闲閒闳閎间間闵閔闶閌闷悶闸閘闹鬧闺閨闻聞闼闥闽閩闾閭闿闓阀閥阁閣阂閡阃閫阄鬮阅閱阆閬阇闍阈閾阉閹阊閶阋鬩阌閿阍閽阎閻阏閼阐闡阑闌阒闃阓闠阔闊阕闋阖闔阗闐阘闒阙闕阚闞阛闤队隊阳陽阴陰阵陣阶階际際陆陸陇隴陈陳陉陘陕陝陧隉陨隕险險随隨隐隱隶隸隽雋难難雏雛雠讎雳靂雾霧霁霽霡霢霭靄靓靚静靜靥靨鞑韃鞒鞽鞯韉韦韋韧韌韨韍韩韓韪韙韫韞韬韜韵韻页頁顶頂顷頃顸頇项項顺順须須顼頊顽頑顾顧顿頓颀頎颁頒颂頌颃頏预預颅顱领領颇頗颈頸颉頡颊頰颋頲颌頜颍潁颎熲颏頦颐頤频頻颒頮颓頹颔頷颕頴颖穎颗顆题題颙顒颚顎颛顓颜顏额額颞顳颟顢颠顛颡顙颢顥颤顫颥顬颦顰颧顴风風飏颺飐颭飑颮飒颯飓颶飔颸飕颼飖颻飗飀飘飄飙飆飚飈飞飛飨饗餍饜饣飠饤飣饥飢饦飥饧餳饨飩饩餼饪飪饫飫饬飭饭飯饮飲饯餞饰飾饱飽饲飼饳飿饴飴饵餌饶饒饷餉饸餄饹餎饺餃饻餏饼餅饽餑饾餖饿餓馀餘馁餒馂餕馃餜馄餛馅餡馆館馇餷馈饋馉餶馊餿馋饞馌饁馍饃馎餺馏餾馐饈馑饉馒饅馓饊馔饌馕饢马馬驭馭驮馱驯馴驰馳驱驅驲馹驳駁驴驢驵駔驶駛驷駟驸駙驹駒驺騶驻駐驼駝驽駑驾駕驿驛骀駘骁驍骂罵骃駰骄驕骅驊骆駱骇駭骈駢骉驫骊驪骋騁验驗骍騂骎駸骏駿骐騏骑騎骒騍骓騅骔騌骕驌骖驂骗騙骘騭骙騤骚騷骛騖骜驁骝騮骞騫骟騸骠驃骡騾骢驄骣驏骤驟骥驥骦驦骧驤髅髏髋髖髌髕鬓鬢鬶鬹魇魘魉魎鱼魚鱽魛鱾魢鱿魷鲀魨鲁魯鲂魴鲃䰾鲄魺鲅鮁鲆鮃鲇鮎鲈鱸鲉鮋鲊鮓鲋鮒鲌鮊鲍鮑鲎鱟鲏鮍鲐鮐鲑鮭鲒鮚鲓鮳鲔鮪鲕鮞鲖鮦鲗鰂鲘鮜鲙鱠鲚鱭鲛鮫鲜鮮鲝鮺鲞鮝鲟鱘鲠鯁鲡鱺鲢鰱鲣鰹鲤鯉鲥鰣鲦鰷鲧鯀鲨鯊鲩鯇鲪鮶鲫鯽鲬鯒鲭鯖鲮鯪鲯鯕鲰鯫鲱鯡鲲鯤鲳鯧鲴鯝鲵鯢鲶鯰鲷鯛鲸鯨鲹鰺鲺鯴鲻鯔鲼鱝鲽鰈鲾鰏鲿鱨鳀鯷鳁鰮鳂鰃鳃鰓鳄鰐鳅鰍鳆鰒鳇鰉鳈鰁鳉鱂鳊鯿鳋鰠鳌鰲鳍鰭鳎鰨鳏鰥鳐鰩鳑鰟鳒鰜鳓鰳鳔鰾鳕鱈鳖鱉鳗鰻鳘鰵鳙鱅鳚䲁鳛鰼鳜鱖鳝鱔鳞鱗鳟鱒鳠鱯鳡鱤鳢鱧鳣鱣鳤䲘鸟鳥鸠鳩鸡雞鸢鳶鸣鳴鸤鳲鸥鷗鸦鴉鸧鶬鸨鴇鸩鴆鸪鴣鸫鶇鸬鸕鸭鴨鸮鴞鸯鴦鸰鴒鸱鴟鸲鴝鸳鴛鸴鷽鸵鴕鸶鷥鸷鷙鸸鴯鸹鴰鸺鵂鸻鴴鸼鵃鸽鴿鸾鸞鸿鴻鹀鵐鹁鵓鹂鸝鹃鵑鹄鵠鹅鵝鹆鵒鹇鷳鹈鵜鹉鵡鹊鵲鹋鶓鹌鵪鹍鵾鹎鵯鹏鵬鹐鵮鹑鶉鹒鶊鹓鵷鹔鷫鹕鶘鹖鶡鹗鶚鹘鶻鹙鶖鹚鷀鹛鶥鹜鶩鹝鷊鹞鷂鹟鶲鹠鶹鹡鶺鹢鷁鹣鶼鹤鶴鹥鷖鹦鸚鹧鷓鹨鷚鹩鷯鹪鷦鹫鷲鹬鷸鹭鷺鹮䴉鹯鸇鹰鷹鹱鸌鹲鸏鹳鸛鹴鸘鹾鹺麦麥麸麩麹麴黄黃黉黌黡黶黩黷黪黲黾黽鼋黿鼍鼉鼗鞀鼹鼴齐齊齑齏齿齒龀齔龁齕龂齗龃齟龄齡龅齙龆齠龇齜龈齦龉齬龊齪龋齲龌齷龙龍龚龔龛龕龟龜鿎䃮鿏䥑鿔鎶鿭鉨');
                    const simplified = new Map([...traditional].map(([a,b])=>[b,a]));
                    const japanese = table('澤沢櫻桜廣広邊辺龍竜濱浜齋斎國国島嶋');
                    for (const [a,b] of japanese) simplified.set(b,simplified.get(a)||a);
                    const convert = (text,map) => [...text].map(c=>map.get(c)||c).join('');
                    const normalize = text => convert(text.normalize('NFKC').toLowerCase().replace(/\s/g,''),simplified);
                    const key = normalize(keyword);
                    if (!key) return;
                    const rank = name => {
                        const n = normalize(name);
                        return n===key ? 0 : n.startsWith(key) ? 1 : n.includes(key) ? 2 : 3;
                    };
                    const variants = () => {
                        if (!/^[\p{Script=Han}ぁ-ヿ]{2,12}$/u.test(key)) return [];
                        const full = convert(key,traditional);
                        // 已知姓名只用于补查，卡片必须来自站内结果。
                        return [...new Set(['村上悠華'].filter(name=>rank(name)<=1)
                            .concat(full,key,convert(full,japanese)))].filter(q=>q!==keyword).slice(0,2);
                    };
                    const results = new Map();
                    const collect = async query => {
                        url.searchParams.set('q',query);
                        const response = await fetch(url,{credentials:'same-origin',mode:'same-origin'});
                        if (!response.ok) return log('请求失败',response.status);
                        const doc = new DOMParser().parseFromString(await response.text(),'text/html');
                        if (/Please take a rest/i.test(doc.body.textContent)) return log('站点限流');
                        const cards = doc.querySelectorAll('a[href*="/actors/"],a[href*="/actor/"],.actors a[href],.actor-list a[href],.actor-box a[href],a.actor-box[href]');
                        for (const card of cards) {
                            const link = new URL(card.getAttribute('href'),response.url);
                            if (link.origin !== here.origin || results.has(link.pathname) ||
                                !/^\/(?:actors?|actress|stars?)\/[^/]+\/?$/i.test(link.pathname) ||
                                card.closest('nav,footer,.navbar,.pagination,.video-detail')) continue;
                            const img = card.querySelector('img');
                            const name = (card.querySelector('.actor-name,.name,strong')?.textContent?.trim() ||
                                card.textContent.trim() || card.title || img?.alt || '').trim();
                            if (!name || /^(有[碼码]|[無无][碼码]|[歐欧]美)$/.test(name)) continue;
                            const score = rank(name);
                            if (score===3) continue;
                            results.set(link.pathname,{name,link,img,score,base:response.url});
                        }
                        return true;
                    };
                    if (!await collect(keyword)) return;
                    for (const query of variants()) {
                        if ([...results.values()].some(r=>r.score===0)) break;
                        if ([...results.values()].some(r=>r.name===query)) continue;
                        try { if (!await collect(query)) break; }
                        catch { break; }
                    }
                    const matches = [...results.values()].sort((a,b)=>a.score-b.score);
                    if (!matches.length) return;
                    const grid = document.createElement('div');
                    grid.style.cssText='display:flex;gap:14px;flex-wrap:wrap';
                    GM_addStyle(`
                        .sky-actor-row .jp-actor {
                            display:block; flex:none; width:90px; text-align:center;
                            color:#303846; font-size:14px; font-weight:500; line-height:20px;
                            overflow-wrap:anywhere; text-decoration:none;
                        }
                        .sky-actor-row .jp-avatar {
                            display:grid; place-items:center; width:100%; aspect-ratio:1;
                            border-radius:10px; overflow:hidden; margin-bottom:6px;
                            background:#f0f2f5; color:#687384; font-size:24px;
                        }
                        .sky-actor-row .jp-avatar img {
                            display:block; width:100%; height:100%; min-height:0;
                            object-fit:cover; object-position:center 30%; grid-area:1/1;
                        }
                        .sky-actor-row .jp-actor:is(:hover,:focus-visible) .jp-avatar {
                            box-shadow:0 0 0 2px var(--jp-accent);
                        }
                        .sky-actor-row button[hidden] {display:none!important}
                        .sky-actor-row button:is(:hover,:focus-visible) {border-color:var(--jp-accent)!important}
                    `);

                    for (const {name,link,img,base} of matches) {
                        const a = document.createElement('a');
                        a.href = link.href;
                        a.target = '_blank';
                        a.rel = 'noopener';
                        a.className='jp-actor';
                        a.title=name;
                        const avatar=document.createElement('span');
                        avatar.className='jp-avatar';
                        avatar.setAttribute('aria-hidden','true');
                        const fallback=()=>{ avatar.textContent=Array.from(name)[0]; };
                        a.append(avatar);
                        const src = img?.dataset.src || img?.dataset.original || img?.dataset.lazySrc || img?.getAttribute('src');
                        if (src) {
                            const photo = document.createElement('img');
                            photo.alt = '';
                            photo.loading='lazy';
                            photo.onerror = fallback;
                            photo.src = new URL(src,base).href;
                            avatar.append(photo);
                        } else fallback();
                        a.append(document.createTextNode(name));
                        grid.append(a);
                    }
                    if (new URL(location.href).searchParams.get('q') !== keyword || document.querySelector('.sky-actor-row')) return;
                    const row = document.createElement('section');
                    row.className='sky-actor-row';
                    row.style.cssText='background:white;padding:14px 16px;margin:0 0 16px;border-radius:8px';
                    row.style.setProperty('--jp-accent',GM_getValue('search_theme_color','') || '#ff9300');
                    const title = document.createElement('div');
                    title.style.cssText='display:flex;align-items:center;justify-content:space-between;font-weight:600;margin-bottom:12px;color:#303846';
                    title.textContent='演员（'+matches.length+'）';
                    const toggle = document.createElement('button');
                    toggle.type='button';
                    toggle.style.cssText='cursor:pointer;font-size:13px;border:1px solid #dce1e7;border-radius:6px;background:#f8f9fb;color:#394353;padding:3px 10px';
                    title.append(toggle);
                    let expanded = false;
                    const actors = Array.from(grid.children);
                    const layoutActors = () => {
                        const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
                        const width = actors[0].getBoundingClientRect().width;
                        if (!width) return;
                        const capacity = Math.max(1, Math.floor((grid.clientWidth + gap) / (width + gap)));
                        const remaining = actors.length - capacity;
                        toggle.hidden = remaining <= 0;
                        toggle.textContent = expanded ? '收起' : '展开更多 (' + Math.max(0,remaining) + ')';
                        toggle.setAttribute('aria-expanded',String(expanded));
                        actors.forEach((a,i) => {
                            a.style.display = expanded || i < capacity ? 'block' : 'none';
                        });
                    };
                    toggle.onclick = () => { expanded = !expanded; layoutActors(); };
                    row.append(title,grid);
                    const anchor = document.querySelector('#waterfall.movie-list') || document.querySelector('.movie-list') ||
                        [...document.querySelectorAll('section.section .container *')].find(el=>!el.children.length && /^(暂时?无内容|暫無內容|暂无结果|暫無結果)$/.test(el.textContent.trim()));
                    if (anchor) anchor.before(row);
                    else if (tab.closest('.tabs')) tab.closest('.tabs').after(row);
                    else return log('未找到列表位置');
                    layoutActors();
                    new ResizeObserver(layoutActors).observe(grid);
                    log('已匹配',matches.length);
                })().catch(err=>console.warn('[JavPlus] 演员搜索异常',err.message));
                // 全站搜索框样式：列表页等其他界面同步应用主题色与等高对齐
                (() => {
                    let themeColor = GM_getValue('theme_enabled', GM_getValue('search_theme_color','') ? 1 : 0) ? GM_getValue('search_theme_color', '') : '';
                    let $input = $("input[type='text'],input[name='q']").filter((i, el) => $(el).is(":visible")).first();
                    if (!$input.length) return;
                    // 已嵌入的搜索栏使用独立样式，保留下面的全局主题规则。
                    let $node = $input.closest(".jp-nav-search").length ? $() : $input;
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
                        GM_addStyle("#tabs-container{border-top-color:" + themeColor + "!important;}.tabs.is-boxed,#search-bar-container.columns{display:flex!important;overflow:visible!important;max-width:100%!important;box-sizing:border-box!important;}section.section .container,#search-bar-container,#search-bar-container>.column{min-width:0!important;}.search-panel .control.is-expanded{flex:1 1 auto!important;min-width:0!important;}#video-search{width:100%!important;min-width:0!important;}nav.sub-header{display:none!important;}.loading,.is-loading-text{display:none!important;}#search-bar-container .tooltip::after{display:none!important;}#search-bar-container .tooltip::before{top:100%!important;bottom:auto!important;transform:translate(-85%,8px)!important;}.search-bar-wrap{max-width:100%!important;box-sizing:border-box!important;padding-right:16px!important;}#offusernum::-webkit-outer-spin-button,#offusernum::-webkit-inner-spin-button{-webkit-appearance:none!important;margin:0!important;}.tabs.is-boxed{border-bottom:none!important;}.tabs.is-boxed a:hover,.toolbar .button:hover{background-color:" + themeColor + "!important;color:" + themeText + "!important;}.tabs.main-tabs ul,.main-tabs-wrap{border-bottom:none!important;}.toolbar{padding-bottom:0!important;}.toolbar .buttons{margin-bottom:0!important;}.toolbar .button{color:#000!important;border:1px solid " + themeColor + "!important;margin-right:-1px!important;}.toolbar .button.is-selected,.toolbar .button.is-info{color:" + themeText + "!important;font-weight:bold!important;}.sky-sort-btn{background-color:#fff!important;color:#000!important;}.sky-sort-btn.is-selected{background-color:" + themeColor + "!important;color:" + themeText + "!important;font-weight:bold!important;}.sky-sort-btn:hover{background-color:" + themeColor + "!important;color:" + themeText + "!important;}.tabs.is-boxed ul{flex:none!important;border-bottom:none!important;}.tabs.is-boxed a{border:none!important;font-weight:normal!important;}.tabs.is-boxed ul{border-bottom:1px solid " + themeColor + "!important;}.tabs.is-boxed li.is-active a{background-color:" + themeColor + "!important;color:" + themeText + "!important;font-weight:bold!important;}.tabs,.tabs ul,.tabs a{border-bottom-color:" + themeColor + "!important;}.magnet-view{position:relative!important;}.magnet-view-menu{left:0!important;right:0!important;width:auto!important;min-width:100%!important;}.magnet-view-menu .dropdown-content{width:100%!important;}.magnet-view-menu button.dropdown-item.is-active{background-color:" + themeColor + "!important;color:" + themeText + "!important;}.magnet-view-menu button.dropdown-item:hover{background-color:" + themeColor + "!important;color:" + themeText + "!important;}");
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
                    const sectionColor = GM_getValue('search_theme_color', '');
                    const playTheme = sectionColor && GM_getValue('theme_enabled',1);
                    const themedHeaders = !skySimple && playTheme;
                    const headerBg = themedHeaders ? sectionColor : '#8a8a8a';
                    function styleHeading(bar){
                        bar.classList.add('jp-section-heading');
                        bar.style.setProperty('--jp-stripe',headerBg);
                        bar.style.setProperty('background','#fff','important');
                        bar.style.setProperty('color','#303744','important');
                    }
                    function themeRelatedHeading(section) {
                        if (skySimple) return;
                        const title = [...section.querySelectorAll('.message-header,header,.panel-heading,h1,h2,h3,h4,div,span,p,a')].find(el =>
                            /^(TA[（(][們们][）)][還还]出演[過过]|你可能也喜[歡欢])$/i.test(el.textContent.replace(/\s/g,'')));
                        if (!title) return;
                        const bar = title.closest('.message-header,.panel-heading,header') || title;
                        styleHeading(bar);
                        for (const el of [bar,...bar.querySelectorAll('*')]) {
                            el.style.setProperty('color','#303744','important');
                            if (el !== bar) el.style.setProperty('background-color','transparent','important');
                        }
                    }

                    let $sideCol = $(`<aside class="sky-side-col"></aside>`);
                    document.body.appendChild($sideCol[0]);
                    if(!skySimple){
                        const tabs=document.getElementById('tabs-container');
                        const host=tabs?.closest('[data-controller~="movie-tab"]') || tabs?.parentElement;
                        if(host?.querySelector('.tabs'))host.classList.add('jp-detail-tabs');
                    }
                    if (skySimple && $stills.length) { $stills.hide(); }
                    if (!skySimple && $stills.length) {
                        $stills.addClass('jp-still-grid');
                        const grid=$stills[0];
                        const stillLink=a=>a && /^https?:.*\.(?:jpe?g|webp|png|avif)(?:[?#]|$)/i.test(a.href) &&
                            !a.matches('[href*="trailer"],[href*="preview_video"],[data-type="video"]') &&
                            !a.closest('[class*="trailer"],[class*="preview-video"]') && !a.querySelector('video');
                        const clearTitle=a=>{
                            if(!stillLink(a))return;
                            a.removeAttribute('title');a.querySelectorAll('[title]').forEach(n=>n.removeAttribute('title'));
                        };
                        grid.querySelectorAll('a[href]').forEach(clearTitle);
                        grid.addEventListener('pointerover',e=>clearTitle(e.target.closest('a[href]')));
                        grid.addEventListener('click',e=>{
                            if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button)return;
                            const link=e.target.closest('a[href]');
                            if(!stillLink(link))return;
                            const photos=[...grid.querySelectorAll('a[href]')].filter(stillLink).map(a=>{
                                const pic=a.querySelector('img');
                                return pic && {pic,full:a.href,thumb:pic.currentSrc||pic.dataset.src||pic.src};
                            }).filter(Boolean);
                            const i=photos.findIndex(p=>link.contains(p.pic));
                            if(i<0)return;
                            e.preventDefault();e.stopImmediatePropagation();jpOpenStills(photos,i);
                        },true);
                        // 只预取临近视口的原图，原图解码成功再切换，保留预告片和灯箱入口。
                        const upgrade=new IntersectionObserver(entries=>{
                            for(const entry of entries){
                                if(!entry.isIntersecting)continue;
                                const img=entry.target;
                                upgrade.unobserve(img);
                                const full=img.closest('a[href]')?.href;
                                if(!full || !/^https?:.*\.(jpe?g|webp|png|avif)(?:[?#]|$)/i.test(full) ||
                                    full===img.currentSrc || img.closest('[class*="trailer"],[class*="preview-video"]'))continue;
                                const probe=new Image();
                                probe.fetchPriority='low';
                                probe.src=full;
                                probe.decode().then(()=>{
                                    if(!img.isConnected || probe.naturalWidth<=img.naturalWidth)return;
                                    img.removeAttribute('srcset');
                                    img.src=full;
                                }).catch(()=>{});
                            }
                        },{rootMargin:'160px'});
                        $stills.find('img').each((_,img)=>upgrade.observe(img));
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
                            img.style.setProperty("height", "100%", "important");
                            img.style.setProperty("object-fit", "cover", "important");
                            img.style.setProperty("display", "block", "important");
                        });
                        // 记下剧照原位置的祖先链，移走后隐藏留下的背景空壳
                        let stillsAncestors = $stills.parentsUntil("body").toArray();
                        // 剧照区加标题和浅灰背景，样式同推荐栏
                        let $stillsWrap = $(`<div class="sky-stills-wrap"></div>`);
                        $stillsWrap[0].style.setProperty("margin-bottom", "12px", "important");
                        const locale = new URL(location.href).searchParams.get('locale') || '';
                        const activeLanguage=[...document.querySelectorAll('.navbar-link,.navbar-item:not(.has-dropdown),[aria-current="true"]')]
                            .filter(n=>!n.closest('.navbar-dropdown,.dropdown-content') && n.getClientRects().length)
                            .map(n=>n.textContent.trim()).find(t=>/^(簡體中文|简体中文|繁體中文|繁体中文)$/.test(t));
                        const traditional=/hans|cn|sg|chs/i.test(locale)?false:/hant|tw|hk|mo|cht/i.test(locale)?true:
                            activeLanguage?activeLanguage.startsWith('繁'):
                            /評分|發行日期/.test($detail.find('.panel-block strong').text()) ||
                            (!/评分|发行日期/.test($detail.find('.panel-block strong').text()) && /hant|tw|hk|mo|cht/i.test(document.documentElement.lang));
                        let $stillsTitle = $('<div>').text(traditional ? '劇照' : '剧照');
                        styleHeading($stillsTitle[0]);
                        $stillsTitle[0].style.setProperty('font-weight','400','important');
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
                                if (!$parent.length || $parent.is("body") || $parent.find(".sky-detail-columns,.video-meta-panel").length) break;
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
                            $sec[0].style.setProperty("margin", "0 0 12px", "important");
                            $sideCol.append($sec);
                            themeRelatedHeading($sec[0]);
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
                                $grid[0].style.setProperty("gap", "var(--jp-related-gap,8px)", "important");
                                $grid[0].style.setProperty("align-items", "start", "important");
                                $grid[0].style.setProperty("padding", "10px", "important");
                                $grid[0].style.setProperty("background", "#fff", "important");
                                $sec.addClass('jp-related-box').append($grid);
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
                        $detail.addClass('jp-simple-detail');
                        ($detail[0].closest('.container > *')||$detail[0]).classList.add('jp-simple-main');
                        GM_addStyle(`
                            html:has(.jp-simple-detail),body.sky-javdb-detail:has(.jp-simple-detail),
                            section.section:has(.jp-simple-detail){
                                min-height:0!important;box-sizing:border-box!important;
                            }
                            section.section:has(.jp-simple-detail){padding-bottom:12px!important;margin-bottom:0!important}
                            .jp-simple-detail,.jp-simple-detail .sky-detail-columns{margin-bottom:0!important}
                            @media(min-width:1251px){
                                html.jp-detail-fits:has(.jp-simple-detail){overflow-y:hidden!important}
                            }
                            .jp-simple-detail .sky-detail-columns{
                                margin-inline:0!important;width:100%!important;align-items:flex-start!important;gap:16px!important;box-sizing:border-box;
                                padding:12px!important;height:auto!important;min-height:0!important;
                            }
                            .jp-simple-detail .sky-detail-columns>:is(.sky-cover-column,.sky-info-column){
                                padding:0!important;align-self:flex-start!important;min-width:0!important;
                            }
                            .jp-simple-detail .sky-cover-column :is(.sky-cover-wrap,a:has(img.video-cover),img.video-cover){
                                display:block!important;position:relative!important;inset:auto!important;
                                width:100%!important;height:auto!important;max-height:none!important;
                                aspect-ratio:auto!important;margin:0!important;padding:0!important;
                            }
                            .jp-simple-detail .sky-cover-column img.video-cover{object-fit:contain!important}
                            .jp-simple-detail .sky-info-column .video-meta-panel{margin-block:0!important}
                            @media(min-width:1251px){
                                body.sky-javdb-detail .container>.jp-simple-main{width:calc(67% - 11px)!important;max-width:calc(67% - 11px)!important;margin-inline:0 auto!important}
                                .jp-simple-detail .sky-detail-columns{flex-flow:row nowrap!important}
                                .jp-simple-detail .sky-detail-columns>.sky-cover-column{flex:1 1 0%!important;width:auto!important;max-width:none!important}
                                .jp-simple-detail .sky-detail-columns>.sky-info-column{flex:0 0 260px!important;width:260px!important;max-width:260px!important}
                            }
                            @media(max-width:1250px){
                                .jp-simple-detail .sky-detail-columns{flex-direction:column!important}
                                .jp-simple-detail .sky-detail-columns>:is(.sky-cover-column,.sky-info-column){width:100%!important;flex:none!important;max-width:none!important}
                            }
                        `);
                        let hideRelated = () => {
                            $(".movie-list").hide(); GM_addStyle(".video-detail > .columns:not([data-controller]):not(.sky-detail-columns):not(:has(img.video-cover)){height:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;}");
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
                            // 只读取左栏自然高度，避免左右两栏相互撑高。
                            const side=$sideCol[0],detail=$detail[0];
                            const fitGallery=jpSimpleGallery($stills[0]);
                            const wide=matchMedia('(min-width:1251px)');
                            const root=document.documentElement;
                            // 绝对定位的侧栏不参与文档流。用文档坐标判断，滚动后也不会误锁。
                            function fitsScreen(row,rect){
                                const bottom=rect.bottom+window.scrollY;
                                if(bottom>root.clientHeight || !rect.height)return false;
                                // 不截断详情下方实际可见的其他内容。
                                for(let el=row;el&&el!==document.body;el=el.parentElement){
                                    for(let n=el.nextElementSibling;n;n=n.nextElementSibling){
                                        if(n===side||!n.offsetHeight||n.matches('script,style,footer,.footer')||
                                            getComputedStyle(n).position==='fixed')continue;
                                        if(n.getBoundingClientRect().bottom+window.scrollY>root.clientHeight &&
                                           (n.innerText?.trim()||n.querySelector('img,iframe,button,input')))return false;
                                    }
                                }
                                return true;
                            }
                            // 资料行外可能还有带水平内边距的白底容器。以包住整行的最外层卡片为准。
                            function coverBounds(row){
                                const inner=row.getBoundingClientRect();
                                let card=row;
                                for(let el=row.parentElement;el && el!==document.body && !el.matches('.container,section.section');el=el.parentElement){
                                    if(el.contains(side) || el.querySelector('h1,.sky-side-col'))break;
                                    const box=el.getBoundingClientRect();
                                    if(!box.width || !box.height)continue;
                                    if(Math.abs(box.top-inner.top)>36 || Math.abs(box.bottom-inner.bottom)>36 ||
                                        box.width>inner.width+120)break;
                                    if(box.left<=inner.left && box.right>=inner.right){
                                        el.style.setProperty('border-radius','12px','important');
                                        card=el;
                                    }
                                }
                                if(card!==row){
                                    card.style.setProperty('background-color','#fff','important');
                                    card.style.setProperty('clip-path','inset(0 round 12px)','important');
                                }
                                return card.getBoundingClientRect();
                            }
                            let pendingFit=0;
                            const fitSide=()=>{
                                pendingFit=0;
                                const row=detail.querySelector('.sky-detail-columns');
                                if(!row || !side.isConnected || !wide.matches){root.classList.remove('jp-detail-fits');fitGallery(null);}
                                if(!row || !side.isConnected)return;
                                if(!wide.matches){
                                    side.style.removeProperty('top');
                                    side.style.height='clamp(360px,70vh,800px)';
                                    return;
                                }
                                const rect=coverBounds(row);
                                const fits=fitsScreen(row,rect);
                                root.classList.toggle('jp-detail-fits',fits);
                                fitGallery(fits?rect:null,side.getBoundingClientRect().right);
                                if(!rect.height)return;
                                side.style.top=(rect.top+window.scrollY)+'px';
                                side.style.height=rect.height+'px';
                            };
                            const scheduleFit=()=>{
                                if(!pendingFit)pendingFit=requestAnimationFrame(fitSide);
                            };
                            const sizeWatch=new ResizeObserver(scheduleFit);
                            sizeWatch.observe(detail);
                            const shell=detail.closest('.jp-simple-main');
                            if(shell && shell!==detail)sizeWatch.observe(shell);
                            sizeWatch.observe(document.body);
                            const cover=detail.querySelector('img.video-cover');
                            if(cover){
                                sizeWatch.observe(cover.closest('.column')?.parentElement||cover);
                                cover.addEventListener('load',scheduleFit);
                            }
                            const heading=$container[0].querySelector('h1,h2');
                            if(heading)sizeWatch.observe(heading);
                            document.fonts?.ready.then(scheduleFit);
                            window.addEventListener('resize',scheduleFit);
                            window.addEventListener('load',scheduleFit,{once:true});
                            scheduleFit();
                            ["reviews","lists"].forEach(id => { let rev = document.getElementById(id); if (rev) { let loading = false; if (id === "reviews") jpSetupReviews(rev); let loadMore = id === "lists" ? jpSetupLists(rev) : jpReviewPager(rev); rev.addEventListener("scroll", loadMore); setInterval(() => { if (rev.offsetParent) loadMore(); }, 1000); } });


                            GM_addStyle("html{overflow-y:auto!important;}body.sky-javdb-detail{overflow-y:visible!important;}.sky-side-col{overflow:hidden!important;}.sky-side-col [data-controller='movie-tab'],.sky-side-col .column{height:100%!important;width:100%!important;max-width:100%!important;display:flex!important;flex-direction:column!important;}#tabs-container{flex:1!important;min-height:0!important;display:flex!important;flex-direction:column!important;}#magnets,#reviews,#lists{overflow-y:auto!important;flex:1!important;min-height:0!important;width:100%!important;max-width:100%!important;}#magnets-content,.sky-magnet-grid{width:100%!important;max-width:100%!important;}.sky-side-col *{max-width:100%!important;}.sky-side-col .column{padding-right:0!important;}#magnets .video-panel,#magnets .message-body{width:100%!important;max-width:100%!important;box-sizing:border-box!important;}#magnets{background:#f5f5f5!important;}#magnets .video-panel{background:transparent!important;}#magnets,#reviews,#lists{margin-right:-12px!important;padding-right:0!important;box-sizing:border-box!important;}");
                            // 简洁模式下先用完整宽度测量，避免滚动条挤窄卡片造成额外换行。
                            GM_addStyle(`
                                @media(min-width:1251px){
                                    .sky-side-col :is(#magnets,#reviews,#lists){
                                        flex:0 0 var(--jp-pane-height,auto)!important;
                                        height:var(--jp-pane-height,auto)!important;
                                        overflow-x:hidden!important;scrollbar-gutter:auto!important;
                                        padding-bottom:0!important; margin-bottom:0!important;
                                    }
                                    .sky-side-col #magnets :is(.video-panel,.message-body,#magnets-content,.sky-magnet-grid){
                                        box-sizing:border-box!important;min-height:0!important;
                                        margin-bottom:0!important;padding-bottom:0!important;
                                    }
                                    .sky-side-col #magnets .sky-magnet-grid{padding-bottom:6px!important}
                                    .sky-side-col #magnets[data-jp-fit]{overflow-y:hidden!important}
                                }
                            `);
                            (() => {
                                const side = $sideCol[0];
                                let frame = 0, panel, content;
                                const schedule = () => {
                                    if (!frame) frame = requestAnimationFrame(check);
                                };
                                const resize = new ResizeObserver(schedule);
                                resize.observe(side);
                                function check() {
                                    frame = 0;
                                    const p = [...side.querySelectorAll('#magnets,#reviews,#lists')].find(el=>el.getClientRects().length);
                                    const c = p?.querySelector('#magnets-content');
                                    if (panel !== p || content !== c) {
                                        if (panel) resize.unobserve(panel);
                                        if (content) resize.unobserve(content);
                                        panel = p;
                                        content = c;
                                        if (p) resize.observe(p);
                                        if (c) resize.observe(c);
                                    }
                                    if (!p || !p.clientHeight) return;
                                    if (!matchMedia('(min-width:1251px)').matches) {
                                        p.removeAttribute('data-jp-fit');
                                        p.style.removeProperty('--jp-pane-height');
                                        return;
                                    }
                                    const outer=side.getBoundingClientRect(), inner=p.getBoundingClientRect();
                                    const inset=Math.max(0,inner.left-outer.left);
                                    const height=Math.round(outer.bottom-inner.top-inset);
                                    if(height>100 && p.style.getPropertyValue('--jp-pane-height')!==height+'px'){
                                        p.style.setProperty('--jp-pane-height',height+'px');
                                    }
                                    if(p.id!=='magnets')return;
                                    const top = p.scrollTop;
                                    p.setAttribute('data-jp-fit','');
                                    const fits = p.scrollHeight <= p.clientHeight + 1;
                                    if (!fits) p.removeAttribute('data-jp-fit');
                                    p.scrollTop = fits ? 0 : top;
                                }
                                new MutationObserver(schedule).observe(side,{
                                    childList:true,subtree:true,characterData:true,
                                    attributes:true,attributeFilter:['class','hidden','open']
                                });
                                window.addEventListener('resize',schedule);
                                document.fonts?.ready.then(schedule);
                                schedule();
                            })();

                                                    }
                    } else {
                        document.body.classList.add('jp-normal-detail');
                        GM_addStyle(".video-detail > .columns:not([data-controller]):not(.sky-detail-columns):not(:has(img.video-cover)){height:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;}"); GM_addStyle(".sky-cover-column img.video-cover{max-height:calc(100vh - 400px)!important;}body.sky-javdb-detail section.section{padding-bottom:16px!important;}#magnets,#reviews,#lists{background:#f5f5f5!important;}#magnets .video-panel,#reviews .video-panel,#lists .video-panel{background:transparent!important;}");
                        GM_addStyle(`
                            .jp-normal-detail .sky-side-col .jp-section-heading{display:flex!important;align-items:center;justify-content:flex-start!important;gap:8px;padding:12px 12px 2px!important;margin:0!important;font:600 16px/1.45 system-ui!important;border:none!important}
                            .jp-normal-detail .jp-section-heading::before{content:"";flex:none;width:4px;height:17px;background:var(--jp-stripe);border-radius:4px}
                            .jp-normal-detail .sky-related-grid>*{transition:transform .16s ease,box-shadow .16s ease;border-radius:7px}
                            @media(hover:hover) and (prefers-reduced-motion:no-preference){
                                .jp-normal-detail .sky-related-grid>:is(:hover,:focus-within){transform:translateY(-3px);box-shadow:0 5px 12px #1c29351a}
                            }
                            body.jp-normal-detail :is(#tabs-container,#magnets,#reviews,#lists){border-radius:12px!important;clip-path:inset(0 round 12px);box-sizing:border-box!important}
                            body.jp-normal-detail :is(#magnets,#reviews,#lists){scrollbar-width:thin;scrollbar-color:#b5bdc7 transparent;overscroll-behavior-y:auto!important;overflow-x:hidden!important}
                            body.jp-normal-detail .jp-cover-surface{border-radius:12px!important;clip-path:inset(0 round 12px)}
                            body.jp-normal-detail .jp-detail-tabs{position:relative;left:var(--jp-offset,0px);margin-top:12px!important;background:white!important;border-radius:12px!important;padding:12px!important;box-sizing:border-box!important}
                            body.jp-normal-detail .jp-detail-tabs :is(#reviews,#lists,#magnets){background:#f5f5f5!important}
                            body.jp-normal-detail .jp-detail-tabs>.column{padding:0!important;min-width:0}
                            .jp-normal-detail .sky-related-grid :is(.video-title,.score){padding-inline:6px!important;box-sizing:border-box}
                            .jp-normal-detail .sky-related-grid .score{padding-bottom:6px!important}
                            body.jp-normal-detail .jp-detail-tabs :is(.sky-magnet-item,.jp-review,.jp-list-card):not(:hover){background:white!important}
                            @media(min-width:1251px){body.jp-normal-detail .sky-side-col{width:calc(33% - 20px)!important}}
                            body.jp-normal-detail .sky-detail-columns{margin-bottom:0!important}
                            body.jp-normal-detail .jp-cover-surface:not(.sky-detail-columns){margin-bottom:0!important}
                        `);
                        for(const id of ['reviews','lists']){
                            const pane=document.getElementById(id);
                            if(!pane)continue;
                            if(id==='reviews')jpSetupReviews(pane);
                            const more=id==='lists'?jpSetupLists(pane):jpReviewPager(pane);
                            pane.addEventListener('scroll',more,{passive:true});
                            setInterval(()=>{if(pane.offsetParent)more();},1000);
                        }
                        const side=$sideCol[0],wide=matchMedia('(min-width:1251px)');
                        let frame=0;
                        function alignPanels(){
                            frame=0;
                            const row=$detail[0].querySelector('.sky-detail-columns');
                            if(!row)return;
                            const inner=row.getBoundingClientRect();
                            let surface=row;
                            for(let el=row.parentElement;el && !el.matches('.container,body,section.section');el=el.parentElement){
                                if(el.contains(side)||el.querySelector('#tabs-container,h1'))break;
                                const box=el.getBoundingClientRect();
                                if(!box.height)continue;
                                if(Math.abs(box.top-inner.top)>40 || Math.abs(box.bottom-inner.bottom)>40 || box.width>inner.width+120)break;
                                surface=el;
                                if(!el.classList.contains('jp-cover-surface'))el.classList.add('jp-cover-surface');
                            }
                            const bounds=surface.getBoundingClientRect();
                            const host=document.getElementById('tabs-container')?.closest('.jp-detail-tabs');
                            if(host && !host.contains(row) && bounds.width){
                                // 使用封面白卡的边界，抵消 columns 负边距及外层 padding。
                                host.style.setProperty('width',bounds.width+'px','important');
                                host.style.setProperty('max-width',bounds.width+'px','important');
                                host.style.setProperty('margin-inline','0','important');
                                const shift=parseFloat(host.style.getPropertyValue('--jp-offset')) || 0;
                                const dx=bounds.left-host.getBoundingClientRect().left;
                                if(Math.abs(dx)>0.1)host.style.setProperty('--jp-offset',(shift+dx)+'px');
                            }
                            const top=bounds.top+window.scrollY;
                            if(wide.matches && side.style.top!==top+'px')side.style.top=top+'px';
                            const cards=[...side.children].filter(el=>el.getClientRects().length && el.getBoundingClientRect().height>0);
                            const last=cards.filter(el=>el.matches('.jp-related-box,.sky-stills-wrap') || el.querySelector('img')).at(-1) || cards.at(-1);
                            const bottom=last?.getBoundingClientRect().bottom;
                            for(const id of ['magnets','reviews','lists']){
                                const pane=document.getElementById(id);
                                if(!pane)continue;
                                if(!wide.matches || !bottom){
                                    pane.style.removeProperty('height');
                                    pane.style.removeProperty('overflow-y');
                                    continue;
                                }
                                if(!pane.getClientRects().length)continue;
                                const paneRect=pane.getBoundingClientRect();
                                const tail=host?.contains(pane)?Math.max(0,host.getBoundingClientRect().bottom-paneRect.bottom):0;
                                const height=bottom-paneRect.top-tail;
                                if(height<160){
                                    pane.style.removeProperty('height');
                                    pane.style.removeProperty('overflow-y');
                                    continue;
                                }
                                if(pane.style.height!==height+'px')pane.style.setProperty('height',height+'px','important');
                                pane.style.setProperty('overflow-y','auto','important');
                            }
                        }
                        function schedulePanels(){if(!frame)frame=requestAnimationFrame(alignPanels);}
                        const observer=new ResizeObserver(schedulePanels);
                        for(const el of [side,$detail[0],document.querySelector('.jp-detail-tabs .tabs'),document.querySelector('.jp-detail-tabs')])if(el)observer.observe(el);
                        const changes=new MutationObserver(schedulePanels);
                        for(const el of [side,document.getElementById('tabs-container')])if(el)changes.observe(el,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden']});
                        window.addEventListener('resize',schedulePanels);
                        document.fonts?.ready.then(schedulePanels);
                        schedulePanels();
                        moveRelated();
                        [600, 1500, 3000].forEach(ms => setTimeout(moveRelated, ms));
                    }
                    // 主内容限宽靠左：对容器及页面上所有.container的直属区块内联限宽，
                    // 搜索/热搜区块保持整行。内联!important避免被站点样式覆盖。
                    let limitWidth = (el) => {
                        if(!skySimple && el.classList.contains('jp-detail-tabs'))return;
                        if(skySimple && (el.classList.contains('jp-simple-main') || el.closest('.sky-side-col')))return;
                        el.style.setProperty("width", "calc(67% - 11px)", "important");
                        el.style.setProperty("max-width", "calc(67% - 11px)", "important");
                        el.style.setProperty("margin-left", "0", "important");
                        el.style.setProperty("margin-right", "auto", "important");
                    };
                    if (window.innerWidth > 1100) {
                        // 搜索框区域保持完整显示（整宽、高度自适应），与列表页一致
                    let $searchInput = $("input[type='text'],input[name='q']").filter((i, el) => $(el).is(":visible")).first();
                    if ($searchInput.length && !$searchInput.closest("#search-bar-container").length) {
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
                                    if (el.matches("#search-bar-container .search-bar-wrap")) return;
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
                        const surface=$detail[0].closest('.jp-cover-surface') || $detail[0].querySelector('.jp-cover-surface');
                        if(surface){$sideCol.css('top',surface.getBoundingClientRect().top+window.scrollY+'px');return;}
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
                        // object-fit:contain 可能给图片两侧留空，按图像实际绘制范围裁圆角。
                        const poster=$coverCol[0].querySelector('img.video-cover');
                        const roundPoster=()=>{
                            const w=poster.clientWidth,h=poster.clientHeight;
                            if(!w || !h || !poster.naturalWidth || !poster.naturalHeight)return;
                            const scale=Math.min(w/poster.naturalWidth,h/poster.naturalHeight);
                            const dx=Math.max(0,(w-poster.naturalWidth*scale)/2);
                            const dy=Math.max(0,(h-poster.naturalHeight*scale)/2);
                            poster.style.setProperty('object-position','center','important');
                            poster.style.setProperty('clip-path','inset('+dy+'px '+dx+'px round 10px)','important');
                        };
                        if(poster){
                            new ResizeObserver(roundPoster).observe(poster);
                            poster.addEventListener('load',roundPoster);
                            roundPoster();
                        }
                        $coverCol.siblings(".column").addClass("sky-info-column");
                        $coverCol.siblings(".column").each((_,col)=>jpInfoLayout(col));
                    }
                    // 仅处理详情标题与封面，不改变剧照中的预告片。
                    const cleanHeading = () => {
                        document.querySelectorAll('h1 a,h2 a,h1 button,h2 button,h1 span,h2 span,.video-detail a,.video-detail button,.video-detail [role="button"],.video-detail span').forEach(el => {
                            if (/^顯示原標題$|^显示原标题$/.test(el.textContent.replace(/\s/g,''))) {
                                const action = el.closest('a,button,[role="button"]');
                                (action && action.textContent.trim() === el.textContent.trim() ? action : el).remove();
                            }
                        });
                    };
                    cleanHeading();
                    const titleRoot = document.querySelector('.video-detail h2, h2.title, .video-detail h1');
                    if (titleRoot) new MutationObserver(cleanHeading).observe(titleRoot,{childList:true,subtree:true,characterData:true});
                    if ($coverCol.length) {
                        const col = $coverCol[0];
                        GM_addStyle(`
                            .sky-cover-column .jp-small-play{
                                position:absolute!important;inset:auto!important;box-sizing:border-box!important;margin:0!important;transform:none!important;
                                width:34px!important;height:34px!important;padding:0!important;
                                background:rgba(0,0,0,.58)!important;border:1px solid #ffffffaa!important;
                                border-radius:50%!important;color:white!important;cursor:pointer;z-index:8;
                                display:grid!important;place-items:center!important;transition:background .18s,color .18s;
                            }
                            .sky-cover-column .jp-small-play::before{
                                content:"";width:12px;height:14px;margin-left:3px;background:currentColor;
                                clip-path:polygon(0 0,100% 50%,0 100%);
                            }
                            .sky-cover-column .jp-small-play:is(:hover,:focus-visible){
                                background:${playTheme ? sectionColor : '#222'}!important;color:${playTheme ? GM_getValue('theme_text_color','#FFFFFF') : '#fff'}!important;
                            }
                        `);
                        // 按 contain 缩放后的可见图片定位，扣除元素内边距及居中留白。
                        function coverCorner(w,h,nw,nh) {
                            const scale = Math.min(w/nw,h/nh);
                            const width = nw*scale, height = nh*scale;
                            const gap = Math.min(14,(Math.min(width,height)-34)/2);
                            if (gap < 0) return null;
                            return [(w+width)/2-gap-34,(h+height)/2-gap-34];
                        }
                        let watchedCover;
                        const placePlay = () => {
                            const img = col.querySelector('img.video-cover');
                            const btn = col.querySelector('.jp-small-play');
                            if (!btn) return;
                            if (!img || !img.naturalWidth || !img.naturalHeight) {
                                btn.style.visibility='hidden';
                                return;
                            }
                            const box=img.getBoundingClientRect(), base=col.getBoundingClientRect();
                            const css=getComputedStyle(img);
                            const px=key=>parseFloat(css[key])||0;
                            const x=px('borderLeftWidth')+px('paddingLeft');
                            const y=px('borderTopWidth')+px('paddingTop');
                            const point=coverCorner(box.width-x-px('paddingRight')-px('borderRightWidth'),
                                box.height-y-px('paddingBottom')-px('borderBottomWidth'),img.naturalWidth,img.naturalHeight);
                            if (!point) {btn.style.visibility='hidden';return;}
                            btn.style.setProperty('left',(box.left-base.left-col.clientLeft+col.scrollLeft+x+point[0])+'px','important');
                            btn.style.setProperty('top',(box.top-base.top-col.clientTop+col.scrollTop+y+point[1])+'px','important');
                            btn.style.visibility='visible';
                        };
                        const playResize=new ResizeObserver(placePlay);
                        playResize.observe(col);
                        col.addEventListener('load',placePlay,true);
                        window.addEventListener('resize',placePlay);
                        const compactPlay = () => {
                            const cover = col.querySelector('img.video-cover');
                            if (!cover) return;
                            // LTX 角标可能是按钮内的独立节点，textContent 会附加第二个 LTX。
                            const match = el => /^播放(?:(?:中字|中文字幕|中文|字幕)|LTX|破解)*正片(?:LTX|中字|破解)*$/i.test(el.textContent.replace(/\s/g,''));
                            const candidates = [...col.querySelectorAll('a,button,span,div,strong,p,[role="button"]')]
                                .filter(el=>!el.contains(cover) && !el.closest('.jp-small-play') && match(el));
                            const label = candidates.find(el=>el.matches('a,button,[role="button"]')) || candidates.pop();
                            if (!label) return;
                            const target = label.closest('a,button,[role="button"]');
                            const action = target && !target.contains(cover) ? target : label;
                            let overlay = label;
                            while (overlay.parentElement && overlay.parentElement !== col &&
                                !overlay.parentElement.contains(cover) && match(overlay.parentElement)) overlay = overlay.parentElement;
                            overlay.style.setProperty('display','none','important');
                            const host = col;
                            if (watchedCover !== cover) {
                                if (watchedCover) playResize.unobserve(watchedCover);
                                watchedCover=cover;
                                cover.style.setProperty('object-position','50% 50%','important');
                                playResize.observe(cover);
                            }
                            if (getComputedStyle(host).position === 'static') host.style.position='relative';
                            let btn = col.querySelector('.jp-small-play');
                            if (!btn) {
                                btn = document.createElement('button');
                                btn.type='button';
                                btn.className='jp-small-play';
                                host.appendChild(btn);
                            }
                            placePlay();
                            btn.title=label.textContent.trim().replace(/正片\s*LTX$/i,'正片');
                            btn.setAttribute('aria-label',btn.title);
                            btn.onclick=e=>{e.preventDefault();e.stopPropagation();action.click();};
                        };
                        compactPlay();
                        new MutationObserver(compactPlay).observe(col,{childList:true,subtree:true,characterData:true});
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
                const actorWithoutSort = /^\/(?:actors?|actresses|stars?)\//i.test(location.pathname)
                    && !document.querySelector('.toolbar-sort')
                    && !/按發布日期排序|按发布日期排序/.test(document.body.textContent);
                if (!actorWithoutSort && !$("#waterfall").hasClass("v cols-4 vcols-8")) {
                    // 如果没有，加入tabs元素
                    if (!$(".tabs.is-boxed").length) {
                        $("#waterfall").before(`<div class="tabs is-boxed" style="justify-content: flex-end;"></div>`);
                    }
                    // 加入排序与过滤功能
                    if(!jpFirstSort()){
                    $('.tabs.is-boxed').append(`
                        <div style="display: flex;margin-left:16px;">
                            <div class="is-active" style="border:none;">
                                <a id="javtopusernum" role="button" tabindex="0" data-jp-rating style="background-color: white;color: #000;font-weight: normal;">
                                    <span>评分人数排序</span>
                                </a>
                            </div>
                            <div class="is-active" style="border:none;">
                                <a id="javtopscore" role="button" tabindex="0" data-jp-rating style="background-color: white;color: #000;font-weight: normal;">
                                    <span>JAV评分排序</span>
                                </a>
                            </div>
                            <div style="border:none;background-color: white;height: 2.8em;display: flex;">
                                <label class="jp-min-label" for="jp-min-enabled">评分人数＞</label>
                                <input id="offusernum" aria-label="评分人数下限" inputmode="numeric" placeholder="0" min="0" max="9999" type="number" disabled>
                                <input id="jp-min-enabled" type="checkbox" aria-label="开启评分人数筛选"><span>人</span>
                            </div>
                        </div>
                    `);

                    // 简洁模式隐藏前三项后，不能再用隐藏链接的 0px 高度对齐排序按钮。
                    const visibleJavDBTab = (root, selector) =>
                        [...root.querySelectorAll(selector)].find(a =>
                            a.getClientRects().length && a.getBoundingClientRect().height > 0) || null;
                    (() => { let rating = document.getElementById("javtopusernum"); let sortGroup = document.querySelector(".toolbar-sort"); if (rating && !sortGroup && !/按發布日期排序|按发布日期排序/.test(document.body.textContent)) rating.parentElement.parentElement.style.display = "none"; if (rating && sortGroup && !/按發布日期排序|按发布日期排序/.test(document.body.textContent)) { let box = rating.parentElement.parentElement; let btns = [...sortGroup.querySelectorAll("a.button")]; if (box && btns.length) { let holder = document.createElement("div"); holder.style.display = "inline-flex"; holder.style.alignItems = "stretch"; holder.style.marginRight = "2px"; holder.style.marginLeft = "auto"; let navA = visibleJavDBTab(document, ".tabs.main-tabs ul a") || visibleJavDBTab(document, ".tabs.is-boxed ul a"); btns.forEach(b => { b.classList.add('sky-sort-btn'); b.style.marginBottom = "0"; b.style.marginRight = "-1px"; b.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); b.style.boxSizing = "border-box"; b.style.display = "flex"; b.style.alignItems = "center"; b.style.padding = "0 12px"; if (navA) { b.style.height = navA.getBoundingClientRect().height + "px"; b.style.fontSize = getComputedStyle(navA).fontSize; } if (b.classList.contains("is-selected")) { b.style.setProperty("background-color", GM_getValue('search_theme_color','#3273dc'), "important"); b.style.setProperty("color", GM_getValue('theme_text_color','#fff'), "important"); b.style.fontWeight = "bold"; } else {  b.style.fontWeight = "normal"; } alignJavDBSortButton(b,navA); holder.appendChild(b); }); box.style.display = "inline-flex"; box.style.alignItems = "stretch"; if (navA) box.style.height = navA.getBoundingClientRect().height + "px"; [...box.children].forEach(c => { c.style.height = "100%"; c.style.border = "none"; c.style.marginLeft = "-1px"; c.style.display = "flex"; c.style.alignItems = "center"; }); box.querySelectorAll("a").forEach(a => { a.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); a.style.boxSizing = "border-box"; a.style.marginTop = "-1px"; a.style.display = "flex"; a.style.alignItems = "center"; a.style.padding = "0 12px"; a.style.height = "100%"; if (navA) a.style.fontSize = getComputedStyle(navA).fontSize; }); let third = box.querySelector("input").parentElement; if (third) { third.style.border = "1px solid " + GM_getValue('search_theme_color','#dbdbdb'); third.style.boxSizing = "border-box"; third.style.marginLeft = "-1px"; let ta = third.querySelector("a"); if (ta) { ta.style.setProperty("border", "none", "important"); ta.style.marginTop = "0"; } let inp = box.querySelector("input"); if (inp && !inp.nextElementSibling) { let unit = document.createElement("span"); unit.textContent = "人"; unit.style.marginRight = "12px"; inp.after(unit); inp.style.margin = "auto 4px auto 0"; inp.style.height = "24px"; inp.style.width = "2.5em"; inp.style.appearance = "textfield"; inp.style.backgroundColor = "#fff"; third.addEventListener("mouseenter", () => third.style.backgroundColor = GM_getValue('search_theme_color','#fff')); third.addEventListener("mouseleave", () => third.style.backgroundColor = "#fff"); } } box.parentElement.insertBefore(holder, box); sortGroup.remove(); } } })();
                    (() => { let sortBtn = [...document.querySelectorAll("a,button")].find(e => /按發布日期排序|按发布日期排序/.test(e.textContent)); let rating = document.getElementById("javtopusernum"); if (sortBtn && rating) { let box = rating.parentElement.parentElement; let wrap = sortBtn.parentElement; if (box && wrap) { box.style.marginLeft = "16px"; box.style.verticalAlign = "top"; box.style.marginTop = "0"; box.style.display = "inline-flex"; box.style.alignItems = "stretch"; box.style.height = (sortBtn.getBoundingClientRect().height || visibleJavDBTab(document, ".tabs.is-boxed ul a")?.getBoundingClientRect().height || 36) + "px"; [...box.children].forEach(c => { c.style.height = "100%"; c.style.border = "none"; c.style.marginLeft = "-1px"; c.style.display = "flex"; c.style.alignItems = "center"; }); let third = box.querySelector("input").parentElement; if (third) { third.style.border = "1px solid " + GM_getValue('search_theme_color','#dbdbdb'); third.style.boxSizing = "border-box"; third.style.marginLeft = "-1px"; let ta = third.querySelector("a"); if (ta) { ta.style.setProperty("border", "none", "important"); ta.style.marginTop = "0"; } } let inp = box.querySelector("input"); if (inp) { inp.style.margin = "auto 12px auto 0"; inp.style.height = "24px"; } box.querySelectorAll("a").forEach(a => { a.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); a.style.boxSizing = "border-box"; a.style.marginTop = "-1px"; a.style.display = "flex"; a.style.alignItems = "center"; a.style.padding = "0 12px"; a.style.height = "100%"; let navA2 = visibleJavDBTab(document, ".tabs.is-boxed ul a"); a.style.fontSize = navA2 ? getComputedStyle(navA2).fontSize : getComputedStyle(sortBtn).fontSize; if (navA2) box.style.height = navA2.getBoundingClientRect().height + "px"; }); let inp2 = box.querySelector("input"); if (inp2 && !inp2.nextElementSibling) { let unit = document.createElement("span"); unit.textContent = "人"; unit.style.marginRight = "12px"; inp2.after(unit); inp2.style.marginRight = "4px"; inp2.style.width = "2.5em"; inp2.style.appearance = "textfield"; inp2.style.backgroundColor = "#fff"; let thirdEl = inp2.parentElement; thirdEl.addEventListener("mouseenter", () => thirdEl.style.backgroundColor = GM_getValue('search_theme_color','#fff')); thirdEl.addEventListener("mouseleave", () => thirdEl.style.backgroundColor = "#fff"); } let ta2 = box.querySelector("input").parentElement.querySelector("a"); if (ta2) { ta2.style.setProperty("border", "none", "important"); ta2.style.marginTop = "0"; } wrap.style.display = "flex"; wrap.style.alignItems = "center"; wrap.appendChild(box); let tabsEl = document.querySelector(".tabs.is-boxed"); let toolbar = document.querySelector(".toolbar"); if (tabsEl && toolbar) { tabsEl.style.display = "flex"; tabsEl.style.alignItems = "flex-end"; tabsEl.style.width = "100%"; toolbar.style.marginLeft = "auto"; toolbar.style.marginBottom = "0"; toolbar.querySelectorAll(".button").forEach(b => { b.style.marginBottom = "0"; b.style.setProperty("border", "1px solid " + GM_getValue('search_theme_color','#dbdbdb'), "important"); let navA = visibleJavDBTab(tabsEl, "ul a"); if (navA) { b.style.height = navA.getBoundingClientRect().height + "px"; b.style.fontSize = getComputedStyle(navA).fontSize; } alignJavDBSortButton(b,navA); }); let sc = document.getElementById("search-bar-container"); if (sc) sc.style.setProperty("overflow", "visible", "important"); let fitTabs = () => { if (sc) tabsEl.style.width = sc.getBoundingClientRect().width + "px"; }; fitTabs(); let fitLayout = () => { fitTabs(); let ul = tabsEl.querySelector("ul"); if (ul && ul.getBoundingClientRect().width + 700 + 16 > tabsEl.clientWidth) { tabsEl.style.flexWrap = "wrap"; toolbar.style.marginLeft = "0"; toolbar.style.marginTop = "12px"; toolbar.style.flexBasis = "100%"; box.style.marginLeft = "0"; box.style.marginTop = "0"; } else { tabsEl.style.flexWrap = "nowrap"; toolbar.style.marginLeft = "auto"; toolbar.style.marginTop = "0"; toolbar.style.flexBasis = "auto"; box.style.marginLeft = "16px"; box.style.marginTop = "0"; } }; fitLayout(); window.addEventListener("resize", fitLayout); tabsEl.appendChild(toolbar); } } } })();
                    }
                    // 本地排序和筛选不触发锚点导航，保留键盘操作。
                    document.querySelectorAll('a[data-jp-rating]').forEach(control => {
                        control.style.cursor = 'pointer';
                        control.addEventListener('keydown', e => {
                            if (e.key !== 'Enter' && e.key !== ' ') return;
                            e.preventDefault();
                            if (!e.repeat) control.click();
                        });
                        if (!control.id) control.addEventListener('click', () => {
                            control.parentElement.querySelector('input')?.focus({preventScroll: true});
                        });
                    });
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
                        document.querySelectorAll(JAVDB_ITEM_SELECTOR).forEach(card=>jpApplyMin(card));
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

                        const jpMagAccent=GM_getValue('theme_enabled',1) && GM_getValue('search_theme_color','') || '#3273dc';
                        const jpMagInk=GM_getValue('theme_enabled',1)?GM_getValue('theme_text_color','#fff'):'#fff';
                        function prepMagnet(item){
                            const copy=[...item.querySelectorAll('a,button,.button')].find(el=>
                                el.matches('.copy-to-clipboard,[data-clipboard-text^="magnet:"]') || /^(复制|複製|copy)$/i.test(el.textContent.trim()));
                            const offline=item.querySelector('.nong-offline-download');
                            if(!copy || !offline) return;
                            copy.classList.add('jp-mag-copy');
                            if(!copy.parentElement.classList.contains('jp-mag-actions')){
                                const row=document.createElement('div');
                                row.className='jp-mag-actions buttons';
                                item.append(row);
                                const old=copy.parentElement;
                                row.append(copy,offline);
                                if(old!==item && old.matches('.buttons') && [...old.children].every(el=>el.style.display==='none')) old.hidden=true;
                            }
                            copy.classList.add('jp-copy-inline');
                        }
                        // 磁链每行四个
                        // 注意：排版代码必须先于115离线按钮循环执行，按钮查找失败不能拖垮排版。
                        GM_addStyle(`
                            .sky-magnet-grid{display:flex!important;flex-wrap:wrap;gap:10px;align-items:stretch!important;--jp-mag:${jpMagAccent};--jp-mag-ink:${jpMagInk}}
                            .sky-magnet-grid>*:not(.sky-magnet-cell){flex:0 0 100%;}
                            .sky-magnet-grid>.sky-magnet-cell{flex:0 0 calc((100% - 30px)/4)!important;max-width:calc((100% - 30px)/4)!important;margin:0!important;box-sizing:border-box;display:flex!important;flex-direction:column;overflow-wrap:anywhere;}
                            .sky-magnet-grid>.sky-magnet-cell{background:#fff!important;border:1px solid #e8e8e8;border-radius:6px;}
                            .sky-magnet-cell .sky-magnet-item{flex:1;width:auto!important;max-width:none!important;margin:0!important;display:flex!important;flex-direction:column;background:#fff!important;border-radius:6px;}
                            .sky-magnet-item .column{width:auto!important;max-width:none!important;flex:none!important;}
                            .sky-magnet-item .buttons{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;}
                            .sky-magnet-grid .sky-magnet-cell{align-self:stretch!important;border-radius:8px!important;min-width:0}
                            .sky-magnet-grid .sky-magnet-item{display:flex!important;flex-direction:column!important;min-width:0;border-radius:8px!important}
                            .sky-magnet-grid .sky-magnet-item :is(.meta,.date,.time,.size,.file-size,.filesize,time,.is-size-7):not(.button,.tag){
                                font-size:12px!important;line-height:1.55!important;color:#697380!important;font-variant-numeric:tabular-nums}
                            .sky-magnet-grid .sky-magnet-item .tag{font-size:12px!important;line-height:20px!important;height:20px!important;padding:0 6px!important;border-radius:5px!important}
                            .sky-magnet-grid .sky-magnet-item .buttons[hidden]{display:none!important}
                            body #magnets .sky-magnet-item>.jp-mag-actions{
                                display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px!important;
                                margin:auto 0 0!important;padding:8px 0 0!important;width:100%!important;container-type:inline-size}
                            body #magnets .jp-mag-actions>:is(.jp-mag-copy,.nong-offline-download){
                                display:flex!important;align-items:center;justify-content:center;width:100%!important;min-width:0!important;
                                height:29px!important;padding:0!important;margin:0!important;white-space:nowrap;letter-spacing:0;
                                border:none!important;border-radius:5px!important;box-shadow:none!important;cursor:pointer;
                                font-size:12px!important;font-weight:600!important;background:var(--jp-mag)!important;color:var(--jp-mag-ink)!important}
                            body #magnets .jp-mag-actions>.nong-offline-download:hover{filter:brightness(.95)}
                            @container (max-width:132px){
                                body #magnets .jp-mag-actions>:is(.jp-mag-copy,.nong-offline-download){font-size:11px!important}
                            }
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
                                    jpHideDownloads(magEle);
                                    if ($magEle.find(".nong-offline-download").length) return;
                                    let magnetUrl = magEle.querySelector('[data-clipboard-text^="ed2k:" i],[data-clipboard-text^="magnet:" i]')?.getAttribute('data-clipboard-text')
                                        || magEle.querySelector('a[href^="ed2k:" i]')?.getAttribute('href')
                                        || $magEle.find("a[href^='magnet:']").attr("href")
                                        || $magEle.find("[data-clipboard-text^='magnet:']").attr("data-clipboard-text")
                                        || ($magEle.find("a")[0] ? $magEle.find("a")[0].href : "");
                                    if (!magnetUrl) return;
                                    let $btnWrap = $magEle.find(".buttons").first();
                                    if (!$btnWrap.length) $btnWrap = $magEle;
                                    $btnWrap.append(`<a class="button is-info is-small nong-offline-download" >115离线</a>`);
                                    let btn = $magEle.find(".nong-offline-download")[0];
                                    if (btn) btn.setAttribute("href",magnetUrl);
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
                        $magnetItems.each((_,el)=>prepMagnet(el));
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
                            $items.each((_,el)=>prepMagnet(el));
                        }, 1200);
                        // 排序或异步加载替换条目后，只处理新加入的卡片。
                        const magPanel=document.querySelector('#magnets');
                        if(magPanel) new MutationObserver(records=>{
                            const fresh=new Set();
                            for(const record of records) for(const n of record.addedNodes){
                                if(n.nodeType!==1) continue;
                                const selector='.magnet-links .item,#magnets-content .item';
                                if(n.matches(selector)) fresh.add(n);
                                n.querySelectorAll(selector).forEach(el=>fresh.add(el));
                            }
                            for(const el of fresh){
                                if(!el.isConnected) continue;
                                el.classList.add('sky-magnet-item');
                                const grid=el.closest('.sky-magnet-grid') || el.closest('.magnet-links');
                                if(grid){
                                    grid.classList.add('sky-magnet-grid');
                                    let cell=el;
                                    while(cell.parentElement && cell.parentElement!==grid) cell=cell.parentElement;
                                    cell.classList.add('sky-magnet-cell');
                                }
                                addOfflineButtons($(el));
                                prepMagnet(el);
                            }
                        }).observe(magPanel,{childList:true,subtree:true});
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

            if (w._isJavdbList) installJavDBSort(w);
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
                        const avid=e.querySelector('.video-title strong')?.textContent.trim();
                        if(!avid) return;
                        jpUpdateCardStates(e);
                        {
                            // 提取评分数、评分人数
                            $(e).attr("score", $(e).find('.score>span').text().match(/-?(?:\d+(?:\.\d*)?|\.\d+)/g)?.[0]);
                            $(e).attr("usernum", $(e).find('.score>span').text().replace(/,/g,'').match(/-?(?:\d+(?:\.\d*)?|\.\d+)/g)?.[1]);
                            jpApplyMin(e);
                            // 已阅番号标色
                            if (Common.browseJavidHasCache(avid)) $(e).find(".video-title,.score").css("background-color", "#ffe7d3");
                        }
                    });
                }

            });
            if(w.initBusItems) w.initBusItems();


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
                this._busFirst = this.selector.cont === '.masonry' && /bus|javsee|seejav/i.test(location.hostname)
                    && !/actress|star/i.test(location.pathname) && document.querySelector('#waterfall .movie-box');
                if (this._isJavdbList || this._busFirst) {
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
                    if (this._busFirst) {
                        const items=$(this.selector.item);
                        items.find('a').attr('target','_blank');
                        this.initBusItems=()=>{this._3func(items);this._4func(items);};
                    } else if (this._isJavdbList) {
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
                const hint=this._isJavdbList?document.createElement('div'):null;
                if(hint){
                    hint.setAttribute('role','status');hint.textContent='正在加载更多影片…';
                    hint.style.cssText='position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:white;color:#465266;border-radius:10px;padding:8px 14px;box-shadow:0 2px 12px #19283b22;pointer-events:none;z-index:24';
                    document.body.append(hint);
                }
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
                    }).finally(()=>hint?.remove());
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
                        if (err && this._isJavdbList) this.lock.unlock();
                        // Locked!
                    });
                } while (url);
            };
            // 瀑布流脚本
            waterfall.prototype.appendElems = function () {
                const epoch = this.sortEpoch;
                let nextpage = this.pagegen.next();
                if (!nextpage.done) {
                    nextpage.value.then(elems => {
                        if (epoch !== this.sortEpoch || !elems) return;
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
                if (this._isJavdbList) {this.anchor = $end[0]; this.sortFinished = true;}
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
                if (this._isJavdbList && (!this.anchor || this.sortFinished || this.lock.locked)) return;
                const epoch = this.sortEpoch;
                this.page_queue.push(() => {
                    if (this._isJavdbList && (epoch !== this.sortEpoch || this.sortFinished || this.lock.locked)) return $.Deferred().resolve().promise();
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
                        maglink = maglink.trim();
                        GM_setClipboard(maglink);
                        setTimeout(() => {
                            event.target.innerHTML = '复制';
                        }, 1000);
                        event.preventDefault(); //阻止跳转
                    }
                    else if ($(event.target).hasClass("nong-offline-download")) { let skyToast=(msg,ok)=>{let t=document.createElement('div');t.textContent=msg;t.style.cssText='position:fixed;top:16px;right:16px;z-index:99999;background:'+(ok?'#16a34a':'#dc2626')+';color:#fff;padding:10px 16px;border-radius:6px;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.3)';document.body.appendChild(t);setTimeout(()=>t.remove(),4000);};
                        maglink = (event.target.getAttribute('href')?.match(/^(?:ed2k:|magnet:).*/i)?.[0] || maglink).trim();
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

    let applyHomeTags;
    function installJavDBSort(w) {
        const list = document.getElementById('waterfall');
        if (!list || document.querySelector('div.video-detail')) return;
        const label = a => a.textContent.replace(/\s/g,'');
        const isSort = a => /^(按)?(相[關关]度|磁(?:[鏈链連连]接?|力(?:[鏈链連连]接?)?)更新|[發发]布日期|[發发]行日期)(排序)?$/.test(label(a));
        const filterName = a => label(a).replace(/^[^中可含全L]+/u,'');
        const specific = a => /^(?:中字|LTX破解)?可播放$|^(?:含|LTX破解)磁[链鏈]$|^含(?:字幕|短[评評])$/.test(filterName(a));
        const isFilter = a => {
            if (a.closest('.movie-list,nav,.navbar')) return false;
            if (specific(a)) return true;
            if (label(a) !== '全部') return false;
            const group = a.closest('.buttons,.has-addons') || a.parentElement;
            return !!group && [...group.querySelectorAll('a[href]')].some(specific);
        };
        const links = doc => [...doc.querySelectorAll('a[href]')].filter(a => isSort(a) || isFilter(a));
        // 两个原生排序按钮取消点击阴影，键盘焦点显示内侧虚线。
        for (const button of links(document)) {
            if (!/磁|日期/.test(label(button))) continue;
            button.setAttribute('data-jp-flat-sort', '');
        }
        GM_addStyle(`
            html body a[data-jp-flat-sort][href]:is(:link,:visited,:focus,:active,:hover,.is-selected) {
                box-shadow: none !important;
                text-shadow: none !important;
            }
            html body a[data-jp-flat-sort]:focus:not(:focus-visible) {
                outline: none !important;
            }
            html body a[data-jp-flat-sort]:focus-visible {
                outline: 2px dashed currentColor !important;
                outline-offset: -4px !important;
            }
        `);
        function menu(doc,rank) {
            return [...doc.querySelectorAll('.container ul')].find(ul =>
                !ul.closest('.navbar,.movie-list') && (rank ? /TOP250/i.test(label(ul)) :
                /手[气氣]不[错錯]|[资資][讯訊]/.test(label(ul)) && /[热熱]播/.test(label(ul))));
        }
        function navClick(a) {
            if (!a || !a.closest('ul')) return false;
            const ul=a.closest('ul');
            return (ul===menu(document,false) || ul===menu(document,true)) &&
                !a.hasAttribute('download') && /^https?:/.test(a.href) && !/^#/.test(a.getAttribute('href'));
        }
        function prepareNav(doc,parent,dest,a) {
            const main=menu(document,false);
            const rank=/^\/rankings(?:\/|$)/.test(dest.pathname);
            const fresh=menu(doc,rank);
            const oldRank=menu(document,true);
            if (!main || !fresh) return null;
            function rows(ul,grid) {
                const before = ul.ownerDocument.createRange();
                let first=ul;
                while(first.parentElement && !first.parentElement.contains(grid)) first=first.parentElement;
                if (first.contains(grid) || first.querySelector('.movie-list.cols-5,#search-bar-container') ||
                    !(first.compareDocumentPosition(grid)&4)) return null;
                before.setStartBefore(first);
                before.setEndBefore(grid);
                if (grid===list) {
                    if(first.parentElement!==grid.parentElement) return null;
                    const out=[];
                    for(let n=first;n && n!==grid;n=n.nextElementSibling) out.push(n);
                    return out;
                }
                // 新页面可能把卡片嵌在额外的容器中。取出导航到卡片之间的内容。
                const fragment=before.extractContents();
                return [...fragment.children].filter(n=>!n.matches('script,style,link,.pagination'));
            }
            const old=rows(oldRank || main,list), incoming=rows(fresh,parent);
            if (!old || !incoming) return null;
            const primary=main.closest('.jp-primary');
            const rating=document.getElementById('javtopusernum')?.parentElement?.parentElement;
            for(const n of incoming) {
                n.querySelectorAll('script,iframe,object,embed').forEach(el=>el.remove());
                for(const img of n.querySelectorAll('img[data-src]')) img.src=img.dataset.src;
                for (const link of n.querySelectorAll('a[href]')) {
                    const href=link.getAttribute('href');
                    if (!/^(#|javascript:)/i.test(href)) link.href=new URL(href,dest).href;
                }
            }
            return () => {
                if (rating) savedRating=rating;
                if (rank && (!primary || old.includes(primary))) {
                    const bar=document.createElement('div');
                    bar.className='jp-primary tabs';
                    bar.setAttribute('aria-label','影片分类');
                    bar.append(main);
                    old[0].before(bar);
                }
                if (!rank && !old.includes(primary)) primary?.remove();
                old.forEach(n=>n.remove());
                list.before(...incoming);
                if (rank) {
                    for (const li of main.children) li.classList.toggle('is-active',/^[热熱]播$/.test(label(li)));
                    for(const h of list.parentElement.querySelectorAll('h1,h2,h3,.title')) {
                        if(label(h)==='排行榜') h.style.display='none';
                    }
                } else if (savedRating && parent.classList.contains('h')) {
                    const sort=incoming.map(n=>n.matches('.toolbar-sort')?n:n.querySelector('.toolbar-sort')).find(Boolean) || incoming.find(n=>n.matches('.toolbar'));
                    const tabs=fresh.closest('.tabs.is-boxed,.main-tabs-wrap,.tabs');
                    jpJoinSort(tabs,sort,savedRating);
                }
                list.className=parent.className;
            };
        }
        let savedRating;
        let pending, used = false;
        applyHomeTags=(doc,url)=>{
            const source=[...doc.querySelectorAll('.movie-list')].filter(n=>!n.closest('.jp-weekly')).at(-1);
            if(!source&&!/暂无内容|暫無內容|没有找到|沒有找到/.test(doc.body.textContent))throw Error('未识别影片列表');
            pending?.abort();pending=null;
            list.removeAttribute('aria-busy');
            const items=[...(source?.querySelectorAll(':scope > .item')||[])];
            for(const item of items){
                item.querySelectorAll('script,iframe,object,embed').forEach(n=>n.remove());
                for(const img of item.querySelectorAll('img[data-src]'))img.src=img.dataset.src;
                for(const a of item.querySelectorAll('a[href]'))a.target='_blank';
            }
            const page=doc.querySelector('.pagination');
            const next=page?.querySelector('.pagination-next:not(.is-disabled)')?.getAttribute('href');
            const anchor=page||document.createElement('div');
            if(!page)anchor.hidden=true;
            w.sortEpoch=(w.sortEpoch||0)+1;
            w._count=1;
            w.pagegen=next?w.fetchSync(w.getNextURL(new URL(next,url).href)):(function*(){})();
            if(w.anchor?.isConnected)w.anchor.replaceWith(anchor);
            else list.after(anchor);
            w.anchor=anchor;w.sortFinished=!next;
            list.replaceChildren(...items);
            if(!items.length){
                const empty=document.createElement('div');
                empty.textContent='暂无符合条件的影片';
                list.append(empty);
                return;
            }
            w._3func($(items));w._4func($(items));
            if($('#offusernum').val())$('#offusernum').trigger('change');
        };
        window.addEventListener('popstate', () => {
            pending?.abort();
            if (used) location.reload();
        });
        document.addEventListener('click', async e => {
            const a = e.target.closest('a[href]');
            const navigation=navClick(a);
            if (!a || !(navigation || isSort(a) || isFilter(a)) || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
                a.target === '_blank') return;
            if (isFilter(a) && /^(?:#|javascript:)/i.test(a.getAttribute('href').trim())) return;
            if (a.getAttribute('href').trim().startsWith('#')) {
                e.preventDefault();
                return;
            }
            const url = new URL(a.href);
            if (url.origin !== location.origin || (!navigation && (url.pathname !== location.pathname ||
                url.searchParams.get('q') !== new URL(location.href).searchParams.get('q')))) return;
            inheritJavDBLocale(url);
            e.preventDefault();
            e.stopImmediatePropagation();
            pending?.abort();
            document.dispatchEvent(new Event('jp-tags-clear'));
            const controller = pending = new AbortController();
            const timeout = setTimeout(() => controller.abort('timeout'), 15000);
            list.setAttribute('aria-busy','true');
            try {
                const res = await fetch(url, {signal:controller.signal, mode:'same-origin'});
                if (res.status === 429) throw Error('请求过于频繁，请稍后再试');
                if (!res.ok) throw Error('排序失败 HTTP ' + res.status);
                const doc = new DOMParser().parseFromString(await res.text(),'text/html');
                if (controller !== pending || controller.signal.aborted) return;
                if (/Please take a rest/i.test(doc.body.textContent)) throw Error('请求过于频繁，请稍后再试');
                let parent = doc.querySelector(JAVDB_ITEM_SELECTOR)?.parentElement;
                let article=false;
                const trigger=label(a);
                if (navigation) {
                    let incomingMenu=menu(doc,false) || menu(doc,true);
                    if (!incomingMenu && /^(FC2|[动動]漫|[资資][讯訊])$/i.test(trigger)) {
                        const body=doc.querySelector('section.section > .container');
                        const current=menu(document,false);
                        const content=body?.querySelector('.movie-list:not(.jp-weekly *):not([data-jp-weekly-title] + .movie-list),article,.news-list,.news,.post-list,.article-list');
                        if (content && current) {
                            const bar=doc.createElement('div');
                            bar.className='jp-primary tabs';
                            incomingMenu=current.cloneNode(true);
                            incomingMenu.querySelector("#jp-filter-toggle")?.closest("li")?.remove();
                            for (const li of incomingMenu.children) li.classList.toggle('is-active',label(li)===trigger);
                            bar.append(incomingMenu);
                            let first=content;
                            while(first.parentElement!==body) first=first.parentElement;
                            first.before(bar);
                        }
                    }
                    if (incomingMenu) {
                        const region=incomingMenu.closest('section.section > .container') || incomingMenu.closest('.container');
                        const afterMenu=n=>!!(incomingMenu.compareDocumentPosition(n)&4);
                        const grid=[...region.querySelectorAll('.movie-list')].find(n=>afterMenu(n) && n.querySelector(':scope > .item'));
                        if (grid) parent=grid;
                        if (/^[资資][讯訊]$/.test(trigger) || !grid && /^(FC2|[动動]漫)$/i.test(trigger)) {
                            article=true;
                            parent=doc.createElement('div');
                            parent.className='jp-static-end';
                            region.append(parent);
                        }
                    }
                }
                const beforeX = window.scrollX, beforeY = window.scrollY;
                const dest=new URL(res.url);
                const applyNav=navigation && parent && prepareNav(doc,parent,dest,a);
                if (!parent || (navigation ? !applyNav : dest.pathname !== location.pathname)) {
                    console.warn('[JavPlus] 导航回退',dest.pathname,{menu:!!menu(doc,false),grid:!!parent,nav:!!applyNav});
                    e.jpFallback=true;
                    location.assign(url.href);
                    return;
                }
                const items = [...parent.children].filter(el => el.matches('.item'));
                if(navigation) {
                    for(const item of items) {
                        for(const img of item.querySelectorAll('img[data-src]')) {
                            if(!img.getAttribute('src') || img.src.startsWith('data:')) img.src=img.dataset.src;
                        }
                    }
                }
                const page = article ? null : doc.querySelector('.pagination');
                const next = page?.querySelector('.pagination-next')?.getAttribute('href');
                const controls = links(doc);
                if (applyNav) {
                    applyNav();
                    list.hidden=article;
                    if (article) list.style.setProperty('display','none','important');
                    else list.style.removeProperty('display');
                }
                history.pushState(null,'',navigation ? dest.href : url.href);
                if(navigation)document.dispatchEvent(new Event('jp-list-changed'));
                used = true;
                w.sortEpoch = (w.sortEpoch || 0) + 1;
                w._count = 1;
                w.pagegen = next ? w.fetchSync(w.getNextURL(new URL(next,url).href)) : (function*(){})();
                const anchor = page || document.createElement('div');
                if (!page) anchor.hidden = true;
                if (w.anchor?.isConnected) w.anchor.replaceWith(anchor);
                else list.after(anchor);
                w.anchor = anchor;
                w.sortFinished = !next;
                if (!navigation) for (const old of links(document)) {
                    const fresh = controls.find(b => label(b) === label(old) && isSort(b) === isSort(old));
                    if (isSort(old) !== isSort(a)) {
                        if (fresh) old.href = new URL(fresh.getAttribute('href'),url).href;
                        continue;
                    }
                    if (fresh) {
                        const styled = old.classList.contains('sky-sort-btn');
                        old.className = fresh.className;
                        if (styled) old.classList.add('sky-sort-btn');
                        old.href = new URL(fresh.getAttribute('href'),url).href;
                    }
                    const active = old === a;
                    old.classList.toggle('is-selected',active);
                    old.style.fontWeight = active ? 'bold' : 'normal';
                    old.setAttribute('aria-current',active ? 'true':'false');
                    const theme = GM_getValue('search_theme_color','');
                    if (theme && GM_getValue('theme_enabled',1)) {
                        old.style.setProperty('background-color',active ? theme : '#fff','important');
                        old.style.setProperty('color',active ? GM_getValue('theme_text_color','#fff') : '#000','important');
                        old.onmouseenter = () => { if(!active) {old.style.removeProperty('background-color');old.style.removeProperty('color');} };
                        old.onmouseleave = () => { if(!active) {old.style.setProperty('background-color','#fff','important');old.style.setProperty('color','#000','important');} };
                    }
                    // 选中态更新可能重写 fontWeight，重新统一尺寸。
                    if(!old.closest('.jp-sort-strip')) alignJavDBSortButton(old);
                }
                if (isSort(a)) $('#javtopscore,#javtopusernum').css({backgroundColor:'white',color:'#000',fontWeight:'normal'});
                for (const item of items) {
                    item.querySelectorAll('script').forEach(el => el.remove());
                    item.querySelectorAll('a').forEach(el => el.target = '_blank');
                }
                list.replaceChildren(...items);
                if (doc.title) document.title = doc.title;
                if (article) { window.scrollTo({top:beforeY,left:beforeX,behavior:"instant"}); return; }
                w._3func($(items));
                w._4func($(items));
                if ($('#offusernum').val()) $('#offusernum').trigger('change');
                if (window.scrollY !== beforeY || window.scrollX !== beforeX)
                    window.scrollTo({left:beforeX,top:beforeY,behavior:'instant'});
            } catch(err) {
                if (controller !== pending || (controller.signal.aborted && controller.signal.reason !== 'timeout')) return;
                console.warn('JavPlus',err);
                const msg = document.createElement('div');
                msg.textContent = controller.signal.aborted ? '排序请求超时' : err.message;
                msg.style.cssText='position:fixed;top:12px;right:12px;background:#333;color:white;padding:10px;z-index:99999';
                document.body.append(msg);
                setTimeout(()=>msg.remove(),3500);
            } finally {
                clearTimeout(timeout);
                if (pending === controller) list.removeAttribute('aria-busy');
            }
        },true);
    }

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
            if (!/^\/forum(?:\/|$)/i.test(location.pathname)) Jav.javBusScript();
            else if (!/home\.php$/i.test(location.pathname)) document.querySelectorAll('a[href]').forEach(a=>{a.target='_blank';a.relList.add('noopener');});
        }

        Jav.javDBScript();
        thirdparty.login115Run();
    }
    // 使用导航两组菜单之间的实际剩余空间，保留原表单、图片搜索和事件。
    // 原站表单在首次展开时加载，保留站点联想、校验和筛选参数。
    function initAdvancedPanel(bar) {
        const trigger = bar.querySelector('a[href*="/search_advanced"],a[href*="/advanced_search"]') ||
            [...bar.querySelectorAll('.search-panel .button,.search-panel button')].find(el=>
                !el.matches('.sky-filter-btn,.jp-hot-toggle') &&
                (/进阶检索|進階檢索|高级搜索|advanced search/i.test([el.title,el.dataset.tooltip,el.textContent].join(' ')) ||
                 /^(?:\.{3}|…)$/.test(el.textContent.trim()) || el.querySelector('[class*="ellipsis"]')));
        if (!trigger) return;
        const url=inheritJavDBLocale(new URL('/search_advanced',location.origin));
        const input=bar.querySelector('input#video-search,input[name=q],input[type=text],input[type=search],input:not([type])');
        const types=bar.querySelector('select#search-type,.search-type select');
        // 只保留一套提示，点击后须离开再悬停才重新显示。
        for(let el=trigger;el && el!==bar && !el.matches('.search-panel');el=el.parentElement){
            el.removeAttribute('title');
            el.removeAttribute('data-tooltip');
            el.classList.remove('tooltip');
        }
        const tip=document.createElement('span');
        tip.className='jp-advanced-tip';
        tip.textContent='进阶检索';
        tip.setAttribute('aria-hidden','true');
        document.body.append(tip);
        let tipTimer;
        function hideTip(){
            clearTimeout(tipTimer);
            tip.hidden=true;
        }
        hideTip();
        trigger.addEventListener('pointerenter',e=>{
            hideTip();
            if(e.pointerType==='touch'||trigger.getAttribute('aria-expanded')==='true')return;
            tipTimer=setTimeout(()=>{
                if(!trigger.matches(':hover')||trigger.getAttribute('aria-expanded')==='true')return;
                const r=trigger.getBoundingClientRect();
                tip.style.left=Math.max(44,Math.min(innerWidth-44,r.left+r.width/2))+'px';
                tip.style.top=(r.bottom+8)+'px';
                tip.hidden=false;
            },260);
        });
        for(const type of ['pointerdown','pointerleave','pointercancel','blur'])trigger.addEventListener(type,hideTip);
        window.addEventListener('blur',hideTip);
        window.addEventListener('scroll',hideTip,{passive:true});
        trigger.setAttribute('aria-label','进阶检索');
        trigger.setAttribute('aria-expanded','false');
        trigger.setAttribute('aria-controls','jp-advanced');
        if (!input) return;
        const accent=GM_getValue('theme_enabled',1) && GM_getValue('search_theme_color','') || '#ff9400';
        const ink=GM_getValue('theme_text_color','#111');
        const box=document.createElement('section');
        box.id='jp-advanced';
        box.hidden=true;
        box.style.cssText='position:fixed;z-index:10001;box-sizing:border-box;background:white;color:#252932;border-radius:12px;box-shadow:0 8px 32px #0003,0 0 0 100vmax #00000012;overflow:auto;overscroll-behavior:contain';
        box.style.setProperty('--ac',accent);
        box.style.setProperty('--ink',ink);
        box.innerHTML=`<div class="jp-tabs"><button type="button">分类搜索</button><button type="button">条件筛选</button>
            <button type="button" aria-label="关闭">×</button></div>
            <div class="jp-kinds"></div><div class="jp-criteria" hidden><div role="status">正在加载筛选条件…</div></div>`;
        document.body.append(box);
        const [basic,advanced,cross]=box.querySelectorAll('button');
        const kinds=box.querySelector('.jp-kinds'), criteria=box.querySelector('.jp-criteria');
        const note=criteria.firstElementChild;

        const chip=document.createElement('button');
        chip.type='button';
        chip.className='jp-kind-clear';
        chip.hidden=true;
        chip.title='恢复全部搜索';
        input.before(chip);
        trigger.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="18" r="2"/></svg>';
        const badge=document.createElement('b');
        trigger.append(badge);
        trigger.classList.add('jp-adv-button');
        GM_addStyle(`
            #jp-advanced [hidden],#jp-advanced[hidden],#search-bar-container .jp-kind-clear[hidden]{display:none!important}
            #jp-advanced .jp-tabs,#jp-advanced .jp-kinds{display:flex;align-items:center;gap:8px;padding:10px 16px}
            #jp-advanced .jp-tabs{position:sticky;top:0;background:white;z-index:1;border-bottom:1px solid #eee}
            #jp-advanced .jp-tabs button[aria-label]{margin-left:auto}
            #jp-advanced .jp-kinds{display:grid;grid-template-columns:repeat(8,1fr);padding-block:16px}
            #jp-advanced button{font-size:14px;border:0;border-radius:8px;cursor:pointer;color:#333;background:#f2f4f7;padding:8px 10px;white-space:nowrap}
            #jp-advanced button:hover{background:color-mix(in srgb,var(--ac) 16%,white)}
            #jp-advanced button[aria-pressed=true]{background:var(--ac);color:var(--ink);font-weight:600}
            #jp-advanced [role=status]{padding:18px}
            #jp-advanced iframe{width:100%;border:0;display:block}
            body>.jp-advanced-tip[hidden]{display:none!important}
            body>.jp-advanced-tip{position:fixed;transform:translateX(-50%);pointer-events:none;z-index:10002;background:#292a2e;color:#fff!important;
                padding:5px 10px;border-radius:6px;box-shadow:0 2px 8px #0002;white-space:nowrap;font-size:13px;line-height:20px;font-weight:400!important}
            #search-bar-container :is(.tooltip,[data-tooltip])::before,#search-bar-container :is(.tooltip,[data-tooltip])::after{font-weight:400!important}
            #search-bar-container .search-bar-wrap .jp-adv-button.jp-adv-button::before,
            #search-bar-container .search-bar-wrap .jp-adv-button.jp-adv-button::after{display:none!important;content:none!important}
            .jp-nav-search #search-bar-container .jp-adv-button svg :is(path,circle){stroke:white!important;fill:none!important}
            #jp-advanced .jp-tabs button[aria-label]{width:32px;height:32px;font-size:20px;line-height:1;padding:0}
            #search-bar-container .jp-adv-button{position:relative;overflow:visible!important}
            #search-bar-container .search-bar-wrap .jp-adv-button b:not(:empty){position:absolute;top:-5px;right:-5px;border-radius:12px;background:${accent};color:${ink}!important;font:600 11px/17px sans-serif;min-width:17px}
            #search-bar-container .search-panel .control:has(>.jp-kind-clear){display:flex!important;min-width:0}
            #search-bar-container .search-bar-wrap .search-panel button.jp-kind-clear:not([hidden]):not([disabled]){
                flex:none;background:#eee!important;color:#333!important;margin:0 4px 0 0!important;padding:0 8px!important;font-size:13px!important}
            #search-bar-container .jp-kind-clear~input{min-width:0!important;flex:1}
            @media(max-width:720px){#jp-advanced .jp-kinds{grid-template-columns:repeat(4,1fr)}}
            @media(max-width:440px){#jp-advanced .jp-tabs{gap:4px;padding:8px}#jp-advanced button{padding:7px 5px}}
        `);
        let frame,keyword,fit,mode=false,count=0;
        function updateBadge(){
            const total=count+(bar.dataset.jpKind?1:0);
            badge.textContent=total?String(total):'';
        }
        function position(){
            if(box.hidden)return;
            const r=bar.querySelector('.search-bar-wrap').getBoundingClientRect();
            const input=bar.querySelector('#video-search,input[name=q],input[type=search]')?.getBoundingClientRect();
            const hot=bar.querySelector('.jp-hot-toggle')?.getBoundingClientRect();
            const left=Math.max(0,input?.width?input.left:r.left);
            const width=Math.min(innerWidth,hot?.width?hot.right:r.right)-left,top=Math.max(8,r.bottom+9);
            Object.assign(box.style,{top:top+'px',left:left+'px',
                width:width+'px',maxHeight:Math.max(100,innerHeight-top-14)+'px'});
            if(mode)fit?.();
        }
        function close(){
            box.hidden=true;
            trigger.setAttribute('aria-expanded','false');
            window.removeEventListener('resize',position);
            window.removeEventListener('scroll',position);
        }
        function escape(e){
            if(!box.hidden && e.key==='Escape'){close();trigger.focus();}
        }
        function choose(value,label){
            bar.dataset.jpKind=value;
            chip.hidden=!value;
            chip.textContent=value?label+' ×':'';
            for(const b of kinds.children)b.setAttribute('aria-pressed',String(b.value===value));
            updateBadge();
        }
        const options=new Map([['','全部']]);
        for(const op of types?.options||[])if(op.value && op.value!=='sky-all' && !op.disabled)options.set(op.value,op.text);
        for(const [value,label] of options){
            const b=document.createElement('button');
            b.type='button';b.value=value;b.textContent=label;
            b.onclick=()=>{choose(value,label);close();input.focus();};
            kinds.append(b);
        }
        choose('','全部');
        chip.onclick=()=>{choose('','全部');input.focus();};
        input.addEventListener('input',()=>{if(keyword)keyword.value=input.value;});
        function load(){
            frame=document.createElement('iframe');
            frame.name='jp-advanced-frame';
            frame.title='影片筛选条件';
            frame.style.cssText='height:1px;visibility:hidden';
            const current=frame;
            frame.onload=()=>{
                if(current!==frame)return;
                const doc=frame.contentDocument;
                const form=doc?.querySelector('[name="score_min"],[name="released_start"],[name="actors[]"],input[type=month]')?.closest('form') ||
                    doc?.querySelector('form[action*="search_advanced"],form[action*="advanced_search"]');
                if(!form){note.textContent='未能加载条件，点击重试';note.onclick=()=>{frame.remove();load();};return;}
                form.target=jpSearchTarget(true);form.rel='noopener';form.setAttribute('data-turbo','false');
                keyword=form.querySelector('input[name=q],input[name*=keyword],input[placeholder*="关键"],input[placeholder*="關鍵"]');
                if(keyword){
                    keyword.value=input.value;
                    keyword.addEventListener('input',()=>{input.value=keyword.value;});
                }
                // 仅保留表单所在的布局路径；保留挂载在 body 上的联想浮层。
                for(let node=form;node && node!==doc.body;node=node.parentElement){
                    if(node!==form)node.classList.add('jp-form-shell');
                    if(node.parentElement && node.parentElement!==doc.body){
                        for(const sibling of node.parentElement.children){
                            if(sibling!==node && !sibling.matches('script,style,link,.select2-container,[role=listbox],.dropdown-menu'))
                                sibling.classList.add('jp-form-extra');
                        }
                    }
                }
                const style=doc.createElement('style');
                style.textContent=`
                    html body .jp-form-extra{display:none!important}
                    html body .jp-form-shell{margin:0!important;padding:0!important;min-height:0!important;box-shadow:none!important;border:0!important}
                    html,body,body section.section{padding:0!important;margin:0!important;min-height:0!important;background:white!important}
                    nav.navbar,nav.sub-header,footer,.app-desktop-banner,#search-bar-container,h1,h2,.movie-list,.pagination{display:none!important}
                    body .container{max-width:none!important;width:100%!important}
                    form.jp-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 16px;padding:14px 16px!important;margin:0!important}
                    form.jp-grid .jp-pass{display:contents!important}
                    form.jp-grid :is(.jp-pass,form.jp-grid)>:not(.jp-field,.jp-pass,.jp-foot){grid-column:1/-1}
                    form.jp-grid .jp-field .field,form.jp-grid .jp-field .control{min-width:0}
                    form.jp-grid .jp-field{width:auto!important;min-width:0!important;margin:0!important;padding:0!important}
                    form.jp-grid .jp-foot{grid-column:1/-1;display:flex!important;flex-wrap:wrap;gap:8px;align-items:center;margin:0!important;padding:0!important;width:auto!important}
                    form .jp-foot .column{width:auto!important;flex:none!important;padding:0!important}
                    form .jp-field label{font-size:13px;color:#454d58;line-height:20px}
                    @media(min-width:811px){form.jp-grid .jp-keywords{grid-column:span 2}}
                    form.jp-grid .jp-keywords .control:has(select){flex:0 0 8em!important}
                    form.jp-grid .jp-keywords .select,form.jp-grid .jp-keywords select{width:100%!important}
                    form.jp-grid .jp-keywords .select select{padding-right:2.1em!important}
                    form .jp-field :is(.select2-selection,.select2-choice,.selectize-input,.choices__inner,.ts-control){border-radius:6px!important;min-height:36px!important;border-color:#d9dce2!important;box-sizing:border-box}
                    form .jp-field .select2-selection__rendered{line-height:34px!important}
                    form .jp-field .select2-selection__arrow{height:34px!important}
                    form .jp-field .field.has-addons .control:has(select){min-width:84px}
                    form .jp-field .field.has-addons select{padding-left:7px!important;padding-right:26px!important}
                    form .jp-field .field.has-addons .control:has(input){flex:1;min-width:0}
                    form .jp-field .field.has-addons input{width:100%;min-width:0}
                    form .jp-field .field.has-addons .control:first-child input{border-radius:6px 0 0 6px!important}
                    form .jp-field .field.has-addons .control:last-child :is(input,select){border-radius:0 6px 6px 0!important}
                    form :is(.input,select,.select2-selection,button,input[type=submit]){border-radius:6px!important;min-height:36px!important;font-size:14px!important}
                    form .select2-container{max-width:100%!important}
                    form label:has(input[type=checkbox]){position:relative;display:inline-flex!important;align-items:center;background:#f1f3f6;color:#303846;padding:7px 10px;border-radius:7px;white-space:nowrap;cursor:pointer;font-size:13px}
                    form label:has(input[type=checkbox]) input[type=checkbox]{position:absolute;opacity:0;width:1px}
                    form label:has(input:focus-visible){outline:2px solid #4270af}
                    form label:has(input:checked),form [type=submit]{background:${accent}!important;color:${ink}!important;border:0!important}
                    .jp-actions{display:flex;justify-content:flex-end;gap:8px;grid-column:1/-1;padding-top:8px;border-top:1px solid #eee}
                    .jp-actions button,.jp-actions input{padding:0 16px;cursor:pointer;border:0;background:#eff1f4;color:#333}
                    @media(max-width:810px){form.jp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
                    @media(max-width:490px){form.jp-grid{grid-template-columns:minmax(0,1fr)}}
                `;
                doc.head.append(style);
                // 保留原控件、联想插件和隐藏字段的顺序，只改变布局。
                const rows=[...form.querySelectorAll('.columns')].filter(row=>!row.parentElement.closest('form .columns'));
                const fields=rows.filter(row=>!row.querySelector('input[type=checkbox],[type=submit]'));
                const host=rows[0]?.parentElement;
                if(fields.length && rows.every(row=>row.parentElement===host)){
                    for(let el=host;el && el!==form;el=el.parentElement)el.classList.add('jp-pass');
                    form.classList.add('jp-grid');
                    for(const row of rows){
                        if(fields.includes(row)){
                            row.classList.add('jp-pass');
                            for(const el of row.children)el.classList.add('jp-field');
                        }else row.classList.add('jp-foot');
                    }
                }
                for(const field of form.querySelectorAll('.jp-field')){
                    if(!/^(?:类别|類別|Tags?\b|Categories\b)/i.test(field.textContent.trim()))continue;
                    field.style.setProperty('display','none','important');
                    for(const el of field.querySelectorAll('input,select,textarea,button'))el.disabled=true;
                }
                keyword?.closest?.('.jp-field')?.classList.add('jp-keywords');
                const submit=form.querySelector('[type=submit],button:not([type])');
                if(submit){
                    const actions=doc.createElement('div');
                    actions.className='jp-actions';
                    const reset=doc.createElement('button');
                    reset.type='button';reset.textContent='重置条件';
                    reset.onclick=()=>{
                        fit=null;keyword=null;count=0;input.value='';updateBadge();
                        frame.remove();note.hidden=false;load();
                    };
                    if(submit.tagName==='BUTTON')submit.textContent='开始检索';
                    actions.append(reset,submit);form.append(actions);
                    for(const a of form.querySelectorAll('a,button'))if(/^(取消|cancel)$/i.test(a.textContent.trim()))a.style.display='none';
                }
                const controls=[...form.elements].filter(el=>el.name && !el.disabled && !['hidden','submit','button'].includes(el.type) && el!==keyword);
                const state=el=>el.type==='checkbox'||el.type==='radio'?el.checked:el.multiple?JSON.stringify([...el.selectedOptions].map(o=>o.value)):el.value;
                const initial=controls.map(state);
                const refresh=()=>{if(frame!==current)return;count=controls.filter((el,i)=>state(el)!==initial[i]).length;updateBadge();};
                form.addEventListener('input',refresh);
                form.addEventListener('change',refresh);
                frame.contentWindow.jQuery?.(form).on('change.jpFilters',refresh);
                new frame.contentWindow.MutationObserver(refresh).observe(form,{childList:true,subtree:true});
                form.addEventListener('submit',e=>{
                    form.target=jpSearchTarget(true);
                    if(e.submitter)e.submitter.formTarget=form.target;
                    setTimeout(()=>{if(!e.defaultPrevented)close();},100);
                },true);
                doc.addEventListener('keydown',escape,true);
                note.hidden=true;
                frame.style.visibility='visible';
                fit=()=>{
                    if(current!==frame || !mode || box.hidden)return;
                    const height=Math.ceil(form.getBoundingClientRect().bottom+frame.contentWindow.scrollY+1);
                    frame.style.height=Math.max(160,Math.min(height,innerHeight-box.getBoundingClientRect().top-80))+'px';
                };
                new frame.contentWindow.ResizeObserver(fit).observe(form);
                fit();
                frame.contentWindow.scrollTo(0,0);
            };
            frame.src=url.href;
            criteria.append(frame);
        }
        function tab(filters){
            mode=filters;
            basic.setAttribute('aria-pressed',String(!filters));
            advanced.setAttribute('aria-pressed',String(filters));
            kinds.hidden=filters;criteria.hidden=!filters;
            if(filters && !frame)load();
            position();
        }
        basic.onclick=()=>tab(false);
        advanced.onclick=()=>tab(true);
        cross.onclick=close;
        document.addEventListener('keydown',escape,true);
        document.addEventListener('pointerdown',e=>{
            if(!box.hidden && !box.contains(e.target) && !trigger.contains(e.target))close();
        },true);
        trigger.addEventListener('click',e=>{
            hideTip();
            if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
            e.preventDefault();e.stopImmediatePropagation();
            if(!box.hidden)return close();
            box.hidden=false;
            trigger.setAttribute('aria-expanded','true');
            tab(mode);
            window.addEventListener('resize',position);
            window.addEventListener('scroll',position,{passive:true});
        },true);
    }
    const navTypes=new Map();
    function collectNavTypes(){
        const types=navTypes;
        const key=t=>t.trim().replace(/無/g,'无').replace(/碼/g,'码').replace(/歐/g,'欧').replace(/動/g,'动').toUpperCase();
        for(const menu of document.querySelectorAll('nav.navbar .navbar-dropdown')){
            const links=[...menu.querySelectorAll('a[href]')].filter(a=>a.origin===location.origin && /^\/tags(?:\/|$)/.test(a.pathname));
            if(!links.some(a=>key(a.textContent)==='有码') || links.length<2)continue;
            for(const a of links)types.set(key(a.textContent),a.href);
            const group=menu.closest('.has-dropdown,.navbar-item:not(.navbar-dropdown)');
            if(group && !group.querySelector('.navbar-menu'))group.remove();
        }
    }
    function initHomeCategories(){
        collectNavTypes();
        const types=navTypes;
        const key=t=>t.trim().replace(/無/g,'无').replace(/碼/g,'码').replace(/歐/g,'欧').replace(/動/g,'动').toUpperCase();
        const paths={'/censored':'有码','/uncensored':'无码','/western':'欧美','/fc2':'FC2','/anime':'动漫','/animation':'动漫'};
        types.set('FC2',new URL('/tags/fc2?c10=1',location.origin).href);
        types.set('全部',types.get('有码')||new URL('/tags?c10=1',location.origin).href);
        const accent=GM_getValue('search_theme_color','')||'#ff9400';
        const ink=GM_getValue('theme_text_color','#111');
        GM_addStyle(`
            #jp-filter-toggle{display:inline-flex;align-items:center;gap:6px;margin:0 8px;padding:0 12px;height:32px;border:1px solid ${accent};border-radius:6px;background:white;color:#333;font:inherit;cursor:pointer;white-space:nowrap}
            #jp-filter-toggle:is(:hover,[aria-expanded=true]){background:${accent};color:${ink}}
            #jp-home-tags[hidden]{display:none!important}

        `);
        const toggle=document.createElement('button');
        toggle.type='button';
        toggle.id='jp-filter-toggle';
        toggle.setAttribute('aria-controls','jp-home-tags');
        const item=document.createElement('li');
        item.append(toggle);
        let grid,defaultURL;
        const panel=document.createElement('div');
        panel.id='jp-home-tags';
        panel.hidden=true;
        const content=document.createElement('div'),status=document.createElement('div');
        status.setAttribute('role','status');
        panel.append(status,content);
        GM_addStyle(`
            #jp-home-tags{clear:both;box-sizing:border-box;width:100%;margin:5px 0 8px;padding:3px 10px;background:#fff;border-radius:7px;font-size:14px}
            #jp-home-tags .jp-row{display:flex;align-items:flex-start;gap:6px;padding:6px 0}
            #jp-home-tags .jp-row+.jp-row{border-top:1px solid #eee}
            #jp-home-tags .jp-options{display:flex;flex:1;min-width:0;flex-wrap:wrap;gap:5px;overflow:hidden;align-content:flex-start}
            #jp-home-tags strong{line-height:24px;white-space:nowrap}
            #jp-home-tags button{display:block;margin:0;border:0;border-radius:4px;font:inherit;line-height:24px;padding:0 8px;background:#f2f3f5;color:#333;cursor:pointer;white-space:nowrap}
            #jp-home-tags button:is(:hover,[aria-pressed=true]){background:${accent};color:${ink}}
            #jp-home-tags [hidden]{display:none!important}
            #jp-home-tags .jp-more{background:transparent;color:#465365}
            #jp-home-tags [role=status]:not(:empty){padding:6px}
        `);
        const expanded=new Set();
        let request,applied=false;
        function measure(){
            if(panel.hidden||!panel.clientWidth)return;
            for(const row of content.children){
                const [title,options,more]=row.children;
                more.hidden=true;
                options.style.maxHeight='';
                const first=options.firstElementChild,last=options.lastElementChild;
                if(!first || first.offsetTop===last.offsetTop)continue;
                more.hidden=false;
                const show=expanded.has(title.textContent);
                more.textContent=show?'收起 ▴':'更多 ▾';
                more.setAttribute('aria-expanded',String(show));
                if(!show)options.style.maxHeight=first.offsetHeight+'px';
            }
        }
        let raf;
        function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(measure);}
        let width;
        new ResizeObserver(()=>{if(width!==panel.clientWidth){width=panel.clientWidth;schedule();}}).observe(panel);
        document.fonts?.ready.then(schedule);
        function expand(on){
            panel.hidden=!on;
            toggle.textContent=on?'收起 ▴':applied?'已筛选 ▾':'筛选 ▾';
            toggle.setAttribute('aria-expanded',String(on));
            if(on)schedule();
        }
        function close(){expand(false);toggle.focus({preventScroll:true});}
        document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close();});
        function cancel(){request?.abort();request=null;panel.removeAttribute("aria-busy");}
        function rowsFrom(doc,url){
            const rows=[],seen=new Set();
            const heading=/^(基本|年份|主题|主題|角色|服装|服裝|体型|體型|行为|行為|玩法|类别|類別|时长|時長|年代|类型|類型|地区|地區|其他|其它|片长|片長|畫質|画质|性癖|场景|場景|特征|特徵|系列|分类|分類|[\u4e00-\u9fff]{1,7}(?=[：:]))[：:]?/;
            for(const seed of doc.querySelectorAll('a[href],.tag')){
                if(!/^(全部|不限|所有|All)$/i.test(seed.textContent.trim()) && !seed.closest('.tag') && !seed.getAttribute('href')?.includes('/tags'))continue;
                if(seed.closest('nav,.tabs,.movie-list,.pagination,footer,#search-bar-container'))continue;
                let group=seed.parentElement,match;
                while(group&&group!==doc.body&&!seen.has(group)){
                    const text=group.textContent.trim().replace(/^(?:更多|收起)\s*/,'');
                    match=text.match(heading);
                    if(match&&group.querySelectorAll('a[href],.tag').length>=2 && !group.querySelector('.movie-list,.tabs'))break;
                    group=group.parentElement;
                }
                if(!group||group===doc.body||seen.has(group)||!match)continue;
                seen.add(group);
                const row=document.createElement('div');
                row.className='jp-row';
                row.innerHTML='<strong></strong><div class="jp-options"></div><button type="button" class="jp-more" hidden></button>';
                const [title,options,more]=row.children;
                title.textContent=match[1];
                for(const el of group.querySelectorAll('a[href],.tag')){
                    if(el.parentElement.closest('a[href],.tag') && group.contains(el.parentElement.closest('a[href],.tag')))continue;
                    const text=el.textContent.trim().replace(/[×✕]$/,'').trim();
                    if(!text||/^(更多|收起|展开|展開|More|Less)/i.test(text))continue;
                    const link=el.matches('a')?el:el.querySelector('a[href]');
                    const href=link?.getAttribute('href');
                    const dest=href?new URL(href,url):null;
                    const valid=dest&&dest.origin===location.origin&&/^\/tags(?:\/|$)/.test(dest.pathname)&&!href.startsWith('#');
                    const active='.is-info,.is-link,.is-primary,.is-active,.is-selected,.active,.selected,.delete';
                    const selected=el.matches(active)||!!el.querySelector(active)||el.parentElement.matches(active);
                    if(!valid&&!selected&&!el.matches('.tag'))continue;
                    const btn=document.createElement('button');
                    btn.type='button';btn.textContent=text;
                    btn.setAttribute('aria-pressed',String(selected));
                    if(valid)btn.onclick=()=>load(dest.href,true);
                    else btn.disabled=true;
                    options.append(btn);
                }
                if(!options.childElementCount)continue;
                more.onclick=()=>{
                    const k=title.textContent;
                    if(!expanded.delete(k))expanded.add(k);
                    measure();
                };
                rows.push(row);
            }
            return rows;
        }
        async function load(href,apply){
            cancel();
            const current=request=new AbortController();
            const timer=setTimeout(()=>current.abort(),15000);
            status.onclick=null;panel.setAttribute('aria-busy','true');
            status.textContent=content.children.length?'':'正在加载…';
            try{
                const url=new URL(href,location.origin);
                inheritJavDBLocale(url);
                const res=await fetch(url,{mode:'same-origin',signal:current.signal});
                if(!res.ok||!/^\/tags(?:\/|$)/.test(new URL(res.url).pathname))throw Error('筛选页面加载失败');
                const doc=new DOMParser().parseFromString(await res.text(),'text/html');
                if(request!==current)return;
                const rows=rowsFrom(doc,res.url);
                if(!rows.length)throw Error('未识别到筛选标签');
                if(apply){
                    if(!applyHomeTags)throw Error('列表尚未就绪');
                    applyHomeTags(doc,res.url);
                    applied=true;
                }
                content.replaceChildren(...rows);
                status.textContent='';
                expand(!panel.hidden);
                measure();
            }catch(err){
                if(request!==current)return;
                console.warn('[JavPlus] 筛选',err);
                status.textContent='筛选未完成，点击重试';
                status.onclick=()=>load(href,apply);
            }finally{
                clearTimeout(timer);
                if(request===current){request=null;panel.removeAttribute('aria-busy');}
            }
        }
        toggle.onclick=()=>{
            if(!panel.hidden)return close();
            if(!panel.isConnected){
                const quick=[...grid.parentElement.querySelectorAll('a[href]')].find(a=>!a.closest('nav,.movie-list,.jp-weekly')&&/^(?:中字)?可播放$|^含磁[链鏈]$/.test(a.textContent.trim()));
                const bar=quick?.closest('.buttons,.has-addons,.toolbar')||quick?.parentElement;
                let target=bar;
                while(target?.parentElement && target.parentElement!==grid.parentElement && !target.parentElement.contains(toggle) && !target.parentElement.contains(grid))target=target.parentElement;
                if(target && !target.contains(toggle) && !target.contains(grid))target.before(panel);
                else (toggle.closest('.jp-sort-host,.tabs,.main-tabs-wrap')||toggle).after(panel);
            }
            expand(true);
            if(!content.children.length&&!request)load(defaultURL,false);
        };
        document.addEventListener('jp-tags-clear',()=>{
            cancel();content.replaceChildren();status.textContent='';expanded.clear();applied=false;expand(false);
        });
        function mount(){
            cancel();expanded.clear();applied=false;content.replaceChildren();status.textContent='';
            panel.remove();item.remove();toggle.remove();
            expand(false);
            const path=location.pathname.replace(/\/$/,'')||'/';
            if(path!=='/' && !Object.hasOwn(paths,path))return;
            grid=document.querySelector('#waterfall.movie-list') || [...document.querySelectorAll('.movie-list')].filter(el=>!el.closest('.jp-weekly')).at(-1);
            if(!grid)return;
            const tabs=[...document.querySelectorAll('.container ul')].find(ul=>!ul.closest('.navbar,.movie-list') &&
                [...ul.querySelectorAll('a')].some(a=>key(a.textContent)==='有码') && /FC2/i.test(ul.textContent));
            const type=paths[path]||'全部';
            defaultURL=types.get(type)||types.get('全部');
            if(tabs){item.append(toggle);tabs.append(item);}
            else grid.before(toggle);
        }
        document.addEventListener('jp-list-changed',mount);
        mount();
    }
    function setupNavSettings(){
        if(document.getElementById('jp-nav-settings'))return;
        const theme = GM_getValue('search_theme_color','');
        const accent = theme && GM_getValue('theme_enabled',1) ? theme : '#fff';
        GM_addStyle(`
            #jp-nav-settings{display:inline-flex!important;align-items:center;justify-content:center;gap:6px;align-self:stretch;flex:none;white-space:nowrap;cursor:pointer;margin:0;padding:0 12px;border:0;box-shadow:none;background:transparent!important;color:white!important;font:inherit;line-height:1.5}
            #jp-nav-settings svg{width:1.12em;height:1.12em;flex:none;color:${accent};transition:transform .2s}
            #jp-nav-settings:is(:hover,:focus-visible){background:#ffffff20!important}
            /* 顶层菜单只在外层绘制一次背景，保留下拉菜单自身配色 */
            html body .navbar :is(.navbar-brand,.navbar-start,.navbar-end,.navbar-menu) > .navbar-item:is(:hover,:focus-visible),
            html body .navbar :is(.navbar-brand,.navbar-start,.navbar-end,.navbar-menu) > .navbar-link:is(:hover,:focus-visible),
            html body .navbar > .navbar-item:is(:hover,:focus-visible),
            html body .navbar .navbar-burger:is(:hover,:focus-visible){
                background-color:#ffffff20!important;
                border-radius:0!important;
            }
            html body .navbar :is(.navbar-brand,.navbar-start,.navbar-end,.navbar-menu) > .navbar-item:hover > .navbar-link,
            html body .navbar > .navbar-item:hover > .navbar-link{
                background-color:transparent!important;
            }
            #jp-nav-settings:is(:hover,:focus-visible) svg{transform:rotate(30deg)}
            #jp-nav-settings:focus-visible{outline:2px solid currentColor;outline-offset:-3px}
            @media(max-width:1200px){#jp-nav-settings span{display:none}#jp-nav-settings{padding:0 8px;min-height:36px}}
        `);
        const mount = () => {
            if (document.getElementById('jp-nav-settings')) return;
            const end = document.querySelector('.navbar .navbar-end,nav.navbar-end,.navbar-menu .navbar-end,header .navbar-end');
            const link = [...document.querySelectorAll('.navbar .navbar-link,nav .navbar-item > button,nav .navbar-item > a')].find(el =>
                !el.closest('.navbar-dropdown') && /^(跟随系统|跟隨系統|浅色|淺色|深色|亮色|暗色|System|Dark|Light)$/.test(el.textContent.trim()));
            const before = link?.closest('.navbar-item') || null;
            const parent = before?.parentElement || end;
            if (!parent) return;
            const btn = document.createElement('button');
            btn.type='button';
            btn.id='jp-nav-settings';
            btn.className='navbar-item';
            btn.title='JavPlus 设置';
            btn.setAttribute('aria-label',btn.title);
            btn.setAttribute('aria-haspopup','dialog');
            btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M10 2h4l.7 3 1.7.8 2.8-1.1 2 3.5-2.3 2.1v3.4l2.3 2.1-2 3.5-2.8-1.1-1.7.8-.7 3h-4l-.7-3-1.7-.8-2.8 1.1-2-3.5 2.3-2.1v-3.4L2.8 8.2l2-3.5 2.8 1.1L9.3 5Z"/><circle cx="12" cy="12" r="3.4"/></svg><span>JavPlus 设置</span>';
            btn.addEventListener('click',e=>{e.stopPropagation();Common.openSystemConfig();});
            parent.insertBefore(btn,before || parent.firstChild);
        };
        mount();
        const observer = new MutationObserver(mount);
        observer.observe(document.querySelector('.navbar') || document.body,{childList:true,subtree:true});
        if (!document.querySelector('.navbar')) setTimeout(()=>observer.disconnect(),10000);
    }
    function setupHotWords(){
        const bar = document.getElementById('search-bar-container');
        if (!bar) return;
        const wrap = bar.querySelector('.search-bar-wrap');
        if (!wrap || wrap.hasAttribute('data-jp-hot-ready')) return;
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'jp-hot-toggle';
        const panel = document.createElement('div');
        panel.className = 'jp-hot-panel';
        panel.id = 'jp-hot-panel';
        toggle.setAttribute('aria-controls',panel.id);
        const show = open => {
            panel.hidden = !open;
            toggle.textContent = '热搜';
            toggle.setAttribute('aria-expanded',String(open));
        };
        show(false);
        toggle.onclick = () => show(panel.hidden);
        document.addEventListener('pointerdown',e=>{
            if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) show(false);
        },true);
        document.addEventListener('keydown',e=>{
            if (e.key==='Escape' && !panel.hidden) { show(false); toggle.focus(); }
        });
        let previous = '';
        const syncHot = () => {
            const words = new Map();
            for (const el of bar.querySelectorAll('div,p,ul,section,aside,nav,span')) {
                if (el.closest('.jp-hot-panel,[role="listbox"],.dropdown-menu') ||
                    el.querySelector('input,select,button,textarea') || !el.querySelector('a[href]')) continue;
                if (!el.matches('.hot-search,.hot-searches,.hot-keywords,.hot-search-tags,.search-hot,.search-tags:has(a[href*="q="])') &&
                    !/^(?:热搜|熱搜|热门搜索|熱門搜尋|hot searches|trending)\s*[:：]/i.test(el.textContent.trim())) continue;
                el.setAttribute('data-jp-hot','');
                for (const link of el.querySelectorAll('a[href]')) {
                    const label = link.textContent.trim();
                    if (label && link.origin===location.origin && !link.getAttribute('href').startsWith('#'))
                        words.set(label,link.href);
                }
            }
            const signature = JSON.stringify([...words]);
            if (signature===previous) return;
            previous = signature;
            wrap.toggleAttribute('data-jp-no-hot', !words.size);
            if (!words.size) { show(false); toggle.remove(); panel.remove(); return; }
            panel.replaceChildren(...Array.from(words,([label,href])=>{
                const a = document.createElement('a');
                a.className='jp-hot-word';
                a.target=jpSearchTarget();
                a.rel='noopener';
                a.href=href;
                a.textContent=label;
                return a;
            }));
            if (!toggle.isConnected) wrap.append(toggle,panel);
        };
        try { syncHot(); }
        finally { wrap.setAttribute('data-jp-hot-ready',''); }
        new MutationObserver(syncHot).observe(bar,{childList:true,subtree:true});
    }

    // 在原搜索容器解析完毕后立即移动，保留原节点、输入值和事件。
    function startSearchDock(){
        const root=document.documentElement;
        root.classList.add('jp-await-search');
        let timer;
        const stop=()=>{
            observer.disconnect();
            clearTimeout(timer);
            root.classList.remove('jp-await-search');
            document.removeEventListener('readystatechange',tryDock);
        };
        function tryDock(){
            const bar=document.getElementById('search-bar-container');
            if(!bar)return;
            if(bar.closest('.jp-nav-search'))return stop();
            const nav=document.querySelector('nav.main-nav.navbar')||document.querySelector('nav.navbar');
            const wrap=bar.querySelector('.search-bar-wrap');
            if(!nav||!wrap||!wrap.querySelector('.search-panel input')||bar.contains(nav))return;
            if(document.readyState==='loading'){
                let node=bar;
                while(node && node!==document.body && !node.nextElementSibling)node=node.parentElement;
                if(!node||node===document.body)return;
            }
            const pick=sel=>{
                const groups=[...nav.querySelectorAll(sel)];
                return groups.find(el=>el.getClientRects().length)||groups[0];
            };
            const start=pick('.navbar-start'),end=pick('.navbar-end');
            if(!start||!end)return;
            stop();
            try{
                collectNavTypes();
                setupNavSettings();
                setupHotWords();
                initSearchFilter();
                mountNavSearch(bar,nav,start,end,wrap);
                initAdvancedPanel(bar);
            }catch(err){console.warn('[JavPlus] 搜索栏提前初始化失败',err);}
            finally{bar.setAttribute('data-jp-positioned','');}
        }
        const observer=new MutationObserver(tryDock);
        observer.observe(document,{childList:true,subtree:true});
        document.addEventListener('readystatechange',tryDock);
        timer=setTimeout(stop,10000);
        setTimeout(()=>root.classList.remove('jp-await-search'),1200);
        tryDock();
    }
    function mountNavSearch(bar,nav,start,end,wrap) {

        const slot = document.createElement('div');
        slot.className = 'jp-nav-search';

        const theme = GM_getValue('theme_enabled',1) && GM_getValue('search_theme_color','') || '#ff9400';
        slot.style.setProperty('--jp-search-accent',theme);
        slot.style.setProperty('--jp-search-ink',GM_getValue('theme_text_color','#111'));
        GM_addStyle(`
            nav.navbar > .jp-nav-search {position:absolute;top:50%;margin-top:-18px;height:36px;display:flex;align-items:center;justify-content:center}
            nav.navbar > .jp-nav-search:empty {display:none}
            .jp-nav-search #search-bar-container.columns, .jp-nav-search #search-bar-container:has(.search-bar-wrap) {
                margin:0 16px!important;flex:1 1 0%!important;min-width:0!important;max-width:880px!important;
                block-size:36px!important;min-block-size:36px!important;height:36px!important;
                width:calc(100% - 32px)!important;overflow:visible!important;align-items:center
            }
            .jp-nav-search #search-bar-container > .column {padding:0!important;min-width:0!important;overflow:visible!important}
            .jp-nav-search #search-bar-container .search-bar-wrap,
            .jp-nav-search #search-bar-container .search-panel {
                background:transparent!important;box-shadow:none!important;border:0!important;
                height:36px!important;min-height:36px!important;max-height:36px!important;
                block-size:36px!important;min-block-size:36px!important;max-block-size:36px!important;
                padding:0!important;margin:0!important;box-sizing:border-box!important
            }
            .jp-nav-search #search-bar-container .search-bar-wrap:has(>.jp-hot-toggle){padding-right:66px!important}
            .jp-nav-search #search-bar-container .search-bar-wrap :is(.select,select,.sky-filter-btn,input:not([type]),input[type=text],input[type=search],input[name=q],input#video-search,.button,button:not(.sky-filter-btn)){
                height:36px!important;min-height:36px!important;max-height:36px!important;box-sizing:border-box!important;font-size:14px!important
            }
            .jp-nav-search #search-bar-container .search-bar-wrap :is(.button,button:not(.sky-filter-btn)):not([disabled]) {
                color:white!important;background:#303034!important;box-shadow:none!important;cursor:pointer
            }
            .jp-nav-search #search-bar-container .search-bar-wrap :is(.button,button):not(.sky-filter-btn) :is(i,span,svg){color:inherit!important}
            .jp-nav-search #search-bar-container .search-bar-wrap :is(.button,button):not(.sky-filter-btn):hover {filter:brightness(1.22)}
            .jp-nav-search #search-bar-container .search-bar-wrap .jp-submit:is(.button,button,input):not([disabled]){
                background:var(--jp-search-accent)!important;color:var(--jp-search-ink)!important;font-weight:600
            }
            .jp-nav-search #search-bar-container .search-bar-wrap > button.jp-hot-toggle[type=button]{top:0;right:0;margin:0!important}
            .jp-nav-search #search-bar-container .jp-hot-panel {top:calc(100% + 10px)!important}
            .jp-nav-search #search-bar-container .search-panel input:is(:not([type]),[type=text],[type=search],[name=q]) {
                width:100%!important;min-width:0!important;background:white!important;color:#222!important;
                border:0!important;border-left:1px solid #ddd!important;border-radius:0 7px 7px 0!important
            }
            .jp-nav-search #search-bar-container .search-bar-wrap input:focus {outline:none!important;box-shadow:inset 0 0 0 2px var(--jp-search-accent)!important}
        `);
        for (const button of wrap.querySelectorAll('.button,button,input[type=submit]')) {
            if (button.matches('[type=submit]') || /^(检索|檢索|搜索|搜尋|search)$/i.test(button.textContent.trim())) button.classList.add('jp-submit');
        }
        // 搜索框始终留在导航中。按实际宽度把原菜单节点移入更多，保留事件。
        nav.classList.add('jp-docked');
        const more=document.createElement('button');
        more.type='button';
        more.className='jp-nav-more';
        more.textContent='更多';
        more.setAttribute('aria-controls','jp-nav-drawer');
        const drawer=document.createElement('div');
        drawer.id='jp-nav-drawer';
        document.body.append(drawer);
        nav.append(slot,more);
        slot.append(bar);
        for(const el of [wrap,wrap.querySelector('.search-panel')])el?.style.setProperty('background-color','transparent','important');
        more.setAttribute('aria-label','更多导航');
        const entries=[...start.children,...end.children].filter(el=>el.matches('.navbar-item,a,button,.has-dropdown'));
        const priority=el=>{
            const label=(el.querySelector('.navbar-link')||el).textContent.trim();
            if (/反馈|反饋|Feedback/i.test(label)) return 0;
            if (/系统|系統|淺色|浅色|深色|Light|Dark|System/i.test(label)) return 1;
            if (/中文|日本語|English/.test(label)) return 2;
            if (/片商|系列|Maker|Series/i.test(label)) return 3;
            if (/演员|演員|排行|Actor|Rank/i.test(label)) return 4;
            if (el.id==='jp-nav-settings') return 5;
            return el.parentElement===end?7:6;
        };
        const items=entries.map(el=>{
            const marker=document.createComment('jp-menu');
            el.before(marker);
            return {el,marker,rank:priority(el)};
        }).sort((a,b)=>a.rank-b.rank);
        GM_addStyle(`
            nav.navbar.jp-docked{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;height:52px;box-sizing:border-box}
            nav.jp-docked .navbar-burger,nav.jp-docked .jp-nav-more[hidden],#jp-nav-drawer[hidden]{display:none!important}
            nav.jp-docked>.navbar-menu{display:contents!important}
            nav.jp-docked :is(.navbar-brand,.navbar-start,.navbar-end){display:flex!important;align-items:center;flex:none!important;margin:0!important;white-space:nowrap}
            nav.jp-docked .navbar-brand{order:0}
            nav.jp-docked .navbar-start{order:1}
            nav.jp-docked .navbar-end{order:3}
            nav.navbar.jp-docked>.jp-nav-search{position:relative;top:auto;margin:0;order:2;min-width:0;flex:1 1 0}
            nav.jp-docked .jp-nav-more{order:4;background:#303034;border:0;border-radius:6px;color:white;padding:7px 9px;cursor:pointer;white-space:nowrap}
            #jp-nav-drawer{position:fixed;right:10px;z-index:10100;background:#202125;color:white;padding:8px;max-height:75vh;overflow:auto;min-width:190px;border-radius:10px;box-shadow:0 6px 24px #0004}
            #jp-nav-drawer>.navbar-item,#jp-nav-drawer .navbar-link,#jp-nav-drawer>#jp-nav-settings{display:block!important;color:#fff!important;padding:8px 12px;cursor:pointer}
            #jp-nav-drawer>.has-dropdown{padding:0!important}
            #jp-nav-drawer .navbar-link::after{border-color:white!important}
            #jp-nav-drawer #jp-nav-settings span{display:inline!important}
            #jp-nav-drawer a.navbar-item{cursor:pointer}
            #jp-nav-drawer .navbar-dropdown .navbar-item:hover{background:#eee!important}
            nav.jp-docked .navbar-menu:has(>.navbar-start,>.navbar-end){display:contents!important}
            #jp-nav-drawer .navbar-link:hover,#jp-nav-drawer>.navbar-item:hover{background:#34353a!important}
            #jp-nav-drawer .navbar-dropdown{position:static!important;display:none!important;visibility:visible!important;opacity:1!important;transform:none!important;background:white;border-radius:6px}
            #jp-nav-drawer .jp-expanded>.navbar-dropdown{display:block!important}
            #jp-nav-drawer .navbar-dropdown a{display:block;color:#333;padding:6px 12px}
            @media(max-width:780px){
                nav.navbar.jp-docked{padding-inline:6px!important}
                nav.jp-docked .navbar-brand svg{max-width:72px}
                nav.jp-docked .navbar-brand .navbar-item{padding:4px}
                nav.jp-docked .jp-nav-search #search-bar-container.columns{margin:0 6px!important;width:calc(100% - 12px)!important}
                nav.jp-docked #search-bar-container .search-panel :is(.button,button){padding-inline:7px!important;margin-left:4px!important}
            }
            nav.jp-tight #search-bar-container .jp-kind-clear{max-width:56px;overflow:hidden;padding-inline:2px!important}
            @media(max-width:575px){
                nav.jp-docked .navbar-brand{display:none!important}
                nav.navbar.jp-docked>.jp-nav-search #search-bar-container .search-bar-wrap:has(>.jp-hot-toggle){padding-right:44px!important}
                nav.navbar.jp-docked>.jp-nav-search #search-bar-container .search-bar-wrap>button.jp-hot-toggle[type=button]{width:40px!important;font-size:13px!important;padding:0!important}
                nav.jp-docked #search-bar-container .jp-hot-panel{width:auto!important;box-sizing:border-box}
                nav.navbar.jp-docked>.jp-nav-more{flex:0 0 34px;width:34px;height:36px;padding:0!important;font-size:0!important}
                nav.navbar.jp-docked>.jp-nav-more::after{content:"☰";font-size:17px!important}
                nav.jp-docked #search-bar-container .search-panel .control:has(input:is(#video-search,[name=q])){flex:1 1 0!important;min-width:0!important}
                nav.jp-docked #search-bar-container .search-panel{min-width:0!important;flex-wrap:nowrap!important}
            }
            @media(max-width:1150px){
                body .tabs.jp-sort-host>.jp-sort-strip{margin-left:0!important}
            }
            @media(max-width:760px){
                body .tabs.jp-sort-host,body .tabs:has(#jp-filter-toggle){width:100%!important;min-width:0!important;overflow:visible!important;flex-wrap:wrap!important}
                body .tabs.jp-sort-host>ul,body .tabs ul:has(#jp-filter-toggle){
                    display:flex!important;flex:1 1 100%!important;width:100%!important;min-width:0!important;
                    flex-wrap:wrap!important;overflow:visible!important;justify-content:flex-start!important;font-size:13px!important}
                body .tabs.jp-sort-host>ul>li>a,body .tabs ul:has(#jp-filter-toggle)>li>a{padding-inline:clamp(5px,1.5vw,10px)!important;font-size:13px!important}
                body .tabs #jp-filter-toggle{margin:0 3px!important;padding:0 6px!important;font-size:13px!important}
                body .tabs.jp-sort-host>.jp-sort-strip{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));flex:1 1 100%!important;width:100%!important;overflow:visible!important;font-size:13px!important}
                body .tabs.jp-sort-host>.jp-sort-strip>a.sky-sort-btn,
                body .tabs.jp-sort-host>.jp-sort-strip>.jp-rating-set>div{
                    grid-column:span 2;min-width:0!important;width:100%!important;padding:0 2px!important;height:34px!important;
                    border:1px solid var(--jp-line)!important}
                body .tabs.jp-sort-host>.jp-sort-strip>.jp-rating-set>div:nth-child(n+2){grid-column:span 3;margin-top:-1px!important}
                body .tabs.jp-sort-host>.jp-sort-strip .jp-rating-set a[data-jp-rating]{padding:0 2px!important}
                body .tabs.jp-sort-host>.jp-sort-strip #offusernum{min-width:0!important;width:3.2em!important;margin:0 3px!important}
            }
            @media(max-width:420px){
                body .tabs.jp-sort-host>.jp-sort-strip>a.sky-sort-btn,
                body .tabs.jp-sort-host>.jp-sort-strip>.jp-rating-set>div{grid-column:span 3;font-size:12px!important}
                body .tabs.jp-sort-host>.jp-sort-strip>.jp-rating-set>div:last-child{grid-column:1/-1}
            }
        `);
        const show=visible=>{
            drawer.hidden=!visible;
            more.setAttribute('aria-expanded',String(visible));
            drawer.style.top=(nav.getBoundingClientRect().bottom+4)+'px';
        };
        show(false);
        more.onclick=()=>show(drawer.hidden);
        drawer.addEventListener('click',e=>{
            const head=e.target.closest('.navbar-link');
            if(head && head.parentElement.querySelector('.navbar-dropdown')){
                e.preventDefault();
                head.parentElement.classList.toggle('jp-expanded');
            }else if(e.target.closest('a,button')) show(false);
        });
        document.addEventListener('pointerdown',e=>{
            if(!drawer.hidden && !drawer.contains(e.target) && !more.contains(e.target))show(false);
        },true);
        document.addEventListener('keydown',e=>{if(e.key==='Escape')show(false);});
        const layout=()=>{
            for(const {el,marker} of items)if(el.parentElement===drawer)marker.after(el);
            more.hidden=true;
            const target=Math.min(550,Math.max(330,nav.clientWidth*.54));
            for(const {el} of items){
                if(slot.clientWidth>=target && nav.clientWidth>1023)break;
                more.hidden=false;
                drawer.append(el);
            }
            if(more.hidden)show(false);
            nav.classList.toggle('jp-tight',slot.clientWidth<405);
        };
        layout();
        const resize=new ResizeObserver(layout);
        resize.observe(nav);
        document.fonts?.ready.then(layout);
    }
    function runReady() {
        if(jpDB && /^\/fc2\/?$/i.test(location.pathname)){
            setTimeout(()=>{
                const lists=[...document.querySelectorAll('.movie-list:not(.jp-weekly *)')];
                console.info('[JavPlus] FC2 列表诊断',JSON.stringify(lists.map(el=>({
                    className:el.className,items:el.querySelectorAll('.item').length,
                    height:el.offsetHeight,display:getComputedStyle(el).display
                }))));
            },800);
        }
        console.info('[JavPlus] 开始初始化',document.readyState);
        try {
            mainRun();
            console.info('[JavPlus] 初始化结束');
        } catch (err) {
            console.error('[JavPlus] 初始化失败',err);
        } finally {
            document.documentElement.style.visibility = '';
            if(jpDB) try { initHomeCategories(); } catch(err){ console.warn('[JavPlus] 类别筛选',err); }
        }
    }
    if(jpDB) startSearchDock();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',runReady,{once:true});
    else runReady();
    }
})();
