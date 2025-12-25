const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 1300;
canvas.height = 700;

// 검은 배경
ctx.fillStyle = "black";
ctx.fillRect(0, 0, canvas.width, canvas.height);

// 흰색 선 기본값
ctx.strokeStyle = "white";
ctx.lineWidth = 3;
ctx.lineCap = "round";

let painting = false;

function startPainting() {
  painting = true;
}

function stopPainting() {
  painting = false;
  ctx.beginPath();
}

function draw(e) {
  if (!painting) return;

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
}

canvas.addEventListener("mousedown", startPainting);
canvas.addEventListener("mouseup", stopPainting);
canvas.addEventListener("mouseleave", stopPainting);
canvas.addEventListener("mousemove", draw);


function useBrush() {
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "white";
}

function useEraser() {
  ctx.globalCompositeOperation = "source-over"; // 기본 그리기 모드
  ctx.strokeStyle = "black";                   // 배경색과 동일
  ctx.lineWidth = 20;                          // 지우개는 두껍게
}

function useBrush() {
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;
}

