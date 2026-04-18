# G110 零碳走廊 · 官方网站

张家口怀来 G110 国道 60.777 公里路衍式风光储充一体化清洁能源电站项目门户（Next.js 14 静态导出）。

## 规范（Kiro Spec）

- `spec/requirements.md` — 需求
- `spec/design.md` — 视觉与技术设计
- `spec/tasks.md` — 任务拆解

## 本地开发

```bash
cd web
npm install --include=dev --legacy-peer-deps
npm run dev
```

生产构建与静态导出：

```bash
cd web
npm run build
```

产物目录：`web/out/`。

## Netlify

仓库根目录 `netlify.toml`：`base = "web"`，`publish = "out"`。连接 GitHub 仓库后由 Netlify 自动读取。

## 图片说明

- `web/public/images/*.jpg`：Lorem Picsum 固定 ID 下载的氛围摄影，**非项目现场**；清单见站内 [/media-credits/](/media-credits/) 与 `web/public/images/ATTRIBUTION.md`。
- `web/public/images/illus-*.svg`：本站自绘工程示意矢量图。

## 许可

网站代码与原创 SVG 由项目方自行约定许可；第三方摄影请遵循 Picsum / 原作者许可要求。
