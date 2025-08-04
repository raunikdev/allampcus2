import TestimonialsCarousel from './components/testimonial.jsx';

const sampleTestimonials = [
  {
    quote: 'This product changed the way we work. Absolutely stellar!',
    author: 'Alex Johnson',
    role: 'CEO, Acme Co.',
  },
  {
    quote: 'Customer support was fast and thoughtful. Highly recommend.',
    author: 'Priya Singh',
    role: 'Product Manager',
  },
  {
    quote: 'Our metrics improved across the board after switching.',
    author: 'Liam Chen',
    role: 'CTO',
  },
];

function App() {
  return (
    <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
      <TestimonialsCarousel testimonials={sampleTestimonials} intervalMs={4000} />
    </div>
  );
}

export default App;
