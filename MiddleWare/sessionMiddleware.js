import { createClient } from "redis";
const redis = createClient(); // Creating redis instance <---
const EXPIRY_TIME_SECONDS = 5 * 60;

// Sessions are stored and Cleaned by a running Redis server running in port: 6793:
export async function requestSessionValidation(req, res) {
    connectToRedis();
    const reqSessionID = somecookie;
    const data = await redis.get(reqSessionID);
    if (!data) {
        return null;
    }
    await redis.expire(reqSessionID, EXPIRY_TIME_SECONDS);
    return data;
}
// This is apllicable only to loggedIn users:
export async function loginSessionManager(userInfo) {

    const generatedSessionID = await sessionMaker(userInfo);
    return generatedSessionID;
}

export function logoutSessionManager(sessionID) {
    // Will decide what goes here:
    sessionPurger(sessionID);
}
// This code is for Destroying sessions at logOut:
async function sessionPurger(sessionID) {
    connectToRedis();
    await redis.del(`session:${sessionID}`);
}

// This code is for new logged in users:
async function sessionMaker(userInfo) {
    connectToRedis();
    const sessionID = crypto.randomUUID();
    const key = `session: ${sessionID}`;
    // Savine session in Redis
    await redis.set(key, JSON.stringify(userInfo), { expiration: EXPIRY_TIME_SECONDS });
    return sessionID;
}

// This is required before interacting with redis:
async function connectToRedis() {
    await redis.connect();
    redis.on('error', (err) => {
        console.log('Redis Experienced an Error: ', err);
        return;
    });
}

