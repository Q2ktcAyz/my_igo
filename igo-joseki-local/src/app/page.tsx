"use client";
import dynamic from "next/dynamic";
// SSRを無効化してクライアントだけで描画
const BoardWgo = dynamic(() => import("@/components/BoardWgo"), { ssr: false });

 type Move = { color: "B" | "W"; coord: string };

 export default function Home() {
   const sampleMoves: Move[] = [
     { color: "B", coord: "pd" },
     { color: "W", coord: "dd" },
     { color: "B", coord: "qp" },
     { color: "W", coord: "dp" },
   ];

   return (
     <main className="p-4 space-y-4">
       <h1 className="text-2xl font-bold">WGo テスト</h1>
       <BoardWgo moves={sampleMoves} size={19} width={420} />
     </main>
   );
 }
