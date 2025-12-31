const authService = require('../services/auth.service');

async function register(req, res, next) {
    try {
        const {username, password} = req.body;
        if(!username || !password) {
            return res.status(400).json({msg: '参数不完整'});
        }

        const user = await authService.register(username, password);
        res.json({msg: '注册成功', user});
    } catch (err) {
        next(err);
    }
}


async function login(req, res, next) {
    try {
        const {username, password} = req.body;
        if(!username || !password) {
            return res.status(400).json({msg: '参数不完整'});
        }

        const result = await authService.login(username, password);
        res.json({msg: '登录成功', ...result});
    } catch (err) {
        next(err);
    }
}


module.exports = {
    register,
    login
}