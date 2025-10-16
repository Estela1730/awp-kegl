import React, { useEffect, useState } from "react";

const OfflineIndicator: React.FC = () => {
  const [offline, setOffline] = useState<boolean>(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return offline ? <p style={{ color: "red" }}>Estás offline</p> : null;
};

export default OfflineIndicator;
