"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

type Move = { color: "B" | "W"; coord: string };

// WGo をグローバルから取るための型ごまかし
declare global {
  interface Window { WGo: any }
}

export default function BoardWgo({
  size = 19,
  moves = [],
  current = undefined,
  width = 400,
}: {
  size?: number;
  moves: Move[];
  current?: number; // 省略時は全手表示
  width?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<any>(null);
  const [ready, setReady] = useState(false); // スクリプト読込完了フラグ

  // WGo スクリプトが読めたら true
  const onScriptReady = () => setReady(true);

  // 盤の初期化＆描画
  useEffect(() => {
    if (!ready || !containerRef.current || !window.WGo) return;

    // 初回作成
    if (!boardRef.current) {
      boardRef.current = new window.WGo.Board(containerRef.current, { width, size });
    }

    const board = boardRef.current;
    board.removeAllObjects();

    const limit = current ?? moves.length;
    for (let i = 0; i < Math.min(limit, moves.length); i++) {
      const m = moves[i];
      const x = "abcdefghijklmnopqrs".indexOf(m.coord[0]);
      const y = "abcdefghijklmnopqrs".indexOf(m.coord[1]);
      board.addObject({ x, y, c: m.color === "B" ? window.WGo.B : window.WGo.W });
    }
  }, [ready, size, width, moves, current]);

  return (
    <>
      {/* public/ から WGo を読み込み */}
      <Script src="/lib/wgo.min.js" strategy="afterInteractive" onLoad={onScriptReady} />
      <div ref={containerRef} />
    </>
  );
}
