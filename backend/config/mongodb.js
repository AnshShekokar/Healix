import dns from "node:dns";
import mongoose from "mongoose";

const RECONNECT_DELAY_MS = 30000;
const FALLBACK_DNS_SERVERS = ["8.8.8.8", "1.1.1.1"];

let listenersRegistered = false;
let reconnectTimer = null;
let isConnecting = false;
let lastDbError = null;

const isLoopbackDns = () => {
    const servers = dns.getServers();
    return servers.length === 0 || servers.every((s) => s === "127.0.0.1" || s === "::1");
};

const connectWithDnsFallback = async (uri) => {
    try {
        await mongoose.connect(uri);
    } catch (error) {
        // Node on Windows can default c-ares to 127.0.0.1, causing querySrv ECONNREFUSED on mongodb+srv:// URIs.
        if (uri.startsWith("mongodb+srv://") && error?.syscall === "querySrv" && isLoopbackDns()) {
            console.warn("Loopback DNS failed SRV lookup; retrying with public DNS fallback");
            dns.setServers(FALLBACK_DNS_SERVERS);
            await mongoose.connect(uri);
            return;
        }
        throw error;
    }
};

const scheduleReconnect = () => {
    if (reconnectTimer || isConnecting || mongoose.connection.readyState === 1) {
        return;
    }
    reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        connectDB();
    }, RECONNECT_DELAY_MS);
    reconnectTimer.unref?.();
};

const registerConnectionListeners = () => {
    if (listenersRegistered) return;
    listenersRegistered = true;

    mongoose.connection.on("connected", () => {
        lastDbError = null;
        console.log("Database Connected");
    });
    mongoose.connection.on("error", (err) => {
        lastDbError = err.message;
        console.error("MongoDB connection error:", err.message);
    });
    mongoose.connection.on("disconnected", () => {
        console.warn("MongoDB disconnected; scheduling reconnect");
        scheduleReconnect();
    });
};

/**
 * Connect to MongoDB with loopback-DNS SRV fallback and automatic retry on transient/paused failures.
 */
const connectDB = async () => {
    registerConnectionListeners();

    const uri = process.env.MONGODB_URI;
    if (!uri || uri.includes("username:password@cluster.mongodb.net")) {
        lastDbError = "MONGODB_URI is missing or still set to placeholder value";
        console.error("MongoDB configuration error:", lastDbError);
        return false;
    }

    if (isConnecting || mongoose.connection.readyState === 1) {
        return mongoose.connection.readyState === 1;
    }

    isConnecting = true;
    let connected = false;
    try {
        await connectWithDnsFallback(uri);
        lastDbError = null;
        connected = true;
        return true;
    } catch (error) {
        lastDbError = error.message;
        console.error("Failed to connect to MongoDB:", error.message);
        return false;
    } finally {
        isConnecting = false;
        if (!connected) {
            scheduleReconnect();
        }
    }
};

const getLastDbError = () => lastDbError;

export { getLastDbError };
export default connectDB;
