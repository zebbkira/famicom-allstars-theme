<div align="center">

# 🕹️ Famicom All-Stars · 红白机复古极简 Obsidian 主题

[English](./README.md) | **简体中文**

[![Obsidian Theme](https://img.shields.io/badge/Obsidian-主题-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white)](https://obsidian.md)
[![Version](https://img.shields.io/badge/Version-1.0.0-9c222b?style=for-the-badge)](https://github.com/zebbkira/famicom-allstars-theme)
[![License: MIT](https://img.shields.io/badge/License-MIT-b89342?style=for-the-badge)](./LICENSE)

*以 1983 年红白机工业设计为灵感：浅色暖象牙白机身 & 暗色低疲劳炭灰，严格遵循 60-30-10 克制配色，仅以经典酒红与香槟金点缀结构——静如极简杂志，久看不累。*

![Famicom All-Stars 浅色红白机机身主题](./screenshot.png)

</div>

> **✨ 想要活起来的 8-bit 红白机全明星动效？**
> 推荐搭配官方配套插件 **[Famicom All-Stars FX](https://github.com/zebbkira/famicom-allstars-fx)** 使用：解锁 **45° 像素勇者剑四阶进化光标**、**吃豆人删字**、**沙罗曼蛇 Vic Viper 激光划词**、**? 砖顶金币 + 1UP**、**马力欧跳旗杆阅读进度** 与 **魂斗罗 30 条命秘籍**！

---

## 🎬 搭配配套动效插件（完整体验）

![Famicom All-Stars 主题 + 插件全景演示](https://raw.githubusercontent.com/zebbkira/famicom-allstars-fx/main/assets/hero-showcase.gif)

👉 **[前往配套插件 `Famicom All-Stars FX` →](https://github.com/zebbkira/famicom-allstars-fx)**（BRAT 地址：`https://github.com/zebbkira/famicom-allstars-fx`）

---

## 🎨 独立主题视觉一览（纯 CSS，不装插件也能完整使用）

| 🌙 暗色柔和炭灰模式 | 🏆 纪念金卡带模式（Style Settings / 秘籍解锁） |
| :---: | :---: |
| ![暗色模式](./assets/dark-mode.png) | ![纪念金卡带模式](./assets/gold-cartridge.png) |

### 核心设计亮点
- **🎯 克制红白金三色体系**：90% 留白中性面 + 10% 红白机**酒红（`#9C222B`）**与**香槟金（`#B89342`）**结构点缀，兼顾复古情怀与长时间深度写作的护眼舒适度。
- **📼 机身与卡带细节**：窗口顶部 4px 红白金硬件装饰细条；标签页平时素净统一，仅当前激活页亮起酒红顶边与香槟金卡带防滑齿。
- **🪙 直觉化 `?` 问号砖任务复选框**：未完成为轻透香槟金描边小 `?` 框，勾选后转为实心酒红填充 + 粗白 `✓`，视觉轻重一眼分明。
- **⚔️ 雅致 RPG 双线 Callout**：经典的复古双线边框，不刺眼、高可读，浅色象牙暖框与暗色午夜蓝框自动适配。
- **🎛️ 完整 Style Settings 支持**：支持自定义主辅配色、一键切换**纪念金卡带配色**、可选**轻度 CRT 扫描线覆层**，以及各项细节独立开关。

---

## 📦 安装方式

### 方式一：通过 BRAT 插件安装（推荐）
1. 在 Obsidian 社区插件市场安装并启用 **BRAT**。
2. 打开 **设置 → BRAT → Add Beta Theme（添加测试主题）**。
3. 粘贴本仓库地址：
   ```text
   https://github.com/zebbkira/famicom-allstars-theme
   ```
4. 在 **设置 → 外观 → 主题** 中选择 **Famicom All-Stars** 即可。

### 方式二：手动安装
1. 下载本仓库根目录的 `manifest.json` 与 `theme.css`。
2. 放入你的 Vault 目录：`<你的仓库>/.obsidian/themes/Famicom All-Stars/`。
3. 在 **设置 → 外观 → 主题** 中启用 **Famicom All-Stars**。

## 🛠️ 本地构建
修改 `src/theme.css` 后运行：
```bash
node scripts/build-theme.mjs
```
