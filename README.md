# Cafe Shares

日本全国のカフェを検索できる Web アプリです。店舗データは現在ホットペッパーグルメ Web サービス API から取得しています。

## 構成

- Next.js 16（Pages Router）/ React 19 / TypeScript 5 / Node.js 24
- Tailwind CSS 4 / daisyUI 5
- ホスティング: Vercel（旧 AWS Amplify Hosting から移行）
- パッケージマネージャ: npm（`package-lock.json`）

### 店舗データの取得層

UI コンポーネントはデータ提供元のレスポンス形式に依存せず、自前の店舗型（`src/lib/cafes/types.ts` の `Cafe`）だけを使います。
提供元固有の処理はサーバー側の provider（現在は `src/lib/cafes/hotpepper.ts`）に閉じており、提供元を差し替える場合は同じ型を返す provider を実装して `src/lib/cafes/index.ts` の再エクスポートを切り替えます。

### 認証・投稿機能について

認証・投稿・画像アップロード機能は初回リリースでは停止しています（`/auth/*` と `/posts` は停止中ページ、`/api/posts` は 410）。
バックエンドの AppSync / Cognito ユーザープール / 画像用 S3 バケットとデータは削除せず保持しており、`amplify/` ディレクトリもバックエンド定義の記録として残しています。再開する場合は、Amplify JS の現行版（Next.js 16 未対応のため要確認）か、AppSync / Cognito を直接叩く実装を検討してください。

## 環境変数

`.env.example` を参照してください。

| 変数 | 用途 | 公開範囲 |
| --- | --- | --- |
| `API_KEY` | ホットペッパーグルメAPIキー | サーバー専用。`NEXT_PUBLIC_` を付けない |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps 表示 | ブラウザに公開される。GCP 側で HTTP リファラー制限（`cafe-shares.com` 等）を必ずかける |
| `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` | Google Analytics 測定ID（任意） | ブラウザに公開される |

## 開発

```bash
npm install
npm run dev
```

検証:

```bash
npm run build
npm run type-check
npm test
npm run lint
```

## デザイン

ブランド色（セージグリーン `#81B29A`、クリーム `#F4F1DE`、テラコッタ `#E07A5F`）を維持し、色は `src/styles/globals.css` のトークンで管理しています。文字・ボタンには濃いグリーン `#2F5D46`（白文字とのコントラスト比 7.57:1）を使います。ダークモードは class 方式で、トークンの切り替えで再定義しています。

APIキーが無い環境で画面を確認する場合は `CAFE_DATA_PROVIDER=mock` を設定すると、サンプル店舗データで表示できます（本番では設定しないでください）。

## デプロイ

Vercel にリポジトリを接続し、上記の環境変数を設定してください。ドメイン（cafe-shares.com）の向き先変更は別途行います。
