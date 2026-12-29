---
title: "文殊（monju）"
icon: "people"
order: 1.2
subtitle: "複数のAIと同じ部屋で話して、決めるのは自分"
desc: "1つの質問に何人かのAIが答え、意見をまとめるグループチャット型の自作ワークスペース。作業を任せたり、決まった時間に動かしたりもできます。"
tags:
  - "React"
  - "TypeScript"
  - "Node.js"
  - "Cloudflare Containers"
  - "ACP / MCP"
  - "WebGL"
---

# 文殊（monju） — 複数のAIと話すワークスペース

> Claude、Gemini、Codex、OpenCodeを1つの部屋に集めて、同じ質問に答えてもらいます。意見の一致と割れたところを見比べて、最後は自分で決めます。「三人寄れば文殊の知恵」が名前の由来です。

![みんなの知恵のカード](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/monju-talk.webp)

*画面の中の会話は、すべて見本用のダミーです*

---

## 作った理由

AIは得意なことがそれぞれ違い、同じ質問でも答えが割れます。サービスごとに画面を開いて聞き比べる代わりに、1つの部屋でまとめて相談できる場所を作りました。

---

## できること

| 場面 | 使い方 |
| --- | --- |
| 何人かの意見を聞いて決めたい | 「知恵を貸して」と書くと、互いの答えを見ずに考え、結論・一致点・割れた点を1枚のカードにまとめる |
| 得意な相手に聞きたい | 「@Claude」のように名前を呼ぶ。呼ばなければ、進行役が次に話す人を選ぶ |
| 作業を任せたい | リポジトリを選んでファイルを読み書きしてもらう。IssueやPRを調べてもらう |
| 繰り返しを任せたい | 「毎朝7時に」と話しかけて定期実行を登録する。Webページの更新も見張れる |
| 決まったことを残したい | 部屋ごとの黒板に、決定とやることを置く |

### スマホからも使う

<img src="https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/monju-phone.webp" alt="スマホで開いた文殊の画面" width="320">

クラウド版は、Macを起動していなくてもスマホから使えます。

### 自動で動くものは、自分で許可してから

![設定の「毎日・自動」の画面](https://raw.githubusercontent.com/yuyayoshiok/resume/main/screenshots/monju-settings.webp)

定期実行や見張り番は、確認カードで許可したものだけが動きます。AIのほうから話しかける機能は、設定でオンにするまで動きません。

---

## 技術構成

| 役割 | 使っているもの |
| --- | --- |
| 画面 | React / TypeScript / Vite。3Dのキャラクターはライブラリを使わずWebGLで描画 |
| サーバー | Node.js / TypeScript |
| AIとの接続 | ACP（Agent Client Protocol）。道具の追加はMCP |
| クラウド版 | Cloudflare Workers / Durable Objects / Containers。記録はR2に保存 |
| ログイン | 本人確認のあと、登録した端末のパスキー（指紋・顔認証）を確認 |

## 工夫したところ

- **取り消せない操作は止める**: 外への送信や公開のような操作は、確認カードを出して許可を待つ
- **費用を抑える**: 使っていない間はコンテナを止め、1か月に動かす時間にも上限を置く
- **本物のAIを呼ばずに試せる**: 偽のAIを用意して、利用枠を使わずに画面の確認やテストができる
