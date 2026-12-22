---
title: "Yuya's Copilot"
icon: "board"
order: 1
subtitle: "毎日使う自分専用のホーム画面"
desc: "予定・健康・支出・天気・技術記事を1画面で確認できる、自分専用のダッシュボード。検索欄からタスク登録やAIチャットもできる。"
tags:
  - "React"
  - "TypeScript"
  - "Vite"
  - "Express"
  - "Cloudflare Pages"
  - "Vercel"
---

# Yuya's Copilot — 毎日使う自分専用のホーム画面

> 予定、健康、支出、天気、技術記事を1画面で確認できるWebアプリです。設計から運用まで一人で担当しています。

![ホーム画面の上部](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/copilot-home-top.webp)

*時計、検索欄、今日の名言、よく使うリンク*

![ホーム画面のウィジェット一覧](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/copilot-home-widgets.webp)

*目標、ヘルスケア、支出、天気、カレンダー、技術記事、ラジオ。個人情報が出る部分は、ダミーの文字に置き換えてぼかしています*

---

## ホーム画面でできること

### 検索欄

- Google検索、Obsidianのノート検索、AIチャット、タスク登録を切り替えて使える
- タスクは普段の言葉で入力すると、AIがタイトルと期限を読み取って登録する
- `/task` や `/obsidian` などのコマンドで、画面を移動せずにタスク作成やメモの追記ができる

### ウィジェット

- **ヘルスケア**: 歩数、睡眠、心拍、消費カロリー
- **今月の支出**: 合計、予算の残り、最近の取引
- **カレンダー**: 直近の予定とタスク
- **天気**: 現在の天気と数時間先までの予報
- **テック記事**: QiitaやZennなどの新着記事
- **ラジオ**: [x-yuya Radio](https://github.com/yuyayoshiok/resume/blob/main/projects/x-yuya-radio.md) で自動生成した音声の再生
- **今日の「読みたい記事」**: Obsidianにためたノートから3件を選んで表示

背景には、桜・若葉・紅葉・雪のアニメーションが季節に合わせて流れます。

---

## 技術構成

- **フロントエンド**: React 19 / TypeScript / Vite。Cloudflare Pagesで配信
- **API**: Express / TypeScript。Vercelで稼働し、Cloudflare Pages Functionsが中継
- **データ**: 健康と支出の記録は、GitHubで管理しているObsidianのノートとCSVから読み込む
- **連携サービス**: Google Calendar / Google Tasks / Gemini / GitHub / Open-Meteo
