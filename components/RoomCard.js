import Link from "next/link";
import { gambarUrl, rupiah } from "../lib/utils";

export default function RoomCard({ room }) {
  return (
    <article className="room-card">
      <div className="room-image">
        <img src={gambarUrl(room)} alt={room.tipe} className="room-image" loading="lazy" />
        <span className="room-tag">{room.nuansa}</span>
      </div>
      <div className="room-content">
        <h3>{room.tipe}</h3>
        <p>{room.fasilitas}</p>
        <div className="room-bottom">
          <div><strong>{rupiah(room.harga)}</strong> <small>/ malam</small></div>
          <Link className="btn kecil" href={`/booking?room=${room.id}`}>Pesan →</Link>
        </div>
      </div>
    </article>
  );
}
