import { attr, copyURL, scrollReset, updaterFooterYear, checkContainer } from './utilities';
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
          console.log('hi');
          items.forEach((item, index) => {
            const visual = visuals[index];
            if (!item || !visual) return;

            //utility function to activate or de-activate item
            const activateItem = function (index, activate = true) {
              //get the matching items
              const visual = visuals[index];
              const item = items[index];
              // const tab = tabLinks[index]
              if (activate) {
                visual.classList.add(ACTIVE_CLASS);
                item.classList.add(ACTIVE_CLASS);
              } else {
                visual.classList.remove(ACTIVE_CLASS);
                item.classList.remove(ACTIVE_CLASS);
              }
            };
            const visualTL = gsap.timeline({
              scrollTrigger: {
                trigger: item,
                start: 'top center',
                end: 'bottom center',
                markers: false,
                scrub: true,
                onEnter: () => {
                  activateItem(index);
                },
                onLeave: () => {
                  // don't remove class on leave of the last item
                  if (index !== items.length - 1) {
                    activateItem(index, false);
                  }
                },
                onEnterBack: () => {
                  activateItem(index);
                },
                onLeaveBack: () => {
                  // don't remove class on leaveback of the first item
                  if (index !== 0) {
                    activateItem(index, false);
                  }
                },
              },
            });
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
