export default function Hero() {
  return (
    <header
      id="top"
      className="hero-bg px-gutter relative flex min-h-svh items-end overflow-hidden pt-[120px] pb-24 text-white sm:items-center sm:pb-20"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-[1100px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-3.5 py-[7px] text-[13px] font-medium tracking-[.02em]">
          <i className="bg-mint size-[7px] rounded-full shadow-[0_0_10px_var(--color-mint)]" />
          Forward Deployed Engineer
        </div>

        <h1 className="mt-7 text-[clamp(44px,9vw,96px)] leading-[1.05] font-extrabold tracking-[-.035em]">
          안녕하세요,
          <br />
          이동규입니다.
        </h1>

        <p className="mt-[18px] text-[clamp(18px,3vw,28px)] font-semibold tracking-[-.01em] text-white/90">
          <b className="font-extrabold text-white">FDE</b> · Forward Deployed Engineer
          <small className="mt-1 block text-[.62em] font-normal tracking-[.02em] text-white/65">
            현장에서 문제를 정의하고, 기술로 끝까지 해결합니다.
          </small>
        </p>

        <p className="mt-[26px] max-w-[560px] text-[clamp(15px,2vw,18px)] text-white/80">
          한양대학교 컴퓨터소프트웨어학과에서 박사과정을 밟으며, 주식회사 스퀘어러닝을 이끌고
          있습니다.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#about"
            className="text-brand inline-flex flex-[1_1_100%] items-center justify-center gap-2 rounded-full bg-white px-[26px] py-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 sm:flex-none"
          >
            더 알아보기 →
          </a>
          <a
            href="#hobby"
            className="inline-flex flex-[1_1_100%] items-center justify-center gap-2 rounded-full border border-white/40 px-[26px] py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:flex-none"
          >
            관심사 보기
          </a>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 text-[11px] tracking-[.25em] text-white/55">
        SCROLL
      </div>
    </header>
  );
}
