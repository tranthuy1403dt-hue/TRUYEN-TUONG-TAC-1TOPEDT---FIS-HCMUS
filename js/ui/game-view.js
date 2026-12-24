(function (global) {
  'use strict';

  var StoryApp = (global.StoryApp = global.StoryApp || {});
  var Helpers = StoryApp.Helpers;
  var activeCleanup = null;

  function cleanup() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function render(container, handlers) {
    cleanup();
    var h = handlers || {};

    container.innerHTML =
      '<div class="container game-shell">' +
        '<div class="game-toolbar">' +
          '<div class="game-toolbar-left">' +
            '<button type="button" class="btn btn-secondary btn-sm" id="game-back-btn">← Thư viện truyện</button>' +
            '<h1 class="game-toolbar-title">🎮 Lựa Chọn Của Em</h1>' +
            '<span class="badge badge--sun hide-sm">2 màn nhập vai kỹ năng an toàn</span>' +
          '</div>' +
          '<div class="game-toolbar-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" id="game-fullscreen-btn">⛶ Toàn màn hình</button>' +
            '<a class="btn btn-secondary btn-sm" href="game/lua-chon-cua-em.html" target="_blank" rel="noopener">↗ Mở tab riêng</a>' +
          '</div>' +
        '</div>' +
        '<div class="game-frame-shell" id="game-frame-shell">' +
          '<iframe id="game-embed-iframe" class="game-embed-frame" src="game/lua-chon-cua-em.html" title="Game nhập vai Lựa Chọn Của Em" allow="fullscreen; autoplay"></iframe>' +
        '</div>' +
      '</div>';

    var backBtn = container.querySelector('#game-back-btn');
    var fsBtn = container.querySelector('#game-fullscreen-btn');
    var shell = container.querySelector('#game-frame-shell');

    if (backBtn && typeof h.onBack === 'function') {
      backBtn.addEventListener('click', h.onBack);
    }

    function syncFullscreenButton() {
      if (!fsBtn) return;
      var isFs = Boolean(document.fullscreenElement === shell);
      fsBtn.textContent = isFs ? '✕ Thoát toàn màn hình' : '⛶ Toàn màn hình';
    }

    if (fsBtn && shell) {
      fsBtn.addEventListener('click', function () {
        if (document.fullscreenElement === shell) {
          if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
        } else if (shell.requestFullscreen) {
          shell.requestFullscreen().catch(function () {
            if (Helpers) Helpers.showToast('Trình duyệt không cho phép toàn màn hình trong chế độ này — bạn có thể bấm "↗ Mở tab riêng" nhé!', 'info');
          });
        } else if (Helpers) {
          Helpers.showToast('Bạn có thể bấm "↗ Mở tab riêng" để chơi toàn màn hình!', 'info');
        }
      });
    }

    document.addEventListener('fullscreenchange', syncFullscreenButton);
    activeCleanup = function () {
      document.removeEventListener('fullscreenchange', syncFullscreenButton);
    };
  }

  StoryApp.GameView = {
    render: render,
    cleanup: cleanup
  };
})(window);
