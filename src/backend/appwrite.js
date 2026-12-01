import { Client, Account } from "appwrite";

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT?.trim();
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID?.trim();

export const client = new Client();

if (typeof endpoint === "string" && endpoint.length > 0 && typeof projectId === "string" && projectId.length > 0) {
  client.setEndpoint(endpoint).setProject(projectId);
}

export const account = new Account(client);
