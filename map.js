/* contact.html 위치 지도 — OpenFreeMap (Liberty) + MapLibre GL JS */
(function () {
  var el = document.getElementById('map');
  if (!el || typeof maplibregl === 'undefined') return;

  // One Silber Way, Boston, MA 02215
  var BU = [-71.1050, 42.3505]; // [경도, 위도]

  var map = new maplibregl.Map({
    container: el,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: BU,
    zoom: 15.5,
    cooperativeGestures: true // 페이지 스크롤 중 지도가 휠을 가로채지 않도록
  });

  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

  new maplibregl.Marker({ color: '#FF7710' })
    .setLngLat(BU)
    .setPopup(new maplibregl.Popup({ offset: 28 }).setHTML(
      '<strong>Boston University</strong>One Silber Way, Boston, MA 02215'
    ))
    .addTo(map);

  // .reveal 애니메이션 등으로 크기가 바뀌면 다시 맞춤
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { map.resize(); }).observe(el);
  }
})();
