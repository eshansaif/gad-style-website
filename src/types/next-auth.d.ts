declare module "next-auth" {
  interface Session {
    accessToken?: string;
    customer?: {
      id: number;
      name: string;
      email: string;
      mobile_number: string;
      wallet_balance: string;
      is_member: number;
      user_id: number;
    };
  }

  interface User {
    accessToken?: string;
    customer?: any;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    customer?: any;
  }
}
