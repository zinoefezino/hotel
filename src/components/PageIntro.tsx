
export default function PageIntro({ title, description }: { title: string; description: string }) {
  return <div className="px-[7%] pt-14 pb-12 sm:px-[6%] sm:pt-16 sm:pb-14">
    
    <h1 className="max-w-5xl text-[clamp(49.3px,7.3vw,98.6px)] leading-[.98] font-semibold tracking-[-.01em]">{title}</h1>
    <p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base">{description}</p>
  </div>;
}





