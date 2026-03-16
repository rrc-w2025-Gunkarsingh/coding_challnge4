import { Request, Response, NextFunction } from "express"
import { auth } from "../../../config/firebaseConfig"
import { HTTP_STATUS } from "../../../constants/httpConstants"

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  const header = req.headers.authorization

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      error: {
        message: "Unauthorized: No token provided",
        code: "TOKEN_NOT_FOUND",
      },
      timestamp: new Date().toISOString(),
    })
  }

  const token = header.split(" ")[1]

  try {

    const decoded = await auth.verifyIdToken(token)

    res.locals.uid = decoded.uid
    res.locals.role = decoded.role

    next()

  } catch {

    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      error: {
        message: "Unauthorized: Invalid token",
        code: "TOKEN_INVALID",
      },
      timestamp: new Date().toISOString(),
    })
  }
}

export default authenticate