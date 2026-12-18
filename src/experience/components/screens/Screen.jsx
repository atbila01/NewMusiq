import Pane from "../Pane"
import { SideSlot, SideTitle } from "@experience/lib/slot"

export default function Screen({ title, side, children, testId, actions, tone = "purple", sideTone = "ink" }) {
  return (
    <>
      <SideSlot tone={sideTone}>
        <SideTitle>{title}</SideTitle>
        {side}
      </SideSlot>
      <Pane tone={tone} testId={testId} actions={actions}>{children}</Pane>
    </>
  )
}
