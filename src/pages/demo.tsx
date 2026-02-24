import { useState } from "react";

export default function Demo() {
  const [n] = useState(0);
  return <div>{n}</div>;
}