// The only <style> tag on the site. It holds the page-load sequence: the name rises into place,
// then the portrait rises from the bottom edge. Nothing else on the page moves by itself.
export default function Keyframes() {
  return (
    <style>{`
      @keyframes rise {
        from { transform: translateY(105%); }
      }
      @keyframes portrait-in {
        from { transform: translateY(100%); }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-motion] { animation: none !important; }
      }
    `}</style>
  )
}