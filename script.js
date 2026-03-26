let video = document.getElementById("video");

let peer = new Peer({
  host: "0.peerjs.com",
  port: 443,
  secure: true
});
let currentStream = null;
let call = null;

// ✅ Show your ID
peer.on("open", id => {
  document.getElementById("myid").innerText = id;
  console.log("My ID:", id);
});

// 🎥 Start Camera + Mic
async function startCamera() {
  try {
    currentStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    });
    video.srcObject = currentStream;
  } catch (err) {
    alert("Camera permission allow karo");
  }
}

// 🖥️ Start Screen Share
async function startScreen() {
  try {
    currentStream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: true
    });
    video.srcObject = currentStream;
  } catch (err) {
    alert("Screen share support nahi hai");
  }
}

// 🔗 Connect to other user
function connectPeer() {
  const peerId = document.getElementById("peerid").value;

  if (!peerId) {
    alert("Friend ID daalo");
    return;
  }

  if (!currentStream) {
    alert("Pehle Camera ya Screen start karo");
    return;
  }

  call = peer.call(peerId, currentStream);

  call.on("stream", remoteStream => {
    video.srcObject = remoteStream;
  });

  call.on("error", err => {
    alert("Connection error");
    console.log(err);
  });
}

// 📞 Receive call
peer.on("call", incomingCall => {
  if (!currentStream) {
    alert("Pehle Camera/Screen start karo");
    return;
  }

  call = incomingCall;
  call.answer(currentStream);

  call.on("stream", remoteStream => {
    video.srcObject = remoteStream;
  });
});