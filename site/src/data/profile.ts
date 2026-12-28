// Single source of truth for the site copy.
// Keep this in sync with the repository README.md when the resume is updated.

export const profile = {
  name: "Y.Yuya",
  bio: [
    "AIエージェントを開発の相棒に、",
    "一人でプロダクトを作り切るエンジニアです。",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/yuyayoshiok", icon: "github" },
    { label: "X", href: "https://x.com/yuyaainocode", icon: "x" },
    { label: "note", href: "https://note.com/yuyaainocodee", icon: "note" },
  ],
} as const;

export const story = {
  title: "松江で、AIと一緒にものを作っています。",
  sections: [
    {
      heading: "話すより、書くほうが得意です",
      body: "吃音があって、口で伝えるより文章のほうが力を出せます。そのぶん、書いて伝えることは早くから鍛えてきました。チャットやドキュメントが中心のやり取りは、得意なほうです。",
    },
    {
      heading: "きっかけは「これ、自動化できないかな」",
      body: "最初の仕事はデータ入力でした。同じ作業を繰り返すうちに「これ、自動化できないかな」と思い、一般事務のままExcel VBAを覚えました。担当していた業務の半分ほどを自動化できたのが、いまにつながる出発点です。",
    },
    {
      heading: "いまはAIと組んで作っています",
      body: "直近ではBPO企業で、生成AIを業務システムに組み込む仕事をしていました。いまは個人事業主です。2023年にChatGPTを開発に使いはじめて、いまはClaude Code、Cursor、Codexを役割ごとに使い分けています。決まった形の実装はAIに任せて、自分は「何を作るか」を決めることと、出てきたコードの品質を見ることに時間を使っています。",
    },
    {
      heading: "作る理由は、ずっと同じです",
      body: "自分が困っているから作る。これはいまも変わりません。人のために作るときも、まず現場の人に話を聞いて、どこで手が止まっているのかを確かめてから設計します。動くだけでなく、迷わず使えて、壊れても直せる形にすることを大事にしています。",
    },
    {
      heading: "自分で使う道具を、作り続けています",
      body: "趣味は散歩です。歩くときは、自分のメモや気になった記事をもとにAIが作るラジオを聴いています。読んだ記事やブックマーク、動画の要約、日々の考えごとはObsidianにまとめていて、いまは1万ファイルを超えました。その大半は、自分で作った仕組みが毎日自動で集めています。作って終わりにせず、毎日使いながら直し続けています。",
    },
  ],
  highlight: "直近では、約200人月相当だった分類作業を1〜2名で回せる体制まで圧縮しました。",
} as const;

export const facts = [
  { label: "いま", text: "個人事業主。直近はBPO企業で、生成AIを業務システムに組み込む仕事を担当" },
  { label: "経験", text: "業務自動化と生成AIの活用を軸に、約4年" },
  { label: "進め方", text: "現場へのヒアリングから設計、実装、運用の定着まで一人で担当" },
  { label: "拠点", text: "島根県松江市" },
  { label: "資格", text: "AWS認定 クラウドプラクティショナー、JDLA G検定" },
] as const;

export const skillGroups = [
  {
    title: "AI駆動開発",
    tags: ["Claude Code", "Cursor", "Codex", "ChatGPT"],
  },
  {
    title: "AI / LLM",
    tags: ["Azure OpenAI Service", "OpenAI API", "Claude", "Gemini", "Groq", "Whisper", "RAG"],
  },
  {
    title: "機械学習",
    tags: ["LightGBM"],
  },
  {
    title: "言語",
    tags: ["Python", "TypeScript", "JavaScript", "Go", "PHP", "Google Apps Script", "VBA"],
  },
  {
    title: "フロントエンド",
    tags: ["React", "TypeScript", "Vite", "HTML", "CSS"],
  },
  {
    title: "バックエンド",
    tags: ["FastAPI", "Flask", "Node.js"],
  },
  {
    title: "クラウド / インフラ",
    tags: [
      "AWS",
      "Google Cloud",
      "Microsoft Azure",
      "Cloudflare",
      "Firebase",
      "Terraform",
      "Docker",
      "GitHub Actions",
    ],
  },
] as const;

export const workIntro =
  "現場の担当者に直接ヒアリングし、要件定義から設計・実装・運用定着までを一貫して担当してきました。";

