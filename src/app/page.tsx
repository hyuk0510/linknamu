import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-7 py-16">
      <Profile
        name={profile.name}
        bio={profile.bio}
        imageUrl={profile.imageUrl}
      />

      <ul className="mt-11 flex w-full flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard emoji={link.emoji} title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
