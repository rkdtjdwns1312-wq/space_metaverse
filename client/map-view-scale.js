export const normalizeMapViewLevel=value=>Number.isInteger(value)&&value>=0&&value<=3?value:0;
export function mapViewScale(rect,bounds,level=0){
  const fit=Math.min(rect.width/bounds.width,rect.height/bounds.height);
  const near=Math.max(fit,rect.width/1200,rect.height/760);
  return near*Math.pow(fit/near,normalizeMapViewLevel(level)/3);
}
