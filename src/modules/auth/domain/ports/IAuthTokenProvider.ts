export interface IAuthTokenProvider {
  sign(payload: any): string;
  verify(token: string): any;
  signRefresh(payload: any): string;
  verifyRefresh(token: string): any;
}
