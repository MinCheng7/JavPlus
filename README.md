# Jav Plus

JavDB / JavBus 优化脚本（Tampermonkey 用户脚本），基于 Hobby 的「JAV老司机」修改，只保留 JavDB 与 JavBus 两站。


## 安装

[点击安装 Jav Plus](https://raw.githubusercontent.com/MinCheng7/JavPlus/main/JavPlus.user.js)


## 功能

### 通用

- 115 片库已有的影片在封面/海报左上角显示「✓ 已在库中」角标，不再在封面下方显示大横幅
- 115 片库本地缓存（有片 30 天 / 无片 1 天），列表页滚动到附近才逐个排队查询；点「115离线」自动失效该番号缓存，菜单可清除全部缓存
- 115 离线结果在页面右上角提示：成功「已加入云下载」，失败显示具体原因，不再自动刷新页面
- 瀑布流默认开启；设置融合在一个界面，内分 JavDB设置 / JavBus设置 两个标签，在对应网站打开时默认展示对应设置，颜色设置分组排列

### JavDB

- 详情页左右两栏：左侧封面/影片信息/磁链/评论，右侧剧照（每行四个，顶部与封面区对齐）+ 两栏推荐（各自一行四个）；标题左对齐单独一行，窗口变窄时竖直排列
- 磁链每行四个白底卡片，复制/下载/115离线按钮对齐；列表页点海报/标题在新标签页打开详情
- 搜索筛选默认「全部」，结果页顶部显示演员搜索行；搜索框与内容区域等宽对齐
- 主题色可不启用（斜线色块）或选预置原生 #2F80ED / JavDB #EE008C / bilibili #FF6699 / pornhub #FF9000 / 自定义颜色，主题文字白/黑；全局字体、瀑布流字号、瀑布流与已点影片文字颜色可自定义
- 瀑布流节流（不重抓当前页、下一页间隔至少 2.5 秒）与限流页退避重试；移除顶部推广信息与右下角磁链下载/TOP；短评保持原生；详情页打开防闪烁
<img width="360" alt="image" src="https://github.com/user-attachments/assets/df61f41e-d1af-409d-89f1-7169329cfc1d" />
<img width="360" alt="4" src="https://github.com/user-attachments/assets/272abf4b-90c3-4d82-9131-f0dbabcb147a" />
<img width="720" alt="3" src="https://github.com/user-attachments/assets/09e0749d-d9ac-4117-b8a8-458f5acf98e8" />
<img width="720" alt="2" src="https://github.com/user-attachments/assets/8b87486f-6f54-4131-b690-b72c022ce52f" />
<img width="720" alt="1" src="https://github.com/user-attachments/assets/bdb497b4-a94e-4a4e-b736-7b7b1c1a1107" />

### JavBus

- 有码/无码列表统一：每行六个固定宽度卡片居中，横版完整封面（缩至背景 96% 居中、背景加高），标题两行省略，番号加粗、日期在番号下方，标签在日期右方且底端对齐；新影片在下方依次追加、从左到右日期递减；窗口缩小时左右拖动查看；搜索页上方提示条、白色导航栏与卡片行两端对齐，结果不足一行时卡片左对齐
- 导航栏加入「高清」「字幕」，移除 VR / FC2 入口、汉堡图标与广告；全局字体、瀑布流字号、瀑布流与已点影片文字颜色可自定义
- 详情页双栏：标题单独一行，左侧封面/影片信息，磁链在下方；右侧样品图像独立卡片（每行四个），下方论坛热帖独立卡片（每行两个、封面撑满）；同类影片显示横版封面（每行三个，番号加粗，标题单行省略）
- 磁链每行最多四个卡片（最小宽度时上下单列），复制/115离线为蓝色按钮；磁链区与封面信息区左右对齐，投稿输入框保留原生（点加号出现）；移除封面下方区域与「投放廣告」行，评分显示为「JavDB评分」
<img width="360" alt="image" src="https://github.com/user-attachments/assets/59d8e353-3f4c-44cd-aca8-383a5b9b30b6" />

<img width="720" alt="javbus-youma" src="https://github.com/user-attachments/assets/2eb54b96-3db1-44ff-b7e0-6a36602db464" />
<img width="720" alt="javbus-wuma" src="https://github.com/user-attachments/assets/504a1ef7-48e6-4f1f-9cef-e7644fde77e2" />
<img width="720" alt="javbus-xiangqing" src="https://github.com/user-attachments/assets/f071277e-e50e-4f1e-9718-937da906da32" />
<img width="720" alt="javbus-xiangqing2" src="https://github.com/user-attachments/assets/c2931554-b91b-4d2a-b034-1fbdfccd8a8a" />


## 致谢与协议

原作者 [Hobby](https://github.com/hobbyfang)，原项目 [Jav老司机](https://github.com/hobbyfang/javOldDriver) ，协议 GPL-3.0。
