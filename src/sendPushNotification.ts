
export const pushSubscription = {
  endpoint: "https://fcm.googleapis.com/fcm/send/eRuQQGHimcI:APA91bEaPgJshLTsGu5eGWX8oj69Yk9R_4R8ki3QweQ-JWnjM0xw04miKrzv58xeXckrOnMjJAx8FyD_tvCZnfj3YUa4ITP_9YN9AfqTZp3ufEIIIT6G1rOnf-YL_43CtQyn-q0HdJIQ",
  expirationTime: null,
  keys: {
    p256dh: "BImxvkCsDX_6RwQfLiMiykAlaYhX2-B1an-vbu4D6YgO11c7YMcvzoJ6cUU902nldbbC1FiLCKQmhdvaekVGPLk",
    auth: "v10mPR50QSKVKNIHIb2mQA"
  }
};


export async function sendTestNotification() {
  try {
    const payload = {
      title: "Notificación de prueba",
      body: "¡Esta es una notificación enviada desde tu PWA!",
      url: "/", 
    };

    const options: NotificationOptions = {
      body: payload.body,
      icon: "/icons/logo-base.png",
      badge: "/icons/icon-128.png",
     //vibrate: 'vibrate' in navigator ? [100, 50, 100] : undefined,//
      data: {
        url: payload.url
      }
    };


    const registration = await navigator.serviceWorker.ready;
    registration.showNotification(payload.title, options as NotificationOptions);

    console.log("Notificación de prueba enviada");
  } catch (err) {
    console.error(" Error enviando la notificación:", err);
  }
}
