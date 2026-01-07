import Image from "next/image";

export default function HomeAvatar() {
  return (
    <section className="px-6 md:px-12 py-32 flex justify-center">
      <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 p-1">
        <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
          <Image
            src="/avatar.png"
            alt="Ayan Guha"
            width={180}
            height={180}
            className="rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
