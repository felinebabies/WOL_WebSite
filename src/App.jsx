import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Eye,
  Factory,
  Feather,
  FileText,
  FlaskConical,
  HeartPulse,
  Lock,
  Megaphone,
  Menu,
  Radio,
  ScanLine,
  Shield,
  Users,
  X,
} from "lucide-react";
import heroImage from "./assets/wol-hero.png";

const navItems = ["声明", "2084年ファイル", "救援網", "通信"];

const principles = [
  {
    title: "非常権限の撤廃",
    label: "Emergency Powers",
    icon: Shield,
    body: "民主自由改革党が常態化させた令状なき拘束、通信検閲、議会停止令に対し、W.O.Lは全記録の公開と司法審査の復元を求める。",
  },
  {
    title: "バイオネコミミ自由権",
    label: "Bio-Nekomimi Rights",
    icon: HeartPulse,
    body: "三日に一度の製剤投与を支配手段にする制度を拒み、医療アクセス、移動、就労、徴兵拒否を個人の権利として位置づける。",
  },
  {
    title: "軍備増強への不服従",
    label: "Civil Refusal",
    icon: Radio,
    body: "秘密徴兵計画と民間育成委託の連鎖を断つため、市民監視、内部告発、避難支援、非協力ネットワークを公開可能な範囲でつなぐ。",
  },
];

const dossiers = [
  {
    year: "2084",
    title: "サイト・バイオテクノロジー稼働",
    status: "公開資料",
    icon: Activity,
    detail:
      "サイトホールディングス傘下のバイオテクノロジー製薬企業、サイト・バイオテクノロジーが政府委託を受け、バイオネコミミの製造育成と登録管理を開始した。W.O.Lはこの時点から第三者監査を要求した。",
  },
  {
    year: "2086",
    title: "タンパク質製剤の依存設計",
    status: "証言照合中",
    icon: HeartPulse,
    detail:
      "三日に一度の投与間隔を外れると心筋崩壊を起こす設計が複数の医療ログで示唆された。量産管理はサイト・バイオテクノロジーの製剤部門が担い、W.O.Lは医療を人質にした統制として緊急声明を発表した。",
  },
  {
    year: "2088",
    title: "一斉徴兵リストの流出",
    status: "暗号化保管",
    icon: FileText,
    detail:
      "育成委託先、教育施設、医療供給網、タンパク質製剤の出荷記録が国防動員計画と接続されている痕跡を確認。公開版では個人名、施設座標、物流コードを伏せている。",
  },
  {
    year: "2089",
    title: "W.O.L議員の一掃",
    status: "検閲下",
    icon: AlertTriangle,
    detail:
      "合法的な議席を失った後も、W.O.Lは公開サイトを市民的不服従、記録保全、拘束者支援の入口として維持している。",
  },
];

const channels = [
  {
    title: "証言を残す",
    text: "医療投与、動員通知、検閲、拘束の記録を匿名化して受け付ける。",
    icon: FileText,
  },
  {
    title: "救援網につなぐ",
    text: "薬剤供給が途切れたバイオネコミミと家族を医療・法務支援へ接続する。",
    icon: Users,
  },
  {
    title: "監視を可視化",
    text: "公開空間の巡回、通信遮断、徴発令の変化を時系列で記録する。",
    icon: Eye,
  },
  {
    title: "非協力を広げる",
    text: "徴兵と秘密育成委託に協力しない職場・学校・医療者の声明を束ねる。",
    icon: Megaphone,
  },
];

const corporateFacts = [
  {
    label: "Parent",
    value: "サイトホールディングス傘下",
    icon: Factory,
  },
  {
    label: "Mandate",
    value: "政府依頼による製造育成",
    icon: Users,
  },
  {
    label: "Control",
    value: "タンパク質製剤の量産管理",
    icon: FlaskConical,
  },
];

