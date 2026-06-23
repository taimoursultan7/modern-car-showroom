import { useState } from "react";

interface PasswordFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  defaultValue?: string;
}

export const PasswordField: React.FC<PasswordFieldProps> = ({ defaultValue = "", ...props }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative flex items-center">
      <input
        name={props.name ?? "password"}
        type={visible ? "text" : "password"}
        defaultValue={defaultValue}
        required={props.required}
        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pr-9 text-xs outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 dark:border-slate-700 dark:bg-slate-950"
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? "🙈" : "👁️"}
      </button>
    </div>
  );
};
