
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

const publicVapidKey =
  'BDlicHngjQRffwjeAmJkptLjlIloj_6T2hpJqPlcDgFO08HTK5nLg76PYih7aUbgov9Z-OhyOfCrs5swH4wrIl8';


export async function subscribeUserToPush() {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service Workers no son soportados en este navegador.');
    return;
  }

  try {
   
    const registration = await navigator.serviceWorker.ready;

    
    const convertedVapidKey = urlBase64ToUint8Array(publicVapidKey);

    
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: convertedVapidKey.buffer 
    } as PushSubscriptionOptionsInit);

    console.log('Suscripción creada:', subscription);


    alert(' Suscripción Push creada correctamente');
    return subscription;
  } catch (err) {
    console.error(' Error creando la suscripción Push:', err);
  }
}
