const mysql2 = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

        const db = mysql2.createPool({
        host:process.env.DB_HOST,
        port:process.env.DB_PORT,
        user:process.env.DB_USER,
        password:process.env.DB_PASSWORD,
        database:process.env.DB_NAME,
        connectionLimit: 21
    });

// display all users from the database
async function getAllUsers() {

    try {
    const [rows , cols] = await db.execute('SELECT * FROM users');

    console.log(rows);
    console.log(".........................................................")
    console.log(cols);

    } catch (error) {
        console.error('Error fetching users:', error.message);

    }

}

// display users by id from the database

async function getUserById(user_id) {

    try {
        const [rows , cols] = await db.execute('SELECT * FROM users WHERE user_id = ?',[user_id]);

    
        console.log(rows)
        console.log("...........................................")
        console.log(cols)


    } catch (error) {
        console.error('Error fetching user by ID:', error.message);
    }
}

    async function getusersByEmail(email){

        try{
            const [rows , cols] = await db.execute("SELECT * FROM users where email = ?",[email] );

            console.log(rows)
            console.log(".........................................")
            console.log(cols)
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

 async function updateUser(user_id,Nname,Nphone,Ndesignation){

    try{

        const sql = "UPDATE users SET name=?,phone=?,designation=? WHERE user_id=?";

        const [result] = await db.execute(sql,[Nname,Nphone,Ndesignation,user_id]);

        return result.affectedRows;

    }catch(err){
        console.log("Error!!",err.message);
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

   async function DeleteUser(user_id) {

    try {
        const sql = "UPDATE users SET status=? WHERE user_id=?";

        const [result] = await db.execute(sql, ['inactive', user_id]);

        return result.affectedRows;

    } catch(err) {
        console.log("Error!!", err.message);
        return 0;
    }
}

async function getAllCourses() {

    try {
    const [rows , cols] = await db.execute('SELECT * FROM courses');

    console.log(rows);
    console.log(".........................................................")
    console.log(cols);

    } catch (error) {
        console.error('Error fetching course:', error.message);

    }

}

async function getCourseById(course_id) {

    try {
        const [rows , cols] = await db.execute('SELECT * FROM courses WHERE course_id = ?',[course_id]);

    
        console.log(rows)
        console.log("...........................................")
        console.log(cols)


    } catch (error) {
        console.error('Error fetching course by ID:', error.message);
    }
}

    async function createCourse(course_name,description,start_date,end_date,total_planned_hours) {

        try{

            const sql = "INSERT INTO courses (course_name,description,start_date,end_date,total_planned_hours)VALUES (?,?,?,?,?)";
            const [result] = await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours]);

            return result.affectedRows;

        }catch(err) {
            console.log("Error!!",err.message);
            return 0;
        }
        
        
    }

      async function UpdateCourseStatus(course_id,Nstatus) {

    try {
        const sql = "UPDATE courses SET status=? WHERE course_id=?";

        const [result] = await db.execute(sql,[Nstatus,course_id]);

        return result.affectedRows;

    } catch(err) {
        console.log("Error!!",err.message);
        return 0;
    }
}

   async function DeleteCourse(course_id) {

    try {
        const sql = "UPDATE courses SET status=? WHERE course_id=?";

        const [result] = await db.execute(sql, ['planned', course_id]);

        return result.affectedRows;

    } catch(err) {
        console.log("Error!!", err.message);
        return 0;
    }
}

 async function getCourseByStatus(status) {

    try {

        const sql = "SELECT * FROM courses WHERE status = ?";

        const [rows, cols] = await db.execute(sql, [status]);

        console.log(rows);

        console.log("................................");

        console.log(cols);

        return rows;

    } catch(err) {

        console.log("Error!!", err.message);
        return null;
    }
}

async function getAllModules() {

    try {

        const sql = "SELECT * FROM modules";

        const [rows, cols] = await db.execute(sql);

        console.log(rows);

        return rows;

    } catch(err) {

        console.log("Error!!", err.message);
        return null;
    }
}

async function getModuleById(moduleId) {

    try {

        const sql = "SELECT * FROM modules WHERE module_id = ?";

        const [rows, cols] = await db.execute(sql, [moduleId]);

        if(rows.length > 0)
            return rows[0];
        else
            return null;

    } catch(err) {

        console.log("Error!!", err.message);
        return null;
    }
}

async function getModulesByCourse(courseId) {

    try {

        const sql = "SELECT * FROM modules WHERE course_id = ?";

        const [rows, cols] = await db.execute(sql, [courseId]);

        return rows;

    } catch(err) {

        console.log("Error!!", err.message);
        return null;
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {

    try {

        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            courseId,
            moduleName,
            description,
            plannedHours
        ]);

        return result.insertId;

    } catch(err) {

        console.log("Error!!", err.message);
        return 0;
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {

    try {

        const sql = `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`;

        const [result] = await db.execute(sql, [
            moduleName,
            description,
            plannedHours,
            moduleId
        ]);

        return result.affectedRows;

    } catch(err) {

        console.log("Error!!", err.message);
        return 0;
    }
}

async function updateModuleStatus(moduleId, status) {

    try {

        const sql = "UPDATE modules SET status = ? WHERE module_id = ?";

        const [result] = await db.execute(sql, [status, moduleId]);

        return result.affectedRows;

    } catch(err) {

        console.log("Error!!", err.message);
        return 0;
    }
}

async function deleteModule(moduleId) {

    try {

        const sql = "DELETE FROM modules WHERE module_id = ?";

        const [result] = await db.execute(sql, [moduleId]);

        return result.affectedRows;

    } catch(err) {

        console.log("Error!!", err.message);
        return 0;
    }
}




async function main() {
try{


 /* const user = await getAllUsers()
 console.log(user)


 const users1 = await getUserById(1)
  if (users1 != null)
    console.log("user found",users1)
else
    console.log("user not found")


 const user2 = await getusersByEmail("priya@gmail.com")
 if(user2 != null)
    console.log("user found",user2)
else 
    console.log("user not found")

    const affectedRows = await createUser('kartik','kartik518p@gmail.com','kartik123',9322628425,'director','staff','active');

    if(affectedRows > 0)
        console.log("User created successfully",affectedRows)
    else
        console.log("User not created")


const user4 = await updateUser(4,'priyal','1234567890','course');

if(user4 > 0)
    console.log("Updated Successfully",user4);
else
    console.log("Update Failed");


const user5 = await UpdateUserStatus(4,'inactive');

if(user5 > 0)
    console.log("Updated Successfully",user5);
else
    console.log("Update Failed");


const user6 = await DeleteUser(2);

if(user6 > 0)
    console.log("User deactivated successfully", user6);
else
    console.log("User not found or no changes made");


const course1 = await getAllCourses()
console.log(course1)


 const course2 = await getCourseById(1)
  if (course2 != null)
    console.log("course found",course2)
else
    console.log("course not found")



const affectedRows = await createCourse('MERN','FULL STACK','2027-01-01',
    '2027-06-30',160)
  if(affectedRows > 0)
        console.log("Course created successfully",affectedRows)
    else
        console.log("Course not created")


const course5 = await UpdateCourseStatus(2,'planned');

if(course5 > 0)
    console.log("Updated Successfully",course5);
else
    console.log("Update Failed");



const course6 = await DeleteCourse(1);

if(course6 > 0)
    console.log("Course Status changed successfully", course6);
else
    console.log("Course not found or no changes made");


const courses = await getCourseByStatus('ongoing');

if(courses != null && courses.length > 0)
    console.log("Courses found", courses);
else
    console.log("No courses found");

    
        const modules = await getAllModules();
        console.log("All Modules:", modules);


        
        const module1 = await getModuleById(1);
        console.log("Module:", module1);


        
        const courseModules = await getModulesByCourse(1);
        console.log("Course Modules:", courseModules);


        
         const newModule = await createModule(
             1,
             'Advanced Java',
             'Advanced Java Programming',
             50
         );
         console.log("New Module ID:", newModule);


        
         const updated = await updateModule(
             2,
             'Advanced OOP',
             'Advanced Object Oriented Programming',
             45
         );
         console.log("Updated:", updated);


         
         const status = await updateModuleStatus(3, 'ongoing');
         console.log("Status Updated:", status);


        
         const deleted = await deleteModule(4);
         console.log("Deleted:", deleted);
*/

    } catch(err) {

        console.log("Error:", err.message);

    } finally {

        await db.end();

    }
}

main();

