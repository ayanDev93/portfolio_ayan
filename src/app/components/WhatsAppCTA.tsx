export default function WhatsAppCTA() {
  return (
    <a
      href="https://wa.me/919051635514"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed bottom-6 right-6 z-50
        flex items-center gap-2
        bg-green-500 hover:bg-green-600
        text-white font-semibold
        px-4 py-3 rounded-full
        shadow-lg
        transition-transform duration-300
        hover:scale-110
      "
    >
      <span className="text-lg">💬</span>
      <span className="hidden sm:block">WhatsApp</span>
    </a>
  );
}
