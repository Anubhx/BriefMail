const QUESTIONS = [
  ["Can BriefMail change my mail?", "It asks Google for permission to read and modify mail, which its workflows use for actions such as archiving and marking as read. You can revoke that from your Google account at any time."],
  ["Does every email go to an AI model?", "No. Messages that a fixed rule can classify, such as one-time codes and bank alerts, are sorted without a model call."],
  ["What do you keep?", "The email text, subject and sender, plus the summary and details pulled from it. Row-level security limits each account to its own rows."],
  ["Can I try it without connecting Gmail?", "Yes. The demo at /demo walks through it with sample messages."],
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="faq-section">
      <h2 id="faq-title" className="faq-title">Questions people ask</h2>
      {QUESTIONS.map(([question, answer]) => (
        <details key={question} className="faq-item">
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
