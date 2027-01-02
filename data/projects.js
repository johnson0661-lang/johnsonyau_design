/**
 * Portfolio case studies data (trilingual: zh / en / ja)
 * To add a new project:
 *   1. Drop images into assets/projects/<slug>/
 *   2. Add an entry to window.PROJECTS_DATA below
 */
window.PROJECT_CATEGORIES = [
  { id: "all", label: { zh: "全部", en: "All", ja: "すべて" } },
  { id: "typography", label: { zh: "字體在地化", en: "Typography", ja: "ロゴ・書体" } },
  { id: "popup", label: { zh: "快閃店／展覽", en: "Pop-up Store", ja: "ポップアップ" } },
  { id: "packaging", label: { zh: "包裝設計", en: "Packaging", ja: "パッケージ" } },
  { id: "merchandise", label: { zh: "周邊設計", en: "Merchandise", ja: "グッズ" } },
  { id: "fb", label: { zh: "餐飲宣傳／平面", en: "F&B & Print", ja: "飲食・グラフィック" } }
];

window.PROJECTS_DATA = [
  {
    id: "digimon-kizuna",
    category: "typography",
    year: "2020",
    tools: ["Ai", "Ps"],
    cover: "assets/projects/digimon-kizuna/cover.jpg",
    title: {
      zh: "數碼暴龍 Last Evolution 絆 — 標題字體在地化",
      en: "Digimon Adventure: Last Evolution Kizuna — Typeface Localization",
      ja: "デジモンアドベンチャー LAST EVOLUTION 絆 — ロゴローカライズ"
    },
    subtitle: {
      zh: "港版繁體標題字體重構・主視覺與預告海報延展",
      en: "Traditional Chinese Title Typeface & Theatrical Poster Adaptation",
      ja: "香港版繁体字タイトルロゴ制作・ポスター展開"
    },
    scope: {
      zh: "標題字體改編（橫式／直式・四色／單色）、主視覺海報、前導海報及入場特典設計",
      en: "Custom TC title logo (horizontal/vertical, 4C/1C), key art poster, teaser posters & 2nd-week novelty",
      ja: "繁体字ロゴ制作（横組・縦組／4C・1C）、メインポスター、ティザー、入場者特典"
    },
    overview: {
      zh: "於公司項目中，以日本原版標題的幾何網格、數碼透視弧線及橘紅漸層語彙為基礎，參與重構《數碼暴龍》繁體中文標題字體。針對繁體字筆畫密度重新平衡字框比例與留白，製作橫式、直式、四色及單色規範版本，並延伸應用至香港主視覺海報、Super Teaser、Teaser 及第二週入場特典明信片。",
      en: "Within a company theatrical project, adapted the Japanese title's geometric grid, digital perspective curve, and orange-to-red gradient system into a Traditional Chinese title typeface. Balanced dense Traditional Chinese stroke structures across horizontal, vertical, 4-color, and 1-color specifications, then extended the title design to the Hong Kong Main Key Art, Super Teaser, Teaser posters, and 2nd-week novelty cards.",
      ja: "社内案件として、日本版ロゴが持つ幾何学的グリッド、デジタルなパース曲線、オレンジ〜レッドのグラデーション構造をもとに、繁体字『數碼暴龍』のタイトルロゴ制作に参画。横組・縦組および4C・1C仕様を整備し、香港版メインポスター・ティザー・2週目入場特典へ展開しました。"
    },
    gallery: [
      {
        type: "group",
        no: "01",
        title: {
          zh: "繁體中文標題字體重構與規範",
          en: "Traditional Chinese Title Typeface & Specifications",
          ja: "繁体字タイトルロゴ設計・仕様規範"
        }
      },
      {
        src: "assets/projects/digimon-kizuna/typeface-01.jpg",
        caption: {
          zh: "橫式主標題字體規範對照（日方英文版 vs 繁體中文版 4C / 1C）",
          en: "Horizontal Main Typeface Spec (Original ENG vs. Chinese 4C / 1C)",
          ja: "横組メインロゴ仕様比較（原版ENG／繁体字 4C・1C）"
        }
      },
      {
        layout: "pair",
        aspect: "landscape",
        items: [
          {
            src: "assets/projects/digimon-kizuna/logo-jp-hk.jpg",
            caption: {
              zh: "日文原版與香港繁體版標題結構對照",
              en: "Japanese Original vs. Hong Kong TC Logo Comparison",
              ja: "日本版ロゴと香港版ロゴの比較"
            }
          },
          {
            src: "assets/projects/digimon-kizuna/typeface-03.jpg",
            caption: {
              zh: "直式標題字體規範（4C / 1C）",
              en: "Vertical Main Typeface Spec (4C / 1C)",
              ja: "縦組メインロゴ仕様（4C・1C）"
            }
          }
        ]
      },
      {
        type: "group",
        no: "02",
        title: {
          zh: "香港院線主視覺與前導海報",
          en: "Hong Kong Theatrical Key Art & Teaser Posters",
          ja: "香港版メインポスター・ティザー展開"
        }
      },
      {
        layout: "triptych",
        aspect: "portrait",
        items: [
          {
            src: "assets/projects/digimon-kizuna/poster-keyart.jpg",
            badge: { zh: "主視覺", en: "Main Key Art", ja: "メイン" },
            caption: {
              zh: "香港區正式院線主視覺海報",
              en: "Hong Kong Theatrical Main Key Art Poster",
              ja: "香港版メイン劇場ポスター"
            }
          },
          {
            src: "assets/projects/digimon-kizuna/poster-super-teaser.jpg",
            badge: { zh: "Super Teaser", en: "Super Teaser", ja: "超ティザー" },
            caption: {
              zh: "前導概念海報（Super Teaser）",
              en: "Super Teaser Poster",
              ja: "超ティザーポスター"
            }
          },
          {
            src: "assets/projects/digimon-kizuna/poster-teaser.jpg",
            badge: { zh: "Teaser", en: "Teaser", ja: "ティザー" },
            caption: {
              zh: "正式前導海報（Teaser）",
              en: "Theatrical Teaser Poster",
              ja: "ティザーポスター"
            }
          }
        ]
      },
      {
        type: "group",
        no: "03",
        title: {
          zh: "影碟實體包裝與戲院換票證",
          en: "Home Video Packaging & Exchange Ticket",
          ja: "パッケージ展開・映画鑑賞引換券"
        }
      },
      {
        layout: "triptych",
        aspect: "portrait",
        items: [
          {
            src: "assets/projects/digimon-kizuna/bd-package.jpg",
            caption: {
              zh: "香港版 Blu-ray 影碟包裝實物圖",
              en: "Hong Kong Blu-ray Package Product Shot",
              ja: "香港版 Blu-ray パッケージ"
            }
          },
          {
            src: "assets/projects/digimon-kizuna/dvd-package.jpg",
            caption: {
              zh: "香港版 DVD 影碟包裝實物圖",
              en: "Hong Kong DVD Package Product Shot",
              ja: "香港版 DVD パッケージ"
            }
          },
          {
            src: "assets/projects/digimon-kizuna/ticket-exchange.jpg",
            caption: {
              zh: "電影換票證排版設計",
              en: "Theatrical Exchange Ticket Design",
              ja: "映画鑑賞引換券デザイン"
            }
          }
        ]
      }
    ]
  },

  {
    id: "shin-masked-rider",
    category: "typography",
    year: "2023",
    tools: ["Ai"],
    cover: "assets/projects/shin-masked-rider/cover.jpg",
    title: {
      zh: "新・幪面超人 — 三語標題字體在地化",
      en: "Shin Masked Rider — Multilingual Typeface Localization",
      ja: "シン・仮面ライダー — 多言語ロゴローカライズ"
    },
    subtitle: {
      zh: "繁體中文（香港）・簡體中文（新加坡）・英文（馬來西亞）三語標誌",
      en: "Traditional Chinese (HK), Simplified Chinese (SG) & English (MY) Title Logos",
      ja: "香港（繁体字）・シンガポール（簡体字）・マレーシア（英語）3言語ロゴ"
    },
    scope: {
      zh: "三語標題字體重構（香港／新加坡／馬來西亞）、各區院線海報排版與在地化",
      en: "Three-language title typeface creation (TC / SC / EN) & regional theatrical poster localization",
      ja: "3言語タイトルロゴ制作（繁体字・簡体字・英語）および各地域版ポスター制作"
    },
    overview: {
      zh: "於公司項目中承襲日本原版標誌凌厲的斜切速度感、銳利收筆與紅黑視覺張力，參與製作香港繁體版《新・幪面超人》、新加坡簡體版《新・假面騎士》及馬來西亞英文版《SHIN-MASKED RIDER》三套標題字體，並應用於三地院線宣傳海報。",
      en: "Within a company theatrical project, adapted the razor-sharp diagonal momentum, serrated brushwork, and crimson tension of the Japanese original into three localized title logos—Traditional Chinese (Hong Kong), Simplified Chinese (Singapore), and English (Malaysia)—and applied them across regional theatrical posters.",
      ja: "社内案件として、日本版ロゴの鋭利な斜体フォルムとスピード感あふれる筆致をもとに、香港版（繁体字）・シンガポール版（簡体字）・マレーシア版（英語）の3種類のタイトルロゴ制作に参画し、各地域の劇場公開ポスターへ展開しました。"
    },
    gallery: [
      {
        type: "group",
        no: "01",
        title: {
          zh: "三語標題字體對照",
          en: "Multilingual Title Typeface System",
          ja: "多言語タイトルロゴ比較"
        }
      },
      {
        src: "assets/projects/shin-masked-rider/typeface-versions.jpg",
        caption: {
          zh: "日文原版與香港繁體、英文、簡體中文四版本字體總覽",
          en: "Four-Version Logo Comparison: Japanese, HK Traditional, English & Simplified Chinese",
          ja: "日本版・香港繁体字・英語・簡体字の4バージョン比較"
        }
      },
      {
        type: "group",
        no: "02",
        title: {
          zh: "港澳星馬院線主視覺海報",
          en: "Regional Theatrical Main Key Art (HK / SG / MY)",
          ja: "各地域版メイン劇場ポスター展開"
        },
        note: {
          zh: "同一主視覺分別適配繁體中文、簡體中文及英文標題與片尾演職員表",
          en: "Unified key art adapted across Traditional Chinese, Simplified Chinese & English billing blocks",
          ja: "同一キービジュアルに対し、3言語ロゴとクレジット組版を最適化"
        }
      },
      {
        layout: "triptych",
        aspect: "portrait",
        items: [
          {
            src: "assets/projects/shin-masked-rider/hk-poster.jpg",
            badge: { zh: "香港・繁中", en: "HK · TC", ja: "香港・繁体" },
            caption: {
              zh: "香港區正式院線主視覺海報",
              en: "Hong Kong Main Key Art (Traditional Chinese)",
              ja: "香港版メインポスター（繁体字）"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/sea-sc-poster.jpg",
            badge: { zh: "新加坡・簡中", en: "SG · SC", ja: "SG・簡体" },
            caption: {
              zh: "新加坡區主視覺海報（簡體中文）",
              en: "Singapore Regional Key Art (Simplified Chinese)",
              ja: "シンガポール版ポスター（簡体字）"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/sea-en-poster.jpg",
            badge: { zh: "東南亞・英文", en: "SEA · EN", ja: "東南アジア・英語" },
            caption: {
              zh: "馬來西亞及東南亞區英文主視覺海報",
              en: "Malaysia & SEA Regional Key Art (English)",
              ja: "マレーシア・東南アジア版ポスター（英語）"
            }
          }
        ]
      },
      {
        type: "group",
        no: "03",
        title: {
          zh: "香港及區域前導與 IMAX 海報",
          en: "Hong Kong & Regional Teaser / IMAX Posters",
          ja: "香港版・各地域ティザー＆IMAXポスター"
        }
      },
      {
        layout: "triptych",
        aspect: "portrait",
        items: [
          {
            src: "assets/projects/shin-masked-rider/hk-teaser-01.jpg",
            badge: { zh: "香港前導", en: "HK Teaser", ja: "香港ティザー" },
            caption: {
              zh: "香港區角色前導海報「信賴。」",
              en: "Hong Kong Character Teaser Poster — Trust",
              ja: "香港版キャラクターティザー「信賴。」"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/hk-teaser-02.jpg",
            badge: { zh: "香港前導", en: "HK Teaser", ja: "香港ティザー" },
            caption: {
              zh: "香港區角色前導海報「繼承。」",
              en: "Hong Kong Character Teaser Poster — Succeed",
              ja: "香港版キャラクターティザー「繼承。」"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/hk-teaser-03.jpg",
            badge: { zh: "香港前導", en: "HK Teaser", ja: "香港ティザー" },
            caption: {
              zh: "香港區角色前導海報「孤高。」",
              en: "Hong Kong Character Teaser Poster — Solitude",
              ja: "香港版キャラクターティザー「孤高。」"
            }
          }
        ]
      },
      {
        layout: "pair",
        aspect: "portrait",
        items: [
          {
            src: "assets/projects/shin-masked-rider/hk-teaser-bike.jpg",
            badge: { zh: "香港前導", en: "HK Teaser", ja: "香港ティザー" },
            caption: {
              zh: "香港區正式前導海報（旋風號立姿版）",
              en: "Hong Kong Theatrical Teaser Poster (Cyclone)",
              ja: "香港版ティザーポスター（サイクロン号）"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/hk-imax-poster.jpg",
            badge: { zh: "香港 IMAX", en: "HK IMAX", ja: "香港 IMAX" },
            caption: {
              zh: "香港區 IMAX 特別版海報",
              en: "Hong Kong IMAX Special Poster",
              ja: "香港版 IMAX ポスター"
            }
          }
        ]
      },
      {
        layout: "pair",
        aspect: "portrait",
        items: [
          {
            src: "assets/projects/shin-masked-rider/sea-sc-teaser.jpg",
            badge: { zh: "簡中前導", en: "SC Teaser", ja: "簡体ティザー" },
            caption: {
              zh: "區域角色前導海報（簡體中文「信賴」）",
              en: "Regional Character Teaser Poster (SC — Trust)",
              ja: "キャラクターティザー（簡体字）"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/sea-en-teaser.jpg",
            badge: { zh: "英文前導", en: "EN Teaser", ja: "英語ティザー" },
            caption: {
              zh: "區域角色前導海報（英文「SUCCEED」）",
              en: "Regional Character Teaser Poster (EN — Succeed)",
              ja: "キャラクターティザー（英語）"
            }
          }
        ]
      },
      {
        type: "group",
        no: "04",
        title: {
          zh: "香港限定入場特典實物",
          en: "Hong Kong Theatrical Novelty Items",
          ja: "香港版・入場者特典グッズ"
        }
      },
      {
        layout: "pair",
        aspect: "square",
        items: [
          {
            src: "assets/projects/shin-masked-rider/novelty-illus.jpg",
            caption: {
              zh: "第一週入場特典 — 角色色紙插畫卡實物圖",
              en: "1st-Week Novelty — Illustration Shikishi Card",
              ja: "1週目入場特典 — イラスト色紙カード"
            }
          },
          {
            src: "assets/projects/shin-masked-rider/novelty-imax.jpg",
            caption: {
              zh: "IMAX 場次限定 — A3 珍藏海報實物圖",
              en: "IMAX Screening Novelty — A3 Collector Poster",
              ja: "IMAX限定特典 — A3ポスター"
            }
          }
        ]
      }
    ]
  },

  {
    id: "ultraman-popup-2025",
    category: "popup",
    year: "2025",
    tools: ["Ai", "Ps", "Blender"],
    cover: "assets/projects/ultraman-popup-2025/mockup.jpg",
    title: {
      zh: "ULTRAMAN The Hero Premiere 2025 in Hong Kong",
      en: "ULTRAMAN The Hero Premiere 2025 — Pop-up Store & MD",
      ja: "ULTRAMAN The Hero Premiere 2025 — ポップアップ＆限定グッズ"
    },
    subtitle: {
      zh: "朗豪坊 L4 中庭快閃店空間規劃・3D 模擬圖與限定周邊",
      en: "Langham Place L4 Atrium Floor Plan, 3D Mockup & Limited Merchandise",
      ja: "ランガム・プレイス L4 アトリウム空間計画・3D設計・限定グッズ"
    },
    scope: {
      zh: "1:100 空間平面動線圖、3D 場地模擬圖、立體陳列與限定亞加力鎖匙扣／夾設計",
      en: "1:100 floor plan, 3D spatial mockup, exhibition zoning & limited acrylic keychain / clip design",
      ja: "1:100 平面動線図、3Dモックアップ、展示グラフィック、限定アクリルグッズ設計"
    },
    overview: {
      zh: "於公司項目中參與朗豪坊四樓通天廣場《ULTRAMAN The Hero Premiere 2025》快閃店的空間與視覺設計。依項目團隊轉達的場地條件與設計反饋，繪製 1:100 平面配置圖（涵蓋等身 FRP 雕像區、燈箱背板、卡牌試玩桌與貨架動線），並以 Blender 建立 3D 實景預覽圖及參與設計多款限定亞加力周邊。",
      en: "Contributed spatial and visual design for the ULTRAMAN The Hero Premiere 2025 pop-up store at Langham Place L4 Grand Atrium within a company project. Working from relayed venue constraints and design feedback, produced a 1:100 floor plan (FRP hero displays, lightboxes, card game zone, and retail shelving), a 3D Blender mockup, and acrylic keychains and clips.",
      ja: "社内案件として、香港ランガム・プレイス L4 グランドアトリウムで開催された『ULTRAMAN The Hero Premiere 2025』ポップアップストアの空間・ビジュアルデザインに参画。共有された会場条件・修正要件をもとに、1:100平面図、Blenderによる3Dモックアップ、限定アクリルキーホルダー＆クリップを制作しました。"
    },
    gallery: [
      {
        type: "group",
        no: "01",
        title: {
          zh: "場地 3D 實景合成與平面配置",
          en: "In-Situ 3D Spatial Visualization & 1:100 Floor Plan",
          ja: "実景合成3Dモックアップ・1:100平面計画"
        },
        note: {
          zh: "結合商場實景與 Blender 3D 模型預覽動線、立像比例及燈箱視角",
          en: "Blender 3D renders composited into Langham Place L4 Atrium alongside 1:100 zoning plan",
          ja: "会場写真へBlender 3Dモデルを合成し、動線と什器バランスを事前検証"
        }
      },
      {
        layout: "pair",
        aspect: "bleed",
        items: [
          {
            src: "assets/projects/ultraman-popup-2025/mockup-angle2.jpg",
            badge: { zh: "3D 場地合成", en: "3D In-Situ View", ja: "3D実景合成" },
            caption: {
              zh: "朗豪坊中庭 3D 合成視角（卡牌對戰區、貨架與收銀背板）",
              en: "3D In-Situ View — Card Game Zone, Merch Racks & Cashier Wall",
              ja: "3D実景モックアップ（カード試遊卓・売場動線側）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/mockup-front.jpg",
            badge: { zh: "3D 正面立視", en: "3D Front Stage", ja: "3D正面" },
            caption: {
              zh: "主入口超人六兄弟 FRP 雕像台與剪影天際線 3D 模擬",
              en: "Main Entrance 6-Brothers FRP Stage & Skyline Silhouette 3D Render",
              ja: "ウルトラ6兄弟FRP展示台・スカイライン造形3Dレンダリング"
            }
          }
        ]
      },
      {
        layout: "pair",
        aspect: "landscape",
        items: [
          {
            src: "assets/projects/ultraman-popup-2025/floorplan.jpg",
            badge: { zh: "1:100 平面圖", en: "1:100 Floor Plan", ja: "1:100 平面図" },
            caption: {
              zh: "朗豪坊 L4-K401 1:100 平面配置圖與什器尺寸清單",
              en: "Langham Place L4-K401 1:100 Floor Plan & Fixture Schedule",
              ja: "会場平面図（縮尺 1:100・什器寸法表付き）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/mockup-top.jpg",
            badge: { zh: "3D 俯視對照", en: "3D Top View", ja: "3D俯瞰図" },
            caption: {
              zh: "3D 俯視佈局圖（對照平面圖貨架間距與地貼視覺）",
              en: "3D Top-Down Layout Matching Floor Plan Aisles & Floor Graphics",
              ja: "平面図と連動する3D俯瞰レイアウト"
            }
          }
        ]
      },
      {
        type: "group",
        no: "02",
        title: {
          zh: "3D 提案對照現場落成實景",
          en: "3D Proposal vs. On-Site Realization @ Langham Place",
          ja: "3D提案と会場完成実景の対比"
        },
        note: {
          zh: "由 Blender 3D 空間模擬至朗豪坊 L4 通天廣場實景搭建落地呈現",
          en: "Side-by-side comparison from Blender 3D mockup to built installation at Langham Place L4",
          ja: "Blenderによる3D空間提案からランガム・プレイスL4実空間への実装記録"
        }
      },
      {
        layout: "pair",
        aspect: "bleed-43",
        items: [
          {
            src: "assets/projects/ultraman-popup-2025/mockup.jpg",
            badge: { zh: "3D 模擬提案", en: "3D Mockup", ja: "3D提案" },
            caption: {
              zh: "提案階段 — 朗豪坊中庭 3D 實景合成模擬圖",
              en: "Proposal Stage — Langham Place Atrium 3D In-Situ Mockup",
              ja: "提案段階 — アトリウム 3D実景合成モックアップ"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/onsite-stage.jpg",
            badge: { zh: "現場落成實景", en: "Built Reality", ja: "会場完成実景" },
            caption: {
              zh: "現場落成 — 超人六兄弟等身 FRP 雕像展台實拍",
              en: "Built Reality — 6-Brothers Life-Size FRP Hero Stage",
              ja: "会場実景 — ウルトラ6兄弟 等身大FRP展示台"
            }
          }
        ]
      },
      {
        src: "assets/projects/ultraman-popup-2025/onsite-display.jpg",
        aspect: "bleed-43",
        badge: { zh: "現場落成實景", en: "On-Site Photo", ja: "実景写真" },
        caption: {
          zh: "朗豪坊現場實景 — 主視覺大型背板與新生代英雄雕像陳列區",
          en: "On-Site Photo — Key Visual Backdrop & Hero Statue Display",
          ja: "会場実景 — メインビジュアル壁面・ヒーロー展示ゾーン"
        }
      },
      {
        type: "group",
        no: "03",
        title: {
          zh: "限定周邊實物圖",
          en: "Limited Merchandise — Studio Product Shots",
          ja: "限定グッズ — 商品カット"
        }
      },
      {
        layout: "triptych",
        aspect: "square",
        items: [
          {
            src: "assets/projects/ultraman-popup-2025/keychain.jpg",
            caption: {
              zh: "限定亞加力鎖匙扣 — Ultraman",
              en: "Acrylic Keychain — Ultraman",
              ja: "アクリルキーホルダー（ウルトラマン）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/keychain-tiga.jpg",
            caption: {
              zh: "限定亞加力鎖匙扣 — Ultraman Tiga",
              en: "Acrylic Keychain — Ultraman Tiga",
              ja: "アクリルキーホルダー（ティガ）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/clip.jpg",
            caption: {
              zh: "警示牌造型亞加力夾 — Alien Baltan",
              en: "Warning-Sign Acrylic Clip — Alien Baltan",
              ja: "標識風アクリルクリップ（バルタン星人）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/clip-pigmon.jpg",
            caption: {
              zh: "警示牌造型亞加力夾 — Pigmon",
              en: "Warning-Sign Acrylic Clip — Pigmon",
              ja: "標識風アクリルクリップ（ピグモン）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/bathmat.jpg",
            caption: {
              zh: "角色異形地墊 — Ultraman",
              en: "Die-Cut Bathmat — Ultraman",
              ja: "ダイカットバスマット（ウルトラマン）"
            }
          },
          {
            src: "assets/projects/ultraman-popup-2025/notebook.jpg",
            caption: {
              zh: "限定線圈筆記本 — A5 Notebook",
              en: "Limited Spiral A5 Notebook — Ultraman",
              ja: "限定A5リングノート（ウルトラマン）"
            }
          }
        ]
      }
    ]
  },

  {
    id: "crayon-shinchan-popup-2025",
    category: "popup",
    year: "2025",
    tools: ["Ai", "Ps", "Dn", "Blender"],
    cover: "assets/projects/crayon-shinchan-popup-2025/mockup.jpg",
    title: {
      zh: "蠟筆小新 2025 快閃店及限定周邊",
      en: "Crayon Shinchan 2025 — Pop-up Store & Limited MD",
      ja: "クレヨンしんちゃん 2025 — ポップアップ＆限定グッズ"
    },
    subtitle: {
      zh: "AIRSIDE 2/F 商舖快閃店動線規劃・3D 模擬圖與生活雜貨周邊",
      en: "AIRSIDE 2/F Shop L210 Spatial Layout, 3D Mockup & Lifestyle Merchandise",
      ja: "AIRSIDE 2F 店舗レイアウト・3D設計・限定雑貨グッズ"
    },
    scope: {
      zh: "商舖 1:100 平面動線圖、3D 場地模擬圖、立牌打卡區與透明收納袋／便攜餐具周邊",
      en: "1:100 shop floor plan, 3D mockup, photo-spot zoning & clear plastic pouch / portable tableware",
      ja: "店舗1:100平面図、3Dモックアップ、フォトスポット、クリアポーチ＆携帯カトラリー"
    },
    overview: {
      zh: "於公司項目中參與啟德 AIRSIDE 二樓 L210 舖位《蠟筆小新 2025》主題快閃店的空間與視覺設計。針對不規則商舖格局，繪製 1:100 平面配置圖與 3D 空間模擬圖，整理入口打卡立牌區、拍貼機、貨架陳列與收銀動線供製作團隊參考，並設計透明隨身袋與便攜餐具組等周邊。",
      en: "Contributed spatial and visual design for the Crayon Shinchan 2025 themed pop-up store at Shop L210, AIRSIDE, Hong Kong within a company project. Navigating an angled retail footprint, produced a 1:100 layout plan and 3D mockup balancing character standee photo zones, photo booths, display racks, and cashier flow, alongside clear pouch and portable tableware designs.",
      ja: "社内案件として、香港AIRSIDE 2F（Shop L210）の『クレヨンしんちゃん 2025』ポップアップストアの空間・ビジュアルデザインに参画。変則的な店舗形状に対し、フォトスポット・プリクラ機・陳列棚・レジ動線を整理した1:100平面図と3Dモックアップを作成し、クリアポーチや携帯用カトラリーのデザインも担当しました。"
    },
    gallery: [
      {
        type: "group",
        no: "01",
        title: {
          zh: "商舖 3D 空間模擬與 1:100 動線圖",
          en: "3D Spatial Mockup & 1:100 Retail Floor Plan",
          ja: "店舗3Dモックアップ・1:100動線計画"
        }
      },
      {
        layout: "pair",
        aspect: "bleed",
        items: [
          {
            src: "assets/projects/crayon-shinchan-popup-2025/mockup-interior-01.jpg",
            badge: { zh: "3D 店內視角", en: "3D Interior 01", ja: "3D店内 01" },
            caption: {
              zh: "店內收銀台、主題牆面視覺與貨架陳列模擬",
              en: "3D Interior — Cashier Counter, Wall Graphics & Shelving",
              ja: "店内3Dモックアップ（レジ・壁面グラフィック・什器）"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/mockup-interior-02.jpg",
            badge: { zh: "3D 吊飾與貨架", en: "3D Interior 02", ja: "3D店内 02" },
            caption: {
              zh: "俯瞰視角檢視天花彩旗吊飾、中島貨架與拍貼機動線",
              en: "Elevated Interior View — Ceiling Bunting, Island Racks & Photo Booth",
              ja: "俯瞰視点（天井フラッグ・陳列棚・フォトブース動線）"
            }
          }
        ]
      },
      {
        layout: "pair",
        aspect: "landscape",
        items: [
          {
            src: "assets/projects/crayon-shinchan-popup-2025/floorplan.jpg",
            badge: { zh: "1:100 平面圖", en: "1:100 Floor Plan", ja: "1:100 平面図" },
            caption: {
              zh: "Shop L210 @ 2/F AIRSIDE 1:100 平面配置圖與結構規格",
              en: "Shop L210 @ 2/F AIRSIDE Floor Plan (Scale 1:100)",
              ja: "AIRSIDE 2F 平面図（縮尺 1:100）"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/mockup-top.jpg",
            badge: { zh: "3D 俯視對照", en: "3D Top View", ja: "3D俯瞰図" },
            caption: {
              zh: "3D 俯視圖對照不規則商舖動線與外場打卡區",
              en: "3D Top-Down Render Corresponding to Angled Shop Footprint",
              ja: "変則店舗形状に対応する3D俯瞰モックアップ"
            }
          }
        ]
      },
      {
        type: "group",
        no: "02",
        title: {
          zh: "3D 提案對照現場落成實景",
          en: "3D Proposal vs. On-Site Realization @ AIRSIDE",
          ja: "3D提案と会場完成実景の対比"
        },
        note: {
          zh: "啟德 AIRSIDE 2/F 商舖外場立體燈箱與角色立牌打卡區：3D 模擬對照實景搭建",
          en: "Side-by-side comparison from 3D mockup to built entrance lightbox & standee photo zone at AIRSIDE 2/F",
          ja: "AIRSIDE 2F 店舗エントランス・フォトスポットの3D提案と実景比較"
        }
      },
      {
        layout: "pair",
        aspect: "bleed-43",
        items: [
          {
            src: "assets/projects/crayon-shinchan-popup-2025/mockup.jpg",
            badge: { zh: "3D 模擬提案", en: "3D Mockup", ja: "3D提案" },
            caption: {
              zh: "提案階段 — 入口打卡立牌與外場燈箱 3D 模擬圖",
              en: "Proposal Stage — Entrance Standee & Lightbox 3D Mockup",
              ja: "提案段階 — エントランス＆スタンディ 3Dモックアップ"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/onsite-entrance.jpg",
            badge: { zh: "現場落成實景", en: "Built Reality", ja: "会場完成実景" },
            caption: {
              zh: "現場落成 — 入口發光主題燈箱與店內陳列區實拍",
              en: "Built Reality — Illuminated Entrance Lightbox & Storefront",
              ja: "会場実景 — エントランス電飾サイン＆店舗全景"
            }
          }
        ]
      },
      {
        src: "assets/projects/crayon-shinchan-popup-2025/onsite-photospot.jpg",
        aspect: "bleed-43",
        badge: { zh: "現場落成實景", en: "On-Site Photo", ja: "実景写真" },
        caption: {
          zh: "AIRSIDE 現場實景 — 主題宮殿背板與春日部防衛隊立牌打卡區",
          en: "On-Site Photo — Palace Backdrop & Character Standee Photo Spot",
          ja: "会場実景 — 宮殿背景パネル＆キャラクタースタンディ"
        }
      },
      {
        type: "group",
        no: "03",
        title: {
          zh: "限定周邊實物圖",
          en: "Limited Merchandise — Studio Product Shots",
          ja: "限定グッズ — 商品カット"
        }
      },
      {
        layout: "triptych",
        aspect: "square",
        items: [
          {
            src: "assets/projects/crayon-shinchan-popup-2025/pouch.jpg",
            caption: {
              zh: "透明 PVC 隨身收納袋 — 蠟筆小新",
              en: "Clear Plastic Pouch — Shinchan",
              ja: "クリアポーチ（しんちゃん）"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/pouch-bo.jpg",
            caption: {
              zh: "透明 PVC 隨身收納袋 — 阿呆",
              en: "Clear Plastic Pouch — Bo-chan",
              ja: "クリアポーチ（ボーちゃん）"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/tableware.jpg",
            caption: {
              zh: "角色造型便攜餐具套裝 — 蠟筆小新",
              en: "Portable Tableware Set — Shinchan",
              ja: "携帯カトラリーセット（しんちゃん）"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/tableware-bo.jpg",
            caption: {
              zh: "角色造型便攜餐具套裝 — 阿呆",
              en: "Portable Tableware Set — Bo-chan",
              ja: "携帯カトラリーセット（ボーちゃん）"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/plate.jpg",
            caption: {
              zh: "限定不鏽鋼餐碟 — Stainless Steel Plate",
              en: "Stainless Steel Food Plate",
              ja: "限定ステンレスプレート"
            }
          },
          {
            src: "assets/projects/crayon-shinchan-popup-2025/keychain.jpg",
            caption: {
              zh: "限定亞加力鎖匙扣 — 蠟筆小新",
              en: "Acrylic Keychain — Shinchan",
              ja: "アクリルキーホルダー（しんちゃん）"
            }
          }
        ]
      }
    ]
  },

  {
    id: "milky-subway-popup",
    category: "popup",
    year: "2026",
    tools: ["Ai", "Ps", "Dn", "Blender"],
    cover: "assets/projects/milky-subway-popup/mockup.jpg",
    title: {
      zh: "銀河特急 Milky Subway 劇場版快閃店",
      en: "Milky Subway: The Galactic Limited Express — Pop-up Store",
      ja: "銀河特急 ミルキー☆サブウェイ — ポップアップ＆限定グッズ"
    },
    subtitle: {
      zh: "大面積場地平面動線・3D 空間視覺與模型板件／黑膠唱片造型周邊",
      en: "Large-Scale Pop-up Floor Plan, 3D Mockup & Model-Kit / Vinyl Merchandise",
      ja: "大型会場レイアウト・3D空間設計・プラモ風キーホルダー＆レコード型コースター"
    },
    scope: {
      zh: "1:100 場地平面圖、3D 空間預覽、角色立牌打卡牆與模型框鎖匙扣／黑膠唱片杯墊設計",
      en: "1:100 floor plan, 3D spatial preview, character standee wall & model-kit keychain / vinyl coaster",
      ja: "1:100平面図、3Dモックアップ、キャラクターパネル壁面、プラモ風キーホルダー・コースター"
    },
    overview: {
      zh: "於公司項目中參與《Milky Subway The Galactic Limited Express - The Movie》快閃店的空間視覺設計與周邊設計。依日方素材與場地結構尺寸，繪製 1:100 動線圖及暗調霓虹氛圍 3D 模擬圖；周邊部分呼應作品復古科幻風格，設計模型板件造型鎖匙扣與黑膠唱片造型杯墊。",
      en: "Contributed pop-up store spatial design and merchandise visuals for Milky Subway: The Galactic Limited Express - The Movie within a company project. Produced a 1:100 layout plan and moody 3D spatial mockup around venue column constraints, complemented by retro sci-fi model-runner style acrylic keychains and vinyl-record coasters.",
      ja: "社内案件として、劇場版『銀河特急 ミルキー☆サブウェイ』ポップアップストアの空間デザインとグッズデザインに参画。柱周りの会場制約を踏まえた1:100平面図と作品世界観に合わせた3Dモックアップを制作し、プラモデルランナー風キーホルダーやアナログレコード型コースターをデザインしました。"
    },
    gallery: [
      {
        src: "assets/projects/milky-subway-popup/mockup.jpg",
        caption: {
          zh: "快閃店 3D 空間模擬圖（角色等身立牌與主視覺牆面）",
          en: "3D Pop-up Store Mockup",
          ja: "ポップアップストア 3D モックアップ"
        }
      },
      {
        src: "assets/projects/milky-subway-popup/floorplan.jpg",
        caption: {
          zh: "場地 1:100 平面動線與尺寸標註圖",
          en: "Venue Floor Plan (Scale 1:100)",
          ja: "会場平面図（縮尺 1:100）"
        }
      },
      {
        src: "assets/projects/milky-subway-popup/keychain.jpg",
        caption: {
          zh: "限定周邊 — 模型板件造型亞加力鎖匙扣",
          en: "Limited Merchandise — Model Package Style Keychain",
          ja: "限定グッズ — プラモデル風キーホルダー"
        }
      },
      {
        src: "assets/projects/milky-subway-popup/coaster.jpg",
        caption: {
          zh: "限定周邊 — 黑膠唱片造型杯墊",
          en: "Limited Merchandise — Vinyl Records Style Coaster",
          ja: "限定グッズ — レコード型コースター"
        }
      }
    ]
  },

  {
    id: "evangelion-video-package",
    category: "packaging",
    year: "2024",
    tools: ["Ai", "Ps", "Id", "Blender"],
    cover: "assets/projects/evangelion-video-package/4kuhd-set.jpg",
    title: {
      zh: "EVANGELION: 3.0+1.11 限量版影碟包裝與特典",
      en: "EVANGELION: 3.0+1.11 — Limited Video Package & Novelty",
      ja: "シン・エヴァンゲリオン劇場版 3.0+1.11 — 限定パッケージ＆特典"
    },
    subtitle: {
      zh: "4K UHD + Blu-ray 收藏盒裝・畫冊排版・亞加力立牌特典與打樣跟進",
      en: "4K UHD + Blu-ray Collector Box Sets, Booklet, Acrylic Panel & Sampling Follow-up",
      ja: "4K UHD+BD限定ボックス・ブックレット・アクリルパネル特典・試作確認フォロー"
    },
    scope: {
      zh: "4K UHD + Blu-ray 及 Blu-ray 限量包裝設計、特典畫冊排版、亞加力相框、3D 渲染及供應商打樣跟進",
      en: "4K UHD + Blu-ray / Blu-ray box sets, booklet editorial layout, acrylic frame novelty, 3D renders & vendor sampling follow-up",
      ja: "4K UHD+BD／BD限定版パッケージ、ブックレット編集組版、アクリルスタンド特典、3Dレンダリング・試作確認フォロー"
    },
    overview: {
      zh: "於公司項目中，依據日本提供之視覺素材，參與《新・福音戰士劇場版：終（3.0+1.11）》香港限定版 4K UHD + Blu-ray 與 Blu-ray 雙版本收藏套裝的設計與打樣跟進。以極簡純白浮雕外盒配搭折頁碟托與深色劇照小冊子，並設計亞加力相框配角色寫真卡特典，協助紙材挑選、報價與樣辦核對。",
      en: "Within a company project, contributed to packaging design and sampling follow-up for the Hong Kong limited-edition 4K UHD + Blu-ray and Blu-ray box sets of EVANGELION: 3.0+1.11 based on provided Japanese visual assets. Paired a minimalist embossed white slipcase and fold-out disc tray with an editorial booklet and acrylic bromide frame, supporting 3D visualization, material specs, quotations, and physical sample checks.",
      ja: "社内案件として、提供された日本版ビジュアル素材をもとに『シン・エヴァンゲリオン劇場版 3.0+1.11』香港限定版（4K UHD+BD／BD）のパッケージデザインと試作確認フォローに参画。ミニマルな白のエンボス仕様ケース、見開きデジパック、ブックレット組版、ブロマイド付きアクリルパネル特典を手掛け、3Dレンダリングや紙質・見積・サンプル確認にも対応しました。"
    },
    gallery: [
      {
        src: "assets/projects/evangelion-video-package/4kuhd-set.jpg",
        caption: {
          zh: "限量版 4K UHD + Blu-ray 套裝全貌（三碟折頁盒、小冊子、劇照卡與亞加力立牌）",
          en: "Limited 4K UHD + Blu-ray Edition Set",
          ja: "限定版 4K UHD + Blu-ray セット全体"
        }
      },
      {
        src: "assets/projects/evangelion-video-package/bluray-set.jpg",
        caption: {
          zh: "限量版 Blu-ray 雙碟套裝與收藏卡組",
          en: "Limited Blu-ray Edition Set",
          ja: "限定版 Blu-ray セット"
        }
      },
      {
        src: "assets/projects/evangelion-video-package/acrylic-panel.jpg",
        caption: {
          zh: "限定特典 — 可替換式亞加力立牌連角色寫真卡組",
          en: "Video Novelty — Acrylic Panel with Collectible Bromide Cards",
          ja: "映像特典 — アクリルパネル＆ブロマイドセット"
        }
      },
      {
        src: "assets/projects/evangelion-video-package/booklet-3d.jpg",
        caption: {
          zh: "收藏外盒與內附設定小冊子 3D 實物模擬",
          en: "Slipcase & Editorial Booklet 3D Render",
          ja: "特製ケース＆ブックレット 3D レンダリング"
        }
      },
      {
        src: "assets/projects/evangelion-video-package/booklet-spread.jpg",
        caption: {
          zh: "內附小冊子（Rebuild of EVANGELION: 3.0+1.11）繁體中文版面編排",
          en: "Booklet Interior Spread Layout (Traditional Chinese)",
          ja: "ブックレット中面レイアウト（繁体字版）"
        }
      }
    ]
  },

  {
    id: "spy-x-family-packaging",
    category: "packaging",
    year: "2024",
    tools: ["Ai", "Ps", "Dn"],
    cover: "assets/projects/spy-x-family-packaging/food-packaging-set1.jpg",
    title: {
      zh: "劇場版 SPY×FAMILY CODE: White — 戲院餐飲包裝",
      en: "SPY×FAMILY CODE: White — Cinema Food Packaging",
      ja: "劇場版 SPY×FAMILY CODE: White — 劇場フードパッケージ"
    },
    subtitle: {
      zh: "飲品紙杯・熱狗盒・紙爆谷盒・膠杯及金屬爆谷桶刀模與 3D 模擬",
      en: "Paper Cups, Hot Dog Box, Popcorn Boxes, Plastic Cup & Metal Bucket",
      ja: "紙コップ・ホットドッグ箱・ポップコーン箱・プラカップ・メタルバケツ"
    },
    scope: {
      zh: "全套五款戲院聯乘餐飲包裝平面設計、展開刀模製作及 Adobe Dimension 3D 效果模擬",
      en: "Five cinema F&B packaging items, production die-lines & Adobe Dimension 3D mockups",
      ja: "劇場コラボ飲食パッケージ5種のグラフィック・展開図・Dimension 3Dモックアップ"
    },
    overview: {
      zh: "於公司項目中參與《劇場版 SPY×FAMILY CODE: White》香港上映宣傳之戲院餐飲聯乘包裝設計，包括軟飲紙杯、熱狗盒、紙爆谷盒、塑膠隨行杯及「BABY!」金屬爆谷桶。精準對應各式弧面與折盒刀模（Die-line）防止圖案變形，並以 Adobe Dimension 製作立體模擬圖供團隊送審與印前確認。",
      en: "Within a company project, contributed theatrical F&B promotional packaging designs for SPY×FAMILY CODE: White, spanning paper drink cups, hot dog boxes, paper popcorn boxes, reusable plastic cups, and collectible metal popcorn buckets. Prepared warp-compensated curved die-lines and Adobe Dimension 3D mockups for internal submission and pre-press review.",
      ja: "社内案件として、『劇場版 SPY×FAMILY CODE: White』香港公開プロモーション用の劇場飲食パッケージ一式（紙コップ、ホットドッグ箱、ポップコーン箱、プラカップ、メタルポップコーンバケツ）のデザインに参画。曲面補正を施した展開図とAdobe Dimensionによる社内確認・入稿確認用3Dモックアップを制作しました。"
    },
    gallery: [
      {
        src: "assets/projects/spy-x-family-packaging/food-packaging-set1.jpg",
        caption: {
          zh: "戲院餐飲套裝（一）— 飲品紙杯、熱狗盒及紙爆谷盒 3D 模擬",
          en: "Cinema Packaging Set 1 — Paper Cup, Hot Dog Box & Popcorn Box",
          ja: "劇場パッケージセット① — 紙コップ・ホットドッグ箱・ポップコーン箱"
        }
      },
      {
        src: "assets/projects/spy-x-family-packaging/dielines-set1.jpg",
        caption: {
          zh: "紙杯、熱狗盒（HDB-7）及爆谷盒印刷刀模展開圖",
          en: "Production Die-lines — Soft Drink Cup, Hot Dog Box & Popcorn Box",
          ja: "印刷展開図 — 紙コップ・ホットドッグ箱・ポップコーン箱"
        }
      },
      {
        src: "assets/projects/spy-x-family-packaging/food-packaging-set2.jpg",
        caption: {
          zh: "戲院餐飲套裝（二）— 金屬爆谷桶與軟飲膠杯 3D 模擬",
          en: "Cinema Packaging Set 2 — Metal Popcorn Bucket & Plastic Cup",
          ja: "劇場パッケージセット② — メタルポップコーンバケツ＆プラカップ"
        }
      },
      {
        src: "assets/projects/spy-x-family-packaging/dielines-set2.jpg",
        caption: {
          zh: "軟飲膠杯與金屬爆谷桶展開刀模圖",
          en: "Production Die-lines — Plastic Cup & Metal Popcorn Bucket",
          ja: "印刷展開図 — プラカップ＆メタルポップコーンバケツ"
        }
      }
    ]
  },

  {
    id: "shin-ultraman-merch",
    category: "merchandise",
    year: "2022",
    tools: ["Ai", "Ps", "Lr"],
    cover: "assets/projects/shin-ultraman-merch/cover.jpg",
    title: {
      zh: "新・超人（Shin Ultraman）Beta Capsule 限定周邊",
      en: "Shin Ultraman — Beta Capsule Merchandise Design",
      ja: "シン・ウルトラマン — ベータカプセル 限定グッズデザイン"
    },
    subtitle: {
      zh: "變身器造型縮骨遮與原子筆商品外觀・包裝及 SNS 宣傳攝影視覺",
      en: "Beta Capsule Folding Umbrella & Ballpoint Pen Product Design, Packaging & SNS Visuals",
      ja: "変身アイテム着想の折りたたみ傘・ボールペン商品設計・SNSビジュアル"
    },
    scope: {
      zh: "商品概念與結構外觀設計、傘套／筆身包裝設計、產品實拍修圖及 SNS 宣傳海報",
      en: "Product concept & appearance specs, packaging design, product photography retouching & SNS visuals",
      ja: "商品デザイン・仕様書作成、パッケージデザイン、商品撮影レタッチ、SNS販促ビジュアル"
    },
    overview: {
      zh: "於公司項目中參與《新・超人》「Beta Capsule」主題兩款周邊的視覺與包裝設計：附變身器造型傘套的紅白胸紋縮骨遮，以及還原按鈕細節的金屬質感原子筆。涵蓋外觀規格圖、包裝盒設計，以及實物攝影修圖與社群宣傳視覺製作。",
      en: "Within a company project, contributed product appearance, packaging, and launch visuals for two Shin Ultraman Beta Capsule items—a red-and-silver chest-pattern folding umbrella in a Beta Capsule sleeve, and a sculpted metallic ballpoint pen. Delivered product specification sheets, retail packaging, product photography retouching, and social media visuals.",
      ja: "社内案件として、『シン・ウルトラマン』の変身アイテム「ベータカプセル」をモチーフにしたグッズ2種（折りたたみ傘・ボールペン）のデザインに参画。商品仕様書・パッケージ制作から実物撮影レタッチ、SNSプロモーションビジュアル制作まで担当しました。"
    },
    gallery: [
      {
        src: "assets/projects/shin-ultraman-merch/sns-umbrella.jpg",
        caption: {
          zh: "SNS 宣傳視覺 — Beta Capsule 造型縮骨遮",
          en: "SNS Promotion Visual — Beta Capsule Umbrella",
          ja: "SNSプロモーションビジュアル — ベータカプセル傘"
        }
      },
      {
        src: "assets/projects/shin-ultraman-merch/sns-pen.jpg",
        caption: {
          zh: "SNS 宣傳視覺 — Beta Capsule 造型原子筆",
          en: "SNS Promotion Visual — Beta Capsule Ballpoint Pen",
          ja: "SNSプロモーションビジュアル — ベータカプセルボールペン"
        }
      },
      {
        src: "assets/projects/shin-ultraman-merch/umbrella-spec.jpg",
        caption: {
          zh: "縮骨遮傘面與變身器傘套設計規格圖",
          en: "Umbrella Canopy & Beta Capsule Sleeve Design Spec",
          ja: "傘面パターンおよび傘袋デザイン仕様書"
        }
      },
      {
        src: "assets/projects/shin-ultraman-merch/pen-spec.jpg",
        caption: {
          zh: "原子筆本體細節與零售包裝盒設計圖",
          en: "Ballpoint Pen & Retail Package Design Spec",
          ja: "ボールペン本体およびパッケージ仕様書"
        }
      }
    ]
  },

  {
    id: "suzume-merch",
    category: "merchandise",
    year: "2023",
    tools: ["Ai", "Ps", "Dn"],
    cover: "assets/projects/suzume-merch/lenticular-pkg.jpg",
    title: {
      zh: "鈴芽之旅（Suzume）預售套票限定周邊",
      en: "Suzume — Pre-sell Ticket Packages & Collectibles",
      ja: "すずめの戸締まり — 前売券限定パッケージ＆特典"
    },
    subtitle: {
      zh: "閃卡套裝（Set A）與透明幻燈片套裝（Set B）概念與結構包裝",
      en: "Lenticular Card Set A & Clear Slides Set B Packaging Design",
      ja: "レンチキュラーカード仕様（Set A）・クリアスライド仕様（Set B）"
    },
    scope: {
      zh: "兩款預售套票概念發想、信封式燙銀包裝結構、雙面變換閃卡及透明膠片幻燈片設計",
      en: "Pre-sell ticket concept, envelope packaging structure, dual-scene lenticular card & clear slides",
      ja: "前売券パッケージ設計、封筒型台紙設計、レンチキュラーカード・クリアスライド制作"
    },
    overview: {
      zh: "以獨立設計師身分參與動畫電影《鈴芽之旅》香港上映兩款預售套票之包裝與周邊設計。呼應電影中「遺忘與時間流逝」的情感主題，Set A 以轉動角度即可切換門扉前後場景的雙面閃卡呈現記憶交錯；Set B 則透過可舉向陽光與風景重疊的透明幻燈片，讓影迷在日常光影裡重現電影畫面。",
      en: "Contributed as an independent freelance designer to two collector pre-sell ticket packages for Makoto Shinkai's Suzume in Hong Kong. Echoing the film's themes of memory, forgetting, and the passage of time, Set A pairs a sky-blue envelope folder with a dual-image lenticular card shifting between scenes, while Set B features clear transparent slides designed to be held up against real-world light and scenery.",
      ja: "フリーランスデザイナーとして、新海誠監督『すずめの戸締まり』香港公開向け前売券限定セット2種のデザインに参画。「忘却と時の流れ」というテーマを形にするため、Set Aでは角度で場面が切り替わるレンチキュラーカード、Set Bでは実際の風景や光にかざして楽しむクリアスライドのパッケージを設計しました。"
    },
    gallery: [
      {
        src: "assets/projects/suzume-merch/lenticular-pkg.jpg",
        caption: {
          zh: "預售套票 Set A — 閃卡（Lenticular Card）信封套裝與燙印細節",
          en: "Pre-sell Ticket Package Set A — Lenticular Card Edition",
          ja: "前売券セット A — レンチキュラーカード仕様"
        }
      },
      {
        src: "assets/projects/suzume-merch/lenticular-cards.jpg",
        caption: {
          zh: "雙面光柵閃卡效果對照（Side A / Side B 場景切換）",
          en: "Lenticular Card Effect — Side A / Side B Scene Transition",
          ja: "レンチキュラーカード視覚効果（Side A / Side B）"
        }
      },
      {
        src: "assets/projects/suzume-merch/slides-pkg.jpg",
        caption: {
          zh: "預售套票 Set B — 透明幻燈片（Clear Slides）純白套裝",
          en: "Pre-sell Ticket Package Set B — Clear Slides Edition",
          ja: "前売券セット B — クリアスライド仕様"
        }
      },
      {
        src: "assets/projects/suzume-merch/clear-slide-photo.jpg",
        caption: {
          zh: "透明幻燈片實物透光拍攝效果",
          en: "Clear Slide Physical Sample Against Natural Light",
          ja: "クリアスライド実物サンプル（自然光での透過イメージ）"
        }
      }
    ]
  },

  {
    id: "fb-taste-of-japan",
    category: "fb",
    year: "2017",
    tools: ["Ai", "Ps"],
    cover: "assets/projects/fb-taste-of-japan/cover.jpg",
    title: {
      zh: "板長壽司・上膳食堂・串燒雪村 — 餐飲宣傳與餐牌設計",
      en: "Taste of Japan Group — F&B Campaigns & Menu Design",
      ja: "板長寿司・上膳食堂・串焼雪村 — 飲食販促＆メニューデザイン"
    },
    subtitle: {
      zh: "聖誕外賣跨媒體推廣（App／雜誌／傳單／FB）及多品牌季節餐牌",
      en: "Christmas Multi-Channel Promotion & Seasonal / Sake Print Menus",
      ja: "クリスマス販促キャンペーンおよび季節・日本酒メニュー制作"
    },
    scope: {
      zh: "食品攝影與修圖、App 彈窗、TVB 雜誌廣告、傳單、Facebook 橫幅及日式直排酒單與季節餐牌",
      en: "Food photography retouching, APP POP visual, magazine ad, flyer, FB banner & seasonal/sake menus",
      ja: "料理撮影・レタッチ、アプリPOP、雑誌広告、チラシ、FBバナー、季節メニュー・日本酒リスト"
    },
    overview: {
      zh: "任職 Taste of Japan Group 期間，為旗下板長壽司（Itacho Sushi）、上膳食堂（Agezen Shokudo）及串燒雪村（Kushiyaki Sesson）製作多款節慶推廣及日常餐飲印刷品。從聖誕外賣派對系列的食品拍攝、修圖到跨平台廣告延展，以至龍蝦二人前、秋季和食及直排日本酒單，兼顧食慾視覺呈現與清晰價格資訊層級。",
      en: "Created seasonal promotional campaigns and print menus across Taste of Japan Group's restaurant brands—Itacho Sushi, Agezen Shokudo, and Kushiyaki Sesson. Handled food photography, image retouching, multi-channel Christmas delivery ads (APP POP, TVB magazine, flyer, Facebook banner), and print menu layouts ranging from seasonal lobster dinner sets to vertical Japanese sake lists.",
      ja: "Taste of Japan Group 在籍時に、板長寿司・上膳食堂・串焼雪村の販促物およびメニューを制作。クリスマス限定テイクアウト企画の料理撮影・レタッチからアプリPOP・雑誌広告・チラシ・Facebookバナーへの展開、さらに季節御膳や縦書き日本酒メニューまで幅広く担当しました。"
    },
    gallery: [
      {
        src: "assets/projects/fb-taste-of-japan/itacho-christmas-hero.jpg",
        caption: {
          zh: "板長壽司聖誕外賣派對 — APP 彈窗主視覺",
          en: "Itacho Sushi Christmas Promotion — APP Promotion POP Visual",
          ja: "板長寿司クリスマス企画 — アプリPOPメインビジュアル"
        }
      },
      {
        src: "assets/projects/fb-taste-of-japan/itacho-campaign.jpg",
        caption: {
          zh: "跨媒體延展 — TVB 雜誌廣告、傳單與 Facebook 宣傳橫幅",
          en: "Campaign Rollout — TVB Magazine Ad, Flyer & Facebook Banner",
          ja: "メディア展開 — 雑誌広告・チラシ・Facebookバナー"
        }
      },
      {
        src: "assets/projects/fb-taste-of-japan/agezen-lobster-menu.jpg",
        caption: {
          zh: "上膳食堂 — 龍蝦二人前季節晚餐餐牌",
          en: "Agezen Shokudo — Lobster Set Dinner Menu",
          ja: "上膳食堂 — ロブスター二人前ディナーメニュー"
        }
      },
      {
        src: "assets/projects/fb-taste-of-japan/seasonal-sake-menus.jpg",
        caption: {
          zh: "板長壽司／上膳食堂季節餐牌與串燒雪村日式直排酒單",
          en: "Seasonal Set Dinner Menus & Kushiyaki Sesson Vertical Sake Menu",
          ja: "季節セットメニューおよび串焼雪村・縦書き日本酒メニュー"
        }
      }
    ]
  }
];
