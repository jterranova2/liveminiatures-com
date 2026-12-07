/* San Francisco opening camera and data-view framing. Elevation is measured
 * above the water, not off vertical; frame points are lat / lon / model height. */
const skylineFrame = [
  [37.829,-122.479,.45], [37.807,-122.474,.45],
  [37.809,-122.367,.55], [37.794,-122.378,.60],
  [37.7897,-122.3968,1.52], [37.789,-122.404,.60],
  [37.766,-122.426,.10], [37.773,-122.472,.18],
];
const cityFrame = [
  [37.811,-122.502,.05], [37.810,-122.381,.15],
  [37.732,-122.510,.05], [37.728,-122.383,.05],
];
const corridorFrame = [
  [37.806,-122.491,.05], [37.802,-122.380,.10],
  [37.728,-122.495,.05], [37.720,-122.377,.05],
];

function fitSfPreset(view, close = false) {
  const phone = pe();
  const scenic = view === "none";
  const cityWide = view === "construction";
  const demoFrame=phone
    ? [[37.787,-122.458,.1],[37.784,-122.403,.1],[37.743,-122.454,.1],[37.744,-122.401,.1]]
    : [[37.787,-122.486,.1],[37.787,-122.392,.1],[37.742,-122.486,.1],[37.742,-122.392,.1]];
  const recipe = view === "addresses" ? {az:0,el:87,pad:.04,lift:0,frame:demoFrame} : close ? l.close : scenic
    ? { az: phone ? 62 : 40, el: phone ? 41 : 32, pad: phone ? .045 : .058, lift: 0, frame: skylineFrame }
    : view === "outage"
      ? { az: phone ? 40 : 24, el: 55, pad: .06, lift: 0, frame: cityFrame }
      : { az: 0, el: cityWide ? 87 : 86, pad: .065, lift: 0, frame: cityWide ? cityFrame : corridorFrame };
  sfCameraEnvelope = null;
  Y.minPolarAngle = .035;
  Y.minZoom = l.zoom[0];
  const damping = Y.enableDamping;
  Y.enableDamping = false;
  Y.update(); // Consume any impulse before setting a new view.
  d(recipe, X, Y.target, l.inset?.());
  if (scenic && !close) {
    X.zoom *= phone ? .84 : .80;
    const shift = new r().setFromMatrixColumn(X.matrixWorld, 1)
      .multiplyScalar((X.top - X.bottom) / X.zoom * (phone ? .025 : .035));
    shift.addScaledVector(new r().setFromMatrixColumn(X.matrixWorld, 0),
      (X.right - X.left) / X.zoom * (phone ? .025 : .03));
    Y.target.add(shift);
    X.position.add(shift);
  }
  X.updateProjectionMatrix();
  Y.update();
  Y.enableDamping = damping;
  if (scenic && !close) {
    // Preserve the exact hero fit without unbounding orbit/pan. Extend the
    // existing travel limits only as far as this fitted viewport needs.
    sfCameraEnvelope = { ...He(), centerX: Y.target.x, centerZ: Y.target.z };
  }
  Ee = X.zoom;
  document.body.dataset.cameraView = view === "none" ? "map" : view;
  L = true;
}
