import {Request, Response, NextFunction} from "express"; // Express tipi tanımları
import jwt from "jsonwebtoken"; // JWT Token'ı çözümlemek için 

// Middleware fonksiyonunu tanımlama
const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    // Authorization başlığını al (ör: Bearer asd.qwe.zxc(burası token kısmı))
    const authHeader = req.headers.authorization;

    // Eğer header yoksa yetkisizsin 
    if(!authHeader) {
        return res.status(401).json({message: "Token gerekli."})
    }

    // Bearer'dan sonra gelen kısmı alıyoruz (token kısmı)
    const token = authHeader.split(" ")[1];

    try {
        // Token'i çöz ve doğrula (secret aynı olmalı)
        const decoded = jwt.verify(token, process.env.JWT_SECRET !);

        // Doğrulanmış kullanıcıyı request nesnesine ekle
        (req as any).user = decoded;

        // Bir sonraki middleware veya route'a geç
        next();
    }

    catch (error) {
        // Token çözülmediyse geçersizdir.
        return res.status(403).json({message: "Geçersiz token."});
    }

}


export default authMiddleware;