import { MoreHorizontal } from "lucide-react";
import { Pill } from "../../../shared/ui/Pill";

interface MemberListProps {
  members: readonly {
    id: string;
    initial: string;
    name: string;
    role: string;
    owner: boolean;
  }[];
  onManage: (name: string) => void;
}
export function MemberList({ members, onManage }: MemberListProps) {
  return (
    <div className="surface members">
      {members.map((member) => (
        <div className="member" key={member.id}>
          <span className="avatar">{member.initial}</span>
          <div>
            <b>{member.name}</b>
            <small>{member.role}</small>
          </div>
          <Pill green>فعال</Pill>
          {!member.owner && (
            <button
              type="button"
              className="icon-btn"
              aria-label={"مدیریت " + member.name}
              onClick={() => onManage(member.name)}
            >
              <MoreHorizontal />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
