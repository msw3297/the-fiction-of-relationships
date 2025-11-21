"use client";

type Props = {
  placeholder: string;
};

export default function Search({placeholder}: Props) {
  return (
    <div className="
      w-full
      flex
      "
    >
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input 
        className="w-full border border-gray-500 rounded-sm"
        placeholder={placeholder}
      />
    </div>
  );
}