export function Photo({ photo }: { photo: string | null }) {
  return photo ? (
    <div className="flex items-center gap-4 rounded-2xl bg-violet-50 p-3">
      <span className="overflow-hidden rounded-xl">
        <img
          src="/screen.png"
          width="56"
          height="56"
          className={photo.includes("close") ? "scale-150" : ""}
          alt=""
        />
      </span>
      <div>
        <strong>{photo}</strong>
        <small>Sample photo</small>
      </div>
    </div>
  ) : (
    <small>No photo attached</small>
  );
}
