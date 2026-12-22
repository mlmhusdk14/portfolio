(function () {
  'use strict';

  // 모바일 메뉴
  var header = document.querySelector('.header');
  var menuBtn = document.querySelector('.btn-menu');
  var menuText = menuBtn && menuBtn.querySelector('.blind');

  function setMenu(open) {
    header.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuText.textContent = open ? '메뉴 닫기' : '메뉴 열기';
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(!header.classList.contains('is-open'));
    });

    header.querySelectorAll('.gnb__link').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  // 롤링: 끊김 없이 이어지도록 목록 복제
  var track = document.querySelector('.marquee__track');

  if (track) {
    var list = track.querySelector('.marquee__list');
    var minWidth = window.innerWidth * 1.2;

    while (track.scrollWidth < minWidth * 2) {
      track.appendChild(list.cloneNode(true));
    }
    // 전체를 한 번 더 복제해 -50% 이동 시 이음매가 보이지 않게 함
    Array.prototype.slice.call(track.children).forEach(function (item) {
      track.appendChild(item.cloneNode(true));
    });

    // 화면 너비와 관계없이 일정한 속도(초당 65px)로 흐르게 함
    track.style.animationDuration = Math.round(track.scrollWidth / 2 / 65) + 's';
  }

  // 메일 주소 복사
  var copyBtn = document.querySelector('.js-copy');
  var copyStatus = document.querySelector('.js-copy-status');

  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener('click', function () {
      var copyText = copyBtn.querySelector('.js-copy-text');
      var label = copyText.textContent;

      navigator.clipboard.writeText(copyBtn.dataset.copy).then(function () {
        copyText.textContent = '복사했어요';
        copyStatus.textContent = '메일 주소를 복사했습니다.';

        setTimeout(function () {
          copyText.textContent = label;
          copyStatus.textContent = '';
        }, 2000);
      });
    });
  }

  // 연락처 영역 커서 조명
  var spotlight = document.querySelector('.js-spotlight');

  if (spotlight) {
    spotlight.addEventListener('mousemove', function (e) {
      var rect = spotlight.getBoundingClientRect();
      spotlight.style.setProperty('--x', e.clientX - rect.left + 'px');
      spotlight.style.setProperty('--y', e.clientY - rect.top + 'px');
    });
  }

  // TOP 버튼: 첫 화면을 지나면 노출
  var topBtn = document.querySelector('.btn-top');

  function toggleTopBtn() {
    topBtn.classList.toggle('is-show', window.scrollY > 480);
  }

  if (topBtn) {
    toggleTopBtn();
    window.addEventListener('scroll', toggleTopBtn, { passive: true });
  }
})();
