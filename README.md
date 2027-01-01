# Jav Plus

JavDB / JavBus 优化脚本（Tampermonkey 用户脚本），基于 [Hobby](https://github.com/hobbyfang) 的 [Jav老司机](https://github.com/hobbyfang/javOldDriver) 修改。


## 安装

[点击安装 Jav Plus](https://raw.githubusercontent.com/MinCheng7/JavPlus/main/JavPlus.user.js)


> 建议打开简洁模式以减少资源占用。

## 功能

### 通用

- 115 片库已有的影片在封面/海报左上角显示「✓ 已在库中」角标，不再在封面下方显示大横幅、不挪动原封面
- 115 片库本地缓存（有片 30 天 / 无片 1 天），列表页先查缓存、未缓存的滚动到附近才逐个排队查询（间隔 350ms）；点「115离线」自动失效该番号缓存，菜单可清除全部缓存
- 115 离线结果在页面右上角提示：成功「已加入云下载」，失败显示具体原因，不再自动刷新页面
- 首屏样式提前注入：页面一打开就按优化版布局渲染，列表/搜索/演员页切换筛选时不再先闪原生窄界面；封面比例与磁链高度预留，加载时布局不跳动
- 性能优化：首屏样式提前注入（document-start）、封面比例与磁链高度预留防布局跳动；JavBus 横版封面直接请求、不先加载竖版海报；115 片库缓存优先、未缓存滚动到附近才排队查询；JavDB 瀑布流节流与限流退避重试，简洁模式不请求剧照/推荐图片；只保留两站代码与匹配规则，无关页面不运行

- 设置融合在一个界面单页显示（无导航标签），标题「脚本设置」背景跟随主题背景且无圆角；主题背景/主题文字独立设置并共用于两站，六个圆形色块每行三个，标题与保存随主题实时生效；两站设置字号一致、卡片紧凑

<p align="center">
  <img width="400" alt="image" src="https://github.com/user-attachments/assets/763bb626-ad50-4f8f-9a36-d65fc9017e0b" loading="lazy" />
  <img width="400" alt="image" src="https://github.com/user-attachments/assets/46616d23-68d5-4a14-a222-77b650363bcf" loading="lazy" />
  <br><sub>设置界面</sub>
</p>





### JavDB

- 默认简体中文，打开自动带上 `locale=zh-CN`；列表页大封面五列排布

- 详情页左右两栏：左侧封面/影片信息/磁链/评论，右侧剧照（每行四个，顶部与封面区对齐）+「TA(們)還出演過」「你可能也喜歡」两栏推荐（各自一行四个）；标题单独一行、横跨两卡；窗口变窄时竖直排列；没有横版封面的影片封面等比适应、不强行拉宽
- 详情页简洁模式（设置里开启）：不显示剧照/推荐且图片不请求、省加载，磁链/短评/相关清单移到右侧（磁链每行三个），导航固定、面板内部滑动，左右卡片顶底对齐并向下延长，一屏显示全时无滑动条，窄宽竖排恢复整体滑动
- 短评/相关清单/评论下滑瀑布流续载（接下一页、不翻页）；相关清单每行四个、白底、主题色内边框、黑字；普通模式三面板底部与右侧「你可能也喜歡」卡片底部对齐、初始即校准，灰色背景铺满、滑动到底部不上移，底部空组件压高；磁链筛选菜单与导航细线跟随主题色、菜单与筛选框等宽
- 磁链每行四个白底卡片，复制/下载/115离线按钮对齐；列表页点海报/标题在新标签页打开详情
- 搜索筛选默认「全部」，结果页顶部显示演员搜索行（未搜到演员时隐藏）；筛选下拉与按钮等宽、选中/悬停跟随主题色；搜索框与内容等宽对齐，变窄时输入框持续缩小、检索按钮右边距固定、热搜换行，悬停提示在下方完整显示（无小箭头）；移除黑色导航下方灰色长条
- 搜索导航区域（全部→预览图）底部主题色线条贴底、只到「预览图」右端，未选中不加粗、选中与悬停跟随主题色；右侧筛选区域五板块（相关度/发布日期排序、评分人数排序、JAV评分排序、「评分人数＞输入框人」）底端与导航对齐、右端与搜索框右端对齐，主题色框线重合只保留一根，高度/字号与导航一致，排序默认黑字，评分选中主题底加粗、输入框够三位数字无上下箭头、悬停整区主题色而输入框白色；宽度减小到筛选碰到导航时才下移、左对齐留间距，不堆叠时五板块水平对齐
- 主题色可不启用（斜线色块）或选预置原生 #2F80ED / JavDB #EE008C / bilibili #FF6699 / pornhub #FF9000 / 自定义颜色，主题文字白/黑；全局字体、瀑布流字号、瀑布流与已点影片文字颜色（本地记录番号）可自定义
- 瀑布流节流（不重抓当前页、下一页间隔至少 2.5 秒）与限流页「Please take a rest.」退避重试；移除顶部推广信息与右下角磁链下载/TOP；详情页打开防闪烁；点击评论隐藏「加载中」提示

<table align="center">
  <tr>
    <td align="center"><img width="600" alt="javdb-home" src="https://github.com/user-attachments/assets/49604c6d-59e9-4218-887e-d1d1d3e75cd2" loading="lazy" /></td>
    <td align="center"><img width="600" alt="javdb-lite" src="https://github.com/user-attachments/assets/b37f8600-a3fe-4518-b74d-131f0777bb43" loading="lazy" /></td>
  </tr>
  <tr>
    <td align="center"><sub>JavDB主界面</sub></td>
    <td align="center"><sub>简洁模式详情页</sub></td>
  </tr>
</table>



<table align="center">
  <tr>
    <td align="center"><img width="600" alt="javdb-movie1" src="https://github.com/user-attachments/assets/c3ab7115-290b-4e32-8472-87b4340b134a" loading="lazy" /></td>
    <td align="center"><img width="600" alt="javdb-movie2" src="https://github.com/user-attachments/assets/9d9c95d5-a3d5-49b0-89d6-322c7f7f02d1" loading="lazy" /></td>
  </tr>
  <tr>
    <td align="center"><sub>普通模式详情页</sub></td>
    <td align="center"><sub>评论区自动展开</sub></td>
  </tr>
</table>



### JavBus

- 有码/无码列表统一：每行六个固定宽度卡片居中，横版完整封面直接请求、不先加载海报（缩至背景 96% 居中、背景加高），网格布局提前注入、慢网不先闪竖排；标题两行省略，番号加粗、日期在番号下方，标签在日期右方且底端对齐；新影片在下方依次追加、从左到右日期递减；窗口缩小时左右拖动查看；搜索页上方提示条、白色导航栏与卡片行两端对齐，结果不足一行时卡片左对齐；下滑加载下一页时卡片自动拆解归位，不再覆盖第一行影片
- 导航栏加入「高清」「字幕」，移除 VR / FC2 / 类别 / 欧美入口、汉堡图标、广告与底部黑色横幅；导航背景/文字跟随主题，选中/悬停灰白半透明无圆角，下拉跟随主题；女优页保持原生每行十一个；语言默认中文；论坛导航项移除、链接新标签打开（个人资料页保持当前标签页），论坛导航加入搜索框与 JavPlus 设置入口，主页与论坛的设置按钮均可打开设置面板，帖子标题悬停深红色且字重不变，公告行日期完整显示；全局字体、瀑布流字号、瀑布流与已点影片文字颜色可自定义（默认黑字、已点 #C81919）
- 详情页双栏：标题单独一行，左侧封面/影片信息（约 66%），磁链在下方；右侧样品图像独立卡片（每行四个），下方论坛热帖独立卡片（每行两个、封面撑满）；同类影片显示横版封面（每行三个，番号加粗在标题上方，标题单行省略）
- 磁链每行最多四个卡片（最小宽度时上下单列），复制/115离线背景与文字跟随主题，刷新时一出现就是横排卡片；JavBus简洁模式（设置开启）移除同类影片/论坛热帖/磁力投稿，同类影片普通模式标题与列表同入白色卡片；磁链区与封面信息区左右对齐，投稿输入框保留原生（点加号出现）；移除封面下方区域与「投放廣告」行，评分显示为「JavDB评分」

<table align="center">
  <tr>
    <td align="center"><img width="400" alt="javbus-home" src="https://github.com/user-attachments/assets/c7f673e2-e5f3-49c6-bfbe-22770c61f62c" loading="lazy" /></td>
    <td align="center"><img width="400" alt="javbus-movie" src="https://github.com/user-attachments/assets/c1b503b1-965c-4292-9a3e-e7086069592a" loading="lazy" /></td>
    <td align="center"><img width="400" alt="javbus-lite" src="https://github.com/user-attachments/assets/9d68c7ee-fae5-4f9b-8b63-5f42409a2db5" loading="lazy" /></td>
  </tr>
  <tr>
    <td align="center"><sub>JavBus主界面</sub></td>
    <td align="center"><sub>普通模式详情页</sub></td>
    <td align="center"><sub>简洁模式详情页</sub></td>
  </tr>
</table>



## 协议

协议 GPL-3.0。

---

使用 [Muse AI](https://muse.ai/join)（邀请码：VR0G72）和 Chat GPT 协助完成。
