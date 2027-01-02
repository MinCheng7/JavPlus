# Jav Plus 开发约定

## 分支与版本

- 默认使用中文交流。开始前核对当前分支、远端最新提交和 `JavPlus.user.js` 的元数据。
- 日常开发基于 `dev` 最新提交。若工作区从 `main` 启动，先切换至 `dev`，保留用户未提交的改动。不要用正式版覆盖测试代码。
- 测试版使用最近正式版号加递增构建号。例如 `1.6.0(build11)` 的下一版为 `1.6.0(build12)`。仅文档变更无需递增。同步检查日志中的版本号。
- 测试版的 `@updateURL` 和 `@downloadURL` 均指向 https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavPlus.user.js 。保留原有 `@name` 与 `@namespace`，避免改变脚本身份。
- 测试完成后提交到 `dev`，回复中提供版本号、变更摘要、测试结果及[测试安装链接](https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavPlus.user.js)。

- 每次更新 Jav Plus 开发构建时，同步在 `CHANGELOG.md` 的开发版章节按 build 倒序记录本次修改。

## 修改与验证

- 以本次需求为限，保留既有功能，避免无关重构。JavDB 和 JavBus 的选择器与样式分别限定作用范围。
- 检查普通模式和简洁模式、宽屏和窄屏。涉及动态加载时检查刷新、切换页面及重复挂载，避免重复绑定事件。
- 脚本变更至少运行 `node --check JavPlus.user.js`，检查差异和元数据，并针对改动验证关键行为。明确区分模拟测试与真实站点验证。
- 不提交账号凭证、Cookie、个人浏览记录或未经确认的截图。

## 正式发布

- 只有用户明确确认发布后才更新 `main`。采用用户确认的正式版号，去掉构建后缀，核对日志版本，并将两个更新地址切回 https://raw.githubusercontent.com/MinCheng7/JavPlus/main/JavPlus.user.js 。
- 在 `CHANGELOG.md` 顶部按版本记录面向用户的变化。`README.md` 只保留核心功能、安装和更新记录入口及必要署名与协议。
- 发布前检查与最新 `main` 的差异，禁止直接发布带测试更新地址的脚本。发布后核对远端版本号、下载地址和更新记录。下一轮测试从新正式版的 `(build1)` 开始。

## JavBus 每日活跃脚本

- `JavBus-Daily-Activity.user.js` 遵循与 Jav Plus 相同的规则：日常调试基于 `dev`，测试版用最近正式版号加递增构建号（如 `1.2.0(build1)`），仅文档变更不递增。
- 测试版的 `@updateURL` 和 `@downloadURL` 指向 https://raw.githubusercontent.com/MinCheng7/JavPlus/dev/JavBus-Daily-Activity.user.js ，保留原有 `@name` 与 `@namespace`。
- 脚本变更至少运行 `node --check JavBus-Daily-Activity.user.js`，检查差异和元数据；提交到 `dev` 后回复版本号、变更摘要、测试结果及测试安装链接。
- 只有用户明确确认发布后才更新 `main`：去掉构建后缀，更新地址切回 https://raw.githubusercontent.com/MinCheng7/JavPlus/main/JavBus-Daily-Activity.user.js ，并在 `CHANGELOG.md` 顶部记录变化。
