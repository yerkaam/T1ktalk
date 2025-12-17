export interface Profile{
  id: number;
  username:string;
  avatarUrl: string | null;
  subscribeAmount: number;
  firstName: string;
  lastName: string;
  stack: string[];
  city: string | null;
  description: string | null;
}
