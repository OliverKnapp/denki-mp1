/*
  Coordinate system note:
  In SVG, (0, 0) is the top-left corner of the sheet (measured in millimeters).
  - Increasing x moves RIGHT
  - Increasing y moves DOWN (so subtracting moves UP)
*/

const SVG_NS = "http://www.w3.org/2000/svg";


// --- Helper functions for drawing basic shapes ---

// Give every shape a black outline and no fill color
function setStyle(shape) {
  shape.setAttribute("fill", "none");
  shape.setAttribute("stroke", "black");
  shape.setAttribute("stroke-width", "1.2");
  shape.setAttribute("stroke-linejoin", "miter");
  shape.setAttribute("stroke-linecap", "square");
}

// Draw a rectangle starting at top-left corner (x, y)
function addRect(svg, x, y, width, height) {
  const rect = document.createElementNS(SVG_NS, "rect");
  rect.setAttribute("x", x);
  rect.setAttribute("y", y);
  rect.setAttribute("width", width);
  rect.setAttribute("height", height);

  setStyle(rect);
  svg.appendChild(rect);
}

// Draw a square starting at top-left corner (x, y)
function addSquare(svg, x, y, size) {
  addRect(svg, x, y, size, size);
}

// Draw a circle centered at (centerX, centerY)
function addCircle(svg, centerX, centerY, radius) {
  const circle = document.createElementNS(SVG_NS, "circle");
  circle.setAttribute("cx", centerX);
  circle.setAttribute("cy", centerY);
  circle.setAttribute("r", radius);

  setStyle(circle);
  svg.appendChild(circle);
}

// Draw a triangle from three corner points: (x1, y1), (x2, y2), (x3, y3)
function addTriangle(svg, x1, y1, x2, y2, x3, y3) {
  const triangle = document.createElementNS(SVG_NS, "polygon");

  const corner1 = x1 + "," + y1;
  const corner2 = x2 + "," + y2;
  const corner3 = x3 + "," + y3;
  triangle.setAttribute("points", corner1 + " " + corner2 + " " + corner3);

  setStyle(triangle);
  svg.appendChild(triangle);
}


// --- Drawing 1: Dog (Vivien Kreiter, A4 landscape: 297 x 210 mm) ---

function drawDog(svg) {
  const pageWidth = 297;
  const headSize = pageWidth / 5;
  const headX = 80;
  const headY = 30;
  const headCenterX = headX + headSize / 2;
  const headMiddleY = headY + headSize / 2;

  // 1. Head square
  addSquare(svg, headX, headY, headSize);

  // 2. Two equal triangles on the left and right sides of the head (ears)
  const earLength = 0.55 * headSize;

  // Left ear
  addTriangle(
    svg,
    headX, headY,
    headX, headY + headSize,
    headX - earLength, headMiddleY
  );

  // Right ear
  addTriangle(
    svg,
    headX + headSize, headY,
    headX + headSize, headY + headSize,
    headX + headSize + earLength, headMiddleY
  );

  // 3. Two equal eye circles in the upper part of the head
  const eyeDiameter = headSize / 4;
  const eyeRadius = eyeDiameter / 2;
  const eyeY = headY + 0.25 * headSize;

  // Placed symmetrically around the horizontal center (0.5 ± 0.175)
  const leftEyeX = headX + 0.325 * headSize;
  const rightEyeX = headX + 0.675 * headSize;

  addCircle(svg, leftEyeX, eyeY, eyeRadius);
  addCircle(svg, rightEyeX, eyeY, eyeRadius);

  // 4. Small downward-pointing triangle below the eyes (nose)
  const noseWidth = eyeDiameter;
  const noseHeight = 0.27 * headSize;
  const noseTopY = headY + 0.48 * headSize;

  addTriangle(
    svg,
    headCenterX - noseWidth / 2, noseTopY,
    headCenterX + noseWidth / 2, noseTopY,
    headCenterX, noseTopY + noseHeight
  );

  // 5. Large body rectangle starting at the bottom-center of the head
  const bodyX = headCenterX;
  const bodyY = headY + headSize;
  const bodyWidth = 2 * headSize;
  const bodyHeight = headSize;

  addRect(svg, bodyX, bodyY, bodyWidth, bodyHeight);

  // 6. Two equal leg squares below the body (flush left and flush right)
  const legSize = bodyWidth / 4;
  const legY = bodyY + bodyHeight;
  const leftLegX = bodyX;
  const rightLegX = bodyX + bodyWidth - legSize;

  addSquare(svg, leftLegX, legY, legSize);
  addSquare(svg, rightLegX, legY, legSize);

  // 7. Narrow vertical tail rectangle centered on the top-right corner of the body
  const tailWidth = bodyWidth / 5;
  const tailHeight = bodyHeight;
  const tailX = bodyX + bodyWidth - tailWidth / 2;
  const tailY = bodyY - tailHeight / 2;

  addRect(svg, tailX, tailY, tailWidth, tailHeight);
}


