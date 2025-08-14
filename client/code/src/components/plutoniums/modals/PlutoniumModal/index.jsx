import FullModal from "../FullModal";
import HalfModal from "../HalfModal";


export default function PlutoniumModal({ type = 'half-duplex', ...props }) {
  if (!props.open) return null;

  switch (type) {
    case 'full-duplex':
      return <FullModal {...props} />;
    case 'half-duplex':
    default:
      return <HalfModal {...props} />;
  }
}
