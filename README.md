# electron-base

An Electron application with Vue and TypeScript

## Electron 文档

安装依赖后，在项目根目录运行 `pnpm docs:dev` 启动 VitePress 文档站。

- [全量更新与热更新方案](./docs/src/interview/electron/electron-hot-update.md)
- [Windows 自助点餐机的开机自启与管理员权限](./docs/src/interview/electron/electron-auto-start-permission.md)
- [Electron 面试问答](./docs/src/interview/electron/electron-interview-qa.md)

运行 `pnpm docs:build` 构建静态站点，再用 `pnpm docs:preview` 预览构建结果。

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) + [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)

## Project Setup

### Install

```bash
$ pnpm install
```

### Development

```bash
$ pnpm dev
```

### Build

```bash
# For windows
$ pnpm build:win

# For macOS
$ pnpm build:mac

# For Linux
$ pnpm build:linux
```
