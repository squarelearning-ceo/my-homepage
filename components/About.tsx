import type { ComponentType, ReactNode, SVGProps } from "react";
import Reveal from "./Reveal";
import { BriefcaseIcon, GradCapIcon, LayersIcon } from "./icons";

type Item = {
  label: string;
  title: ReactNode;
  body: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const items: Item[] = [
  {
    label: "ROLE",
    title: "Forward Deployed Engineer",
    body: "고객 현장에 밀착해 요구사항을 파악하고, 기술을 실제 문제 해결로 연결합니다.",
    Icon: LayersIcon,
  },
  {
    label: "RESEARCH",
    title: (
      <>
        한양대학교
        <br />
        컴퓨터소프트웨어학과 박사과정
      </>
    ),
    body: "컴퓨터 소프트웨어 분야의 연구를 통해 깊이 있는 기술 역량을 쌓고 있습니다.",
    Icon: GradCapIcon,
  },
  {
    label: "LEADERSHIP",
    title: (
      <>
        주식회사 스퀘어러닝
        <br />
        CEO
      </>
    ),
    body: "회사를 이끌며 기술과 비즈니스가 만나는 지점에서 성장을 만들어갑니다.",
    Icon: BriefcaseIcon,
  },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-[1100px]">
        <Reveal as="p" className="text-brand text-[13px] font-bold tracking-[.2em]">
          ABOUT
        </Reveal>
        <Reveal
          as="h2"
          className="mt-3 text-[clamp(28px,4.5vw,44px)] leading-[1.2] font-extrabold tracking-[-.03em]"
        >
          연구와 비즈니스,
          <br />
          그리고 현장을 잇습니다.
        </Reveal>
        <Reveal as="p" className="text-sub mt-4 max-w-[620px] text-[17px]">
          학계의 깊이와 스타트업의 속도를 함께 갖추고, 고객의 현장에 직접 들어가 실질적인 가치를
          만들어냅니다.
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 min-[861px]:grid-cols-3">
          {items.map(({ label, title, body, Icon }) => (
            <Reveal
              key={label}
              as="article"
              className="rounded-card border-line hover:border-[#c9d2f5] border bg-white px-[22px] py-[26px] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(20,40,160,.28)] sm:px-7 sm:py-8"
            >
              <div className="text-brand grid size-12 place-items-center rounded-[14px] bg-[#eef1fc]">
                <Icon className="size-6" />
              </div>
              <p className="text-brand mt-6 text-xs font-bold tracking-[.14em]">{label}</p>
              <h3 className="mt-1.5 text-[21px] leading-[1.35] font-bold tracking-[-.02em]">
                {title}
              </h3>
              <p className="text-sub mt-2.5 text-[15px]">{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
