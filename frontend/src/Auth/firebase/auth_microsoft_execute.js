import axios from "axios";
import { signInWithPopup, OAuthProvider } from "firebase/auth";
import { auth } from "./firebaseConfig";
import { API_ORIGIN } from "../../api/baseapi";

const provider = new OAuthProvider("microsoft.com");

export const signinMicrosoft = async () => {
  const res = await signInWithPopup(auth, provider)
    .then((result) => {
      const credential = OAuthProvider.credentialFromResult(result);
      // const accessToken = credential.accessToken;
      // const idToken = credential.idToken;

      return { result, credential };
    })
    .catch((error) => {
      return error;
    });
  await axios.post(`${API_ORIGIN}/api/user/new`, {
    name: res?.result?.user?.displayName,
    email: res?.result?.user?.email,
    authId: res?.result?.user?.uid,
  });
  return res;
};
