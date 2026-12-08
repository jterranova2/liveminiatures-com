/** Narrow desktop windows frame downtown instead of scaling down the entire wide photo. */
export function sfSplitOpening(width       ,height       ){
  const aspect=width/Math.max(1,height);
  return width>640&&width<=1280&&aspect<=1.34
    ? {km:Math.max(8.25,Math.min(9,8.65+(aspect-1.1)*1.4)), x:.56, y:.46}
    : null;
}
