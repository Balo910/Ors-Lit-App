/**
 * Decodes an encoded polyline string into an array of coordinates.
 * @param encoded - The encoded string from ORS
 * @param is3D - Whether to expect an elevation value (Z)
 * @returns Array of [lon, lat] or [lon, lat, elev] coordinates
 */
export function decodeOrsPolyline(
  encoded: string,
  is3D: boolean = false
): number[][] {
  const points: number[][] = [];
  let index = 0;
  const len = encoded.length;

  let lat = 0;
  let lon = 0;
  let elev = 0;

  const precision = 1e5;

  while (index < len) {
    let result = 1;
    let shift = 0;
    let b: number;

    const decodeValue = () => {
      let byte: number;
      let res = 0;
      let shft = 0;
      do {
        byte = encoded.charCodeAt(index++) - 63;
        res |= (byte & 0x1f) << shft;
        shft += 5;
      } while (byte >= 0x20);
      return res & 1 ? ~(res >> 1) : res >> 1;
    };

    lat += decodeValue();
    lon += decodeValue();

    if (is3D) {
      elev += decodeValue();
      points.push([
        +(lon / precision).toFixed(6),
        +(lat / precision).toFixed(6),
        +(elev / precision).toFixed(2),
      ]);
    } else {
      points.push([
        +(lon / precision).toFixed(6),
        +(lat / precision).toFixed(6),
      ]);
    }
  }

  return points;
}
