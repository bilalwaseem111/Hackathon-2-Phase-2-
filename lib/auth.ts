import { createAuth } from "better-auth";

export const auth = createAuth({
    // This tells Better Auth to use your secret instead of an external service
    secret: "my_super_secret_key_123", 
    database: {
        provider: "sqlite",
        url: "auth.db"
    },
    emailAndPassword: {
        enabled: true
    }
});