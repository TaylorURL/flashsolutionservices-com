import Lion from '../../../components/figures/Lion';
import { Plant } from '../../../components/scenes/Furnishings';

/** The front door from inside, standing open on the path to the street, with the lion on the mat. */
export default function HallDoor() {
  return (
    <svg className="house-art !h-auto" viewBox="0 0 400 560" aria-hidden="true">
      <path className="f-sky" d="M70 60H290V520H70Z" />
      <path
        className="f-trim bare"
        d="M96 128Q98 110 118 113Q130 94 150 106Q170 102 172 122Q172 132 162 132H106Q96 132 96 128Z"
      />
      <path className="f-leaf" d="M71 360V286Q92 250 126 268Q156 250 170 290Q184 320 176 360Z" />
      <path className="f-slate" d="M178 306L214 268H289V306Z" />
      <path className="f-butter" d="M190 306H289V362H190Z" />
      <path className="f-sky thin" d="M208 320H232V346H208ZM254 320H278V346H254Z" />
      <path className="f-lawn" d="M71 360H289V519H71Z" />
      <path className="f-stone" d="M162 360H200L262 519H104Z" />
      <path className="seam" d="M151 394H212M138 432H227M122 474H244" />
      <path className="f-trim" d="M46 520V36H314V520H290V60H70V520Z" />
      <path className="f-trim" d="M34 20H326V40H34Z" />
      <path className="f-rust" d="M290 60L388 30V548L290 520Z" />
      <path className="thin" d="M308 82L370 64V262L308 266ZM308 296L370 294V500L308 486Z" />
      <circle className="f-lamp" cx="376" cy="284" r="8" />
      <path className="f-steel thin" d="M286 110H295V138H286ZM286 440H295V468H286Z" />
      <path className="f-oak-dark" d="M78 524H282L304 552H56Z" />
      <path className="seam" d="M84 534H290M72 543H298" />
      <Plant x={24} y={546} scale={0.86} />
      <Lion pose="sit" x={196} y={544} scale={2.5} />
    </svg>
  );
}
