let localStream;
let peers = {};
let roomId;
let username;

const servers = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

const entryScreen = document.getElementById("entry-screen");
const meetingScreen = document.getElementById("meeting-screen");
const roomTitle = document.getElementById("roomTitle");
const videos = document.getElementById("videos");

document.getElementById("createBtn").onclick = () => {
  username = document.getElementById("username").value;
  if (!username) return alert("Enter your name");
  roomId = Math.random().toString(36).substr(2, 6);
  startMeeting(roomId);
};

document.getElementById("joinBtn").onclick = () => {
  username = document.getElementById("username").value;
  roomId = document.getElementById("roomId").value;
  if (!username || !roomId) return alert("Enter name and room ID");
  startMeeting(roomId);
};

document.getElementById("leaveBtn").onclick = () => {
  window.location.reload();
};

async function startMeeting(room) {
  entryScreen.classList.add("hidden");
  meetingScreen.classList.remove("hidden");
  roomTitle.innerText = `Room: ${room}`;

  localStream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });

  const localVideo = document.createElement("video");
  localVideo.srcObject = localStream;
  localVideo.autoplay = true;
  localVideo.muted = true;
  videos.appendChild(localVideo);

  // NOTE: For real multi-user rooms you need a signaling server (WebSocket/Durable Object)
  // For now, this shows local stream only
  alert("✅ Meeting started. To allow multiple users, you need a signaling server.");
}
