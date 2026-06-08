// js/firebase-config.js
// 서버 24시간 가동을 위한 거임
// 파이어베이스 코어 및 Firestore 모듈 가져오기
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// TODO: 파이어베이스 콘솔에서 프로젝트를 만들고 아래 값 채워 넣기
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// 파이어베이스 초기화 및 DB 내보내기
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);