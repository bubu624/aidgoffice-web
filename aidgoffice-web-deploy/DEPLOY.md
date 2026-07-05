# GitHub Pages 部署指南

## 方法一：直接部署 dist 目录

1. 将 `dist` 目录下的所有内容推送到你的 GitHub 仓库的 `gh-pages` 分支
2. 在仓库设置中启用 GitHub Pages，选择 `gh-pages` 分支

## 方法二：使用 GitHub Actions 自动部署

在你的仓库中创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 注意事项

- 项目使用的是 HashRouter，不需要配置 404 重定向
- 所有资源路径都是相对路径，可以直接部署到任意路径
