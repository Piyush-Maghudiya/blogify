import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite"
export class AuthServices {
    client = new Client();
    account;
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid);
        this.account = new Account(this.client);
    }
    async createAccount(email, password, name) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            return userAccount;
        }
        catch (error) {
            throw (error);
        }
    }
    async login(email, password) {
        try {
            return await this.account.createEmailPasswordSession(email, password);
        }
        catch (error) {
            throw (error)
        }
    }
    async getCurrentUser() {
        try {
            return await this.account.get();
        }
        catch (error) {
            if (error.code === 401) {
                // User is not logged in (guest) - this is expected
                return null;
            }
            console.log("appwrite error ::", error)
        }
        return null;
    }
    async logout() {
        try {
            return await this.account.deleteSessions()
        }
        catch (error) {
            if (error.code === 401) {
                // No active session — user is already logged out, ignore
                return null;
            }
            throw (error)
        }
    }
}
const authServices = new AuthServices();
export default authServices
