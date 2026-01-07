interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export default function TextArea({ label, ...props }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-slate-400">{label}</label>
      <textarea
        {...props}
        rows={5}
        className="bg-white/5 border border-white/10 rounded px-4 py-2 focus:outline-none focus:border-indigo-400"
      />
    </div>
  );
}
