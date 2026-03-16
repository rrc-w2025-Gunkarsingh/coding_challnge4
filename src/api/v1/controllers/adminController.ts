import { Request, Response } from "express"
import { auth } from "../../../config/firebaseConfig"

export const setCustomClaims = async (req: Request, res: Response) => {

  const { uid, role } = req.body

  await auth.setCustomUserClaims(uid, { role })

  res.json({
    message: "Custom claims set",
  })
}