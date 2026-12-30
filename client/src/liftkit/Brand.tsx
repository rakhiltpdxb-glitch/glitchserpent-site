import mark from "./mark.svg";

export function Brand() {
  return (
    <div className="brand">
      <img src={mark} alt="" />
      <div>
        LIFTKIT<small>ENGINEERING</small>
      </div>
    </div>
  );
}
