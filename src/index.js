import { attr, copyURL, scrollReset, updaterFooterYear } from './utilities';
import { scrollIn } from './interactions/scroll-in';
import { countUp } from './interactions/count-up';
import { marquee } from './interactions/marquee';
import { sliderComponent } from './interactions/slider';
import { tabs } from './interactions/tabs';
import { load } from './interactions/load';
import { accordion } from './interactions/accordion';

document.addEventListener('DOMContentLoaded', function () {
  // Comment out for production
  // console.log('Local Script');
  // register gsap plugins if available
  if (gsap.ScrollTrigger !== undefined) {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (gsap.Flip !== undefined) {
    gsap.registerPlugin(Flip);
  }

  //////////////////////////////
  //Global Variables

  //////////////////////////////
  //Control Functions on page load
  const gsapInit = function () {
    let mm = gsap.matchMedia();
    mm.add(
      {
        //This is the conditions object
        isMobile: '(max-width: 767px)',
        isTablet: '(min-width: 768px)  and (max-width: 991px)',
        isDesktop: '(min-width: 992px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (gsapContext) => {
        let { isMobile, isTablet, isDesktop, reduceMotion } = gsapContext.conditions;
        //functional interactions
        load(gsapContext);
        accordion(gsapContext);
        marquee(gsapContext);
        sliderComponent();
        tabs();
        //conditional interactions
        if (!reduceMotion) {
          countUp(gsapContext);
          scrollIn(gsapContext);
        }
      }
    );
  };
  gsapInit();

  //utilities
  copyURL();
  scrollReset();
  updaterFooterYear();
});
