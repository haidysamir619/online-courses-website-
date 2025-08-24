

var scroll = document.getElementById('scroll');

window.onscroll = function () {
  if (document.documentElement.scrollTop > 100 || document.body.scrollTop > 100) {
    scroll.style.display = 'block';
  } else {
    scroll.style.display = 'none';
  }
};


  function equalizeCards() {
    const cards = document.querySelectorAll('.popular-courses .box');
    let maxHeight = 0;

    // reset heights first
    cards.forEach(card => {
      card.style.height = "auto";
    });

    // find max height
    cards.forEach(card => {
      if (card.offsetHeight > maxHeight) {
        maxHeight = card.offsetHeight;
      }
    });

    // apply max height
    cards.forEach(card => {
      card.style.height = maxHeight + "px";
    });
  }

  // run on load
  window.addEventListener('load', equalizeCards);
  // run on resize
  window.addEventListener('resize', equalizeCards);
  
  function equalizeCardsprice() {
    const cardsprice = document.querySelectorAll('.pricing .box');
    let maxHeight = 0;

    // reset heights first
    cardsprice.forEach(cardprice => {
      cardprice.style.height = "auto";
    });

    // find max height
    cardsprice.forEach(cardprice => {
      if (cardprice.offsetHeight > maxHeight) {
        maxHeight = cardprice.offsetHeight;
      }
    });

    // apply max height
    cardsprice.forEach(cardprice => {
      cardprice.style.height = maxHeight + "px";
    });
  }

  // run on load
  window.addEventListener('load', equalizeCardsprice);
  // run on resize
  window.addEventListener('resize', equalizeCardsprice);

