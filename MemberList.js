import React, { useEffect, useState } from "react";
import axios from "axios";

function MemberList() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    axios.get("/members")
      .then(res => setMembers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>👥 Members</h2>
      <ul>
        {members.map(member => (
          <li key={member._id}>
            {member.name} ({member.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MemberList;
