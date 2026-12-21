import { customerControls } from "../../components/customerControls";
import { Action, Note, Bill, Photo, Title } from "../../components";
import type { View } from "../../navigation";
import { priced } from "../../mocks/demo";
export function Device(view: View) {
  const { job: j, page } = view;
  const { nav, choose, details, back } = customerControls(view);
  switch (page) {
    case "phone":
      return (
        <>
          {back("area", "Coverage")}
          <Title>Phone & damage</Title>
          <label>
            Phone model
            <select
              value={j.model}
              onChange={(e) => choose({ model: e.target.value })}
            >
              {[
                "iPhone 14",
                "Samsung Galaxy S24",
                "Google Pixel 8",
                "Other / unlisted model",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            What’s wrong?
            <select
              value={j.problem}
              onChange={(e) => choose({ problem: e.target.value })}
            >
              {[
                "Cracked screen",
                "Battery trouble",
                "Charging port",
                "Other issue",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <hr />
          <strong>Damage photos · Optional</strong>
          <small>
            Show only the damage. Turn off the screen to keep personal details
            private.
          </small>
          {j.photo && <Photo photo={j.photo} />}
          <div className="flex justify-around">
            {j.photo && (
              <button onClick={() => choose({ photo: null })}>Remove</button>
            )}
            <button onClick={nav("photo")}>
              {j.photo ? "Replace sample photo" : "Add a sample photo"}
            </button>
          </div>
          <Action onClick={nav("estimate")}>
            {priced(j) ? "See estimate" : "Review phone details"}
          </Action>
          {j.photo && (
            <button onClick={() => choose({ photo: null }, "estimate")}>
              Continue without photos
            </button>
          )}
        </>
      );
    case "estimate":
      return (
        <>
          {back("phone", "Phone & damage")}
          <Title>
            {priced(j) ? "Your repair estimate" : "Manual quote needed"}
          </Title>
          <p>
            Sample only. We’ll confirm parts, cost and a time before payment.
          </p>
          {details}
          <Photo photo={j.photo} />
          {priced(j) ? (
            <Bill estimate />
          ) : (
            <Note title="No payment due">
              We need to check your phone and compatible parts before quoting.
            </Note>
          )}
          <Action onClick={nav("login")}>Continue to request</Action>
          <small>A request does not reserve an appointment.</small>
        </>
      );
  }
}
