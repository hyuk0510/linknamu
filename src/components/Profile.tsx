import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  imageUrl: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1.5 shadow-[0_20px_40px_-12px_rgba(160,90,50,0.35),0_4px_10px_rgba(160,90,50,0.1)]">
        <div className="relative isolate overflow-hidden rounded-full bg-gradient-to-b from-[#fffaf3] to-[#ffeddf]">
          {/* multiply: 사진의 흰 배경이 뒤의 살구색과 자연스럽게 섞임 */}
          <Image
            src={imageUrl}
            alt={`${name} 프로필 사진`}
            width={160}
            height={160}
            priority
            className="h-32 w-32 translate-y-[5%] object-cover mix-blend-multiply sm:h-36 sm:w-36"
          />
          <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_8px_rgba(160,90,50,0.18)]" />
        </div>
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-[#7a6257]">{bio}</p>
    </section>
  );
}
