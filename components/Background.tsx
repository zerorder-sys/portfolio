import ShaderBackground from '@/components/ui/shader-background';

export default function Background() {
  return (
    <>
      <ShaderBackground />
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 15%, rgba(255,176,0,0.12), transparent 30%), linear-gradient(180deg, rgba(5,8,24,0.18), rgba(5,8,24,0.72))',
        }}
        aria-hidden="true"
      />
    </>
  );
}
