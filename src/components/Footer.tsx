import Link from "next/link";
import SisterSites from "./SisterSites";
import { TOTAL_GUIDE_COUNT } from "@/app/guides/page";

const CATEGORIES = [
  { label: "スキンケア", tag: "スキンケア" },
  { label: "メイクアップ", tag: "メイクアップ" },
  { label: "ヘアケア", tag: "ヘアケア" },
  { label: "ネイル", tag: "ネイル" },
  { label: "インナービューティー", tag: "インナービューティー" },
  { label: "美容テック", tag: "美容テック" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 mt-16 pb-20 md:pb-0">
      {/* pb-20(スマホのみ)は画面下部に固定表示されるMobileStickyCTA(高さ約56px+セーフエリア)と
          著作権表示が重ならないようにするための余白。PCではCTAバーが出ないため不要(md:pb-0)。 */}
      <div className="max-w-5xl mx-auto px-4 pt-10 pb-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mb-8">
          {/* ブランド */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold bg-pink-500 text-white px-2 py-0.5 rounded">Beauty</span>
              <span className="text-white font-semibold">Tech Japan</span>
            </div>
            <p className="text-xs leading-relaxed text-gray-300">
              海外の最新美容トレンド・コスメ・スキンケア情報をAIが日本語でお届けするメディアです。
            </p>
            <div className="flex items-center gap-3 mt-4">
              <Link
                href="/rss"
                className="flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1z" />
                </svg>
                RSS購読
              </Link>
            </div>
          </div>

          {/* カテゴリ */}
          <div>
            <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wide">カテゴリ</h3>
            <ul className="space-y-2">
              {CATEGORIES.map(({ label, tag }) => (
                <li key={tag}>
                  <Link
                    href={`/tags/${encodeURIComponent(tag)}`}
                    className="text-xs hover:text-pink-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* サービス */}
          <div>
            <h3 className="text-xs font-semibold text-white mb-3 uppercase tracking-wide">サービス</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-xs hover:text-pink-400 transition-colors">記事一覧</Link>
              </li>
              <li>
                <Link href="/guides" className="text-xs hover:text-pink-400 transition-colors font-bold text-white">📚 ガイド一覧を見る（全{TOTAL_GUIDE_COUNT}件）</Link>
              </li>
              <li>
                <Link href="/skincare-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-pink-400">スキンケア完全ガイド</Link>
              </li>
              <li>
                <Link href="/k-beauty-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-pink-300">K-Beautyガイド</Link>
              </li>
              <li>
                <Link href="/cosme-ranking" className="text-xs hover:text-pink-400 transition-colors font-semibold text-yellow-400">プチプラコスメランキング</Link>
              </li>
              <li>
                <Link href="/haircare-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-amber-400">ヘアケア完全ガイド</Link>
              </li>
              <li>
                <Link href="/perfume-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-pink-300">香水おすすめランキング</Link>
              </li>
              <li>
                <Link href="/nail-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-purple-300">セルフネイルガイド</Link>
              </li>
              <li>
                <Link href="/makeup-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-rose-300">メイクアップ初心者ガイド</Link>
              </li>
              <li>
                <Link href="/diet-beauty-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-green-300">美容ダイエットガイド</Link>
              </li>
              <li>
                <Link href="/mens-beauty-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-blue-300">メンズ美容ガイド</Link>
              </li>
              <li>
                <Link href="/bodycare-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-teal-300">ボディケアガイド</Link>
              </li>
              <li>
                <Link href="/eye-makeup-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-rose-300">アイメイクガイド</Link>
              </li>
              <li>
                <Link href="/lip-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-pink-300">リップメイクガイド</Link>
              </li>
              <li>
                <Link href="/sunscreen-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-yellow-300">日焼け止め選びガイド</Link>
              </li>
              <li>
              <Link href="/foundation-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-rose-400">ファンデーション選びガイド</Link>
              </li>
              <li>
                <Link href="/anti-aging-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-amber-400">エイジングケアガイド</Link>
              </li>
              <li>
                <Link href="/serum-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-orange-400">美容液の選び方ガイド</Link>
              </li>
              <li>
                <Link href="/pore-care-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-rose-300">毛穴ケアガイド</Link>
              </li>
              <li>
                <Link href="/skin-type-diagnosis" className="text-xs hover:text-pink-400 transition-colors font-semibold text-pink-400">肌タイプ診断（無料）</Link>
              </li>
              <li>
                <Link href="/menopause-check" className="text-xs hover:text-pink-400 transition-colors font-semibold text-orange-300">更年期セルフチェック（無料）</Link>
              </li>
              <li>
                <Link href="/retinol-guide" className="text-xs hover:text-pink-400 transition-colors">レチノール完全ガイド</Link>
              </li>
              <li>
                <Link href="/vitamin-c-serum-guide" className="text-xs hover:text-pink-400 transition-colors">ビタミンC美容液ガイド</Link>
              </li>
              <li>
                <Link href="/niacinamide-guide" className="text-xs hover:text-pink-400 transition-colors">ナイアシンアミドガイド</Link>
              </li>
              <li>
                <Link href="/acne-care-guide" className="text-xs hover:text-pink-400 transition-colors">ニキビケア完全ガイド</Link>
              </li>
              <li>
                <Link href="/whitening-guide" className="text-xs hover:text-pink-400 transition-colors">美白ケアガイド</Link>
              </li>
              <li>
                <Link href="/sensitive-skin-guide" className="text-xs hover:text-pink-400 transition-colors">敏感肌スキンケアガイド</Link>
              </li>
              <li>
                <Link href="/kusumi-care-guide" className="text-xs hover:text-pink-400 transition-colors">肌のくすみ対策ガイド</Link>
              </li>
              <li>
                <Link href="/after-sun-care-guide" className="text-xs hover:text-pink-400 transition-colors">日焼け後ケアガイド</Link>
              </li>
              <li>
                <Link href="/summer-makeup-guide" className="text-xs hover:text-pink-400 transition-colors">夏のメイク崩れ防止ガイド</Link>
              </li>
              <li>
                <Link href="/ase-taisaku-guide" className="text-xs hover:text-pink-400 transition-colors">汗・ニオイ対策ガイド</Link>
              </li>
              <li>
                <Link href="/eyeshadow-guide" className="text-xs hover:text-pink-400 transition-colors">アイシャドウガイド</Link>
              </li>
              <li>
                <Link href="/bb-cc-guide" className="text-xs hover:text-pink-400 transition-colors">BB/CCクリームガイド</Link>
              </li>
              <li>
                <Link href="/concealer-guide" className="text-xs hover:text-pink-400 transition-colors">コンシーラーガイド</Link>
              </li>
              <li>
                <Link href="/korean-beauty-guide" className="text-xs hover:text-pink-400 transition-colors">韓国コスメガイド</Link>
              </li>
              <li>
                <Link href="/beauty-devices" className="text-xs hover:text-pink-400 transition-colors">美顔器・美容家電ガイド</Link>
              </li>
              <li>
                <Link href="/beauty-supplements" className="text-xs hover:text-pink-400 transition-colors">美容サプリガイド</Link>
              </li>
              <li>
                <Link href="/beauty-tools-guide" className="text-xs hover:text-pink-400 transition-colors">美容ツール活用ガイド</Link>
              </li>
              <li>
                <Link href="/skincare-ai-guide" className="text-xs hover:text-pink-400 transition-colors">AIスキンケアガイド</Link>
              </li>
              <li>
                <Link href="/biyou-monitor-guide" className="text-xs hover:text-pink-400 transition-colors">美容モニターガイド</Link>
              </li>
              <li>
                <Link href="/josei-usuge-guide" className="text-xs hover:text-pink-400 transition-colors">女性の薄毛ケアガイド</Link>
              </li>
              <li>
                <Link href="/currentbody-scalp-care-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-cyan-300">40〜50代男性の頭皮ケアガイド</Link>
              </li>
              <li>
                <Link href="/autumn-skin-reset-guide" className="text-xs hover:text-pink-400 transition-colors font-semibold text-orange-300">夏ダメージ肌の秋リセットガイド</Link>
              </li>
              <li>
                <Link href="/widget" className="text-xs hover:text-pink-400 transition-colors font-semibold text-pink-300">無料ウィジェット配布</Link>
              </li>
              <li>
                <Link href="/about" className="text-xs hover:text-pink-400 transition-colors">About</Link>
              </li>
              <li>
                <Link href="/privacy" className="text-xs hover:text-pink-400 transition-colors">プライバシーポリシー</Link>
              </li>
              <li>
                <Link href="/rss" className="text-xs hover:text-pink-400 transition-colors">
                  RSSフィード
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <h3 className="text-xs font-semibold text-white mb-2 uppercase tracking-wide">情報源</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Allure / Byrdie / Vogue Beauty<br />
                Harper&apos;s Bazaar / Refinery29
              </p>
            </div>
          </div>
        </div>

        {/* 姉妹サイト（相互リンク） */}
        <SisterSites />

        <div className="border-t border-gray-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-300">
          <p>© {new Date().getFullYear()} Beauty Tech Japan. All rights reserved.</p>
          <p className="text-gray-300">掲載内容はAIによる要約・翻訳です</p>
        </div>
      </div>
    </footer>
  );
}
