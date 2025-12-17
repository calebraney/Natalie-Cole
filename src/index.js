import {
  attr,
  copyURL,
  scrollReset,
  updaterFooterYear,
  checkContainer,
  getClipDirection,
} from './utilities';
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

  const decades = function () {
    const ANIMATION_ID = 'decades';
    // console.log('test');
    const WRAP = '[data-ix-decades="wrap"]';
    const ITEM = '[data-ix-decades="item"]';
    const VISUAL = '[data-ix-decades="visual"]';
    const ACTIVE_CLASS = 'is-active';

    //elements
    const wraps = document.querySelectorAll(WRAP);
    if (wraps.length === 0) return;
    wraps.forEach((wrap) => {
      const items = [...wrap.querySelectorAll(ITEM)];
      const visuals = [...wrap.querySelectorAll(VISUAL)];
      //update active classes
      visuals.forEach((visual, index) => {
        if (index === 0) {
          visual.classList.add(ACTIVE_CLASS);
        } else {
          visual.classList.remove(ACTIVE_CLASS);
        }
      });

      let animation = function (smallBreakpoint) {
        //desktop interaction
        if (!smallBreakpoint) {
          items.forEach((item, index) => {
            const visual = visuals[index];
            if (!item || !visual) return;
            visual.style.zIndex = items.length - index;

            //for all but the first item
            if (index !== 0) {
              const visualIn = gsap.timeline({
                paused: true,
                scrollTrigger: {
                  trigger: item,
                  start: 'top bottom',
                  end: 'top center',
                  markers: false,
                  scrub: true,
                },
              });
              visualIn.fromTo(
                visual,
                { clipPath: getClipDirection('bottom') },
                { clipPath: getClipDirection('full'), duration: 1 }
              );
            }
            //for all but the last item
            if (index !== items.length - 1) {
              const visualOut = gsap.timeline({
                paused: true,
                scrollTrigger: {
                  trigger: item,
                  start: 'bottom bottom',
                  end: 'bottom center',
                  markers: false,
                  scrub: true,
                },
              });
              visualOut.fromTo(
                visual,
                { clipPath: getClipDirection('full') },
                { clipPath: getClipDirection('top'), duration: 1 }
              );
            }
          });
        } else {
        }
      };

      //check breakpoint and run callback.
      const breakpoint = attr('small', wrap.getAttribute(`data-ix-${ANIMATION_ID}`));
      checkContainer(items[0], breakpoint, animation);
    });
  };

  //////////////////////////////
  //Control Functions on page load
  const gsapInit = function () {
    //match media interactions
    let mm = gsap.matchMedia();
    mm.add(
      {
        screen: '(width > 0px)', //required for the callback to run regardless.
        reduceMotion: '(prefers-reduced-motion: reduce)',
        highContrast: '(prefers-contrast: more)',
        noHover: '(hover: none)',
      },
      (gsapContext) => {
        let { reduceMotion, highContrast, noHover } = gsapContext.conditions;
        //functional interactions with conditional properties.
        load(reduceMotion);

        //conditional interactions (if reduce motion is off)
        if (!reduceMotion) {
          countUp();
          scrollIn();
        }
      }
    );
    //other interactions
    accordion();
    marquee();
    sliderComponent();
    tabs();
    decades();
  };
  gsapInit();

  //utilities
  copyURL();
  scrollReset();
  updaterFooterYear();
});
