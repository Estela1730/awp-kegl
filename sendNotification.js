
import webpush from "web-push";

// Claves VAPID generadas con `npx web-push generate-vapid-keys`
const publicVapidKey = "BDlicHngjQRffwjeAmJkptLjlIloj_6T2hpJqPlcDgFO08HTK5nLg76PYih7aUbgov9Z-OhyOfCrs5swH4wrIl8";
const privateVapidKey = "K_HXBsJnRCGLa46o6J1lRcgvDPMsQ9VDOF1g5hlwGTM";

// Configura las claves VAPID
webpush.setVapidDetails(
   "mailto:garcialopezkarlaestela95@gmail.com", // puedes poner tu email
  publicVapidKey,
  privateVapidKey
);


const subscription = {
  endpoint: "https://fcm.googleapis.com/fcm/send/eRuQQGHimcI:APA91bEaPgJshLTsGu5eGWX8oj69Yk9R_4R8ki3QweQ-JWnjM0xw04miKrzv58xeXckrOnMjJAx8FyD_tvCZnfj3YUa4ITP_9YN9AfqTZp3ufEIIIT6G1rOnf-YL_43CtQyn-q0HdJIQ",
  keys: {
    p256dh: "BImxvkCsDX_6RwQfLiMiykAlaYhX2-B1an-vbu4D6YgO11c7YMcvzoJ6cUU902nldbbC1FiLCKQmhdvaekVGPLk",
    auth:"v10mPR50QSKVKNIHIb2mQA"
  }
};

// Envía una notificación de prueba
webpush
  .sendNotification(
    subscription,
    JSON.stringify({
      title: "Hola desde tu PWA ",
      body: "Notificación de prueba funcionando correctamente.",
      url: "/"
    })
  )
  .then(() => console.log(" Notificación enviada correctamente"))
  .catch((err) => console.error(" Error al enviar la notificación:", err));
