import Marquee from "@/components/ui/marquee/Marquee";

function Page() {
  return (
    <div className="flex flex-col gap-24">
      <Marquee speed={1.5} gap={48} className="bg-zinc-200 py-6 text-black">
        <>
          <span className="text-5xl font-bold uppercase">Web Developer</span>
          <span className="text-3xl">✦</span>
          <span className="text-5xl font-bold uppercase">UI Designer</span>
          <span className="text-3xl">✦</span>
          <span className="text-5xl font-bold uppercase">Engineer</span>
        </>
      </Marquee>

      <Marquee
        reverseOnScroll
        pauseOnHover
        angle={-4}
        speed={2}
        gap={64}
        className="bg-blue-600 py-6 text-white"
      >
        <>
          <span className="text-5xl font-bold uppercase">React</span>
          <span className="text-3xl">✦</span>
          <span className="text-5xl font-bold uppercase">Next.js</span>
          <span className="text-3xl">✦</span>
          <span className="text-5xl font-bold uppercase">Tailwind CSS</span>
        </>
      </Marquee>
    </div>
  );
}

export default Page;
