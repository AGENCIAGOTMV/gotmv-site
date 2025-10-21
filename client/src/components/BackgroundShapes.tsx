export default function BackgroundShapes() {
  return (
    <>
      {/* Forma Geométrica Esquerda */}
      <div
        className="fixed top-1/4 -left-40 w-80 h-80 rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(21, 203, 224, 0.25) 0%, rgba(21, 203, 224, 0.1) 50%, transparent 70%)',
          animation: 'float 12s ease-in-out infinite',
          animationDelay: '2s',
          filter: 'blur(40px)',
        }}
      />
      
      {/* Forma Geométrica Centro */}
      <div
        className="fixed bottom-20 left-1/3 w-96 h-96 rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(0, 170, 188, 0.3) 0%, rgba(0, 170, 188, 0.12) 50%, transparent 70%)',
          animation: 'float 18s ease-in-out infinite',
          animationDelay: '4s',
          filter: 'blur(50px)',
        }}
      />

      {/* Linhas Diagonais Decorativas */}
      <div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-10"
        style={{
          background: `
            linear-gradient(45deg, transparent 48%, rgba(21, 203, 224, 0.3) 49%, rgba(21, 203, 224, 0.3) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(0, 170, 188, 0.2) 49%, rgba(0, 170, 188, 0.2) 51%, transparent 52%)
          `,
          backgroundSize: '100px 100px',
        }}
      />
    </>
  );
}

