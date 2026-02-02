"use client";

import { useState } from "react";

// 型定義
type Rank = "A" | "B" | "C" | "Z";

// 選択肢の定義（3つの事例を含む詳細データ）
const INDUSTRIES = [
  {
    value: "製造",
    label: "製造業",
    challenge: "熟練工の技術継承と、品質検査の自動化が急務です。",
    solution: "画像認識AIによる検品自動化と、ナレッジベース構築支援",
    cases: [
      { title: "外観検査自動化", desc: "画像認識AIにより、検品工数を40%削減。熟練工の眼を再現。" },
      { title: "予知保全", desc: "IoTセンサーとAI解析で、設備故障を1週間前に予知。ダウンタイムゼロへ。" },
      { title: "技術伝承", desc: "ベテランの操作ログをAIが学習。若手への技能継承期間を半減。" }
    ]
  },
  {
    value: "小売",
    label: "小売・流通",
    challenge: "需要予測の精度向上と、在庫ロスの削減が課題です。",
    solution: "多変量解析AIによる高精度需要予測と、発注自動化",
    cases: [
      { title: "需要予測AI", desc: "気象データやイベント情報を加味し、発注精度を95%まで向上。" },
      { title: "ダイナミックプライシング", desc: "賞味期限と在庫状況に応じたAI値付けで、廃棄ロスを30%削減。" },
      { title: "動線分析", desc: "店舗カメラ映像から顧客行動を分析し、棚割りを最適化。" }
    ]
  },
  {
    value: "IT",
    label: "IT・通信",
    challenge: "運用監視の負荷軽減と、障害対応の迅速化が求められています。",
    solution: "AIOpsによる異常検知・予兆検知と、自動復旧スクリプト生成",
    cases: [
      { title: "ログ分析自動化", desc: "膨大なログから異常予兆をAIが検知。障害発生前の対処を実現。" },
      { title: "コード生成支援", desc: "社内コードを学習した特化型LLMにより、開発効率を1.5倍に。" },
      { title: "問い合わせ自動応答", desc: "ヘルプデスクへの問い合わせをRAG（検索拡張生成）で自動回答。" }
    ]
  },
];

const ROLES = [
  { value: "management", label: "経営層" },
  { value: "manager", label: "部長クラス" },
  { value: "leader", label: "リーダー/管理職" },
  { value: "general", label: "一般社員" },
];

const BUDGETS = [
  { value: "allocated", label: "予算あり・導入を検討中" },
  { value: "gathering", label: "予算化未着手・情報収集" },
  { value: "interest", label: "予算化未着手・興味・関心ベース" },
  { value: "none", label: "予算検討にかかわっていない" },
];

