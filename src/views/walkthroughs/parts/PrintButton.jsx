import { Printer } from 'lucide-react';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

export default function PrintButton({ className = '' }) {
  return (
    <button type="button" onClick={() => window.print()} className={`btn-line ${className}`}>
      <Printer size={iconSize.text} aria-hidden="true" />
      Print the Checklist
    </button>
  );
}
