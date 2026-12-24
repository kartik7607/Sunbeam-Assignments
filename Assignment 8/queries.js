const db = require('./db');


async function getAllUsers() {

    try {

        const [rows, cols] = await db.execute(
            'SELECT * FROM users'
        );

        return rows;

    } catch(err) {

        console.log("Error!!", err.message);
        throw err;
    }
}

async function getUserById(user_id) {

    try {
        const [rows , cols] = await db.execute('SELECT * FROM users WHERE user_id = ?',[user_id]);

    
      return rows


    } catch (error) {
        console.error('Error fetching user by ID:', error.message);
    }
}

    async function getusersByEmail(email){

        try{
            const [rows , cols] = await db.execute("SELECT * FROM users where email = ?",[email] );

         return rows

        } catch (err){
            console.log("Error:",err.message)
        }


    }

        async function createUser(name,email,password,phone,designation,role,status) {

        try{

            const sql = "INSERT INTO users (name,email,password,phone,designation,role,status)VALUES (?,?,?,?,?,?,?)";
            const [result] = await db.execute(sql,[name,email,password,phone,designation,role,status]);

            return result.affectedRows;

        }catch(err) {
            console.log("Error!!",err.message);
            return 0;
        }
        
        
    }

async function updateUser(user_id, Nname, Nphone, Ndesignation) {

    try {

        const sql = "UPDATE users SET name=?,phone=?,designation=? WHERE user_id=?";

        const [result] = await db.execute(sql, [Nname, Nphone, Ndesignation, user_id]);

        return result.affectedRows;

    } catch (err) {
        console.log("Error!!", err.message);
        return 0;
    }
}

  async function UpdateUserStatus(user_id,Nstatus) {

    try {
        const sql = "UPDATE users SET status=? WHERE user_id=?";

        const [result] = await db.execute(sql,[Nstatus,user_id]);

        return result.affectedRows;

    } catch(err) {
        console.log("Error!!",err.message);
        return 0;
    }
}



module.exports = {
    getAllUsers,
    getUserById,
    getusersByEmail,
    createUser,
    updateUser,
    UpdateUserStatus

};