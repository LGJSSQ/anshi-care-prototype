# 把「安时智护」发布到 GitHub Pages

这份教程假设你**没有用过 Git / 命令行**。只需要一个 GitHub 账号和浏览器，10 分钟内可以发布上线。

## 你要上传的是什么

上传的是这个目录 **里面的文件**：

```text
安时智护_交互原型/
├─ index.html          ← 必须在仓库最外层！
├─ screens.css
├─ app.css
├─ app-core.js ...（其余 js）
├─ manifest.webmanifest / sw.js
├─ icon-192.png / icon-512.png / ...
├─ .nojekyll
└─ extras/pages-workflow.yml（自动部署示例，可不传）
```

> 常见错误：把整个「安时智护_交互原型」文件夹作为一层子目录传上去，结果仓库里是 `安时智护_交互原型/index.html`。这样打开 Pages 地址会 404。GitHub 仓库首页必须直接看到 `index.html`。

---

## 方法一：网页上传（最推荐新手）

### 第 1 步：创建仓库

1. 登录 [github.com](https://github.com/)。
2. 点右上角 **+** → **New repository**。
3. Repository name 填：`anshi-care-prototype`（也可以换成你喜欢的英文名）。
4. 选择 **Public**（公开仓库；免费账号的 Pages 一般要求 public）。
5. 不要勾选 “Add a README file” 等初始化选项（会多出无用文件，之后上传会冲突）。
6. 点 **Create repository**。

### 第 2 步：上传文件

1. 在新仓库的 quick setup 页面，点击 **uploading an existing file**。
2. 打开电脑里的 `交付/安时智护_交互原型` 文件夹。
3. 全选里面的**所有内容**（不要只选 index.html），拖进 GitHub 的上传区域。
   - 注意是拖「里面的内容」，不是拖它的上一层文件夹。
   - Windows 默认看不到以点开头的 `.nojekyll` 文件；看不到也没关系，先不传它，**方法一仍然能正常发布**。
4. 等页面底部所有文件上传完成后，在 Commit changes 的说明框写：`发布安时智护交互原型`。
5. 点击绿色的 **Commit changes**。
6. 回到仓库首页，确认最外层直接看到 `index.html`、`app-core.js`、`screens.css` 等文件。

### 第 3 步：开启 GitHub Pages

1. 在仓库顶部点 **Settings** → 左侧 **Pages**。
2. **Build and deployment → Source** 选择 **Deploy from a branch**。
3. **Branch** 选 **main**，文件夹选 **/(root)**，点 **Save**。
4. 等 1–2 分钟，刷新页面。顶部会出现：

   **Your site is live at https://<你的用户名>.github.io/anshi-care-prototype/**

5. 点开这个地址，就是可交互原型。用手机浏览器打开同一个地址即可测试。

### 第 4 步：在手机上使用

- 直接打开上面的网址，界面会自动全屏适配；点屏幕顶部中间的「演示台」可切换角色与场景。
- **iPhone Safari**：点底部分享 → **添加到主屏幕** → 添加。以后从桌面图标打开，就像 App。
- **Android Chrome**：右上角菜单 → **安装应用 / 添加到主屏幕**。

---

## 方法二：用 Git 命令行（以后更新更方便）

前提：电脑安装了 Git（没有的话用方法一即可）。先把你在 GitHub 上创建的**空仓库**地址准备好。

```powershell
# 进入存放 index.html 的目录（下面路径按你电脑的实际位置调整）
cd "D:\LGJSSQ\huancun\aaa课程作业\交互设计\交付\安时智护_交互原型"

git init
git branch -M main
git add .
git commit -m "发布安时智护交互原型"

# 把下面的 <你的用户名> 换成你的 GitHub 用户名
git remote add origin https://github.com/<你的用户名>/anshi-care-prototype.git
git push -u origin main
```

第一次推送时 GitHub 会弹出登录窗口，按提示授权即可。如果 Git 提示没有配置身份，先执行：

```powershell
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

推上去之后，按「方法一 · 第 3 步」在 Pages 里选 `main` / `/(root)` 发布即可。

### 以后更新时（命令行）

```powershell
git add .
git commit -m "更新交互原型"
git push
```

如果用网页上传更新：仓库首页 → **Add file** → **Upload files** → 把修改过的文件拖进去覆盖 → Commit changes。

---

## 可选：push 后自动部署（GitHub Actions）

仓库**默认不启用会自动运行的工作流**，避免和上面的「分支发布」相互干扰。想把后续更新变成自动部署，再按下面做：

1. 在仓库首页点 **Add file → Create new file**，文件名输入 `.github/workflows/pages.yml`。
2. 打开仓库里的 `extras/pages-workflow.yml`，把全部内容复制粘贴进去，提交 Commit。
3. 仓库 **Settings → Pages → Build and deployment → Source** 改为 **GitHub Actions**。
4. 以后每次 push 到 `main`，Actions 会自动上传并部署；在仓库顶部 **Actions** 页可以看进度（绿色勾 = 成功）。

> 启用自动部署后，Pages 的 Source 应保持为 GitHub Actions，不要再切回 Deploy from a branch。

---

## 扫码体验二维码

Pages 启用并且 `https://lgjssq.github.io/anshi-care-prototype/` 可以打开后，可以直接使用仓库里的：

- `二维码/安时智护_二维码海报.png`（1400×1800，适合打印或放进海报）
- `二维码/安时智护_二维码_纯码.png`（带静区的纯二维码）

二维码内容就是 `https://lgjssq.github.io/anshi-care-prototype/`。如果你换了用户名、仓库名或自定义域名，请用新网址重新生成二维码。

---

## 常见问题

**打开网址 404？**
- 确认仓库最外层直接有 `index.html`，不是 `仓库名/安时智护_交互原型/index.html`。
- 确认 Pages → Branch 选的是 `main` 和 `/(root)`，并且已点 Save。
- 刚开启 Pages 需要等 1–2 分钟；去 Actions 或 Pages 设置里看构建状态。

**打开了空白或样式丢失？**
- 确认 `screens.css`、`app.css`、`app-core.js`、`views-*.js` 等都在仓库根目录，和 `index.html` 同级。
- 不要改文件名的大小写。

**仓库设为 Private 后 Pages 打不开？**
- 免费账号建议用 Public 仓库；或者升级 GitHub 付费计划。只想给少数人测试也可以先用公开仓库（本项目不含任何真实数据）。

**手机上还是旧版本？**
- 下拉刷新 / 关闭标签重开；稍等 1–2 分钟再试。
- 本项目带离线缓存：改完代码并把 `sw.js` 的 `CACHE = 'anshi-care-v1'` 改成 `v2`，下次部署后浏览器会自动换新缓存。

**可以用自己的域名吗？**
- 可以。仓库 **Settings → Pages → Custom domain** 填入你的域名，并按提示在域名服务商处配置 CNAME。

**如何删除或暂停网站？**
- 仓库 **Settings → Pages → 取消发布**；或把仓库设为 Private / 删除仓库。

**有隐私风险吗？**
- 这是虚构数据的前端演示，不连接真实药盒、不调用后端、不做统计埋点；状态只保存在访客自己的浏览器 localStorage。

---

## 上传前最后检查

- [ ] 仓库最外层有 `index.html`
- [ ] `screens.css`、`app.css`、`app-core.js`、`views-*.js` 等都在根目录
- [ ] 仓库为 Public
- [ ] Settings → Pages → main / (root) 已保存
- [ ] 手机打开 `https://<你的用户名>.github.io/anshi-care-prototype/` 可正常登录并切换演示台
