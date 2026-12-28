---
title: "人生管理ダッシュボード"
icon: "board"
order: 1
subtitle: "予定も体の記録もお金も読みものも、ひとつの場所に"
desc: "予定・健康・支出・天気・読みもの・ノートのつながりを、自分ひとりで見渡すためのWebアプリ。検索欄からタスク登録やAIへの質問もできます。"
tags:
  - "React"
  - "TypeScript"
  - "Vite"
  - "Express"
  - "Cloudflare Pages"
  - "Vercel"
---

# 人生管理ダッシュボード — 毎日の情報をひとつの場所に

> 予定、健康、支出、天気、読みもの、これまでに書いたノート。ばらばらの場所にある自分の情報を、ひとつのWebアプリで見渡せるようにしました。自分で毎日使うために、設計から実装、デプロイ、運用まで一人で担当しています。

![ホーム画面](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/dashboard-home.webp)

*ホーム画面。画面の中のデータは、すべて見本用のダミーです*

---

## 作った理由

予定はカレンダー、支出はCSV、体の記録はスマホ、読みたい記事やメモはObsidianと、情報の置き場所が分かれていました。開く場所をひとつにして、朝に一度見れば今日のことが分かる状態を目指しています。

---

## 画面とできること

| 画面 | できること |
| --- | --- |
| ホーム | 時計、天気と次の予定、検索欄、今日の名言、よく使うリンク、ラジオ、GitHubの活動 |
| ヘルス | 歩数や睡眠などの記録を、期間を切り替えながらグラフで見る |
| 地図 | Obsidianのノートを、内容が近いものほど近くに並べて見る |
| くらし | 予定とタスク、天気、今月の支出と予算の残り、支出のグラフ |
| 読む | 技術記事の新着と、Obsidianに保存した記事・動画・本の中から今日の3件 |

### 検索欄がアプリの入口

- Google検索、Obsidianのノート検索、AIへの質問、タスク登録を、同じ欄で切り替える
- タスクは普段の言葉で入力すると、AIがタイトルと期限を読み取ってGoogle Tasksに登録する
- `/search` でGoogle検索、`/note` でノート検索をすぐに呼び出せる

### くらし — 予定とお金

![くらしの画面](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/dashboard-life.webp)

GoogleカレンダーとGoogle Tasksを日付ごとにまとめて表示し、タスクはその場で完了にできます。天気と今月の支出も同じ画面にあります。

### 地図 — ノートのつながりを眺める

![興味の地図の画面](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/dashboard-map.webp)

たまったノートを点にして、話題ごとのまとまりを「島」として表示します。題名で探したり、点を選んで元のノートを開いたりできます。地図のもとになるデータは、GitHub Actionsで週に1回作り直しています。

---

## 技術構成

| 役割 | 使っているもの |
| --- | --- |
| 画面 | React 19 / TypeScript / Vite。Cloudflare Pagesで配信 |
| API | Express / TypeScript。Vercelで動かし、Cloudflare Pages Functionsが中継 |
| ログイン | Googleアカウント。許可した自分のアカウントだけが使える |
| データ | ObsidianのノートとCSVをもとに、定期実行で集計してCloudflare KVなどに置く |
| 連携サービス | Google Calendar / Google Tasks / Gemini / GitHub / Open-Meteo |

## 工夫したところ

- **見られてはいけないデータの置き場所**: 支出や健康の記録は画面のプログラムに含めず、ログインを通ったAPIからだけ返す
- **使いながら作り直す**: ホームに増えた要素は「くらし」「読む」のタブに分け、最初の画面を軽く保つ
- **スマホでも使う**: 画面が狭いときは、左のメニューを下のバーに切り替える