export const workCards = [
  {
    id: "w-voc",
    title: "VoC分析・分類LLMシステム",
    badge: "実務 / 本番運用",
    desc: "月15~20万件の顧客の声を、生成AIで自動分類・要約するシステムです。設計から本番導入、運用の引き継ぎまで担当しました。",
    results: [
      "課題：分類は人手で約200人月に相当する量。しかも、Pythonなど外部の実行環境を使えない職場だった",
      "設計：使える環境の中からAzure OpenAIを直接呼び出し、8〜9台のPCで分担して処理。同じデータを重複して処理しないよう排他制御を入れ、API呼び出しの失敗にはリトライで対応",
      "結果：1〜2名で運用できる体制を実現",
    ],
    tech: ["Azure OpenAI Service", "Excel VBA"],
  },
  {
    id: "w-sales",
    title: "営業確度予測ツール",
    badge: "実務 / 機械学習",
    desc: "Salesforceの商談データから受注確度を予測するツールを開発しました。前処理からモデル構築、評価、営業担当者が使うUIまでを担当しています。",
    results: [
      "数万件規模のデータを前処理し、欠損値処理と個人情報のマスキングを実装",
      "学習用と検証用にデータを分け、AUCなどの指標で精度を確認",
      "担当者の主観確度とのズレが大きい商談から「隠れ案件」の候補を抽出",
    ],
    tech: ["Python", "LightGBM", "tkinter"],
  },
  {
    id: "w-tools",
    title: "社内業務自動化ツール群",
    badge: "実務",
    desc: "定型業務を自動化するツールの企画から開発までを一人で担当しました。現場の担当者に話を聞くところから始めて、実際に使われ続けるところまで見届けています。",
    results: [
      "シフト表の自動作成で、月2時間かかっていた作業を10分に短縮",
      "工数管理チェックで入力漏れの検出率95%以上を実現",
      "コンディションチェックの回答率90%以上を維持",
    ],
    tech: ["Google Apps Script", "Google Workspace", "ChatGPT"],
  },
  {
    id: "w-web",
    title: "社内向けWebアプリケーション開発",
    badge: "業務委託",
    desc: "要件のヒアリングから設計・実装・運用までを一人で担当しました。AI駆動開発を取り入れ、1〜3か月単位で届けています。",
    results: [
      "社内申請ツールで承認プロセスの所要時間を約50%短縮",
      "営業事務管理ツールで散在していたデータを一元化し入力ミスを削減",
      "ECサイト改修ではGit/GitHubを使ったチーム開発に参加し、レビューを受けながら実装",
    ],
    tech: ["Python", "Flask", "PHP", "JavaScript", "Firebase", "GitHub"],
  },
  {
    id: "w-start",
    title: "定型業務の自動化",
    badge: "キャリアの出発点",
    desc: "SE補佐として一般事務を担当しながら、繰り返し発生していた手作業を自動化しました。限られた環境と権限のなかで、できる範囲から業務改善を進めています。",
    results: [
      "スケジュール表の作成時間を2時間から3分に短縮",
      "ログ収集とレポート出力を自動化し、手作業のミスを削減",
      "担当業務の約半分を自動化",
    ],
    tech: ["Excel VBA", "Access VBA", "バッチファイル"],
  },
] as const;

export const articles = [
  {
    title: "GCP × Slack × AI × Obsidianで作る「第二の脳」を作った話",
    href: "https://qiita.com/yuyayoshiok/items/f3cba038550043f7f2ae",
    site: "Qiita",
  },
  // note は旧アカウント削除のため一旦非表示（2026-12-09）
  // {
  //   title: "AIをひとつに絞れなかった僕が4つ同時に動かしたら最強の開発チームが出来た話",
  //   href: "https://note.com/yuyaainocode/n/n91870c563a14",
  //   site: "note",
  // },
  // {
  //   title: "指示の質が全て。AIと一緒に考える習慣が、人への関わり方まで変えた話",
  //   href: "https://note.com/yuyaainocode/n/ne73991194c0d",
  //   site: "note",
  // },
  // {
  //   title: "Obsidianにハマって、生活のほとんど全てのデータを分析している話",
  //   href: "https://note.com/yuyaainocode/n/n5f64dfe86336",
  //   site: "note",
  // },
] as const;

export const aboutItems = [
  // { label: "雇用形態", status: "正社員" },
  // { label: "働き方", status: "フルリモート・フレックス制度のある環境だと嬉しいです" },
  { label: "拠点", status: "島根県松江市" },
  { label: "大事にしたい環境", status: "AIツールの導入に前向きで、開発プロセスそのものを改善していけるチーム" },
  { label: "資格", status: "AWS認定 クラウドプラクティショナー / JDLA G検定" },
] as const;
