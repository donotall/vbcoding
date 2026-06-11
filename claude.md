# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目状态

这是一个**空项目模板**（测试/沙箱目录），当前没有任何源代码或依赖。

- 无 `package.json`
- 无源代码文件
- 无构建配置

## 从配置推断的信息

根据 `.claudeignore`（忽略 `node_modules/`、`.next/`、`dist/`）和 settings.local.json（允许 `npm *`、`node *`），该项目预期为 **Node.js 项目**，可能使用 **Next.js**。

## 起步

```bash
# 初始化新项目时
npm init
# 或
npm create next-app@latest .
```

## 红线操作

请遵守用户级 CLAUDE.md 中的全局指令：
- 不自动 `git commit` / `git push`
- 红线操作（删除文件、修改配置、强制推送等）必须先询问确认
