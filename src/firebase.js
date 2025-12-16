import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCKn_XxuRvXN8CRtn-abzdAutpDWuKIjmk",
  authDomain: "react-login-d6446.firebaseapp.com",
  projectId: "react-login-d6446",
  appId: "1:316551345073:web:309c83b45abad835974390"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
