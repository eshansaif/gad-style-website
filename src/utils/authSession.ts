import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

const authSession = () => {
  return getServerSession(authOptions);
};

export default authSession;
