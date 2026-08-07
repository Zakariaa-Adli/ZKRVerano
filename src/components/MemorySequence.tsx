import { useIsDesktop } from "../hooks/useIsDesktop";
import { useReducedMotion } from "../hooks/useReducedMotion";
import MemorySequenceDesktop from "./MemorySequenceDesktop";
import MemorySequenceLinear from "./MemorySequenceLinear";

export default function MemorySequence() {
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();

  if (isDesktop && !reduced) return <MemorySequenceDesktop />;
  return <MemorySequenceLinear />;
}
