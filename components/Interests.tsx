import Reveal from "./Reveal";
import { GamepadIcon } from "./icons";

export default function Interests() {
  return (
    <section id="hobby" className="section-pad bg-ink text-white">
      <div className="mx-auto max-w-[1100px]">
        <Reveal as="p" className="text-brand-soft text-[13px] font-bold tracking-[.2em]">
          INTERESTS
        </Reveal>
        <Reveal
          as="h2"
          className="mt-3 text-[clamp(28px,4.5vw,44px)] leading-[1.2] font-extrabold tracking-[-.03em]"
        >
          일 밖에서의 저는
        </Reveal>
        <Reveal as="p" className="mt-4 max-w-[620px] text-[17px] text-white/65">
          전략을 세우고, 빠르게 판단하고, 다시 도전하는 것. 좋아하는 일에서도 같은 즐거움을
          찾습니다.
        </Reveal>

        <Reveal className="rounded-card mt-11 flex flex-col items-start gap-[18px] border border-[rgba(125,155,255,.25)] bg-linear-135 from-[rgba(45,91,255,.22)] to-[rgba(20,40,160,.08)] px-[22px] py-[26px] sm:flex-row sm:items-center sm:gap-7 sm:p-8">
          <div className="bg-brand grid size-16 shrink-0 place-items-center rounded-[18px] text-white">
            <GamepadIcon className="size-8" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold tracking-[-.02em]">게임</h3>
            <p className="mt-1 text-white/70">
              좋아하는 것이자 오랜 취미. 몰입과 전략의 재미를 즐깁니다.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
