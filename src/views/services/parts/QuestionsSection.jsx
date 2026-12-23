import QuestionList from '../../../components/questions/QuestionList';

/** Answers beside their heading. */
export default function QuestionsSection({ service }) {
  return (
    <section aria-labelledby="questions" className="section">
      <div className="page grid gap-x-[6vw] gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="questions" className="title">
          Good to know
        </h2>
        <QuestionList questions={service.questions} />
      </div>
    </section>
  );
}
