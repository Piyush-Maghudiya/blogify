import conf from "../conf/conf";
import { Client, Databases, Query, Storage, ID } from "appwrite"
export class Storageservices {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async createPost({ title, content, slug, featuredimage, status, userid }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug, {
                title,
                content,
                featuredimage,
                status,
                userid,

            }
            )
        }
        catch (error) {
            console.log("appwrite erroe :: create post ::", error)
        }
    }
    async updatePost(slug, { title, content, featuredimage, status }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug, {
                title,
                content,
                featuredimage,
                status,
            }
            )

        }
        catch (error) {
            console.log("appwrite erroe :: upadate post ::", error);
        }
    }
    async deletePost(slug) {
        try {
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug
            )

        }
        catch (error) {
            console.log("Appwrite error:: delete post ::", error)
        }
        return false
    }
    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug

            )
        }
        catch (error) {
            console.log("Appwrite error:: get post ::", error);
            return null;
        }
    }
    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                queries,
            )
        }
        catch (error) {
            console.log("Appwrite error:: getpost post ::", error)
            return false
        }

    }
    //  file uploded services
    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketid,
                ID.unique(),
                file,
            )
        }
        catch (error) {
            console.log("Appwrite error:: upload file ::", error);
            return false;
        }
    }
    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketid,
                fileId,
            )
            return true
        }
        catch (error) {
            console.log("Appwrite error:: upload file ::", error);
            return false
        }
    }
    getFilePreview(fileId) {
        return this.bucket.getFileView(
            conf.appwriteBucketid,
            fileId
        )
    }
}
const storage = new Storageservices();
export default storage