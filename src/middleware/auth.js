const isAuth = (req, res, next) => {
    if (!req.session.auth) {
        return res.status(401).send("NAO AUTENTICADO");
    }
    next();
}

export {isAuth};