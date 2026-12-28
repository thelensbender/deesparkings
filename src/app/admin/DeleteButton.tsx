"use client";

export default function DeleteButton() {
  return (
    <button
      onClick={(e) => {
        if (!confirm("Do you really wanna delete this?")) e.preventDefault();
      }}
      aria-label="Delete request"
      title="Delete"
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-red-700 hover:bg-red-50"
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" />
      </svg>
    </button>
  );
}