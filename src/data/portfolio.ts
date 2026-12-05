export type Language = "ja" | "en";
export type SkillLevel = "studies_only" | "hobby" | "hobby_with_work" | "works_only";
export type SkillTag = "frontend" | "backend" | "server" | "library" | "hardware" | "cli_software" | "gui_software" | "language" | "cloud" | "devops" | "tools";
export type SkillId = "React" | "Vue" | "Python" | "Linux" | "C" | "C++" | "C#" | "circuit_development" | "Go" | "TypeScript" | "embedded" | "CI/CD" | "AWS" | "Kubernetes" | "AI-assisted_development" | "unreal_engine" | "Blender";
type LocalizedText = Record<Language, string>;

export const skillText = {
  ja: {
    title: "スキル",
    level: "レベル",
    tag: "タグ",
    all: "すべて",
    levels: { studies_only: "勉強のみ", hobby: "趣味", hobby_with_work: "趣味も仕事も", works_only: "仕事のみ" },
    tags: { frontend: "フロントエンド", backend: "バックエンド", server: "サーバー", library: "ライブラリ", hardware: "ハード", cli_software: "CLI", gui_software: "GUI", language: "言語", cloud: "クラウド", devops: "DevOps", tools: "開発ツール" },
  },
  en: {
    title: "Skills",
    level: "Skill Level",
    tag: "Tags",
    all: "ALL",
    levels: { studies_only: "Studies Only", hobby: "Hobby", hobby_with_work: "Hobby with Work", works_only: "Works Only" },
    tags: { frontend: "FrontEnd", backend: "BackEnd", server: "Server", library: "Library", hardware: "Hardware", cli_software: "CLI", gui_software: "GUI", language: "Language", cloud: "Cloud", devops: "DevOps", tools: "Development Tools" },
  },
} satisfies Record<Language, { title: string; level: string; tag: string; all: string; levels: Record<SkillLevel, string>; tags: Record<SkillTag, string> }>;

export type SkillData = {
  id: SkillId;
  title: LocalizedText;
  description: Record<Language, string[]>;
  level: { type: SkillLevel; maybe?: boolean; length?: number; beforeYear?: number; prefix?: "years" | "months" };
  tags: SkillTag[];
};

