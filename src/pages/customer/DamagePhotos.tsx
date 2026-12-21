import { customerControls } from "../../components/customerControls";
import { Action, Item, Note, Title } from "../../components";
import type { View } from "../../navigation";
import { useEffect, useState } from "react";
export function DamagePhotos(view: View) {
  const { page, act } = view;
  const { choose, back } = customerControls(view);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => {
      act({ type: "draft", patch: { photo: "Screen close-up" } }, "phone");
    }, 850);
    return () => clearTimeout(id);
  }, [busy, act]);
  return (
    <>
      {back("phone", "Phone & damage")}
      <Title>
        {busy
          ? "Adding sample photo"
          : page === "failed"
            ? "Photo didn’t upload"
            : "Add a damage photo"}
      </Title>
      {busy ? (
        <progress aria-label="Sample upload" />
      ) : page === "failed" ? (
        <>
          <Note title="No photo attached" warn>
            Your phone and issue are saved.
          </Note>
          <Action onClick={() => setBusy(true)}>Retry sample photo</Action>
        </>
      ) : (
        <>
          <p>
            Both options use a sample close-up. No camera or file access is
            requested.
          </p>
          <Item title="Take a photo" onClick={() => setBusy(true)} />
          <Item title="Choose a photo" onClick={() => setBusy(true)} />
          <button onClick={() => choose({ photo: null }, "failed")}>
            Try a failed upload
          </button>
        </>
      )}
      {!busy && (
        <button onClick={() => choose({ photo: null }, "estimate")}>
          Continue without photos
        </button>
      )}
    </>
  );
}
