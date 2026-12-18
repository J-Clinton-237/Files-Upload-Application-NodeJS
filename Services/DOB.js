import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('./Storage/Data/database/myDatabase.db');


/* 
                   ***** SOME CLUES I DONT'T WANT TO FORGET *****
   'preparedQueryStatement.all(parameter(s));' --> An array of the results;
   'preparedQueryStatement.run(parameter(s));' --> Inserts stuff, Delete stuff, and update stuff;

*/

//   ::::::::::::::::: Some defined query templates :::::::::::::::::::::

// Insert New User into system
const insertUser = db.prepare(`
    INSERT INTO users (user_email,user_password
    ,user_name) VALUES (?,?,?);`);

// Store File Meta Data
const insertFileMetaData = db.prepare(`
    INSERT INTO files (user_id, stored_name, 
    original_name, mime_type, file_path, 
    size_bytes, created_at) VALUES (?,?,?,?,?,?,?);
    `);

// Get User Info After Login
const getUserInfo = db.prepare(`
    SELECT u.user_id, u.user_name, u.user_email
    FROM users u WHERE u.user_id = ?
    `);

// Get User Files
const getUserFilesByUID = db.prepare(`
    SELECT f.file_id, f.stored_name, f.original_name,
    f.mime_type, f.file_path, f.size_bytes, f.created_at
    FROM files f WHERE f.user_id = ?; 
    
    `)


function foreignKeysActivate() {
    db.exec('PRAGMA foreign_keys = ON;');
}


// Checks if returned query results are Empty
function isEmpty(id) {
    let check = getUserInfo.all(id);
    if (!check.length) {
        return 'empty';
    } else {
        return check;
    }
}
//insertFileMetaData.run(1, 'eu89-eejurtrau876-fcc334', 'Jeffs Albums', '.mp3', 'Storage/user1/',55654858,777777777445);
console.log(getUserFilesByUID.all(1))
export function addNewUser() {

}