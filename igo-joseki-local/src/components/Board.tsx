"use client";
import { useEffect, useRef } from "react";

// requireで読み込む
const WGo = require("wgo");

type Move = { color: "B" | "W"; coord: string };

export default function Board({
  size = 19,
  moves = [],
}: {
  size?: number;
  moves: Move[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const boardRef = useRef<any>(null);

  useEffect(() => {
    if (!ref.current) return;

    // 初回のみ盤面を生成
    if (!boardRef.current) {
      boardRef.current = new WGo.Board(ref.current, { width: 400, size });
    }

    const board = boardRef.current;
    board.removeAllObjects();

    moves.forEach((m) => {
      const x = "abcdefghijklmnopqrs".indexOf(m.coord[0]);
      const y = "abcdefghijklmnopqrs".indexOf(m.coord[1]);
      board.addObject({ x, y, c: m.color === "B" ? WGo.B : WGo.W });
    });
  }, [moves, size]);

  return <div ref={ref} />;
}
