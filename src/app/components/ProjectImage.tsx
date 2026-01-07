import Image from "next/image";

export default function ProjectImage({
  src,
  alt,
}: {
  src?: string;
  alt: string;
}) {
  return (
    <Image
      src={src || "/projects/dummy.png"}
      alt={alt}
      fill
      className="object-cover"
    />
  );
}
