import React, { useEffect, useState } from "react";
import type { RecordType } from "../utils/idb";
import { getAllRecords } from "../utils/idb";

const OfflineList: React.FC = () => {
  const [records, setRecords] = useState<RecordType[]>([]);

  useEffect(() => {
    const fetchRecords = async () => {
      const allRecords = await getAllRecords();
      setRecords(allRecords);
    };
    fetchRecords();
  }, []);

  return (
    <div>
    
      <ul>
        {records.map((r) => (
          <li key={r.id ?? Math.random()}>
            <strong>{r.title}</strong> - {r.description} ({r.date})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OfflineList;
