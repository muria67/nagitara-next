export function rupiah(value) {
  return "Rp " + Number(value || 0).toLocaleString("id-ID");
}

export function gambarUrl(room) {
  const nuansa = String(room.nuansa || "").toLowerCase();
  const tipe = String(room.tipe || "").split(" ").pop().toLowerCase();
  return `/img/kamar/${encodeURIComponent(nuansa + " " + tipe)}.jpeg`;
}

export const nuansaList = {
  Vintage: "Hangat seperti rumah nenek",
  Classic: "Rapi dan tak lekang waktu",
  Modern: "Bersih, serba pintar",
  Mewah: "Untuk momen istimewa",
  Tropis: "Dekat taman dan angin",
  Japandi: "Tenang dengan kayu alami"
};
