export const renderContent = ({
  topImage,
  intro,
  timer,
  promotion = '',
  categoriesBeforeIntro,
  categoriesAfterIntro,
  introPosition,
  timerPosition,
  promotionPosition = 'afterTopImage',
}) => {
  const positions = {
    beforeTopImage: {
      intro: introPosition === 'beforeTopImage' ? intro : '',
      timer: timerPosition === 'beforeTopImage' ? timer : '',
    },
    afterTopImage: {
      intro: introPosition === 'afterTopImage' ? intro : '',
      timer: timerPosition === 'afterTopImage' ? timer : '',
    },
    afterFreebies: {
      intro: introPosition === 'afterFreebies' ? intro : '',
      timer: timerPosition === 'afterFreebies' ? timer : '',
    },
  };

  const promotionAt = (position) => (promotionPosition === position ? promotion : '');
  const introWithPromotion = (position) =>
    introPosition === position
      ? `${positions[position].intro}${promotionPosition === 'afterIntro' ? promotion : ''}`
      : '';

  return [
    promotionAt('beforeTopImage'),
    introWithPromotion('beforeTopImage'),
    positions.beforeTopImage.timer,
    topImage,
    promotionAt('afterTopImage'),
    introWithPromotion('afterTopImage'),
    positions.afterTopImage.timer,
    categoriesBeforeIntro,
    promotionAt('afterFreebies'),
    introWithPromotion('afterFreebies'),
    positions.afterFreebies.timer,
    categoriesAfterIntro,
  ].join('');
};
