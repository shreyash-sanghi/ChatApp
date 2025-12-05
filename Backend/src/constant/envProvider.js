import dotenv from "dotenv";
dotenv.config();

export class envProvider {
    static port = process.env.PORT || 4001;  
    static dburi = process.env.MONGODB_URI;
    static jwt_secret = process.env.JWT_TOKEN;  
    static socket_port = process.env.Socket_PORT;  
}

