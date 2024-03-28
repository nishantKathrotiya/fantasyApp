import React, { useEffect, useRef } from 'react';
import ProductSmokingHero from './Views/ProductSmokingHero';
import AppFooter from './Views/AppFooter';
import Review from './Views/Review';
import Cards from './Views/Cards';
import Test from './Views/test';
import ProductHero from './Views/ProductHero';
import ScrollReveal from 'scrollreveal';

import './Home.css';

function Home() {
  const cardsRef = useRef(null);
  const reviewParentRef = useRef(null);

  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal('.heroTest', { delay: 200, origin: 'bottom', distance: '50px', easing: 'ease-in-out' });
    if (reviewParentRef.current) {
      sr.reveal(reviewParentRef.current, { delay: 200, origin: 'right', distance: '50px', easing: 'ease-in-out' });
    }
    sr.reveal('.atHomeSeprator', { delay: 200, origin: 'left', distance: '50px', easing: 'ease-in-out' });
    sr.reveal('.productSmokingHero', { delay: 200, origin: 'right', distance: '50px', easing: 'ease-in-out' });
    sr.reveal('.appFooter', { delay: 200, origin: 'top', distance: '50px', easing: 'ease-in-out' });

    if (cardsRef.current) {
      sr.reveal(cardsRef.current, { delay: 200, origin: 'bottom', distance: '50px', interval: 200, easing: 'ease-in-out' });
    }

    return () => {
      sr.destroy(); // Clean up the ScrollReveal instance
    };
  }, []);

  return (
    <React.Fragment>
      <div className='heroTest'>
        <Test />
      </div>
      <div ref={reviewParentRef}>
        <Review />
      </div>
      <div className='atHomeSeprator'>
        <Cards ref={cardsRef} />
      </div>
      <ProductSmokingHero className="productSmokingHero" />
      <AppFooter className="appFooter" />
    </React.Fragment>
  );
}

export default Home;