export default function Home() {
  const [step, setStep] = useState<"input" | "loading" | "result">("input");
  const [formData, setFormData] = useState({
    industry: "",
    role: "",
    budget: "",
    concern: "", // 自由入力
  });
  const [rank, setRank] = useState<Rank>("C");

  const handleDiagnose = () => {
    setStep("loading");

    setTimeout(() => {
      const { role, budget } = formData;
      let resultRank: Rank = "C";

      // 判定ロジック
      if (budget === "allocated") {
        resultRank = "A"; // VIP
      } else if (budget === "none") {
        resultRank = "Z"; // Release
      } else {
        // A, Z以外 (budget: gathering, interest)
        if (role === "management" || role === "manager") {
          resultRank = "B"; // High Potential
        } else if (role === "leader" && budget === "gathering") {
          resultRank = "B"; // Leader + Gathering -> B
        } else {
          resultRank = "C"; // Others -> C
        }
      }

      setRank(resultRank);
      setStep("result");
    }, 1500);
  };

  const selectedIndustry = INDUSTRIES.find(i => i.value === formData.industry);

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* 入力画面 */}
      {step === "input" && (
        <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg border border-gray-100">
          <h1 className="text-2xl font-bold mb-6 text-gray-800">AI課題診断：開始</h1>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">業種</label>
              <select
                className="w-full p-3 border rounded-lg bg-gray-50"
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                value={formData.industry}
              >
                <option value="">選択してください</option>
                {INDUSTRIES.map(op => <option key={op.value} value={op.value}>{op.label}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">役職</label>
              <select
                className="w-full p-3 border rounded-lg bg-gray-50"
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                value={formData.role}
              >
                <option value="">選択してください</option>
                {ROLES.map(op => <option key={op.value} value={op.value}>{op.label}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">予算状況</label>
              <select
                className="w-full p-3 border rounded-lg bg-gray-50"
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                value={formData.budget}
              >
                <option value="">選択してください</option>
                {BUDGETS.map(op => <option key={op.value} value={op.value}>{op.label}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">現在のお悩み (任意)</label>
              <textarea
                className="w-full p-3 border rounded-lg bg-gray-50 h-24"
                placeholder="例：現場の負荷が高く、AIで効率化したい..."
                onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
                value={formData.concern}
              />
            </div>

            <button
              onClick={handleDiagnose}
              disabled={!formData.industry || !formData.role || !formData.budget}
              className="w-full mt-6 bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 disabled:bg-gray-300 transition-all"
            >
              診断する
            </button>
          </div>
        </div>
      )}

      {/* ローディング画面 */}
      {step === "loading" && (
        <div className="text-center animate-pulse">
          <div className="text-4xl mb-4">🤖</div>
          <h2 className="text-xl font-bold text-gray-700">AIが課題を分析中...</h2>
          <p className="text-gray-500">業界トレンドと照合しています</p>
        </div>
      )}

      {/* 結果画面 */}
      {step === "result" && selectedIndustry && (
        <div className="w-full max-w-3xl animate-fade-in bg-white shadow-xl rounded-xl overflow-hidden border border-gray-100">

          {/* Header Area based on Rank */}
          <div className={`p-6 text-white text-center ${rank === "A" ? "bg-amber-600" :
            rank === "B" ? "bg-blue-600" :
              "bg-gray-600"
            }`}>
            <h2 className="text-lg font-bold opacity-90 tracking-widest mb-1">DIAGNOSIS RESULT</h2>
            <h1 className="text-3xl font-extrabold">
              {rank === "A" ? "VIP PRIORITY" :
                rank === "B" ? "HIGH POTENTIAL" :
                  rank === "Z" ? "VISIT THANK YOU" : "POTENTIAL"}
            </h1>
          </div>

          <div className="p-8">
            {/* 1. User Voice */}
            {formData.concern && (
              <div className="mb-8">
                <div className="flex items-start gap-4">
                  <div className="bg-gray-100 p-4 rounded-lg rounded-tl-none w-full relative">
                    <p className="text-gray-500 text-xs font-bold mb-1">あなたのお悩み</p>
                    <p className="text-gray-800 font-medium">「{formData.concern}」<br />ということですが...</p>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Industry Context */}
            <div className="mb-8 border-l-4 border-gray-300 pl-4">
              <h3 className="font-bold text-gray-500 text-sm mb-2">{selectedIndustry.label}業界では...</h3>
              <p className="text-xl font-bold text-gray-800 mb-2">
                {selectedIndustry.challenge}
              </p>
              <p className="text-gray-600">
                {selectedIndustry.solution}の活用が進んでいます。
              </p>
            </div>

            {/* 3. Our Cases (3 Cards) */}
            <div className="mb-8 text-center">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-center before:content-[''] before:h-px before:w-8 before:bg-gray-300 before:mr-2 after:content-[''] after:h-px after:w-8 after:bg-gray-300 after:ml-2">
                当社での解決事例
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                {selectedIndustry.cases.map((c, i) => (
                  <div key={i} className="border border-gray-200 p-4 rounded-lg bg-gray-50 hover:bg-white hover:shadow-md transition-all">
                    <span className="inline-block bg-black text-white text-xs px-2 py-0.5 rounded mb-2">Case {String.fromCharCode(65 + i)}</span>
                    <h4 className="font-bold text-sm mb-2 text-gray-900">{c.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Action Area */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-8">

              {/* Priority Consultation Section (Rank A/B Only) */}
              {(rank === "A" || rank === "B") && (
                <div className="bg-white p-6 rounded-xl border-2 border-amber-500 shadow-md text-center relative overflow-hidden">
                  {rank === "A" && (
                    <div className="absolute top-0 right-0 bg-amber-600 text-white px-4 py-1 text-xs font-bold">VIP PRIORITY</div>
                  )}
                  <h3 className={`text-xl font-bold mb-2 ${rank === "A" ? "text-amber-700" : "text-blue-700"}`}>
                    具体的な解決策について、<br />ブースでコンサルと相談しませんか？
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    この画面（印刷結果）をスタッフに提示。<br />
                    <span className="font-bold underline">優先的に「カフェ席」へご案内いたします。</span>
                  </p>

                  <div className="flex items-center justify-center gap-2 text-amber-600 font-bold bg-amber-50 py-2 rounded mb-0">
                    <span className="text-2xl">☕</span>
                    <span>コーヒーサービス付き</span>
                  </div>
                </div>
              )}

              {/* Common Resource Section (All Ranks) - Prominent QR */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">最新の導入事例集</h3>
                <div className="bg-white p-4 inline-block rounded-lg shadow-sm border border-gray-200 mb-2">
                  {/* QR Code Placeholder */}
                  <div className="w-32 h-32 bg-gray-900 flex items-center justify-center text-white text-xs text-center p-2 mb-1">
                    <div className="bg-white p-1 rounded-sm">
                      <div className="w-24 h-24 bg-black"></div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 font-mono mt-1">SCAN ME</p>
                </div>
                <p className="text-sm text-gray-600">
                  {selectedIndustry.solution} の<br />詳細資料をその場でダウンロードいただけます。
                </p>

                {(rank === "C" || rank === "Z") && (
                  <p className="text-xs text-gray-500 mt-2 bg-gray-100 inline-block px-3 py-1 rounded-full">
                    🎁 来場ノベルティプレゼント対象
                  </p>
                )}
              </div>

              {/* Print Button */}
              <div className="text-center pt-2 border-t border-gray-200">
                <button
                  onClick={() => window.print()}
                  className={`w-full md:w-auto px-8 py-4 rounded-lg font-bold text-white shadow-lg transform transition-transform hover:scale-105 flex items-center justify-center gap-2 mx-auto
                    ${(rank === "A" || rank === "B") ?
                      (rank === "A" ? "bg-amber-600 hover:bg-amber-700" : "bg-blue-600 hover:bg-blue-700") :
                      "bg-gray-800 hover:bg-gray-900"}`}
                >
                  <span className="text-2xl">🖨️</span>
                  <span>
                    {(rank === "A" || rank === "B") ? "優先チケット＆レポートを印刷" : "診断結果レポートを印刷"}
                  </span>
                </button>

                <button onClick={() => setStep("input")} className="mt-4 text-sm text-gray-500 underline hover:text-gray-800 block mx-auto">
                  トップに戻る
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </main>
  );
}
