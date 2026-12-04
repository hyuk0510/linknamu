"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [clicks, setClicks] = useState<Record<string, number>>({});

  // 응답 순서가 뒤바뀌어도 숫자가 줄어들지 않도록 큰 값을 유지
  function updateClicks(next: Record<string, number>) {
    setClicks((prev) => {
      const merged = { ...prev };
      for (const [id, count] of Object.entries(next)) {
        merged[id] = Math.max(merged[id] ?? 0, count);
      }
      return merged;
    });
  }

  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(updateClicks)
      .catch((error) => console.error("클릭 수 조회 실패:", error));
  }, []);

  function handleClick(id: string) {
    // keepalive: 링크로 이동하면서 페이지가 닫혀도 요청을 끝까지 보냄
    fetch(`/api/clicks/${id}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ count }) => updateClicks({ [id]: count }))
      .catch((error) => console.error("클릭 수 저장 실패:", error));
  }

  return (
    <ul className="mt-11 flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            emoji={link.emoji}
            title={link.title}
            url={link.url}
            clicks={clicks[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
