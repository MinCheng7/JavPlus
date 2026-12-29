# Jav Plus

JavDB / JavBus 优化脚本（Tampermonkey 用户脚本），基于 Hobby 的「JAV老司机」修改，只保留 JavDB 与 JavBus 两站。JavBus待优化

## 功能

- 115 片库已有的影片在封面/海报左上角显示「✓ 已在库中」角标
- 115 片库本地缓存（有片 30 天 / 无片 1 天），列表页滚动到附近才排队查询，不增加 JavDB 请求
- 详情页左右两栏布局：左侧封面/信息/磁链/评论，右侧剧照（每行四个）+ 两栏推荐（各自一行四个）
- 磁链每行四个白底卡片，复制/下载/115离线按钮对齐
- 搜索默认「全部」，结果页顶部显示演员行
- 主题色可开关：预置原生 #2F80ED / JavDB #EE008C / bilibili #FF6699 / pornhub #FF9000 / 自定义 HEX，文字颜色白/黑
- 全局字体、瀑布流/推荐字号与文字颜色、已点影片标题颜色可自定义
- 瀑布流节流与限流页退避重试；移除顶部推广信息与右下角磁链下载/TOP

## 安装

[点击安装 Jav Plus](https://raw.githubusercontent.com/MinCheng7/Scripts/main/JavPlus.user.js)

## 致谢与协议

原作者 Hobby，原项目 https://github.com/hobbyfang/javOldDriver ，协议 GPL-3.0。
