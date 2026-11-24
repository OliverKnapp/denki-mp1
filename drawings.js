(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const STROKE_ATTRS = {
    fill: "none",
    stroke: "#000000",
    "stroke-width": "1.2",
    "stroke-linejoin": "miter",
    "stroke-linecap": "square",
  };

  function createShape(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries({ ...STROKE_ATTRS, ...attrs })) {
      el.setAttribute(key, String(value));
    }
    return el;
  }

  function addRect(svg, x, y, width, height) {
    svg.appendChild(createShape("rect", { x, y, width, height }));
  }

  function addCircle(svg, cx, cy, r) {
    svg.appendChild(createShape("circle", { cx, cy, r }));
  }

  function addPolygon(svg, points) {
    const serialized = points.map(([x, y]) => `${x},${y}`).join(" ");
    svg.appendChild(createShape("polygon", { points: serialized }));
  }

  function drawLandscapeFigure(svg) {
    const W = 297;
    const s = W / 5;
    const x0 = 80;
    const y0 = 30;

    // 1. Head square in upper-left area
    addRect(svg, x0, y0, s, s);

    // 2. Left and right equal triangles touching full side edges of square
    const hEar = 0.55 * s;
    const yMid = y0 + s / 2;
    addPolygon(svg, [
      [x0, y0],
      [x0, y0 + s],
      [x0 - hEar, yMid],
    ]);
    addPolygon(svg, [
      [x0 + s, y0],
      [x0 + s, y0 + s],
      [x0 + s + hEar, yMid],
    ]);

    // 3. Two equal eye circles in upper third of square
    const dEye = s / 4;
    const rEye = dEye / 2;
    const yEye = y0 + 0.25 * s;
    addCircle(svg, x0 + 0.325 * s, yEye, rEye);
    addCircle(svg, x0 + 0.675 * s, yEye, rEye);

    // 4. Small downward-pointing nose triangle below the eyes
    const wNose = dEye;
    const hNose = 0.27 * s;
    const yNoseTop = y0 + 0.48 * s;
    const xCenter = x0 + s / 2;
    addPolygon(svg, [
      [xCenter - wNose / 2, yNoseTop],
      [xCenter + wNose / 2, yNoseTop],
      [xCenter, yNoseTop + hNose],
    ]);

    // 5. Body rectangle starting at midpoint of square's bottom edge
    const xBody = x0 + s / 2;
    const yBody = y0 + s;
    const wBody = 2 * s;
    const hBody = s;
    addRect(svg, xBody, yBody, wBody, hBody);

    // 6. Two equal leg squares below body rectangle (flush left & flush right)
    const sLeg = wBody / 4;
    const yLeg = yBody + hBody;
    addRect(svg, xBody, yLeg, sLeg, sLeg);
    addRect(svg, xBody + wBody - sLeg, yLeg, sLeg, sLeg);

    // 7. Narrow vertical tail rectangle centered on top-right corner of body
    const wTail = wBody / 5;
    const hTail = hBody;
    addRect(
      svg,
      xBody + wBody - wTail / 2,
      yBody - hTail / 2,
      wTail,
      hTail
    );
  }

  function drawPortraitFigure(svg) {
    const W = 210;
    const cx = W / 2;

    // 1. Bottom circle centered in lower third
    const d1 = 94;
    const r1 = d1 / 2;
    const cy1 = 290 - r1;
    addCircle(svg, cx, cy1, r1);

    // 2. Middle circle (3/4 of bottom circle)
    const d2 = (3 / 4) * d1;
    const r2 = d2 / 2;
    const cy2 = cy1 - r1 - r2;
    addCircle(svg, cx, cy2, r2);

    // 3. Top circle (3/4 of middle circle)
    const d3 = (3 / 4) * d2;
    const r3 = d3 / 2;
    const cy3 = cy2 - r2 - r3;
    addCircle(svg, cx, cy3, r3);

    // 4. Two adjacent hat-brim squares touching top of top circle
    const sBrim = d3 / 2;
    const yBrim = cy3 - r3 - sBrim;
    addRect(svg, cx - sBrim, yBrim, sBrim, sBrim);
    addRect(svg, cx, yBrim, sBrim, sBrim);

    // 5. Top hat square centered above the two brim squares
    const sTop = (2 / 3) * d3;
    const yTop = yBrim - sTop;
    addRect(svg, cx - sTop / 2, yTop, sTop, sTop);

    // 6. Two eye circles in upper third of top circle with equal horizontal gaps
    const dEye = d3 / 10;
    const rEye = dEye / 2;
    const yEye = cy3 - 0.5 * r3;
    const halfChord = Math.sqrt(r3 * r3 - (yEye - cy3) * (yEye - cy3));
    const chord = 2 * halfChord;
    const gap = (chord - 2 * dEye) / 3;
    const dx = gap / 2 + rEye;
    addCircle(svg, cx - dx, yEye, rEye);
    addCircle(svg, cx + dx, yEye, rEye);

    // 7. Right-pointing nose triangle whose base is centered at top circle's center
    const b = d3 / 3;
    const leg = 2 * b;
    const hNose = Math.sqrt(leg * leg - (b / 2) * (b / 2));
    addPolygon(svg, [
      [cx, cy3 - b / 2],
      [cx, cy3 + b / 2],
      [cx + hNose, cy3],
    ]);
  }

  function render() {
    const landscapeSvg = document.getElementById("figure-landscape");
    const portraitSvg = document.getElementById("figure-portrait");
    if (landscapeSvg) drawLandscapeFigure(landscapeSvg);
    if (portraitSvg) drawPortraitFigure(portraitSvg);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
