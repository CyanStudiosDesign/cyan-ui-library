import CliInstall from "./components/CliInstall";
import CompositionSystem from "./components/CompositionSystem";
import MotionLanguage from "./components/MotionLanguage";
import Responsive from "./components/Responsive";

export default function Workflow() {
  return (
    <section className="relative overflow-hidden  px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="relative mx-auto w-full max-w-7xl">
        <header className="mb-10 max-w-2xl lg:mb-14">
          <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
            Built into the workflow
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-balance sm:text-5xl">
            Not just another set of primitives.
          </h2>
          <p className="mt-4 text-base leading-7 text-white/55">
            Cyan UI brings polished components, expressive motion, higher-level
            blocks, and an ownership-first CLI into one system.
          </p>
        </header>

        <div className="grid gap-4 lg:grid-cols-12 lg:auto-rows-[13rem]">
          <CliInstall />
          <Responsive />
          <CompositionSystem />
          <MotionLanguage />
        </div>
      </div>
    </section>
  );
}
