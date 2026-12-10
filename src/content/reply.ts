/**
 * Where Ian's reply to the letter goes.
 *
 * Replies are sent with Web3Forms (free, no account): enter the email address
 * that should receive replies at https://web3forms.com, and paste the access
 * key it emails you below (or set NEXT_PUBLIC_WEB3FORMS_KEY in Vercel).
 * The key is designed to be public: it can only send mail to that one inbox.
 */
export const REPLY_ACCESS_KEY: string = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "27c6c1d8-9507-4afb-bb3e-25f519117f5b";

export const REPLY_ENDPOINT = "https://api.web3forms.com/submit";