export const skills: SkillData[] = [
  {
    id: "React", title: { ja: "React", en: "React" },
    description: { ja: ["仕事で使い始め、気に入ってこのサイトにも採用しました。", "データが一方向に流れ、構成が複雑になりにくいところが気に入っています。"], en: ["I started using React at work and liked it enough to use it for this site.", "I like how its one-way data flow helps keep the structure clear."] },
    level: { type: "hobby_with_work", maybe: true, beforeYear: 2022, prefix: "years" }, tags: ["frontend"],
  },
  {
    id: "Vue", title: { ja: "Vue", en: "Vue" },
    description: { ja: ["手軽に使えてコードも書きやすいと感じました。使用したライブラリには、メンテナンス面で課題も感じました。"], en: ["Vue was easy to write, although some of the libraries I used had maintenance issues."] },
    level: { type: "studies_only", length: 2, prefix: "months" }, tags: ["frontend"],
  },
  {
    id: "Python", title: { ja: "Python", en: "Python" },
    description: { ja: ["2012年頃から使い続けています。", "仕事で使い始めてから、メイン言語になりつつあります。"], en: ["I have used Python regularly since around 2012.", "After using it at work, it has gradually become my main language."] },
    level: { type: "hobby_with_work", beforeYear: 2017, prefix: "years" }, tags: ["frontend", "backend", "server", "cli_software"],
  },
  {
    id: "Linux", title: { ja: "Linux", en: "Linux" },
    description: { ja: ["自宅にサーバーを立てた頃からUbuntuを使っています。", "仕事ではカーネル空間とユーザーランドの両方を扱いました。"], en: ["I have used Ubuntu since building my first home server.", "At work, I have worked in both kernel space and userland."] },
    level: { type: "hobby_with_work", beforeYear: 2015, prefix: "years" }, tags: ["server", "cli_software"],
  },
  {
    id: "C", title: { ja: "C", en: "C" },
    description: { ja: ["仕事で数年間、Linux向けの開発に使いました。"], en: ["I used C for Linux development and worked with it professionally for several years."] },
    level: { type: "works_only", beforeYear: 2015, prefix: "years" }, tags: ["backend", "cli_software", "language"],
  },
  {
    id: "C++", title: { ja: "C++", en: "C++" },
    description: { ja: ["AVRやESP32などの組み込み開発と、友人のゲーム開発用ライブラリで利用しました。", "主に趣味の開発で使用しています。"], en: ["I used C++ for embedded development with AVR and ESP32, and for a friend's game-development library.", "Most of my C++ experience comes from personal projects."] },
    level: { type: "hobby_with_work", beforeYear: 2015, prefix: "years" }, tags: ["cli_software", "language", "hardware"],
  },
  {
    id: "C#", title: { ja: "C#", en: "C#" },
    description: { ja: ["Windows向けGUIツールの作成で使用しました。", "旧Twitterクライアント向けライブラリや、電光掲示板の制御ツールを制作しました。"], en: ["I used C# to create GUI tools for Windows.", "Projects included a library for the former Twitter client and a control tool for an electronic bulletin board."] },
    level: { type: "hobby", beforeYear: 2016, prefix: "years" }, tags: ["gui_software", "library", "language"],
  },
  {
    id: "circuit_development", title: { ja: "回路設計", en: "Circuit Development" },
    description: { ja: ["高専時代に専門分野として学び、趣味でも電子工作を続けています。", "製品化には至っていませんが、仕事で回路設計を行った経験もあります。", "PCBE、Eagle、KiCadを使用してきました。"], en: ["I studied circuit development at a technical college and continue electronics as a hobby.", "I also have professional circuit-design experience, although those designs were not commercialized.", "I have used PCBE, Eagle, and KiCad."] },
    level: { type: "hobby", beforeYear: 2010, prefix: "years" }, tags: ["hardware"],
  },
  {
    id: "Go", title: { ja: "Go", en: "Go" },
    description: { ja: ["趣味で学習を始め、安定性を重視するソフトウェアで採用しています。"], en: ["I started learning Go as a hobby and use it for software where stability is important."] },
    level: { type: "hobby", beforeYear: 2024, prefix: "years" }, tags: ["backend", "language", "cli_software"],
  },
  {
    id: "TypeScript", title: { ja: "TypeScript", en: "TypeScript" },
    description: { ja: ["Reactを用いたフロントエンド開発で使用しています。", "DMXBOXの管理画面と、このポートフォリオサイトで採用しています。"], en: ["I use TypeScript for frontend development with React.", "It is used for the DMXBOX administration interface and this portfolio site."] },
    level: { type: "hobby_with_work" }, tags: ["frontend", "language"],
  },
  {
    id: "embedded", title: { ja: "組み込み開発", en: "Embedded Development" },
    description: { ja: ["組み込みLinux、AVR、ESP32などを用いたソフトウェア・ファームウェア開発の経験があります。", "割り込み、ハードウェアタイマー、マルチコア処理などを扱っています。"], en: ["I have experience developing embedded Linux software and firmware for AVR and ESP32.", "My work includes interrupts, hardware timers, and multicore processing."] },
    level: { type: "hobby_with_work" }, tags: ["hardware", "backend"],
  },
  {
    id: "CI/CD", title: { ja: "CI/CD", en: "CI/CD" },
    description: { ja: ["GitHub ActionsやWebhookを使って、ビルドとデプロイを自動化しています。"], en: ["I build automated build and deployment workflows using GitHub Actions and webhooks."] },
    level: { type: "hobby_with_work" }, tags: ["devops", "server"],
  },
  {
    id: "AWS", title: { ja: "AWS", en: "AWS" },
    description: { ja: ["仕事でAWSのクラウド環境を開発・運用した経験があります。"], en: ["I have professional experience developing and operating cloud environments on AWS."] },
    level: { type: "works_only" }, tags: ["cloud", "server", "devops"],
  },
  {
    id: "Kubernetes", title: { ja: "Kubernetes", en: "Kubernetes" },
    description: { ja: ["仕事でKubernetesを使ったコンテナ環境を開発・運用した経験があります。"], en: ["I have professional experience developing and operating container environments with Kubernetes."] },
    level: { type: "works_only" }, tags: ["server", "devops"],
  },
  {
    id: "AI-assisted_development", title: { ja: "AI支援開発", en: "AI-assisted Development" },
    description: { ja: ["生成AIを要件整理、設計、実装、レビュー、ドキュメント作成に活用しています。", "AIの提案は、既存コードとの整合性や実行結果を確認してから採用し、開発を効率化しています。"], en: ["I use generative AI for requirements analysis, design, implementation, review, and documentation.", "Rather than accepting suggestions as-is, I verify them against the existing code and execution results to improve development efficiency."] },
    level: { type: "hobby_with_work" }, tags: ["tools"],
  },
  {
    id: "unreal_engine", title: { ja: "Unreal Engine", en: "Unreal Engine" },
    description: { ja: ["イベント会場の舞台、照明、映像を設営前に確認するため、リアルタイムで動くシミュレーション環境を作りました。", "Blueprint、Art-Net / DMX、NDIを組み合わせ、これまでに3つのイベントで使いました。"], en: ["I built a real-time simulation environment for previsualizing event stages, lighting, and video.", "It combines Blueprint, Art-Net / DMX, and NDI and has been used for three events."] },
    level: { type: "hobby_with_work" }, tags: ["gui_software", "tools"],
  },
  {
    id: "Blender", title: { ja: "Blender", en: "Blender" },
    description: { ja: ["会場図面を基に、舞台、スクリーン、スピーカー、既存設備などを検証に必要な精度で3Dモデル化しました。", "細部を目的に応じて簡略化し、限られた準備期間での制作効率を高めています。"], en: ["I create fit-for-purpose 3D models of stages, screens, speakers, and venue fixtures from floor plans.", "I simplify nonessential details to improve modeling efficiency within limited preparation time."] },
    level: { type: "hobby_with_work" }, tags: ["gui_software", "tools"],
  },
];

