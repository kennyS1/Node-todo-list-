const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');


/**
 * 注册功能
 * @param {*} username 
 * @param {*} password 
 * @returns 
 */
async function register(username, password) {
    // 检查用户是否已存在
    const existingUser = await userModel.findByUsername(username);
    if(existingUser) {
        throw new Error('用户已存在');
    }


    // 哈希密码
    const hashedPassword = await bcrypt.hash(password, 10);

    // 创建用户
    const userId = await userModel.createUser(username, hashedPassword);
    return {id: userId, username};
}


/**
 * 登录功能
 * @param {*} username 
 * @param {*} password 
 * @returns 
 */
async function login(username, password) {
    // 查找用户
    const user = await userModel.findByUsername(username);
    if(!user) {
        throw new Error('用户名或密码错误');
    }

    // 验证密码
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) {
        throw new Error('用户名或密码错误');
    }

    // 生成JWT
    const token = jwt.sign(
        {id: user.id, username: user.username, role: user.role},
        process.env.JWT_SECRET,
        {expiresIn: '7d'}
    )

    return {token};
}

module.exports = {
    register,
    login
}