import Van from '../../../components/figures/Van';
import Worker from '../../../components/figures/Worker';

/** The front hall with the door open: the worker on the step and the van at the curb. */
export default function FrontDoor({ className }) {
  return (
    <div className={className}>
      <svg className="house-art home-doorway !h-auto" viewBox="0 0 600 720" aria-hidden="true">
        <clipPath id="doorway">
          <path d="M150 60H450V690H150Z" />
        </clipPath>
        <g clipPath="url(#doorway)">
          <path className="f-sky bare" d="M150 60H450V470H150Z" />
          <path
            className="f-trim bare"
            d="M170 130Q172 112 192 114Q204 96 224 108Q244 104 246 124Q246 134 236 134H180Q170 134 170 130Z"
          />
          <path
            className="f-leaf"
            d="M130 420Q120 330 176 330Q190 290 232 306Q262 300 268 340Q300 350 290 420Z"
          />
          <path className="f-slate" d="M300 330L360 276L470 276V330Z" />
          <path className="f-butter" d="M312 330H470V430H312Z" />
          <path className="f-sky thin" d="M336 350H366V388H336Z" />
          <path className="f-slate-dark" d="M140 420H460V500H140Z" />
          <path className="f-stone" d="M140 500H460V530H140Z" />
          <path className="home-lawn" d="M140 530H460V700H140Z" />
          <path className="f-stone" d="M258 530H342L430 700H170Z" />
          <Van x={318} y={512} scale={0.78} />
          <Worker pose="carry" x={284} y={684} scale={3.3} />
        </g>
        <path className="f-trim" d="M118 690V34H482V690H452V64H148V690Z" />
        <path className="f-trim" d="M106 18H494V40H106Z" />
        <path className="f-rust" d="M452 64L572 24V720L452 690Z" />
        <path className="thin" d="M474 90L550 66V326L474 332ZM474 376L550 380V664L474 646Z" />
        <circle className="f-lamp" cx="560" cy="376" r="9" />
        <path className="f-steel thin" d="M448 130H458V160H448ZM448 580H458V610H448Z" />
        <path className="f-stone" d="M118 690H482L500 708H100Z" />

        <path className="f-oak-dark" d="M0 250H88V266H0Z" />
        <path d="M18 266V282Q18 290 26 290M62 266V282Q62 290 70 290" />
        <path className="f-sage" d="M4 300Q24 278 40 300L52 470H-4Z" />
        <path
          className="thin"
          d="M24 304V470M14 292L24 306L34 292M6 400H18V424H4M42 400H30V424H44"
        />
        <path className="f-ink bare" d="M27 330h4v4h-4zM27 356h4v4h-4zM27 382h4v4h-4z" />
        <path className="f-lamp thin" d="M66 290H74L78 330H70Z" />
        <path className="f-steel" d="M14 600H78L72 716H20Z" />
        <path className="f-rust" d="M30 600L44 470L52 472L46 600Z" />
        <path d="M44 470Q40 448 54 446T64 462" />
      </svg>
    </div>
  );
}
