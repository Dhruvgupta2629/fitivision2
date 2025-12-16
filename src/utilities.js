import * as posenet from "@tensorflow-models/posenet";
import * as tf from "@tensorflow/tfjs";

// Visualization parameters
const color = "aqua";
const boundingBoxColor = "red";
const lineWidth = 2;

export const tryResNetButtonName = "tryResNetButton";
export const tryResNetButtonText = "[New] Try ResNet50";
const tryResNetButtonTextCss = "width:100%;text-decoration:underline;";
const tryResNetButtonBackgroundCss = "background:#e61d5f;";

// Platform checks
function isAndroid() {
  return /Android/i.test(navigator.userAgent);
}
function isiOS() {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent);
}
export function isMobile() {
  return isAndroid() || isiOS();
}
function setDatGuiPropertyCss(propertyText, liCssString, spanCssString = "") {
  var spans = document.getElementsByClassName("property-name");
  for (var i = 0; i < spans.length; i++) {
    var text = spans[i].textContent || spans[i].innerText;
    if (text == propertyText) {
      spans[i].parentNode.parentNode.style = liCssString;
      if (spanCssString !== "") {
        spans[i].style = spanCssString;
      }
    }
  }
}
export function updateTryResNetButtonDatGuiCss() {
  setDatGuiPropertyCss(
    tryResNetButtonText,
    tryResNetButtonBackgroundCss,
    tryResNetButtonTextCss
  );
}
// Loading UI toggle
export function toggleLoadingUI(showLoadingUI, loadingDivId = "loading", mainDivId = "main") {
  if (showLoadingUI) {
    document.getElementById(loadingDivId).style.display = "block";
    document.getElementById(mainDivId).style.display = "none";
  } else {
    document.getElementById(loadingDivId).style.display = "none";
    document.getElementById(mainDivId).style.display = "block";
  }
}

function toTuple({ y, x }) {
  return [y, x];
}
// Drawing utilities
export function drawPoint(ctx, y, x, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
}
export function drawSegment([ay, ax], [by, bx], color, scale, ctx) {
  ctx.beginPath();
  ctx.moveTo(ax * scale, ay * scale);
  ctx.lineTo(bx * scale, by * scale);
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = color;
  ctx.stroke();
}
export function drawSkeleton(keypoints, minConfidence, ctx, scale = 1) {
  const adjacentKeyPoints = posenet.getAdjacentKeyPoints(
    keypoints,
    minConfidence
  );
  adjacentKeyPoints.forEach((keypoints) => {
    drawSegment(
      toTuple(keypoints[0].position),
      toTuple(keypoints[1].position),
      color,
      scale,
      ctx
    );
  });
}
export function drawKeypoints(keypoints, minConfidence, ctx, scale = 1) {
  for (let i = 0; i < keypoints.length; i++) {
    const keypoint = keypoints[i];
    if (keypoint.score < minConfidence) {
      continue;
    }
    const { y, x } = keypoint.position;
    drawPoint(ctx, y * scale, x * scale, 3, color);
  }
}
export function drawBoundingBox(keypoints, ctx) {
  const boundingBox = posenet.getBoundingBox(keypoints);
  ctx.rect(
    boundingBox.minX,
    boundingBox.minY,
    boundingBox.maxX - boundingBox.minX,
    boundingBox.maxY - boundingBox.minY
  );
  ctx.strokeStyle = boundingBoxColor;
  ctx.stroke();
}
export async function renderToCanvas(a, ctx) {
  const [height, width] = a.shape;
  const imageData = new ImageData(width, height);
  const data = await a.data();
  for (let i = 0; i < height * width; ++i) {
    const j = i * 4;
    const k = i * 3;
    imageData.data[j + 0] = data[k + 0];
    imageData.data[j + 1] = data[k + 1];
    imageData.data[j + 2] = data[k + 2];
    imageData.data[j + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
}
export function renderImageToCanvas(image, size, canvas) {
  canvas.width = size[0];
  canvas.height = size[1];
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0);
}
export function drawHeatMapValues(heatMapValues, outputStride, canvas) {
  const ctx = canvas.getContext("2d");
  const radius = 5;
  const scaledValues = heatMapValues.mul(tf.scalar(outputStride, "int32"));
  drawPoints(ctx, scaledValues, radius, color);
}
function drawPoints(ctx, points, radius, color) {
  const data = points.buffer().values;
  for (let i = 0; i < data.length; i += 2) {
    const pointY = data[i];
    const pointX = data[i + 1];
    if (pointX !== 0 && pointY !== 0) {
      ctx.beginPath();
      ctx.arc(pointX, pointY, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    }
  }
}

// Exercise Correction Logic

// Helper to calculate angle between three points (in degrees)
function getAngle(p1, p2, p3) {
  const angle = Math.atan2(p3.y - p2.y, p3.x - p2.x) -
    Math.atan2(p1.y - p2.y, p1.x - p2.x);
  let degrees = angle * (180 / Math.PI);
  if (degrees < 0) degrees += 360;
  return degrees;
}

// Squat form checker based on left knee angle
export function checkSquatForm(keypoints, minConfidence = 0.5) {
  const parts = {};
  keypoints.forEach(kp => {
    if (kp.score > minConfidence) parts[kp.part] = kp.position;
  });
  if (parts['leftHip'] && parts['leftKnee'] && parts['leftAnkle']) {
    const kneeAngle = getAngle(parts['leftHip'], parts['leftKnee'], parts['leftAnkle']);
    if (kneeAngle > 85 && kneeAngle < 125) {
      return { status: "correct", angle: kneeAngle };
    } else {
      return { status: "incorrect", angle: kneeAngle };
    }
  }
  return { status: "not detected" };
}

// Draw feedback banner on the canvas
function drawFeedbackBanner(ctx, status, angle) {
  ctx.font = "24px Arial";
  ctx.textAlign = "center";
  const message = status === "correct" ? 
    "Good Squat!" : status === "incorrect" ? 
    `Knee Angle: ${Math.round(angle)}° – Try again!` : 
    "User Not Detected";
  ctx.fillStyle = status === "correct" ? "#20e620" : 
    status === "incorrect" ? "#e62020" : "#2020e6";
  ctx.fillRect(0, 0, 320, 40); // Draw banner
  ctx.fillStyle = "#fff";
  ctx.fillText(message, 160, 30);
}

// Main per-frame function (to be called after PoseNet inference)
export async function poseDetectionFrame(pose, ctx) {
  drawKeypoints(pose.keypoints, 0.5, ctx, 1);
  drawSkeleton(pose.keypoints, 0.5, ctx, 1);
  drawBoundingBox(pose.keypoints, ctx);
  // Exercise correction and feedback
  const result = checkSquatForm(pose.keypoints, 0.5);
  drawFeedbackBanner(ctx, result.status, result.angle);
}
export const API_BASE = "http://localhost:3000/api";