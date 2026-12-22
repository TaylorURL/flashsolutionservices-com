import { Plus } from 'lucide-react';
import { iconSize } from '../../constants/icons/IconSizeConstants';

/** Questions that open onto their answers, the first one open. `questions` is a list of { q, a }. */
export default function QuestionList({ questions, className = '' }) {
  return (
    <div className={className}>
      {questions.map(({ q, a }, index) => (
        <details key={q} open={index === 0} className="question">
          <summary>
            <h3 className="text-[1.375rem] leading-tight sm:text-[1.625rem]">{q}</h3>
            <Plus size={iconSize.large} strokeWidth={2.5} aria-hidden="true" />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
