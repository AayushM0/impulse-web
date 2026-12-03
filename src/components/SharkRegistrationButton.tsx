import { ArrowUpRight } from 'lucide-react';

const SHARKHACK_REGISTRATION_URL =
  'https://unstop.com/o/yMCDfb3?utm_medium=Share&utm_source=ektayad92074&utm_campaign=Online_coding_challenge';

export default function SharkRegistrationButton({ onOpen }: { onOpen?: () => void }) {
  return (
    <div className="shark-nav-registration">
      <a
        href={SHARKHACK_REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onOpen?.()}
        className="shark-section-register shark-focus"
      >
        Registration <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  );
}
