import { useCallback, useRef } from 'react';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import VoiceWidget from './components/VoiceWidget.jsx';
import Footer from './components/Footer.jsx';

/**
 * App — Root component.
 *
 * Single-page layout: Hero → Features → VoiceWidget → Footer
 *
 * The Hero CTA scrolls to the demo section and the VoiceWidget
 * handles the full Vapi voice interaction lifecycle.
 */
export default function App() {
  const demoRef = useRef(null);

  const scrollToDemo = useCallback(() => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  return (
    <div className="min-h-screen bg-bg">
      <Hero onTalkClick={scrollToDemo} />
      <Features />
      <div ref={demoRef}>
        <VoiceWidget />
      </div>
      <Footer />
    </div>
  );
}
