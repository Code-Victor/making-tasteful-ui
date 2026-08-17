import { Compare } from "@/components/compare";
import { ChatPane } from "@/patterns/og";

export default function Page() {
  return (
    <Compare
      after={<ChatPane variant="after" />}
      // No PatternFrame here. The chat is somebody else's product, and putting
      // it on our card would let it borrow our styling, which is the one thing
      // a link preview never gets to do.
      before={<ChatPane variant="before" />}
      description="The same link, sent into a chat that owes you nothing."
      title="What your link looks like"
      width="max-w-md"
    />
  );
}
