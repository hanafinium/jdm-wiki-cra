import express from "express";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "firebase/auth";

const userRouter = express.Router();

userRouter.post("/signup", async (req, res) => {
  //firebase user creation and credentials handling
  const { email, password } = req.body;
  const auth = getAuth();
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredentials) => {
      res.status(200).send("user created successfully");
    })
    .catch((error) => {
      const { code, message } = error;
      console.error(code, message);
    });
});

userRouter.post("/signin", async (req, res) => {
  //firebase user creation and credentials handling
  const { email, password } = req.body;
  const auth = getAuth();
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredentials) => {
      const user = userCredentials.user;
      res.status(200).send(user);
    })
    .catch((error) => {
      const { code, message } = error;
      console.error(code, message);
    });
});

userRouter.post("/forgot-password", async (req, res) => {
  //firebase user creation and credentials handling
  const { email } = req.body;
  const auth = getAuth();
  sendPasswordResetEmail(auth, email)
    .then(() => {
      res.status(200).send();
    })
    .catch((error) => {
      const { code, message } = error;
      console.error(code, message);
    });
});

userRouter.post("/sign-out", async (req, res) => {
  //firebase user creation and credentials handling
  const { email } = req.body;
  const auth = getAuth();
  const handleLogout = async () => {
    try {
        await signOut(auth);
        console.log("logged out");
    } catch(error) {
        console.error(error)
    }
    handleLogout();
}
});

export default userRouter;
