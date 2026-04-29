# 宋氏家族记忆馆

这是一个纯前端静态家族网站，可以直接通过 GitHub Pages、Netlify、Vercel、Gitee Pages 或对象存储静态站点托管访问。

## 功能

- 首页展示
- 家族成员名录
- 分支定位
- 族谱关系
- 家族相册
- 家族故事
- 家族活动
- 纪念日
- 公告栏

## 本地预览

```bash
node preview-server.cjs
```

打开：

```text
http://127.0.0.1:5173/
```

## 修改资料

家族成员、分支、活动、纪念日等数据集中在 `app.js` 中维护。

## Vercel 部署

这是一个静态站点，Vercel 导入 GitHub 仓库后无需构建命令。

- Framework Preset: Other
- Build Command: 留空
- Output Directory: 留空
- Install Command: 留空

## MVP 上线流程

当前项目采用固定 MVP 上线流程：

```text
生产前端 UI -> GitHub 创建代码库 -> Vercel 生产网站链接
```

详细步骤见 `MVP_FRONTEND_LAUNCH.md`。

如果需要中国境内更稳定访问，可以增加国内托管版本：

```text
生产前端 -> GitHub 创建代码库 -> Vercel 生产网站链接 -> 国内静态托管发布 -> 无 VPN 访问验收
```

详细步骤见 `DOMESTIC_HOSTING.md`。