export type WorkData = { id: string; title: LocalizedText; description?: LocalizedText; skills: SkillId[]; tags?: string[]; href?: string; featured?: boolean };
export const works: WorkData[] = [
  { id: "DMXBOX", title: { ja: "DMXBOX", en: "DMXBOX" }, description: { ja: "raspi-DMXBoxの後継として、安定した運用を重視して開発した照明制御システムです。", en: "A lighting-control system developed as the successor to raspi-DMXBox, with an emphasis on reliable operation." }, skills: ["Go", "React", "TypeScript"], tags: ["Go", "React", "TypeScript", "Linux", "Hardware"], href: "https://github.com/Surigoma/DMXBOX", featured: true },
  { id: "sujicraft", title: { ja: "Sujicraft（スジクラフト）", en: "Sujicraft" }, description: { ja: "設計・実装・レビューの判断基準をまとめた、複数のAIコーディングエージェントで使える個人用スキル集です。", en: "A personal skill collection that makes engineering decision criteria explicit and shares them across AI coding agents." }, skills: ["AI-assisted_development"], tags: ["AI-assisted Development", "Agent Skills", "Codex", "Claude Code", "Grok Build"], href: "https://github.com/Surigoma/sujicraft" },
  { id: "portfolio", title: { ja: "ポートフォリオサイト", en: "Portfolio" }, description: { ja: "スキルや制作物を分かりやすく紹介するために制作した、多言語対応のポートフォリオサイトです。", en: "This bilingual portfolio site presents my skills and projects in a clear, responsive interface." }, skills: ["React", "TypeScript", "CI/CD", "AI-assisted_development"], tags: ["React", "TypeScript", "MUI"], href: "https://github.com/Surigoma/portfolio" },
  { id: "stage-visualization", title: { ja: "イベント向け舞台設計・事前検証システム", en: "Event Stage Design and Previsualization System" }, description: { ja: "舞台・照明・映像を設営前に検証し、現場作業を従来の約3分の1に短縮した3Dシミュレーション環境です。", en: "A 3D simulation environment for validating stage, lighting, and video plans before setup, reducing on-site work to roughly one-third." }, skills: ["unreal_engine", "Blender"], tags: ["Unreal Engine", "Blueprint", "Blender", "Art-Net / DMX", "NDI"] },
  { id: "IRIG2JJY-M5", title: { ja: "IRIG2JJY-M5", en: "IRIG2JJY-M5" }, description: { ja: "IRIG時刻信号を標準電波JJYのタイムコード信号に変換する小型のハードウェアです。", en: "A compact hardware project that converts an IRIG time signal into a standard JJY time-code signal." }, skills: ["C++", "circuit_development", "embedded"], tags: ["C++", "ESP32", "Hardware"], href: "https://github.com/Surigoma/IRIG2JJY-M5" },
  { id: "webhook-updater", title: { ja: "webhook-updater", en: "webhook-updater" }, description: { ja: "GitHubのWebhookを受けて、サーバー上のGitリポジトリを更新したり、リリース成果物を配置したりするサービスです。", en: "An automatic update service that receives GitHub webhooks and deploys Git repositories or release assets to a server." }, skills: ["Python", "Linux", "CI/CD"], tags: ["Python", "FastAPI", "GitHub Webhooks", "CI/CD", "Linux"], href: "https://github.com/Surigoma/webhook-updater" },
  { id: "raspi-dmxbox", title: { ja: "raspi-DMXBox", en: "raspi-DMXBox" }, description: { ja: "Raspberry PiとPythonで構築した、イベント向け照明・音響制御システムです。", en: "An event lighting and audio control system built with Raspberry Pi and Python." }, skills: ["Python", "Linux"], tags: ["Python", "Raspberry Pi", "FastAPI", "DMX", "OSC"], href: "https://github.com/Surigoma/raspi-DMXBox" },
  { id: "SwitchBotExporter", title: { ja: "SwitchBotExporter", en: "SwitchBotExporter" }, description: { ja: "SwitchBot機器の温度や湿度などをBluetoothで受信し、Prometheusに公開するLinux向けツールです。", en: "A Linux exporter that collects temperature, humidity, and other readings from SwitchBot devices over Bluetooth and exposes them to Prometheus." }, skills: ["Go", "Linux"], tags: ["Go", "BlueZ", "Prometheus", "Raspberry Pi"], href: "https://github.com/Surigoma/SwitchBotExporter" },
  { id: "CertPouch", title: { ja: "CertPouch", en: "CertPouch" }, description: { ja: "プライベートネットワークのDNSを管理し、TLS証明書の発行・更新・配布を行うセルフホスト型のツールです。", en: "A self-hosted tool for managing private DNS and issuing, renewing, and distributing TLS certificates." }, skills: ["Go", "Linux"], tags: ["Go", "DNS", "PKI", "systemd"], href: "https://github.com/Surigoma/CertPouch" },
  { id: "ledDisplay", title: { ja: "ledDisplay", en: "ledDisplay" }, skills: ["Python"], href: "https://github.com/Surigoma/ledDisplay" },
  { id: "work_linux_enbedded", title: { ja: "組み込みLinux開発", en: "Embedded Linux Development" }, skills: ["Linux", "C", "C++", "embedded"] },
  { id: "hobby_linux", title: { ja: "自宅サーバー構築", en: "Building a home server" }, skills: ["Linux"] },
  { id: "electronic_bulletin_borad", title: { ja: "自作電光掲示板システム", en: "Custom LED Matrix Display System" }, description: { ja: "LEDパネル、制御基板、AVRファームウェア、Windowsアプリまで設計・開発した電光掲示板システムです。", en: "An LED display system spanning custom panels, controller boards, AVR firmware, and a Windows control application." }, skills: ["C", "C#", "circuit_development", "embedded"], tags: ["ATmega32", "AVR / C", "Eagle", "C#", "UART"], href: "https://github.com/Surigoma/Electronicboard" },
  { id: "twitry", title: { ja: "Twitry（旧Twitterクライアント用ライブラリ）", en: "Twitry (Library for the former Twitter client)" }, skills: ["C#"], href: "https://github.com/Surigoma/Twitry" },
];
export const listedWorks = works.filter((work) => work.description && work.tags);
