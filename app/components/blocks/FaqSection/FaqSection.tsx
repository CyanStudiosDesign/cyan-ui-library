import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/FAQs";

type Question = {
  question: string;
  answer: string;
};

const questions: Question[] = [
  {
    question: "How this work?",
    answer:
      "Yet bed any for assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment.",
  },
  {
    question: "Are there any additional fees?",
    answer:
      "Yet bed any for assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment.",
  },
  {
    question: "How can I get the app?",
    answer:
      "Yet bed any for assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment.",
  },
  {
    question: "What features do you offer and other not?",
    answer:
      "Yet bed any for assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment.",
  },
];

export default function FAQsection() {
  return (
    <section className="mx-auto flex w-[calc(100%-2rem)] max-w-5xl flex-col gap-10 bg-white px-8 py-16 md:flex-row md:px-20 md:py-24">
      <div className="flex w-full flex-col justify-center gap-6 md:w-5/12">
        <h1 className="text-4xl font-bold leading-tight text-gray-950">
          Any questions? <br /> We got you.
        </h1>

        <p className="text-sm text-gray-500 leading-relaxed">
          Yet bed any for assistance indulgence unpleasing. Not thoughts all
          exercise blessing. Indulgence way everything joy alteration boisterous
          the attachment.
        </p>

        <a
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-indigo-700 transition-all duration-200 hover:gap-3"
          href="#faqs"
        >
          More FAQs <span aria-hidden="true">-&gt;</span>
        </a>
      </div>

      <Accordion
        className="w-full md:w-7/12"
        defaultValue={questions[0]?.question}
      >
        <div id="faqs">
          {questions.map((item) => (
            <AccordionItem
              className="border-b border-gray-300 py-4 first:border-t-0"
              key={item.question}
              value={item.question}
            >
              <AccordionTrigger className="flex w-full items-center justify-between gap-4 text-left">
                <span className="text-sm font-bold text-gray-900">
                  {item.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-3 pr-8 text-sm leading-relaxed text-gray-500">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </div>
      </Accordion>
    </section>
  );
}