function App() {
  const [activeDossier, setActiveDossier] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const active = dossiers[activeDossier];
  const ActiveIcon = active.icon;

  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat("ja-JP", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date()),
    [],
  );

  return (
    <div className="site-shell" style={{ "--hero-image": `url(${heroImage})` }}>
      <header className="top-nav">
        <a className="brand" href="#top" aria-label="W.O.L ホーム">
          <span className="brand-mark">
            <Feather size={22} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>
            <strong>W.O.L</strong>
            <small>Wings of Liberty</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="主要ナビゲーション">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="W.O.L メインビジュアル">
          <div className="hero-noise" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">Formerly 自由のつばさ党 / Reformed in the 2080s</p>
            <h1>
              W.O.L
              <span>自由は許可ではない。</span>
            </h1>
            <p className="hero-lede">
              民主自由改革党の専制、軍備増強、そしてバイオネコミミ徴兵計画に反対する、
              人間と非人間種族の自由権拡大ネットワーク。
            </p>
            <div className="hero-actions">
              <a className="command primary" href="#声明">
                <ScanLine size={19} aria-hidden="true" />
                声明を読む
              </a>
              <a className="command secondary" href="#通信">
                <Lock size={18} aria-hidden="true" />
                安全な証言窓口
              </a>
            </div>
          </div>
          <div className="hero-status" aria-label="公開ステータス">
            <span>PUBLIC SIGNAL</span>
            <strong>2089-05 / TOKYO RING</strong>
            <small>legal wing erased / civic network online</small>
          </div>
        </section>

        <section className="ticker-band" aria-label="W.O.L 現在の焦点">
          <span>SITE HOLDINGS BIOTECH UNIT</span>
          <span>PROTEIN CONTROL DOSSIER</span>
          <span>ANTI-CONSCRIPTION RECORDS</span>
          <span>RIGHTS FOR HUMANS AND BIO-NEKOMIMI</span>
        </section>

        <section className="statement-section" id="声明">
          <div className="section-grid">
            <div>
              <p className="section-tag">Manifesto</p>
              <h2>合法的な声を奪われた後も、記録と救援は止めない。</h2>
            </div>
            <p className="section-copy">
              W.O.Lは、旧「自由のつばさ党」から続く自由意志主義系の政治団体です。
              公開サイトでは、検閲下で確認できる証拠、拘束者支援、徴兵拒否のための市民的不服従を告知します。
              ここにあるのは、暴力ではなく、政府とサイト・バイオテクノロジーが隠した契約、
              製造育成の委託線、そして身体への支配を可視化するための入口です。
            </p>
          </div>

          <div className="principle-list">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <article className="principle-item" key={item.title}>
                  <div className="principle-head">
                    <Icon size={26} aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="dossier-section" id="2084年ファイル">
          <div className="dossier-intro">
            <p className="section-tag">2084 File</p>
            <h2>バイオネコミミ計画の公開可能な断片。</h2>
            <p>
              サイト・バイオテクノロジーはサイトホールディングス傘下のバイオテクノロジー製薬企業であり、
              政府の依頼を受けてバイオネコミミの製造育成、タンパク質製剤の量産管理を行っている。
              個人情報、施設座標、医療供給線は伏せたまま、W.O.Lが掴んだ構造だけを時系列で公開する。
            </p>
          </div>

          <div className="corporate-card" aria-label="サイト・バイオテクノロジー企業記録">
            <div>
              <span>Corporate Trace</span>
              <strong>Site Biotechnology</strong>
            </div>
            {corporateFacts.map((fact) => {
              const Icon = fact.icon;
              return (
                <article key={fact.label}>
                  <Icon size={23} aria-hidden="true" />
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </article>
              );
            })}
          </div>

          <div className="dossier-console">
            <div className="dossier-tabs" role="tablist" aria-label="年表">
              {dossiers.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={activeDossier === index}
                  className={activeDossier === index ? "active" : ""}
                  onClick={() => setActiveDossier(index)}
                >
                  <span>{item.year}</span>
                  {item.title}
                </button>
              ))}
            </div>

            <article className="dossier-detail">
              <div className="dossier-code">
                <ActiveIcon size={34} aria-hidden="true" />
                <span>{active.status}</span>
              </div>
              <h3>{active.title}</h3>
              <p>{active.detail}</p>
              <div className="redaction-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </article>
          </div>
        </section>

        <section className="network-section" id="救援網">
          <div className="network-heading">
            <p className="section-tag">Network</p>
            <h2>公開できる行動だけを、太く、速く、正確につなぐ。</h2>
          </div>

          <div className="channel-grid">
            {channels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <article className="channel-item" key={channel.title}>
                  <span className="channel-number">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={26} aria-hidden="true" />
                  <h3>{channel.title}</h3>
                  <p>{channel.text}</p>
                  <ChevronRight size={20} aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="transmission-section" id="通信">
          <div className="transmission-panel">
            <div>
              <p className="section-tag">Transmission</p>
              <h2>W.O.L公開通信</h2>
              <p>
                今日の更新: {currentDate}。検閲が強まるほど、記録は複製され、救援先は分散される。
              </p>
            </div>

            <form
              className="signal-form"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <label htmlFor="signal">証言または連絡先</label>
              <div className="input-row">
                <input
                  id="signal"
                  name="signal"
                  type="text"
                  placeholder="匿名ID / 連絡コード / 証言タグ"
                  autoComplete="off"
                />
                <button type="submit" aria-label="通信を送る">
                  <ArrowRight size={21} aria-hidden="true" />
                </button>
              </div>
              <p className={submitted ? "form-note visible" : "form-note"}>
                送信キューに保存しました。公開版では内容をローカルに留めています。
              </p>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
