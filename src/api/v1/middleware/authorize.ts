import { Request, Response, NextFunction } from "express"
import { HTTP_STATUS } from "../../../constants/httpConstants"

interface Options {
  hasRole: string[]
}

const authorize = (options: Options) => {

  return (req: Request, res: Response, next: NextFunction) => {

    const role = res.locals.role

    if (!role) {
      return res.status(HTTP_STATUS.FORBIDDEN).json({
        success: false,
        error: {
          message: "Forbidden: No role found",
          code: "ROLE_NOT_FOUND",
        },
        timestamp: new Date().toISOString(),
      })
    }

    if (!options.hasRole.includes(role)) {
      return res.status(HTTP_STATUS.FORBIDDEN).json({
        success: false,
        error: {
          message: "Forbidden: Insufficient role",
          code: "INSUFFICIENT_ROLE",
        },
        timestamp: new Date().toISOString(),
      })
    }

    next()
  }
}

export default authorize