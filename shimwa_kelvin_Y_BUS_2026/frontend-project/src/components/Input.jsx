export function Input({
  label,
  className = '',
  ...props
}) {
  return (
    <label className="grid gap-2">
      {label && (
        <span className="text-sm font-semibold text-[#222]">
          {label}
        </span>
      )}

      <input
        className={`
          h-14 w-full rounded-2xl
          border border-gray-200
          bg-white px-4
          text-[#222]
          outline-none
          transition
          placeholder:text-gray-400
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          ${className}
        `}
        {...props}
      />
    </label>
  );
}

export function Select({
  label,
  children,
  className = '',
  ...props
}) {
  return (
    <label className="grid gap-2">
      {label && (
        <span className="text-sm font-semibold text-[#222]">
          {label}
        </span>
      )}

      <select
        className={`
          h-14 w-full rounded-2xl
          border border-gray-200
          bg-white px-4
          text-[#222]
          outline-none
          transition
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100
          ${className}
        `}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}