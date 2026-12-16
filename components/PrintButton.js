"use client";

export default function PrintButton({ children = "Cetak" }) {
  return <button type="button" className="btn kecil" onClick={() => window.print()}>{children}</button>;
}
