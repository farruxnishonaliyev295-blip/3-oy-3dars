import usersService from "../services/users.service.js";

class UserControllers{
    async register(req,res){
       const data = await usersService.register(req.body,req.files)

    }
    // asynclogin (req,res){
       
    // }
    // async getAllUsers(req,res){
       
    // }
}


export default new  UserControllers()
