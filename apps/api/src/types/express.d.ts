import type { User } from "@verilink/database";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}
