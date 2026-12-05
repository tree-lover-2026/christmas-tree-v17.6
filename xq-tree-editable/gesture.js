/* 手势交互：MediaPipe HandLandmarker -> 原引擎的 orb 相机参数
   需要 HTTPS 或 localhost；微信内置浏览器通常不允许摄像头，请用 Safari/Chrome。 */

let HandLandmarker = null;
let FilesetResolver = null;

const BTN_ID = "xq-hand-btn";
const VIDEO_ID = "xq-hand-video";

const style = document.createElement("style");
style.textContent = `
#${BTN_ID}{position:fixed;left:16px;bottom:16px;z-index:20;border:1px solid rgba(255,200,225,.35);
  background:rgba(25,8,20,.55);color:#ffe9f3;border-radius:999px;padding:10px 16px;
  font:13px/1 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:.08em;
  backdrop-filter:blur(8px);cursor:pointer;touch-action:manipulation}
#${BTN_ID}.on{border-color:rgba(255,150,195,.8);background:rgba(120,25,65,.6)}
#${BTN_ID}.err{border-color:rgba(255,120,120,.7);color:#ffd7d7}
#${VIDEO_ID}{position:fixed;left:16px;bottom:64px;z-index:20;width:150px;height:112px;object-fit:cover;
  border-radius:12px;border:1px solid rgba(255,190,220,.25);transform:scaleX(-1);
  opacity:0;pointer-events:none;transition:opacity .25s;background:#12060d}
#${VIDEO_ID}.on{opacity:.82}
#xq-hand-tip{position:fixed;left:16px;bottom:182px;z-index:20;color:rgba(255,230,242,.75);
  font:11px/1.5 -apple-system,"PingFang SC",sans-serif;pointer-events:none;opacity:0;transition:opacity .25s}
#xq-hand-tip.on{opacity:1}
`;

const btn = document.createElement("button");
btn.id = BTN_ID;
btn.type = "button";
btn.textContent = "✋ 手势";
const video = document.createElement("video");
video.id = VIDEO_ID;
video.playsInline = true;
video.muted = true;
const tip = document.createElement("div");
tip.id = "xq-hand-tip";
tip.textContent = "捏合缩放 · 左右移动旋转 · 张开手掌回到默认";
document.head.appendChild(style);
document.body.append(btn, video, tip);

let landmarker = null;
let stream = null;
let running = false;
let raf = 0;
let lastVideoTime = -1;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));

async function start() {
    if (running) return stop();
    if (!navigator.mediaDevices?.getUserMedia) {
        fail("当前浏览器不支持摄像头");
        return;
    }
    btn.textContent = "✋ 启动中";
    btn.disabled = true;
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 640 }, height: { ideal: 480 } },
            audio: false
        });
        video.srcObject = stream;
        await video.play();

        // 先显示摄像头，避免“模型加载中”时看起来像没打开
        video.classList.add("on");
        tip.classList.add("on");
        tip.textContent = "摄像头已打开，正在加载手势模型…";
        btn.textContent = "✋ 加载模型";

        if (!landmarker) {
            if (!HandLandmarker) {
                const mod = await import(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14"
                );
                HandLandmarker = mod.HandLandmarker;
                FilesetResolver = mod.FilesetResolver;
            }
            const fileset = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
            );
            landmarker = await Promise.race([
                HandLandmarker.createFromOptions(fileset, {
                    baseOptions: {
                        modelAssetPath:
                            "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
                        delegate: "GPU"
                    },
                    runningMode: "VIDEO",
                    numHands: 1,
                    minHandDetectionConfidence: 0.5,
                    minHandPresenceConfidence: 0.5,
                    minTrackingConfidence: 0.5
                }),
                new Promise((_, reject) =>
                    setTimeout(() => reject(new Error("手势模型加载超时")), 45000)
                )
            ]);
        }

        running = true;
        btn.disabled = false;
        btn.textContent = "✋ 手势已开";
        btn.classList.add("on");
        video.classList.add("on");
        tip.classList.add("on");
        tip.textContent = "捏合缩放 · 左右移动旋转 · 张开手掌回到默认";
        lastVideoTime = -1;
        loop();
    } catch (e) {
        const cameraWasOpen = !!stream;
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            stream = null;
        }
        video.srcObject = null;
        video.classList.remove("on");
        tip.classList.remove("on");
        btn.disabled = false;
        const names = {
            NotAllowedError: "权限被拒绝",
            PermissionDeniedError: "权限被拒绝",
            NotFoundError: "没有找到摄像头",
            DevicesNotFoundError: "没有找到摄像头",
            NotReadableError: "摄像头被其他程序占用",
            TrackStartError: "摄像头被其他程序占用",
            OverconstrainedError: "摄像头不支持这个分辨率",
            SecurityError: "必须用 localhost 或 HTTPS",
            AbortError: "摄像头启动被中断"
        };
        const key = e?.name || "Error";
        if (cameraWasOpen) {
            fail("手势模型加载失败", `${key}: ${e?.message || e}`);
        } else {
            fail(`摄像头：${names[key] || key}`, `${key}: ${e?.message || e}`);
        }
        console.warn("[xq gesture]", e);
    }
}

function stop() {
    running = false;
    cancelAnimationFrame(raf);
    if (stream) {
        stream.getTracks().forEach(t => t.stop());
        stream = null;
    }
    video.srcObject = null;
    video.classList.remove("on");
    tip.classList.remove("on");
    btn.classList.remove("on");
    btn.textContent = "✋ 手势";
    if (window.__eng?.orb) {
        window.__eng.orb.drag = false;
    }
}

function fail(msg, detail) {
    btn.textContent = msg;
    btn.classList.add("err");
    if (detail) {
        tip.textContent = detail;
        tip.classList.add("on");
    }
    setTimeout(() => {
        btn.textContent = "✋ 手势";
        btn.classList.remove("err");
    }, 5000);
}

function loop() {
    if (!running) return;
    const eng = window.__eng;
    if (!eng || !eng.orb) {
        raf = requestAnimationFrame(loop);
        return;
    }

    if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {
        lastVideoTime = video.currentTime;
        const res = landmarker.detectForVideo(video, performance.now());
        const hand = res?.landmarks?.[0];
        if (hand) {
            const wrist = hand[0];
            const middleMcp = hand[9];
            const palm = Math.max(1e-4, dist(wrist, middleMcp));
            const pinch = dist(hand[4], hand[8]) / palm; // 拇指-食指
            const open = dist(hand[4], hand[20]) / palm; // 拇指-小指，张开时更大

            // 0..1 归一化位置
            const cx = 1 - hand[9].x; // 镜像
            const cy = hand[9].y;

            const az = clamp((cx - 0.5) * 1.5, -0.85, 0.85);
            const el = clamp((0.5 - cy) * 0.55, -0.32, 0.32);
            const k = clamp(1 + (pinch - 0.55) * 1.1, 0.62, 1.55);

            eng.orb.drag = true;
            eng.orb.vaz = 0;
            eng.orb.az += (az - eng.orb.az) * 0.12;
            eng.orb.el += (el - eng.orb.el) * 0.12;
            eng.orb.k += (k - eng.orb.k) * 0.12;
            // 张开手掌时轻微回正，避免手离开镜头后卡住
            if (open > 2.2) {
                eng.orb.k += (1 - eng.orb.k) * 0.03;
            }
        }
    }
    raf = requestAnimationFrame(loop);
}

btn.addEventListener("click", start);
