import { Card } from "@/components/ui/card"

interface PracticeNotesProps {
  region: string | null
  question?: string
  answer?: string
}

const ChatBot = ({ region, question, answer }: PracticeNotesProps) => (
  <Card className="p-5 h-fit space-y-4" aria-label="Practice notes">
    <h2 className="text-xl font-semibold">Practice notes</h2>
    <p className="text-sm text-muted-foreground">Use the flashcard or quiz to practice {region}. Say the phrase aloud before revealing the answer.</p>
    {question && <div className="rounded-md bg-muted p-4">
      <p className="font-medium">Current phrase: {question}</p>
      <details className="mt-3 text-sm"><summary className="cursor-pointer focus-visible:outline-2">Show a hint</summary>
        <p className="mt-2">The translation begins with “{answer?.charAt(0) ?? '?'}”.</p>
      </details>
    </div>}
  </Card>
)

export default ChatBot