// --- Drawing 2: Snowman (Oliver Knapp, A4 portrait: 210 x 297 mm) ---

function drawSnowman(svg) {
  const pageWidth = 210;
  const centerX = pageWidth / 2;

  // 1. Bottom circle centered near the bottom of the page (7 mm margin from y = 297)
  const bottomDiameter = 94;
  const bottomRadius = bottomDiameter / 2;
  const bottomY = 290 - bottomRadius;

  addCircle(svg, centerX, bottomY, bottomRadius);

  // 2. Middle circle (3/4 of bottom circle), touching the top of the bottom circle
  const middleDiameter = (3 / 4) * bottomDiameter;
  const middleRadius = middleDiameter / 2;
  const middleY = bottomY - bottomRadius - middleRadius;

  addCircle(svg, centerX, middleY, middleRadius);

  // 3. Top circle (3/4 of middle circle), touching the top of the middle circle
  const topDiameter = (3 / 4) * middleDiameter;
  const topRadius = topDiameter / 2;
  const topY = middleY - middleRadius - topRadius;

  addCircle(svg, centerX, topY, topRadius);

  // 4. Two adjacent squares forming the hat brim directly above the top circle
  const brimSize = topDiameter / 2;
  const brimY = topY - topRadius - brimSize;

  addSquare(svg, centerX - brimSize, brimY, brimSize);
  addSquare(svg, centerX, brimY, brimSize);

  // 5. Top hat square centered above the two brim squares
  const hatSize = (2 / 3) * topDiameter;
  const hatX = centerX - hatSize / 2;
  const hatY = brimY - hatSize;

  addSquare(svg, hatX, hatY, hatSize);

  // 6. Two small eye circles in the upper part of the top circle with equal horizontal gaps
  const eyeDiameter = topDiameter / 10;
  const eyeRadius = eyeDiameter / 2;
  const eyeY = topY - 0.5 * topRadius;

  // Use the Pythagorean theorem to find how wide the circle is at eye height
  const verticalDistance = eyeY - topY;
  const halfWidthAtEyeLevel = Math.sqrt(
    topRadius * topRadius - verticalDistance * verticalDistance
  );
  const circleWidthAtEyeLevel = 2 * halfWidthAtEyeLevel;

  // Split the leftover horizontal space into 3 equal gaps (left, middle, right)
  const gap = (circleWidthAtEyeLevel - 2 * eyeDiameter) / 3;
  const eyeOffset = gap / 2 + eyeRadius;

  addCircle(svg, centerX - eyeOffset, eyeY, eyeRadius);
  addCircle(svg, centerX + eyeOffset, eyeY, eyeRadius);

  // 7. Right-pointing nose triangle whose base sits vertically in the center of the top circle
  const noseBase = topDiameter / 3;
  const noseSide = 2 * noseBase;
  const halfBase = noseBase / 2;

  // Use the Pythagorean theorem to find how far the tip extends to the right
  const noseLength = Math.sqrt(noseSide * noseSide - halfBase * halfBase);

  addTriangle(
    svg,
    centerX, topY - halfBase,
    centerX, topY + halfBase,
    centerX + noseLength, topY
  );
}


// --- Run both drawings ---

const dogSvg = document.getElementById("dog-drawing");
const snowmanSvg = document.getElementById("snowman-drawing");

if (dogSvg) {
  drawDog(dogSvg);
}

if (snowmanSvg) {
  drawSnowman(snowmanSvg);
}
