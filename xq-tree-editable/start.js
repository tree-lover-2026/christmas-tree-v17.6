/* 本地启动器：用上面的 config.js 启动原版 XT.Engine，不再依赖加密链接。 */
(function () {
  if (!window.XT || !window.XR) {
    document.body.innerHTML = '<div style="color:#fff;font:16px sans-serif;padding:30px">engine.min.js / loader.js 没有加载成功</div>';
    return;
  }
  window.XR.start({
    data: { c: window.XQ_CONFIG },
    fonts: 'fonts/'
  });
})();
