import Ground from '../../../components/grounds/Ground';
import QuestionList from '../../../components/questions/QuestionList';
import { wallOf } from '../../../constants/services/ServicePageConstants';
import CatCorner from './CatCorner';

/** Answers on a sheet of paper, beside the corner the cat has picked. */
export default function QuestionsSection({ service, layout }) {
  return (
    <section
      aria-labelledby="questions"
      className={`answers ${layout.flip ? 'answers-flip' : ''} ${wallOf(layout, 'questions')} text-ink`}
    >
      <div className="page answers-wall">
        <h2 id="questions" className="answers-title">
          Good to know
        </h2>
        <QuestionList questions={service.questions} className="question-sheet answers-sheet" />
        <div className="answers-corner">
          <CatCorner slug={service.slug} />
        </div>
      </div>
      <Ground kind={layout.ground === 'grass' ? 'lawn' : layout.ground} />
    </section>
  );
}
