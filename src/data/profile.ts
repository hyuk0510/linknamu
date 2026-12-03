// 보여 주기용 더미 데이터입니다. 실제 내용으로 교체하세요.

export type LinkItem = {
  id: string;
  emoji: string;
  title: string;
  url: string;
};

export const profile = {
  name: "선상혁",
  bio: "iOS 주니어 개발자 | 구직 중",
  imageUrl: "/profile.png",
};

export const links: LinkItem[] = [
  { id: "github", emoji: "🐙", title: "GitHub", url: "https://github.com/hyuk0510" },
  { id: "linkedin", emoji: "📨", title: "LinkedIn", url: "https://www.linkedin.com/in/%EC%83%81%ED%98%81-%EC%84%A0-627082442/" },
  { id: "blog", emoji: "📄", title: "Blog", url: "https://hyouk0510.tistory.com/" },
];
